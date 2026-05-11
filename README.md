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

## 使用教程

### 1. 安装插件

如果你是从 GitHub 下载：

1. 点击仓库绿色 `Code` 按钮。
2. 选择 `Download ZIP`。
3. 解压 ZIP。
4. 打开 Chrome 或 Edge 的扩展管理页：

```text
chrome://extensions
```

或：

```text
edge://extensions
```

5. 打开“开发者模式”。
6. 点击“加载已解压的扩展程序”。
7. 选择解压后的项目文件夹。

### 2. 打开一个 GitHub 项目

例如：

```text
https://github.com/microsoft/vscode
```

页面右下角会出现：

```text
代码导读
```

点击它即可打开右侧面板。

### 3. 看懂一个项目

右侧面板有几个标签：

- `开始`：看这个项目是做什么的，以及下一步该干什么。
- `下载`：学习如何把项目下载到电脑。
- `运行`：查看项目类型、需要安装什么、可能的启动命令。
- `读代码`：按推荐顺序阅读 README、配置、入口文件、核心目录和测试。
- `AI`：使用你自己的模型 API 生成更详细的新手导航。

### 4. 使用 AI 导读

AI 功能不是必须的。不填 API Key 时，插件仍然可以使用离线规则导读。

如果要启用 AI：

1. 点击浏览器右上角扩展图标。
2. 打开插件设置页。
3. 在“AI 模型服务”里填写：
   - 服务名称
   - Base URL
   - API Key
   - 模型名
4. 保存设置。
5. 回到 GitHub 仓库页面。
6. 打开 `AI` 标签。
7. 点击“生成 AI 导读”。

默认 DeepSeek 配置：

```text
Base URL: https://api.deepseek.com
Models: deepseek-v4-flash, deepseek-v4-pro
```

### 5. 使用本地运行助手

如果你想让插件帮你尝试下载并运行项目，需要启动本地助手。

要求：

- Windows
- 已安装 Python

步骤：

1. 双击项目里的：

```text
start-local-runner.bat
```

2. 保持黑色命令行窗口打开。
3. 回到 GitHub 仓库页面。
4. 打开插件右侧面板。
5. 进入 `AI` 标签。
6. 先点击“生成 AI 导读”。
7. 检查“本地运行助手”里的命令计划。
8. 选择：
   - `下载 Windows 脚本`
   - 或 `发送到本地助手运行`

默认下载目录：

```text
D:\codex git\github-runner-projects
```

注意：不是所有 GitHub 项目都能一键运行。有些项目需要数据库、环境变量、账号密钥或特殊工具。

### 6. 常见问题

#### 看不到“代码导读”按钮

刷新 GitHub 页面。如果还没有，去扩展管理页点击“重新加载”。

#### AI 不能用

检查：

- API Key 是否填写
- Base URL 是否正确
- 当前网络是否能访问模型服务
- 是否选择了“用于分析”的模型服务

#### 本地助手未连接

先双击：

```text
start-local-runner.bat
```

并保持黑色窗口打开。

#### 项目运行失败

这很正常。很多开源项目不能直接一键运行。你可以：

- 查看运行日志
- 打开 README
- 检查是否需要 `.env`
- 检查是否需要数据库
- 检查 Node/Python/Go/Rust 版本
- 使用 AI 标签让模型解释错误日志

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
