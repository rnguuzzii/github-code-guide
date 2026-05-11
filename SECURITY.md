# Security Policy

This is a learning project and an unofficial GitHub helper extension.

## Local Runner Safety

The optional Python local runner can execute development commands on your computer. Review the command plan before running it.

Safety boundaries:

- The runner listens only on `127.0.0.1:8765`.
- The runner allows common development commands such as `git clone`, `npm install`, `npm run`, `pip install`, `cargo`, and `go`.
- The runner blocks dangerous command patterns such as deletion commands, shell pipes, redirects, `curl`, `wget`, and encoded PowerShell.

## Secrets

Do not commit API keys, GitHub tokens, `.env` files, or private credentials.

API keys are stored in browser extension storage on the user's machine.

## Reporting Issues

If you find a security issue, please open a GitHub issue with a minimal reproduction and avoid posting real secrets.
