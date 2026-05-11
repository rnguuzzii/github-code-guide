(() => {
  const ROOT_ID = "gcg-root";
  const API = "https://api.github.com";
  const state = {
    root: null,
    panel: null,
    body: null,
    currentTab: "overview",
    analysis: null,
    aiGuide: null,
    aiLoading: false,
    runnerTask: null,
    runnerStatus: null,
    loading: false,
    settings: { autoOpen: false, compactMode: false, githubToken: "", language: "zh-CN" }
  };

  const dict = {
    "zh-CN": {
      launcher: "代码导读",
      kicker: "GitHub 代码导读",
      panelTitle: "仓库导读",
      panelSub: "架构、技术栈、运行方式和阅读路径。",
      refresh: "刷新",
      close: "关闭",
      tabs: { overview: "开始", architecture: "下载", runbook: "运行", risks: "读代码" },
      aiTab: "AI",
      aiTitle: "AI 新手导航",
      aiIntro: "离线导读已保留。你可以在设置页选择任意 OpenAI-compatible 模型服务，让 AI 生成更适合新手的下载、运行和读代码路线图。",
      aiButton: "生成 AI 导读",
      aiLoading: "正在请求 AI 模型...",
      aiMissing: "请先在插件设置页选择模型服务并填写 API Key。",
      aiResult: "AI 导读结果",
      aiUsage: "Token 用量",
      settingsButton: "打开设置",
      aiNextSteps: "AI 提取的下一步",
      aiCommands: "AI 提取的命令",
      aiFullText: "查看完整 AI 原文",
      aiDownloadHelp: "下载到电脑",
      aiRunHelp: "运行项目",
      aiReadHelp: "读代码路线",
      aiDebugHelp: "排查问题",
      noCommandsExtracted: "AI 原文里没有识别到可复制命令。",
      localRunner: "本地运行助手",
      localRunnerIntro: "先检查运行计划，确认后可以下载脚本，或发送给已启动的 Python 本地助手执行。",
      downloadBat: "下载 Windows 脚本",
      sendRunner: "发送到本地助手运行",
      runnerLogs: "运行日志",
      runnerChecking: "正在连接本地助手...",
      runnerNotReady: "本地助手未连接。请先双击 start-local-runner.bat。",
      runnerStarted: "任务已发送，本地助手正在运行。",
      projectIntro: "这个项目是做什么的？",
      whoFor: "适合谁看？",
      quickActions: "你现在可以做什么",
      downloadProject: "下载项目",
      runProject: "运行项目",
      readCode: "读懂代码",
      beginnerMode: "新手上手路径",
      downloadTitle: "把项目下载到电脑",
      downloadZip: "方式 A：下载 ZIP，最简单",
      downloadGit: "方式 B：用 Git 克隆，适合后续开发",
      copyCommand: "复制命令",
      copyLink: "复制链接",
      zipSteps: [
        "点击 GitHub 页面绿色 Code 按钮。",
        "选择 Download ZIP。",
        "解压 ZIP 文件。",
        "用 VS Code 打开解压后的文件夹。"
      ],
      gitSteps: [
        "先安装 Git。",
        "复制下面的 clone 命令。",
        "在终端中粘贴运行。",
        "进入项目目录后，再按“运行”页的步骤启动项目。"
      ],
      detectedType: "检测到的项目类型",
      prerequisites: "你可能需要先安装",
      commandMeaning: "命令含义",
      noRunCommandsBeginner: "没有识别到明确启动命令。建议先读 README，或使用 AI 标签生成更具体的运行方案。",
      readingMap: "代码阅读路线图",
      githubTerms: "GitHub 常见词解释",
      termRepo: "Repository：项目仓库，也就是这个项目的主页。",
      termClone: "Clone：把项目复制到你的电脑。",
      termFork: "Fork：把项目复制一份到你的 GitHub 账号。",
      termPr: "Pull Request：把你的修改提交给项目作者审核。",
      openRepoFirst: "请先打开一个 GitHub 仓库页面。",
      reading: "正在读取仓库...",
      failed: "无法生成导读",
      noDesc: "该仓库没有填写描述。",
      snapshot: "仓库快照",
      stars: "Stars",
      forks: "Forks",
      issues: "Open Issues",
      detectedStack: "识别到的技术栈",
      unknown: "未知",
      bestFiles: "建议先读这些文件",
      exploreRoot: "先打开根目录下的文件夹，寻找入口文件。",
      quality: "质量信号",
      copy: "复制导读",
      export: "导出 .md",
      archRead: "架构判断",
      boundaries: "推断出的模块边界",
      setupFlow: "建议启动流程",
      commands: "识别到的命令",
      noCommands: "未从根目录文件中识别到明显命令。",
      onboardingRisks: "上手风险",
      firstPr: "建议第一个 PR",
      firstPrText: "优先选择文档、测试或边界清晰的小问题。跑通项目和测试策略前，先避免大范围重构。",
      checklist: "Review 检查清单",
      guideTitle: "代码导读",
      roles: {
        "Entry points": "入口文件",
        Configuration: "配置文件",
        Tests: "测试",
        Documentation: "文档",
        "Build and CI": "构建与 CI"
      },
      qualityValues: { Found: "已找到", Missing: "缺失", Detected: "已检测到", Unknown: "未知", Present: "存在" },
      setupSteps: [
        "先阅读 README 和项目贡献说明。",
        "根据下面推断出的包管理器安装依赖。",
        "修改核心代码前，先运行测试或开发服务器。",
        "从“概览”里的阅读路径开始读代码。"
      ],
      reviewItems: [
        "修改共享代码前，先找到入口文件和数据流。",
        "确认 CI、lockfile、测试是否存在。",
        "以 README 中的命令为准，不要只依赖插件推断。",
        "大改前先确认是否存在生成文件或 vendored 代码。"
      ]
    },
    en: {
      launcher: "Code Guide",
      kicker: "GitHub Code Guide",
      panelTitle: "Repository Guide",
      panelSub: "Architecture, stack, runbook, and reading path.",
      refresh: "Refresh",
      close: "Close",
      tabs: { overview: "Start", architecture: "Download", runbook: "Run", risks: "Read" },
      aiTab: "AI",
      aiTitle: "AI Beginner Navigator",
      aiIntro: "Offline guide remains available. Pick any OpenAI-compatible provider in settings to generate a beginner-friendly download, run, and reading roadmap.",
      aiButton: "Generate AI Guide",
      aiLoading: "Requesting AI model...",
      aiMissing: "Select a provider and add its API key in extension settings first.",
      aiResult: "AI Guide Result",
      aiUsage: "Token usage",
      settingsButton: "Settings",
      aiNextSteps: "AI extracted next steps",
      aiCommands: "AI extracted commands",
      aiFullText: "View full AI output",
      aiDownloadHelp: "Download",
      aiRunHelp: "Run",
      aiReadHelp: "Read code",
      aiDebugHelp: "Debug",
      noCommandsExtracted: "No copyable commands were detected in the AI output.",
      localRunner: "Local runner",
      localRunnerIntro: "Review the run plan first. Then download a script, or send it to the Python local runner if it is running.",
      downloadBat: "Download Windows script",
      sendRunner: "Send to local runner",
      runnerLogs: "Runner logs",
      runnerChecking: "Checking local runner...",
      runnerNotReady: "Local runner is not connected. Start start-local-runner.bat first.",
      runnerStarted: "Task sent. Local runner is running.",
      projectIntro: "What is this project?",
      whoFor: "Who is it for?",
      quickActions: "What can you do now?",
      downloadProject: "Download project",
      runProject: "Run project",
      readCode: "Read code",
      beginnerMode: "Beginner path",
      downloadTitle: "Download this project",
      downloadZip: "Option A: Download ZIP, easiest",
      downloadGit: "Option B: Clone with Git, better for development",
      copyCommand: "Copy command",
      copyLink: "Copy link",
      zipSteps: [
        "Click the green Code button on GitHub.",
        "Choose Download ZIP.",
        "Extract the ZIP file.",
        "Open the extracted folder in VS Code."
      ],
      gitSteps: [
        "Install Git first.",
        "Copy the clone command below.",
        "Paste and run it in your terminal.",
        "Enter the project folder, then follow the Run tab."
      ],
      detectedType: "Detected project type",
      prerequisites: "You may need to install",
      commandMeaning: "What this command means",
      noRunCommandsBeginner: "No clear startup command was detected. Read the README first, or use the AI tab for a more specific run plan.",
      readingMap: "Code reading roadmap",
      githubTerms: "Common GitHub terms",
      termRepo: "Repository: the project home.",
      termClone: "Clone: copy the project to your computer.",
      termFork: "Fork: copy the project to your GitHub account.",
      termPr: "Pull Request: submit your changes for review.",
      openRepoFirst: "Open a GitHub repository page first.",
      reading: "Reading repository...",
      failed: "Could not generate guide",
      noDesc: "No repository description provided.",
      snapshot: "Repository Snapshot",
      stars: "Stars",
      forks: "Forks",
      issues: "Open Issues",
      detectedStack: "Detected Stack",
      unknown: "Unknown",
      bestFiles: "Best First Files",
      exploreRoot: "Open the root folders to discover entry points.",
      quality: "Quality Signals",
      copy: "Copy Guide",
      export: "Export .md",
      archRead: "Architecture Read",
      boundaries: "Inferred Boundaries",
      setupFlow: "Likely Setup Flow",
      commands: "Detected Commands",
      noCommands: "No obvious commands detected from root files.",
      onboardingRisks: "Onboarding Risks",
      firstPr: "Suggested First PR",
      firstPrText: "Pick a small documentation, test, or isolated bug fix. Avoid broad refactors until you have run the project locally and identified its test strategy.",
      checklist: "Review Checklist",
      guideTitle: "Code Guide",
      roles: {},
      qualityValues: {},
      setupSteps: [
        "Read README and project-specific contributing notes.",
        "Install dependencies using the package manager implied below.",
        "Run tests or a development server before editing core files.",
        "Start with the reading path from the Overview tab."
      ],
      reviewItems: [
        "Find the entry point and data flow before editing shared code.",
        "Check whether CI, lockfiles, and tests exist.",
        "Confirm commands from README rather than relying only on inference.",
        "Look for generated files or vendored code before large changes."
      ]
    }
  };

  function t() {
    return dict[state.settings.language] || dict["zh-CN"];
  }

  const stackSignals = [
    { name: "React", files: ["package.json"], deps: ["react"] },
    { name: "Next.js", files: ["next.config.js", "next.config.mjs"], deps: ["next"] },
    { name: "Vue", files: ["vue.config.js"], deps: ["vue"] },
    { name: "Vite", files: ["vite.config.js", "vite.config.ts"], deps: ["vite"] },
    { name: "Node.js", files: ["package.json"] },
    { name: "Python", files: ["requirements.txt", "pyproject.toml", "setup.py", "Pipfile"] },
    { name: "FastAPI", files: ["requirements.txt", "pyproject.toml"], text: ["fastapi"] },
    { name: "Django", files: ["manage.py"], text: ["django"] },
    { name: "Rust", files: ["Cargo.toml"] },
    { name: "Go", files: ["go.mod"] },
    { name: "Java", files: ["pom.xml", "build.gradle", "settings.gradle"] },
    { name: "Docker", files: ["Dockerfile", "docker-compose.yml", "compose.yml"] },
    { name: "GitHub Actions", dirs: [".github"], paths: [".github/workflows"] }
  ];

  const fileRoles = [
    { label: "Entry points", test: (name) => /^(main|index|app|server|cli)\.(js|ts|tsx|jsx|py|go|rs)$/.test(name) || ["src", "app", "pages", "cmd"].includes(name) },
    { label: "Configuration", test: (name) => /(config|rc|json|toml|yaml|yml)$/.test(name) || ["Dockerfile", "Makefile"].includes(name) },
    { label: "Tests", test: (name) => /test|spec|__tests__|pytest|jest|vitest/i.test(name) },
    { label: "Documentation", test: (name) => /readme|docs|contributing|license/i.test(name) },
    { label: "Build and CI", test: (name) => /docker|makefile|workflow|gradle|pom\.xml|package\.json|cargo\.toml|go\.mod/i.test(name) }
  ];

  function repoFromUrl() {
    const [owner, repo] = location.pathname.split("/").filter(Boolean);
    if (!owner || !repo) return null;
    if (["features", "topics", "marketplace", "settings", "notifications"].includes(owner)) return null;
    return { owner, repo: repo.replace(/\.git$/, "") };
  }

  function escapeHtml(value = "") {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function unique(items) {
    return [...new Set(items.filter(Boolean))];
  }

  function formatNumber(value) {
    if (value === undefined || value === null) return "0";
    return Intl.NumberFormat("en", { notation: Number(value) > 9999 ? "compact" : "standard" }).format(value);
  }

  async function getSettings() {
    state.settings = await chrome.storage.sync.get({
      autoOpen: false,
      compactMode: false,
      githubToken: "",
      language: "zh-CN"
    });
  }

  async function apiFetch(path) {
    const headers = {
      Accept: "application/vnd.github+json"
    };
    if (state.settings.githubToken) headers.Authorization = `Bearer ${state.settings.githubToken}`;
    const response = await fetch(`${API}${path}`, { headers });
    if (!response.ok) throw new Error(`GitHub API ${response.status}: ${path}`);
    return response.json();
  }

  async function fetchText(url) {
    if (!url) return "";
    const response = await fetch(url);
    if (!response.ok) return "";
    return response.text();
  }

  function pageReadmeText() {
    const readme = document.querySelector("#readme article, article.markdown-body, .markdown-body");
    return readme?.innerText?.trim().slice(0, 12000) || "";
  }

  async function collectRepo() {
    const repo = repoFromUrl();
    if (!repo) throw new Error(t().openRepoFirst);

    const [meta, languages, rootContents] = await Promise.all([
      apiFetch(`/repos/${repo.owner}/${repo.repo}`),
      apiFetch(`/repos/${repo.owner}/${repo.repo}/languages`).catch(() => ({})),
      apiFetch(`/repos/${repo.owner}/${repo.repo}/contents`).catch(() => [])
    ]);

    const files = Array.isArray(rootContents) ? rootContents.map((item) => ({
      name: item.name,
      path: item.path,
      type: item.type,
      downloadUrl: item.download_url || "",
      htmlUrl: item.html_url || ""
    })) : [];

    const importantNames = ["package.json", "pyproject.toml", "requirements.txt", "Cargo.toml", "go.mod", "pom.xml", "Dockerfile", "Makefile"];
    const importantText = {};
    await Promise.all(files.filter((file) => importantNames.includes(file.name)).map(async (file) => {
      importantText[file.name] = await fetchText(file.downloadUrl);
    }));

    const readmeFile = files.find((file) => /^readme/i.test(file.name));
    const readme = pageReadmeText() || await fetchText(readmeFile?.downloadUrl);

    return { repo, meta, languages, files, importantText, readme };
  }

  function analyze(data) {
    const fileNames = data.files.map((file) => file.name);
    const dirNames = data.files.filter((file) => file.type === "dir").map((file) => file.name);
    const paths = data.files.map((file) => file.path);
    const textBlob = `${data.readme}\n${Object.values(data.importantText).join("\n")}`.toLowerCase();
    const packageJson = parsePackage(data.importantText["package.json"]);
    const deps = packageJson ? Object.keys({ ...(packageJson.dependencies || {}), ...(packageJson.devDependencies || {}) }) : [];

    const stack = unique(stackSignals.filter((signal) => {
      const fileHit = signal.files?.some((name) => fileNames.includes(name));
      const dirHit = signal.dirs?.some((name) => dirNames.includes(name));
      const pathHit = signal.paths?.some((path) => paths.some((item) => item.startsWith(path)));
      const depHit = signal.deps?.some((dep) => deps.includes(dep));
      const textHit = signal.text?.some((word) => textBlob.includes(word));
      return fileHit || dirHit || pathHit || depHit || textHit;
    }).map((signal) => signal.name));

    const languageList = Object.entries(data.languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name]) => name);

    const roles = fileRoles.map((role) => ({
      label: role.label,
      items: data.files.filter((file) => role.test(file.name) || role.test(file.path)).slice(0, 8)
    })).filter((role) => role.items.length);

    const commands = inferCommands(data, packageJson);
    const readingPath = inferReadingPath(data);
    const architecture = inferArchitecture(data, stack, roles);
    const risks = inferRisks(data, stack, commands);
    const quality = inferQuality(data);

    return {
      repo: data.repo,
      meta: data.meta,
      languages: languageList,
      stack,
      roles,
      commands,
      readingPath,
      architecture,
      risks,
      quality,
      files: data.files,
      readme: data.readme,
      projectType: inferProjectType(stack, data),
      prerequisites: inferPrerequisites(stack, data)
    };
  }

  function parsePackage(raw) {
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function inferProjectType(stack, data) {
    if (stack.includes("Next.js")) return "Next.js";
    if (stack.includes("React") && stack.includes("Vite")) return "React / Vite";
    if (stack.includes("React")) return "React";
    if (stack.includes("Vue")) return "Vue";
    if (stack.includes("FastAPI")) return "FastAPI";
    if (stack.includes("Django")) return "Django";
    if (stack.includes("Python")) return "Python";
    if (stack.includes("Rust")) return "Rust";
    if (stack.includes("Go")) return "Go";
    if (stack.includes("Java")) return "Java";
    if (data.files.some((file) => file.name === "Dockerfile")) return "Dockerized project";
    return state.settings.language === "en" ? "General repository" : "通用代码仓库";
  }

  function inferPrerequisites(stack, data) {
    const tools = ["Git"];
    if (stack.includes("Node.js") || stack.includes("React") || stack.includes("Next.js") || stack.includes("Vue") || stack.includes("Vite")) tools.push("Node.js");
    if (stack.includes("Python") || stack.includes("FastAPI") || stack.includes("Django")) tools.push("Python");
    if (stack.includes("Rust")) tools.push("Rust");
    if (stack.includes("Go")) tools.push("Go");
    if (stack.includes("Java")) tools.push("JDK");
    if (stack.includes("Docker") || data.files.some((file) => file.name === "Dockerfile")) tools.push("Docker");
    return unique(tools);
  }

  function inferCommands(data, packageJson) {
    const commands = [];
    if (packageJson?.scripts) {
      Object.entries(packageJson.scripts).forEach(([name, value]) => {
        if (["dev", "start", "build", "test", "lint", "preview"].includes(name)) {
          commands.push({ label: `npm run ${name}`, command: `npm run ${name}`, hint: value });
        }
      });
      if (packageJson.packageManager?.startsWith("pnpm")) {
        commands.forEach((item) => item.command = item.command.replace("npm run", "pnpm"));
      }
    }
    const zh = state.settings.language !== "en";
    if (data.files.some((file) => file.name === "requirements.txt")) commands.push({ label: "Python setup", command: "python -m venv .venv && pip install -r requirements.txt", hint: zh ? "创建虚拟环境并安装依赖。" : "Create an environment and install dependencies." });
    if (data.files.some((file) => file.name === "pyproject.toml")) commands.push({ label: "Python project", command: "pip install -e .", hint: zh ? "以可编辑模式安装本地包。" : "Install the local package in editable mode." });
    if (data.files.some((file) => file.name === "Cargo.toml")) commands.push({ label: "Rust test", command: "cargo test", hint: zh ? "运行 Rust 测试套件。" : "Run the Rust test suite." });
    if (data.files.some((file) => file.name === "go.mod")) commands.push({ label: "Go test", command: "go test ./...", hint: zh ? "运行全部 Go 测试。" : "Run all Go tests." });
    if (data.files.some((file) => file.name === "Dockerfile")) commands.push({ label: "Docker build", command: "docker build .", hint: zh ? "构建容器镜像。" : "Build the container image." });
    return uniqueBy(commands, "command").slice(0, 8);
  }

  function uniqueBy(items, key) {
    const seen = new Set();
    return items.filter((item) => {
      if (seen.has(item[key])) return false;
      seen.add(item[key]);
      return true;
    });
  }

  function inferReadingPath(data) {
    const candidates = [
      "README.md", "docs", "package.json", "pyproject.toml", "src", "app", "pages", "server", "api", "lib", "components", "tests", "__tests__", ".github"
    ];
    const byName = new Map(data.files.map((file) => [file.name.toLowerCase(), file]));
    const path = [];
    candidates.forEach((name) => {
      const file = byName.get(name.toLowerCase());
      if (file) path.push(file);
    });
    data.files.filter((file) => /^(main|index|app|server|cli)\./.test(file.name)).forEach((file) => path.push(file));
    return uniqueBy(path, "path").slice(0, 9);
  }

  function inferArchitecture(data, stack, roles) {
    const dirs = data.files.filter((file) => file.type === "dir").map((file) => file.name);
    const notes = [];
    const zh = state.settings.language !== "en";
    if (dirs.includes("src")) notes.push(zh ? "源码集中在 src 目录，它大概率是主要实现边界。" : "Source code is organized under src, which is likely the main implementation boundary.");
    if (dirs.includes("app") || dirs.includes("pages")) notes.push(zh ? "app/pages 目录可能承载路由或页面级代码。" : "Routing or page-level code appears to live in app/pages.");
    if (dirs.includes("components")) notes.push(zh ? "components 目录用于沉淀可复用 UI 组件。" : "Reusable UI is separated into components.");
    if (dirs.includes("server") || dirs.includes("api")) notes.push(zh ? "server/api 目录说明服务端或接口逻辑有独立边界。" : "Server/API concerns are split into dedicated folders.");
    if (dirs.includes("tests") || dirs.includes("__tests__")) notes.push(zh ? "测试目录是项目的一等模块，改动前建议先看测试结构。" : "Tests are present as a first-class project area.");
    if (dirs.includes(".github")) notes.push(zh ? "仓库包含 GitHub 工作流或项目自动化配置。" : "GitHub workflow/configuration is included in the repository.");
    if (!notes.length) notes.push(zh ? "仅从根目录还无法深入判断架构，建议打开子目录后再生成更精确的导读。" : "Architecture could not be inferred deeply from the root. Open subfolders for a more precise guide.");

    return {
      summary: architectureSummary(stack),
      notes,
      roles
    };
  }

  function architectureSummary(stack) {
    if (state.settings.language === "en") {
      return stack.length ? `This looks like a ${stack.slice(0, 4).join(" + ")} project.` : "The stack is not obvious from root files alone.";
    }
    return stack.length ? `这看起来是一个 ${stack.slice(0, 4).join(" + ")} 项目。` : "仅从根目录文件还无法明确判断技术栈。";
  }

  function inferRisks(data, stack, commands) {
    const risks = [];
    const names = data.files.map((file) => file.name);
    const zh = state.settings.language !== "en";
    if (!names.some((name) => /^readme/i.test(name))) risks.push(zh ? "根目录没有 README，上手可能依赖口口相传的项目知识。" : "No README found at the repository root. Onboarding may depend on tribal knowledge.");
    if (!commands.length) risks.push(zh ? "没有识别到明显的运行/测试命令，改动前建议先找 setup 文档。" : "No obvious run/test commands were detected. Look for setup notes before changing behavior.");
    if (!names.some((name) => /test|spec/i.test(name)) && !data.files.some((file) => /test|spec|__tests__/i.test(file.path))) risks.push(zh ? "根目录没有明显测试，变更可能需要更多手动验证。" : "No root-level tests detected. Changes may need manual verification.");
    if (stack.includes("Node.js") && !["package-lock.json", "pnpm-lock.yaml", "yarn.lock"].some((name) => names.includes(name))) risks.push(zh ? "Node 项目根目录没有 lockfile，依赖复现性可能较弱。" : "Node project without a lockfile at root. Dependency reproducibility may be weaker.");
    if (!names.includes("LICENSE")) risks.push(zh ? "根目录没有 LICENSE，复用条款可能不清晰。" : "No LICENSE file detected at root. Reuse terms may be unclear.");
    if (!risks.length) risks.push(zh ? "仅从根目录元数据看，暂未发现明显上手风险。" : "No major onboarding risks detected from root-level metadata.");
    return risks;
  }

  function inferQuality(data) {
    const names = data.files.map((file) => file.name.toLowerCase());
    return [
      { label: "README", value: names.some((name) => name.startsWith("readme")) ? "Found" : "Missing" },
      { label: "Tests", value: data.files.some((file) => /test|spec|__tests__/i.test(file.path)) ? "Detected" : "Unknown" },
      { label: "CI", value: data.files.some((file) => file.name === ".github") ? "Present" : "Unknown" },
      { label: "License", value: names.includes("license") ? "Found" : "Missing" }
    ];
  }

  function ensureUi() {
    if (state.root) return;
    const root = document.createElement("div");
    root.id = ROOT_ID;
    root.innerHTML = `
      <button class="gcg-launcher" type="button">${t().launcher}</button>
      <aside class="gcg-panel gcg-hidden" role="dialog" aria-label="${t().kicker}">
        <header class="gcg-head">
          <div>
            <div class="gcg-kicker">${t().kicker}</div>
            <h2 class="gcg-title">${t().panelTitle}</h2>
            <div class="gcg-subtitle">${t().panelSub}</div>
          </div>
          <div class="gcg-head-actions">
            <button class="gcg-icon-button" data-action="refresh" title="${t().refresh}">R</button>
            <button class="gcg-icon-button" data-action="close" title="${t().close}">X</button>
          </div>
        </header>
        <nav class="gcg-tabs">
          <button class="gcg-tab gcg-active" data-tab="overview">${t().tabs.overview}</button>
          <button class="gcg-tab" data-tab="architecture">${t().tabs.architecture}</button>
          <button class="gcg-tab" data-tab="runbook">${t().tabs.runbook}</button>
          <button class="gcg-tab" data-tab="risks">${t().tabs.risks}</button>
          <button class="gcg-tab" data-tab="ai">${t().aiTab}</button>
        </nav>
        <section class="gcg-body"></section>
      </aside>
    `;
    document.documentElement.appendChild(root);
    state.root = root;
    state.panel = root.querySelector(".gcg-panel");
    state.body = root.querySelector(".gcg-body");

    root.querySelector(".gcg-launcher").addEventListener("click", showPanel);
    root.querySelector('[data-action="close"]').addEventListener("click", hidePanel);
    root.querySelector('[data-action="refresh"]').addEventListener("click", () => loadGuide(true));
    root.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.currentTab = button.dataset.tab;
        root.querySelectorAll(".gcg-tab").forEach((tab) => tab.classList.toggle("gcg-active", tab === button));
        render();
      });
    });
  }

  function showPanel() {
    ensureUi();
    state.panel.classList.remove("gcg-hidden");
    if (!state.analysis && !state.loading) loadGuide(false);
  }

  function hidePanel() {
    state.panel.classList.add("gcg-hidden");
  }

  async function loadGuide(force) {
    if (state.loading) return;
    if (state.analysis && !force) {
      render();
      return;
    }
    state.loading = true;
    state.body.innerHTML = `<div class="gcg-loading">${t().reading}</div>`;
    try {
      const data = await collectRepo();
      state.analysis = analyze(data);
      updateHeader();
      render();
    } catch (error) {
      state.body.innerHTML = `<div class="gcg-card gcg-error"><h3>${t().failed}</h3><p>${escapeHtml(error.message)}</p></div>`;
    } finally {
      state.loading = false;
    }
  }

  function updateHeader() {
    const item = state.analysis;
    if (!item) return;
    state.root.querySelector(".gcg-title").textContent = `${item.repo.owner}/${item.repo.repo}`;
    state.root.querySelector(".gcg-subtitle").textContent = item.meta.description || t().noDesc;
  }

  function render() {
    if (!state.analysis) return;
    const view = {
      overview: renderOverview,
      architecture: renderArchitecture,
      runbook: renderRunbook,
      risks: renderRisks,
      ai: renderAi
    }[state.currentTab] || renderOverview;
    state.body.innerHTML = view(state.analysis);
    bindBodyActions();
  }

  function renderOverview(item) {
    const description = item.meta.description || firstReadmeLine(item.readme) || t().noDesc;
    return `
      <div class="gcg-hero">
        <div class="gcg-kicker">${t().beginnerMode}</div>
        <h3>${t().projectIntro}</h3>
        <p>${escapeHtml(description)}</p>
        <div class="gcg-pill-row">
          <span class="gcg-pill">${escapeHtml(t().detectedType)}: ${escapeHtml(item.projectType)}</span>
          ${item.prerequisites.map((tool) => `<span class="gcg-pill">${escapeHtml(tool)}</span>`).join("")}
        </div>
      </div>
      <div class="gcg-card">
        <h3>${t().quickActions}</h3>
        <div class="gcg-action-stack">
          <button class="gcg-big-action" data-switch-tab="architecture">
            <strong>${t().downloadProject}</strong>
            <span>${state.settings.language === "en" ? "Get the project onto your computer." : "把仓库保存到自己的电脑。"}</span>
          </button>
          <button class="gcg-big-action" data-switch-tab="runbook">
            <strong>${t().runProject}</strong>
            <span>${state.settings.language === "en" ? "Install dependencies and start it." : "安装依赖并启动项目。"}</span>
          </button>
          <button class="gcg-big-action" data-switch-tab="risks">
            <strong>${t().readCode}</strong>
            <span>${state.settings.language === "en" ? "Follow a beginner-friendly reading path." : "按新手路线读懂项目结构。"}</span>
          </button>
        </div>
      </div>
      <div class="gcg-card">
        <h3>${t().snapshot}</h3>
        <div class="gcg-metric-grid">
          <div class="gcg-metric"><span>${t().stars}</span><strong>${formatNumber(item.meta.stargazers_count)}</strong></div>
          <div class="gcg-metric"><span>${t().forks}</span><strong>${formatNumber(item.meta.forks_count)}</strong></div>
          <div class="gcg-metric"><span>${t().issues}</span><strong>${formatNumber(item.meta.open_issues_count)}</strong></div>
        </div>
      </div>
      <div class="gcg-card">
        <h3>${t().detectedStack}</h3>
        <div class="gcg-pill-row">${[...item.stack, ...item.languages].slice(0, 12).map((name) => `<span class="gcg-pill">${escapeHtml(name)}</span>`).join("") || `<span class="gcg-pill">${t().unknown}</span>`}</div>
      </div>
      <div class="gcg-card">
        <h3>${t().whoFor}</h3>
        <ul>
          <li>${state.settings.language === "en" ? "People who want to run or learn from this repository." : "想把这个项目跑起来或学习源码的人。"}</li>
          <li>${state.settings.language === "en" ? "Developers preparing to contribute a small change." : "准备尝试提交小改动的开发者。"}</li>
          <li>${state.settings.language === "en" ? "Beginners learning how real GitHub projects are organized." : "想学习真实 GitHub 项目结构的新手。"}</li>
        </ul>
      </div>
      <div class="gcg-card">
        <h3>${t().bestFiles}</h3>
        <ol>${item.readingPath.map((file) => `<li><a href="${escapeHtml(file.htmlUrl)}">${escapeHtml(file.path)}</a></li>`).join("") || `<li>${t().exploreRoot}</li>`}</ol>
      </div>
      <div class="gcg-card">
        <h3>${t().quality}</h3>
        <div class="gcg-pill-row">${item.quality.map((signal) => `<span class="gcg-pill">${escapeHtml(signal.label)}: ${escapeHtml(t().qualityValues[signal.value] || signal.value)}</span>`).join("")}</div>
      </div>
      <div class="gcg-actions">
        <button class="gcg-action gcg-primary" data-body-action="copy">${t().copy}</button>
        <button class="gcg-action" data-body-action="download">${t().export}</button>
      </div>
    `;
  }

  function firstReadmeLine(readme) {
    return readme.split("\n").map((line) => line.replace(/^#+\s*/, "").trim()).find((line) => line.length > 24) || "";
  }

  function renderArchitecture(item) {
    const cloneUrl = `https://github.com/${item.repo.owner}/${item.repo.repo}.git`;
    const cloneCommand = `git clone ${cloneUrl}`;
    const cdCommand = `cd ${item.repo.repo}`;
    return `
      <div class="gcg-hero">
        <div class="gcg-kicker">${t().downloadProject}</div>
        <h3>${t().downloadTitle}</h3>
        <p>${state.settings.language === "en" ? "Choose ZIP if you only want to look around. Choose Git clone if you want to run, edit, or contribute." : "只想看看代码，用 ZIP 最简单；想运行、修改或提交 PR，用 Git clone 更合适。"}</p>
      </div>
      <div class="gcg-card">
        <h3>${t().downloadZip}</h3>
        <ol>${t().zipSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
        <div class="gcg-actions gcg-actions-single">
          <button class="gcg-action" data-copy="${escapeHtml(`https://github.com/${item.repo.owner}/${item.repo.repo}/archive/refs/heads/${item.meta.default_branch || "main"}.zip`)}">${t().copyLink}</button>
        </div>
      </div>
      <div class="gcg-card">
        <h3>${t().downloadGit}</h3>
        <ol>${t().gitSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
        <code class="gcg-code">${escapeHtml(cloneCommand)}</code>
        <code class="gcg-code">${escapeHtml(cdCommand)}</code>
        <div class="gcg-actions">
          <button class="gcg-action gcg-primary" data-copy="${escapeHtml(cloneCommand)}">${t().copyCommand}</button>
          <button class="gcg-action" data-copy="${escapeHtml(cdCommand)}">${t().copyCommand}: cd</button>
        </div>
      </div>
      <div class="gcg-card">
        <h3>GitHub</h3>
        <ul>
          <li>${t().termRepo}</li>
          <li>${t().termClone}</li>
          <li>${t().termFork}</li>
        </ul>
      </div>
    `;
  }

  function renderRunbook(item) {
    return `
      <div class="gcg-hero">
        <div class="gcg-kicker">${t().runProject}</div>
        <h3>${t().detectedType}: ${escapeHtml(item.projectType)}</h3>
        <p>${state.settings.language === "en" ? "Run these commands in the project folder after downloading it." : "下载项目后，在项目文件夹里运行下面的命令。"}</p>
      </div>
      <div class="gcg-card">
        <h3>${t().prerequisites}</h3>
        <div class="gcg-pill-row">${item.prerequisites.map((tool) => `<span class="gcg-pill">${escapeHtml(tool)}</span>`).join("")}</div>
      </div>
      <div class="gcg-card">
        <h3>${t().setupFlow}</h3>
        <ol>${t().setupSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
      </div>
      <div class="gcg-card">
        <h3>${t().commands}</h3>
        ${item.commands.length ? item.commands.map((cmd) => `
          <div class="gcg-command">
            <code class="gcg-code">${escapeHtml(cmd.command)}</code>
            <p><strong>${t().commandMeaning}:</strong> ${escapeHtml(cmd.hint)}</p>
            <button class="gcg-action" data-copy="${escapeHtml(cmd.command)}">${t().copyCommand}</button>
          </div>
        `).join("") : `<p>${t().noRunCommandsBeginner}</p>`}
      </div>
    `;
  }

  function renderRisks(item) {
    return `
      <div class="gcg-hero">
        <div class="gcg-kicker">${t().readCode}</div>
        <h3>${t().readingMap}</h3>
        <p>${state.settings.language === "en" ? "Follow this path before jumping into random files." : "不要随机点文件，按这个顺序读更容易建立全局感。"}</p>
      </div>
      <div class="gcg-card">
        <h3>${t().bestFiles}</h3>
        <ol>${item.readingPath.map((file) => `<li><a href="${escapeHtml(file.htmlUrl)}">${escapeHtml(file.path)}</a></li>`).join("") || `<li>${t().exploreRoot}</li>`}</ol>
      </div>
      <div class="gcg-card">
        <h3>${t().boundaries}</h3>
        <ul>${item.architecture.notes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
      </div>
      ${item.roles.map((role) => `
        <div class="gcg-card">
          <h3>${escapeHtml(t().roles[role.label] || role.label)}</h3>
          <ul>${role.items.map((file) => `<li><a href="${escapeHtml(file.htmlUrl)}">${escapeHtml(file.path)}</a></li>`).join("")}</ul>
        </div>
      `).join("")}
      <div class="gcg-card">
        <h3>${t().onboardingRisks}</h3>
        <ul>${item.risks.map((risk) => `<li>${escapeHtml(risk)}</li>`).join("")}</ul>
      </div>
      <div class="gcg-card">
        <h3>${t().firstPr}</h3>
        <p>${t().firstPrText}</p>
      </div>
      <div class="gcg-card">
        <h3>${t().checklist}</h3>
        <ul>${t().reviewItems.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>
      <div class="gcg-card">
        <h3>${t().githubTerms}</h3>
        <ul>
          <li>${t().termRepo}</li>
          <li>${t().termClone}</li>
          <li>${t().termFork}</li>
          <li>${t().termPr}</li>
        </ul>
      </div>
    `;
  }

  function renderAi() {
    const usage = state.aiGuide?.usage
      ? `<p>${t().aiUsage}: input ${state.aiGuide.usage.prompt_tokens || 0}, output ${state.aiGuide.usage.completion_tokens || 0}, total ${state.aiGuide.usage.total_tokens || 0}</p>`
      : "";
    const nav = state.aiGuide?.content ? parseAiNavigation(state.aiGuide.content) : null;
    return `
      <div class="gcg-card">
        <h3>${t().aiTitle}</h3>
        <p>${t().aiIntro}</p>
      </div>
      <div class="gcg-actions">
        <button class="gcg-action gcg-primary" data-body-action="ai">${state.aiLoading ? t().aiLoading : t().aiButton}</button>
        <button class="gcg-action" data-body-action="settings">${t().settingsButton}</button>
      </div>
      ${state.aiGuide?.content ? `
        <div class="gcg-hero">
          <div class="gcg-kicker">${t().aiResult}</div>
          <h3>${t().aiNextSteps}</h3>
          <p>${escapeHtml(state.aiGuide.provider || "AI")} / ${escapeHtml(state.aiGuide.model || "")}</p>
          ${usage}
        </div>
        ${renderAiActionCards(nav)}
        ${renderAiCommands(nav)}
        ${renderLocalRunner(nav)}
        <details class="gcg-ai-details">
          <summary>${t().aiFullText}</summary>
          <div class="gcg-ai-markdown">${renderMarkdownish(state.aiGuide.content)}</div>
        </details>
      ` : ""}
    `;
  }

  function parseAiNavigation(text) {
    const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const commands = extractCommands(text);
    return {
      download: findRelevantLines(lines, ["下载", "download", "zip", "clone", "克隆"]),
      run: findRelevantLines(lines, ["运行", "run", "install", "start", "dev", "启动", "依赖"]),
      read: findRelevantLines(lines, ["阅读", "read", "README", "入口", "src", "文件", "目录"]),
      debug: findRelevantLines(lines, ["报错", "错误", "失败", "debug", "坑", "排查", "issue"]),
      commands
    };
  }

  function findRelevantLines(lines, keywords) {
    return lines
      .filter((line) => keywords.some((key) => line.toLowerCase().includes(key.toLowerCase())))
      .map((line) => line.replace(/^[-*#\d.\s]+/, "").trim())
      .filter((line) => line.length > 8 && line.length < 180)
      .slice(0, 4);
  }

  function extractCommands(text) {
    const commands = [];
    const codeBlockPattern = /```(?:bash|shell|sh|powershell|text)?\s*([\s\S]*?)```/gi;
    let match;
    while ((match = codeBlockPattern.exec(text))) {
      match[1].split(/\r?\n/).forEach((line) => pushCommand(commands, line));
    }
    text.split(/\r?\n/).forEach((line) => pushCommand(commands, line));
    return unique(commands).slice(0, 10);
  }

  function pushCommand(commands, rawLine) {
    const line = rawLine.replace(/^[$>]\s*/, "").trim();
    if (!line || line.startsWith("#")) return;
    const looksLikeCommand = /^(git clone|cd |npm |pnpm |yarn |bun |python |py |pip |uv |cargo |go |docker |make |npx |npm run|pnpm run|yarn run)/i.test(line);
    if (looksLikeCommand && line.length < 160) commands.push(line);
  }

  function renderAiActionCards(nav) {
    const groups = [
      { title: t().aiDownloadHelp, items: nav.download, tab: "architecture" },
      { title: t().aiRunHelp, items: nav.run, tab: "runbook" },
      { title: t().aiReadHelp, items: nav.read, tab: "risks" },
      { title: t().aiDebugHelp, items: nav.debug, tab: "risks" }
    ];
    return `
      <div class="gcg-ai-grid">
        ${groups.map((group) => `
          <article class="gcg-ai-card">
            <h3>${group.title}</h3>
            <ul>${(group.items.length ? group.items : [fallbackAiLine(group.title)]).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            <button class="gcg-action" data-switch-tab="${group.tab}">${group.title}</button>
          </article>
        `).join("")}
      </div>
    `;
  }

  function fallbackAiLine(title) {
    if (state.settings.language === "en") return `Open the ${title} tab for the offline guide.`;
    return `可以先打开「${title}」对应的离线向导。`;
  }

  function renderAiCommands(nav) {
    return `
      <div class="gcg-card">
        <h3>${t().aiCommands}</h3>
        ${nav.commands.length ? nav.commands.map((command) => `
          <div class="gcg-command">
            <code class="gcg-code">${escapeHtml(command)}</code>
            <button class="gcg-action" data-copy="${escapeHtml(command)}">${t().copyCommand}</button>
          </div>
        `).join("") : `<p>${t().noCommandsExtracted}</p>`}
      </div>
    `;
  }

  function runnerPlan(nav) {
    const repo = state.analysis.repo;
    const clone = `git clone https://github.com/${repo.owner}/${repo.repo}.git`;
    const cd = `cd ${repo.repo}`;
    const commands = [clone, cd];
    nav.commands.forEach((command) => {
      if (!commands.includes(command) && !command.toLowerCase().startsWith("git clone ") && !command.toLowerCase().startsWith("cd ")) {
        commands.push(command);
      }
    });
    return commands.slice(0, 8);
  }

  function renderLocalRunner(nav) {
    const commands = runnerPlan(nav);
    return `
      <div class="gcg-card">
        <h3>${t().localRunner}</h3>
        <p>${t().localRunnerIntro}</p>
        <div class="gcg-run-plan">
          ${commands.map((command) => `<code class="gcg-code">${escapeHtml(command)}</code>`).join("")}
        </div>
        <div class="gcg-actions">
          <button class="gcg-action" data-body-action="download-bat">${t().downloadBat}</button>
          <button class="gcg-action gcg-primary" data-body-action="run-local">${t().sendRunner}</button>
        </div>
        ${state.runnerStatus ? `<p class="gcg-runner-status">${escapeHtml(state.runnerStatus)}</p>` : ""}
        ${state.runnerTask?.logs?.length ? `
          <details class="gcg-ai-details" open>
            <summary>${t().runnerLogs}</summary>
            <pre class="gcg-runner-log">${escapeHtml(state.runnerTask.logs.join("\n"))}</pre>
          </details>
        ` : ""}
      </div>
    `;
  }

  function batScript() {
    const nav = parseAiNavigation(state.aiGuide?.content || "");
    const commands = runnerPlan(nav);
    return [
      "@echo off",
      "setlocal",
      "echo GitHub Code Guide generated run script",
      "echo Please review this script before running.",
      "echo.",
      ...commands,
      "echo.",
      "echo Done. If a dev server started, keep this window open.",
      "pause"
    ].join("\r\n");
  }

  function downloadBatScript() {
    const blob = new Blob([batScript()], { type: "application/x-bat" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${state.analysis.repo.owner}-${state.analysis.repo.repo}-run.bat`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function runWithLocalRunner() {
    if (!state.aiGuide?.content) return;
    state.runnerStatus = t().runnerChecking;
    render();
    const nav = parseAiNavigation(state.aiGuide.content);
    const commands = runnerPlan(nav);
    try {
      const health = await fetch("http://127.0.0.1:8765/health");
      if (!health.ok) throw new Error("health failed");
      const response = await fetch("http://127.0.0.1:8765/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repoName: state.analysis.repo.repo,
          commands
        })
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error || "run failed");
      state.runnerStatus = t().runnerStarted;
      state.runnerTask = { id: data.id, logs: [] };
      pollRunner(data.id);
    } catch (error) {
      state.runnerStatus = t().runnerNotReady;
      render();
    }
  }

  async function pollRunner(taskId) {
    try {
      const response = await fetch(`http://127.0.0.1:8765/api/tasks/${taskId}`);
      const data = await response.json();
      if (data.ok) {
        state.runnerTask = data;
        state.runnerStatus = `${data.status}${data.projectDir ? ` · ${data.projectDir}` : ""}`;
        render();
        if (data.status === "running") setTimeout(() => pollRunner(taskId), 1500);
      }
    } catch {
      state.runnerStatus = t().runnerNotReady;
      render();
    }
  }

  function renderMarkdownish(text) {
    const html = [];
    let inCode = false;
    let codeLines = [];
    text.split(/\r?\n/).forEach((line) => {
      if (line.trim().startsWith("```")) {
        if (inCode) {
          html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
          codeLines = [];
          inCode = false;
        } else {
          inCode = true;
        }
        return;
      }
      if (inCode) {
        codeLines.push(line);
        return;
      }
      if (/^#{1,3}\s+/.test(line)) {
        const level = Math.min(3, line.match(/^#+/)[0].length);
        html.push(`<h${level + 2}>${escapeHtml(line.replace(/^#+\s*/, ""))}</h${level + 2}>`);
      } else if (/^\s*[-*]\s+/.test(line)) {
        html.push(`<p class="gcg-ai-bullet">${escapeHtml(line.replace(/^\s*[-*]\s+/, ""))}</p>`);
      } else if (/^\s*\d+\.\s+/.test(line)) {
        html.push(`<p class="gcg-ai-bullet">${escapeHtml(line.replace(/^\s*\d+\.\s+/, ""))}</p>`);
      } else if (line.trim()) {
        html.push(`<p>${escapeHtml(line)}</p>`);
      }
    });
    if (codeLines.length) html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
    return html.join("");
  }

  function aiPayload(item) {
    return {
      repository: `${item.repo.owner}/${item.repo.repo}`,
      description: item.meta.description || "",
      stars: item.meta.stargazers_count,
      forks: item.meta.forks_count,
      openIssues: item.meta.open_issues_count,
      languages: item.languages,
      detectedStack: item.stack,
      rootFiles: item.files.slice(0, 80).map((file) => ({ path: file.path, type: file.type })),
      readingPath: item.readingPath.map((file) => file.path),
      inferredCommands: item.commands,
      architectureNotes: item.architecture.notes,
      offlineRisks: item.risks,
      readmeExcerpt: item.readme.slice(0, 6000)
    };
  }

  async function runAiGuide() {
    if (!state.analysis || state.aiLoading) return;
    state.aiLoading = true;
    render();
    try {
      const response = await chrome.runtime.sendMessage({
        type: "GCG_AI_ANALYZE",
        payload: aiPayload(state.analysis)
      });
      if (!response?.ok) throw new Error(response?.error || t().aiMissing);
      state.aiGuide = response.result;
    } catch (error) {
      state.aiGuide = { content: `${t().failed}: ${error.message}`, usage: null };
    } finally {
      state.aiLoading = false;
      render();
    }
  }

  function markdownGuide(item) {
    if (state.settings.language === "en") {
      return `# ${item.repo.owner}/${item.repo.repo} Code Guide

${item.meta.description || t().noDesc}

## Snapshot
- Stars: ${formatNumber(item.meta.stargazers_count)}
- Forks: ${formatNumber(item.meta.forks_count)}
- Open issues: ${formatNumber(item.meta.open_issues_count)}

## Detected Stack
${[...item.stack, ...item.languages].map((name) => `- ${name}`).join("\n") || "- Unknown"}

## Architecture
${item.architecture.summary}

${item.architecture.notes.map((note) => `- ${note}`).join("\n")}

## Best First Files
${item.readingPath.map((file) => `- ${file.path}`).join("\n") || "- Explore the root folders first."}

## Commands
${item.commands.map((cmd) => `\`\`\`bash\n${cmd.command}\n# ${cmd.hint}\n\`\`\``).join("\n\n") || "No obvious commands detected."}

## Risks
${item.risks.map((risk) => `- ${risk}`).join("\n")}
`;
    }

    return `# ${item.repo.owner}/${item.repo.repo} ${t().guideTitle}

${item.meta.description || t().noDesc}

## ${t().snapshot}
- ${t().stars}: ${formatNumber(item.meta.stargazers_count)}
- ${t().forks}: ${formatNumber(item.meta.forks_count)}
- ${t().issues}: ${formatNumber(item.meta.open_issues_count)}

## ${t().detectedStack}
${[...item.stack, ...item.languages].map((name) => `- ${name}`).join("\n") || `- ${t().unknown}`}

## ${t().archRead}
${item.architecture.summary}

${item.architecture.notes.map((note) => `- ${note}`).join("\n")}

## ${t().bestFiles}
${item.readingPath.map((file) => `- ${file.path}`).join("\n") || `- ${t().exploreRoot}`}

## ${t().commands}
${item.commands.map((cmd) => `\`\`\`bash\n${cmd.command}\n# ${cmd.hint}\n\`\`\``).join("\n\n") || t().noCommands}

## ${t().onboardingRisks}
${item.risks.map((risk) => `- ${risk}`).join("\n")}
`;
  }
  function bindBodyActions() {
    state.body.querySelectorAll("[data-switch-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.currentTab = button.dataset.switchTab;
        state.root.querySelectorAll(".gcg-tab").forEach((tab) => tab.classList.toggle("gcg-active", tab.dataset.tab === state.currentTab));
        render();
      });
    });
    state.body.querySelectorAll("[data-copy]").forEach((button) => {
      button.addEventListener("click", async () => {
        await navigator.clipboard.writeText(button.dataset.copy);
        const oldText = button.textContent;
        button.textContent = state.settings.language === "en" ? "Copied" : "已复制";
        setTimeout(() => {
          button.textContent = oldText;
        }, 1100);
      });
    });
    state.body.querySelector('[data-body-action="copy"]')?.addEventListener("click", async () => {
      await navigator.clipboard.writeText(markdownGuide(state.analysis));
    });
    state.body.querySelector('[data-body-action="download"]')?.addEventListener("click", () => {
      const blob = new Blob([markdownGuide(state.analysis)], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${state.analysis.repo.owner}-${state.analysis.repo.repo}-guide.md`;
      link.click();
      URL.revokeObjectURL(url);
    });
    state.body.querySelector('[data-body-action="ai"]')?.addEventListener("click", runAiGuide);
    state.body.querySelector('[data-body-action="settings"]')?.addEventListener("click", () => {
      chrome.runtime.openOptionsPage();
    });
    state.body.querySelector('[data-body-action="download-bat"]')?.addEventListener("click", downloadBatScript);
    state.body.querySelector('[data-body-action="run-local"]')?.addEventListener("click", runWithLocalRunner);
  }

  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "GCG_SHOW_PANEL") showPanel();
    if (message.type === "GCG_TOGGLE_PANEL") {
      ensureUi();
      state.panel.classList.contains("gcg-hidden") ? showPanel() : hidePanel();
    }
    if (message.type === "GCG_REFRESH") {
      showPanel();
      loadGuide(true);
    }
  });

  async function boot() {
    await getSettings();
    ensureUi();
    if (state.settings.autoOpen && repoFromUrl()) showPanel();
  }

  boot();
})();

