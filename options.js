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

const autoOpen = document.getElementById("autoOpen");
const compactMode = document.getElementById("compactMode");
const language = document.getElementById("language");
const githubToken = document.getElementById("githubToken");
const providerList = document.getElementById("providerList");
const addProviderButton = document.getElementById("addProvider");
const saveButton = document.getElementById("save");
const clearButton = document.getElementById("clear");
const message = document.getElementById("message");

let providers = [];
let activeProviderId = "deepseek";

function uid() {
  return `provider_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function load() {
  const settings = await chrome.storage.sync.get({
    autoOpen: false,
    compactMode: false,
    language: "zh-CN",
    githubToken: "",
    aiProviders: DEFAULT_PROVIDERS,
    activeProviderId: "deepseek"
  });

  autoOpen.checked = Boolean(settings.autoOpen);
  compactMode.checked = Boolean(settings.compactMode);
  language.value = settings.language || "zh-CN";
  githubToken.value = settings.githubToken || "";
  providers = Array.isArray(settings.aiProviders) && settings.aiProviders.length
    ? settings.aiProviders
    : cloneDefaults();
  activeProviderId = settings.activeProviderId || providers[0].id;
  renderProviders();
}

function renderProviders() {
  providerList.innerHTML = providers.map((provider) => {
    const modelsText = (provider.models || []).join(", ");
    return `
      <article class="provider-card" data-provider="${escapeHtml(provider.id)}">
        <div class="provider-head">
          <label class="radio-line">
            <input type="radio" name="activeProvider" value="${escapeHtml(provider.id)}" ${provider.id === activeProviderId ? "checked" : ""}>
            <span>用于分析</span>
          </label>
          <button type="button" data-remove="${escapeHtml(provider.id)}">删除</button>
        </div>
        <label>
          <strong>服务名称</strong>
          <input data-field="name" value="${escapeHtml(provider.name)}" placeholder="DeepSeek / OpenAI / Local">
        </label>
        <label>
          <strong>Base URL</strong>
          <input data-field="baseUrl" value="${escapeHtml(provider.baseUrl)}" placeholder="https://api.deepseek.com">
        </label>
        <label>
          <strong>API Key</strong>
          <input data-field="apiKey" type="password" value="${escapeHtml(provider.apiKey)}" placeholder="sk-...">
        </label>
        <label>
          <strong>模型列表</strong>
          <input data-field="models" value="${escapeHtml(modelsText)}" placeholder="model-a, model-b">
        </label>
        <label>
          <strong>当前模型</strong>
          <input data-field="model" value="${escapeHtml(provider.model)}" placeholder="deepseek-v4-flash">
        </label>
        <label>
          <strong>Thinking Mode</strong>
          <select data-field="thinking">
            <option value="disabled" ${provider.thinking !== "enabled" ? "selected" : ""}>关闭</option>
            <option value="enabled" ${provider.thinking === "enabled" ? "selected" : ""}>开启</option>
          </select>
        </label>
      </article>
    `;
  }).join("");
}

function readProvidersFromDom() {
  providers = [...providerList.querySelectorAll(".provider-card")].map((card) => {
    const get = (field) => card.querySelector(`[data-field="${field}"]`)?.value.trim() || "";
    const models = get("models").split(",").map((item) => item.trim()).filter(Boolean);
    const selectedModel = get("model") || models[0] || "";
    return {
      id: card.dataset.provider,
      name: get("name") || "Custom Provider",
      baseUrl: get("baseUrl"),
      apiKey: get("apiKey"),
      models,
      model: selectedModel,
      thinking: get("thinking") || "disabled"
    };
  });

  activeProviderId = providerList.querySelector('input[name="activeProvider"]:checked')?.value || providers[0]?.id || "";
}

async function save() {
  readProvidersFromDom();
  await chrome.storage.sync.set({
    autoOpen: autoOpen.checked,
    compactMode: compactMode.checked,
    language: language.value,
    githubToken: githubToken.value.trim(),
    aiProviders: providers,
    activeProviderId
  });
  message.textContent = language.value === "en" ? "Settings saved." : "设置已保存。";
  setTimeout(() => {
    message.textContent = "";
  }, 1800);
}

providerList.addEventListener("input", (event) => {
  if (event.target.dataset.field === "models") {
    message.textContent = language.value === "en" ? "Remember to set the current model field too." : "记得同步填写“当前模型”。";
  }
});

providerList.addEventListener("click", (event) => {
  const removeId = event.target.dataset.remove;
  if (!removeId) return;
  providers = providers.filter((provider) => provider.id !== removeId);
  if (!providers.length) providers = cloneDefaults();
  if (activeProviderId === removeId) activeProviderId = providers[0].id;
  renderProviders();
});

providerList.addEventListener("change", (event) => {
  if (event.target.name === "activeProvider") activeProviderId = event.target.value;
});

addProviderButton.addEventListener("click", () => {
  readProvidersFromDom();
  const id = uid();
  providers.push({
    id,
    name: "Custom Provider",
    baseUrl: "https://api.example.com/v1",
    apiKey: "",
    models: ["model-name"],
    model: "model-name",
    thinking: "disabled"
  });
  activeProviderId = id;
  renderProviders();
});

saveButton.addEventListener("click", save);

clearButton.addEventListener("click", async () => {
  githubToken.value = "";
  providers = providers.map((provider) => ({ ...provider, apiKey: "" }));
  renderProviders();
  await save();
});

load();

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_PROVIDERS));
}
