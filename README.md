# GitHub 代码导读

面向新手的 GitHub 项目上手插件。打开一个仓库后，它会告诉你这个项目大概是做什么的、怎么下载到电脑、怎么运行、应该先读哪些文件。

## 核心体验

- `开始`：用新手能懂的话解释项目，并给出下载、运行、读代码三个入口。
- `下载`：提供 ZIP 下载方式和 Git clone 方式，支持一键复制命令。
- `运行`：根据仓库文件推断项目类型、需要安装的工具和可能的启动命令。
- `读代码`：生成阅读路线图、关键目录解释、上手风险和 Review 检查清单。
- `AI`：可选接入 DeepSeek、OpenAI-compatible 网关或本地模型代理，生成更深入的新手导航导读。
- `本地运行助手`：AI 生成运行计划后，可以下载 `.bat` 脚本，或发送给 Python 本地助手一键下载并运行。

## 本地安装

1. 打开 Chrome 或 Edge。
2. 进入：

```text
chrome://extensions
```

或：

```text
edge://extensions
```

3. 开启“开发者模式”。
4. 点击“加载已解压的扩展程序”。
5. 选择这个文件夹：

```text
D:\codex git\github-code-guide-extension
```

6. 打开任意 GitHub 仓库，例如：

```text
https://github.com/microsoft/vscode
```

7. 点击页面右下角的“代码导读”按钮。

## AI 模型服务

不填 API Key 时，插件仍然可以用离线规则模式完成基础导读。

如果要启用 AI 深度导读：

1. 打开扩展设置页。
2. 在“AI 模型服务”里新增或编辑服务。
3. 填写：
   - 服务名称，例如 `DeepSeek`、`OpenAI`、`Local LLM`
   - Base URL，例如 `https://api.deepseek.com` 或 OpenAI-compatible 网关地址
   - API Key
   - 模型列表，例如 `deepseek-v4-flash, deepseek-v4-pro`
   - 当前模型
4. 勾选“用于分析”的服务。
5. 保存设置。
6. 打开 GitHub 仓库。
7. 进入右侧面板的 `AI` 标签。
8. 点击“生成 AI 导读”。

AI 请求会发送仓库摘要、根目录文件列表、README 摘要和离线分析结果给你选择的模型服务。不会发送你的本地文件。

默认内置 DeepSeek 配置：

```text
Base URL: https://api.deepseek.com
Models: deepseek-v4-flash, deepseek-v4-pro
```

也可以添加任何 OpenAI-compatible 接口，例如自建网关或本地模型代理。

## 本地运行助手

浏览器插件本身不能直接操作你的电脑终端，所以“一键下载并运行”需要启动本地助手。

使用方式：

1. 双击：

```text
D:\codex git\github-code-guide-extension\start-local-runner.bat
```

2. 保持黑色窗口打开。
3. 打开 GitHub 仓库。
4. 进入插件右侧面板的 `AI` 标签。
5. 先生成 AI 导读。
6. 检查“本地运行助手”里的运行计划。
7. 点击：
   - `下载 Windows 脚本`：生成 `.bat`，你可以自己检查后运行。
   - `发送到本地助手运行`：交给 Python 本地助手执行。

项目默认保存到：

```text
D:\codex git\github-runner-projects
```

安全限制：

- 本地助手只监听 `127.0.0.1:8765`。
- 只允许常见开发命令，例如 `git clone`、`npm install`、`npm run dev`、`pip install`、`cargo`、`go`。
- 会拦截危险命令，例如删除、管道、重定向、`curl`、`sudo`、编码 PowerShell 等。
- 运行前请先检查插件展示的命令。

## 文件结构

```text
github-code-guide-extension/
  manifest.json
  background.js
  content.js
  content.css
  popup.html
  popup.css
  popup.js
  options.html
  options.css
  options.js
  assets/icon.svg
```

## 说明

这是一个非官方 GitHub 辅助插件。默认离线模式不会调用 AI 服务；只有你主动填写 DeepSeek API Key 并点击 AI 生成功能时，才会请求 DeepSeek API。
