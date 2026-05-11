const DEFAULT_PROVIDERS = [
  {
    id: "deepseek",
    name: "DeepSeek",
    baseUrl: "https://api.deepseek.com",
    apiKey: "",
    models: ["deepseek-v4-flash", "deepseek-v4-pro"],
    model: "deepseek-v4-flash",
    thinking: "disabled"
  }
];

chrome.runtime.onInstalled.addListener(async () => {
  const current = await chrome.storage.sync.get({
    autoOpen: false,
    compactMode: false,
    githubToken: "",
    language: "zh-CN",
    deepseekApiKey: "",
    deepseekModel: "deepseek-v4-flash",
    deepseekThinking: "disabled",
    aiProviders: DEFAULT_PROVIDERS,
    activeProviderId: "deepseek"
  });

  if (!Array.isArray(current.aiProviders) || !current.aiProviders.length) {
    current.aiProviders = DEFAULT_PROVIDERS;
    current.activeProviderId = "deepseek";
  }

  if (current.deepseekApiKey) {
    current.aiProviders = current.aiProviders.map((provider) => (
      provider.id === "deepseek"
        ? {
          ...provider,
          apiKey: current.deepseekApiKey,
          model: current.deepseekModel || provider.model,
          thinking: current.deepseekThinking || provider.thinking
        }
        : provider
    ));
  }

  await chrome.storage.sync.set(current);
});

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id || !tab.url || !tab.url.startsWith("https://github.com/")) return;
  chrome.tabs.sendMessage(tab.id, { type: "GCG_TOGGLE_PANEL" }).catch(() => {});
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GCG_AI_ANALYZE") {
    runAiGuide(message.payload)
      .then((result) => sendResponse({ ok: true, result }))
      .catch((error) => sendResponse({ ok: false, error: error.message || "AI request failed" }));
    return true;
  }

  if (message.type !== "GCG_GET_ACTIVE_TAB") return false;

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    sendResponse({
      url: tab?.url || "",
      title: tab?.title || "",
      isGitHub: Boolean(tab?.url?.startsWith("https://github.com/"))
    });
  });
  return true;
});

async function runAiGuide(payload) {
  const settings = await chrome.storage.sync.get({
    language: "zh-CN",
    aiProviders: DEFAULT_PROVIDERS,
    activeProviderId: "deepseek"
  });

  const providers = Array.isArray(settings.aiProviders) && settings.aiProviders.length
    ? settings.aiProviders
    : DEFAULT_PROVIDERS;
  const provider = providers.find((item) => item.id === settings.activeProviderId) || providers[0];
  const zh = settings.language !== "en";

  if (!provider?.apiKey) {
    throw new Error(zh ? "还没有配置当前模型服务的 API Key。" : "The selected provider API key is not configured.");
  }

  const endpoint = normalizeChatEndpoint(provider.baseUrl);
  const messages = buildGuideMessages(payload, zh);
  const body = {
    model: provider.model,
    messages,
    temperature: 0.2,
    max_tokens: 3200
  };

  if (provider.thinking && provider.thinking !== "disabled") {
    body.thinking = { type: provider.thinking };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${provider.apiKey}`
    },
    body: JSON.stringify(body)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errorMessage = data?.error?.message || data?.message || `${provider.name || "AI"} API ${response.status}`;
    throw new Error(errorMessage);
  }

  return {
    content: data?.choices?.[0]?.message?.content || "",
    provider: provider.name || provider.id,
    model: data?.model || provider.model,
    usage: data?.usage || null
  };
}

function normalizeChatEndpoint(baseUrl = "") {
  const clean = baseUrl.trim().replace(/\/+$/, "");
  if (!clean) return "https://api.deepseek.com/chat/completions";
  if (clean.endsWith("/chat/completions")) return clean;
  if (clean.endsWith("/v1")) return `${clean}/chat/completions`;
  return `${clean}/chat/completions`;
}

function buildGuideMessages(payload, zh) {
  const system = zh
    ? [
      "你是一个面向 GitHub 新手的项目导航助手。",
      "你的任务不是写泛泛的项目总结，而是把仓库变成可执行的新手路线图。",
      "不要编造未提供的文件内容；不确定时明确写“不确定”。",
      "输出 Markdown，结构清晰，使用短段落、步骤列表和命令块。",
      "优先解释：这个项目是什么、怎么下载、怎么运行、先读哪些文件、遇到问题怎么办。"
    ].join("\n")
    : [
      "You are a beginner-friendly GitHub project navigator.",
      "Do not write a generic repository summary. Turn the repository into an actionable onboarding guide.",
      "Do not invent file contents; say when uncertain.",
      "Output Markdown with clear sections, short paragraphs, step lists, and command blocks.",
      "Prioritize: what this is, how to download it, how to run it, what to read first, and how to debug common issues."
    ].join("\n");

  const requested = zh
    ? [
      "请严格按以下分类输出：",
      "1. 一句话说明这个项目",
      "2. 新手应该先知道什么",
      "3. 如何下载到自己的电脑",
      "4. 如何运行起来",
      "5. 推荐阅读路线图",
      "6. 关键目录/文件说明",
      "7. 常见坑和排查顺序",
      "8. 如果想贡献代码，第一个适合做什么",
      "9. 给新手的下一步提问建议",
      "",
      "要求：",
      "- 下载部分要同时包含 ZIP 和 git clone 两种方式。",
      "- 运行部分要给出命令，并解释每条命令做什么。",
      "- 阅读路线要从 README/配置/入口/核心目录/测试逐步推进。",
      "- 如果无法确定运行命令，要写明原因和应该查看哪个文件。"
    ].join("\n")
    : [
      "Use exactly these sections:",
      "1. One-sentence project explanation",
      "2. What beginners should know first",
      "3. How to download it",
      "4. How to run it",
      "5. Recommended reading roadmap",
      "6. Key files and folders",
      "7. Common pitfalls and debug order",
      "8. Good first contribution",
      "9. Good next questions for beginners",
      "",
      "Requirements:",
      "- Download section must include both ZIP and git clone.",
      "- Run section must include commands and explain each command.",
      "- Reading path should move from README/config/entry point/core folders/tests.",
      "- If run commands are uncertain, say why and which file to inspect."
    ].join("\n");

  const user = `${requested}\n\nRepository summary:\n${JSON.stringify(payload, null, 2)}`;
  return [
    { role: "system", content: system },
    { role: "user", content: user }
  ];
}
