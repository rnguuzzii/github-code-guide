import json
import os
import re
import subprocess
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

PORT = 8765
ROOT = Path(os.environ.get("GCG_RUNNER_ROOT", r"D:\codex git\github-runner-projects"))
TASKS = {}

BLOCKED_TOKENS = [
    " rm ", " rm -", "del ", "erase ", "format ", "shutdown", "reg delete",
    "powershell -encodedcommand", "invoke-expression", " iex ", "curl ", "wget ",
    ">", "<", "|", ";", "&&", "||"
]

ALLOWED_PREFIXES = [
    "git clone ",
    "cd ",
    "npm install", "npm i", "npm run ", "npx ",
    "pnpm install", "pnpm run ",
    "yarn install", "yarn ", "bun install", "bun run ",
    "python ", "py ", "pip install", "uv ",
    "cargo ", "go ", "docker build", "docker compose", "make"
]


def response(handler, status, body):
    raw = json.dumps(body, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Access-Control-Allow-Origin", "*")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type")
    handler.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    handler.send_header("Content-Length", str(len(raw)))
    handler.end_headers()
    handler.wfile.write(raw)


def safe_repo_name(name):
    clean = re.sub(r"[^a-zA-Z0-9._-]+", "-", name).strip("-")
    return clean or f"repo-{int(time.time())}"


def is_safe_command(command):
    lowered = f" {command.strip().lower()} "
    if any(token in lowered for token in BLOCKED_TOKENS):
        return False
    return any(command.strip().lower().startswith(prefix) for prefix in ALLOWED_PREFIXES)


def run_process(task, command, cwd):
    task["logs"].append(f"$ {command}")
    process = subprocess.Popen(
        command,
        cwd=str(cwd),
        shell=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        encoding="utf-8",
        errors="replace"
    )
    task["process"] = process
    for line in process.stdout:
        task["logs"].append(line.rstrip())
    code = process.wait()
    task["process"] = None
    if code != 0:
        raise RuntimeError(f"Command failed with exit code {code}: {command}")


def worker(task_id):
    task = TASKS[task_id]
    try:
      ROOT.mkdir(parents=True, exist_ok=True)
      repo_name = safe_repo_name(task["repoName"])
      project_dir = ROOT / repo_name
      if project_dir.exists():
          project_dir = ROOT / f"{repo_name}-{int(time.time())}"
      task["projectDir"] = str(project_dir)

      commands = task["commands"]
      for command in commands:
          if not is_safe_command(command):
              raise RuntimeError(f"Blocked unsafe or unsupported command: {command}")

      for command in commands:
          cwd = ROOT
          stripped = command.strip()
          if stripped.lower().startswith("cd "):
              target = stripped[3:].strip().strip('"')
              maybe = ROOT / target
              if maybe.exists():
                  project_dir = maybe
                  task["projectDir"] = str(project_dir)
              task["logs"].append(f"$ {command}")
              task["logs"].append(f"Working directory: {project_dir}")
              continue
          if project_dir.exists() and not stripped.lower().startswith("git clone "):
              cwd = project_dir
          run_process(task, command, cwd)

      task["status"] = "done"
      task["logs"].append("Task completed.")
    except Exception as exc:
      task["status"] = "error"
      task["error"] = str(exc)
      task["logs"].append(f"ERROR: {exc}")


class Handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        response(self, 200, {"ok": True})

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/health":
            response(self, 200, {"ok": True, "root": str(ROOT), "version": "0.1.0"})
            return
        if path.startswith("/api/tasks/"):
            task_id = path.rsplit("/", 1)[-1]
            task = TASKS.get(task_id)
            if not task:
                response(self, 404, {"ok": False, "error": "Task not found"})
                return
            response(self, 200, {
                "ok": True,
                "id": task_id,
                "status": task["status"],
                "logs": task["logs"][-300:],
                "error": task.get("error"),
                "projectDir": task.get("projectDir")
            })
            return
        response(self, 404, {"ok": False, "error": "Not found"})

    def do_POST(self):
        path = urlparse(self.path).path
        length = int(self.headers.get("Content-Length", "0"))
        payload = json.loads(self.rfile.read(length).decode("utf-8") or "{}")

        if path == "/api/run":
            commands = payload.get("commands") or []
            repo_name = payload.get("repoName") or "repo"
            if not commands:
                response(self, 400, {"ok": False, "error": "No commands provided"})
                return
            task_id = str(uuid.uuid4())
            TASKS[task_id] = {
                "status": "running",
                "logs": [],
                "commands": commands,
                "repoName": repo_name,
                "process": None,
                "createdAt": time.time()
            }
            thread = threading.Thread(target=worker, args=(task_id,), daemon=True)
            thread.start()
            response(self, 200, {"ok": True, "id": task_id})
            return

        if path.startswith("/api/tasks/") and path.endswith("/stop"):
            task_id = path.split("/")[-2]
            task = TASKS.get(task_id)
            if task and task.get("process"):
                task["process"].terminate()
                task["status"] = "stopped"
                task["logs"].append("Task stopped by user.")
            response(self, 200, {"ok": True})
            return

        response(self, 404, {"ok": False, "error": "Not found"})

    def log_message(self, fmt, *args):
        return


if __name__ == "__main__":
    ROOT.mkdir(parents=True, exist_ok=True)
    print(f"GitHub Code Guide local runner")
    print(f"Root: {ROOT}")
    print(f"Listening: http://127.0.0.1:{PORT}")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
