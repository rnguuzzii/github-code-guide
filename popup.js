const statusEl = document.getElementById("status");
const repoNameEl = document.getElementById("repoName");
const repoHintEl = document.getElementById("repoHint");
const openPanelButton = document.getElementById("openPanel");
const refreshPanelButton = document.getElementById("refreshPanel");
const optionsButton = document.getElementById("options");

const i18n = {
  "zh-CN": {
    checking: "正在检查当前页面...",
    notRepo: "当前不是 GitHub 仓库",
    noRepo: "未识别到仓库",
    noRepoHint: "打开 GitHub 仓库页面后即可生成导读。",
    ready: "已就绪",
    hint: "在仓库页面右侧生成代码导读。",
    open: "打开导读",
    refresh: "刷新",
    settings: "设置",
    title: "代码导读"
  },
  en: {
    checking: "Checking current tab...",
    notRepo: "Not on a GitHub repository",
    noRepo: "No repository detected",
    noRepoHint: "Open a GitHub repository page to generate a guide.",
    ready: "Ready",
    hint: "Generate a guided overview directly on the repository page.",
    open: "Open Guide",
    refresh: "Refresh",
    settings: "Settings",
    title: "Code Guide"
  }
};

let t = i18n["zh-CN"];

function parseRepo(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "github.com") return null;
    const [owner, repo] = parsed.pathname.split("/").filter(Boolean);
    if (!owner || !repo) return null;
    if (["features", "topics", "marketplace", "settings", "notifications"].includes(owner)) return null;
    return { owner, repo: repo.replace(/\.git$/, "") };
  } catch {
    return null;
  }
}

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function sendToActive(message) {
  const tab = await activeTab();
  if (!tab?.id) return;
  await chrome.tabs.sendMessage(tab.id, message);
}

async function init() {
  const settings = await chrome.storage.sync.get({ language: "zh-CN" });
  t = i18n[settings.language] || i18n["zh-CN"];
  document.documentElement.lang = settings.language === "en" ? "en" : "zh-CN";
  document.getElementById("popupTitle").textContent = t.title;
  openPanelButton.textContent = t.open;
  refreshPanelButton.textContent = t.refresh;
  optionsButton.textContent = t.settings;
  statusEl.textContent = t.checking;

  const tab = await activeTab();
  const repo = parseRepo(tab?.url || "");

  if (!repo) {
    statusEl.textContent = t.notRepo;
    repoNameEl.textContent = t.noRepo;
    repoHintEl.textContent = t.noRepoHint;
    openPanelButton.disabled = true;
    refreshPanelButton.disabled = true;
    return;
  }

  statusEl.textContent = t.ready;
  repoNameEl.textContent = `${repo.owner}/${repo.repo}`;
  repoHintEl.textContent = t.hint;
}

openPanelButton.addEventListener("click", async () => {
  await sendToActive({ type: "GCG_SHOW_PANEL" });
  window.close();
});

refreshPanelButton.addEventListener("click", async () => {
  await sendToActive({ type: "GCG_REFRESH" });
  window.close();
});

optionsButton.addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

init();
