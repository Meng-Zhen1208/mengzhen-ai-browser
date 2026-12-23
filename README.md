<p align="center">
  <img src="./assets/mengzhen-logo.png" width="88" height="88" alt="MengZhen Browser Logo" />
</p>

<h1 align="center">梦真AI浏览器 (MengZhen Browser) — 官方 Local API & 自动化开发套件</h1>

<p align="center">
  <strong>C++ 双物理引擎防关联沙盒 · 开窗前 0.85 秒防断网裸奔自检 · 零知识加密云同步 · 双栈标准 Local API & MCP 智能体接入</strong>
</p>

<p align="center">
  <a href="https://www.mengzhen.net/browser">官方网站</a> •
  <a href="https://www.mengzhen.net/downloads">免费下载客户端</a> •
  <a href="./docs/local-api-reference.md">Local API 接口文档</a> •
  <a href="./docs/dual-stack-api-migration.md">双栈接口平滑接入指南</a> •
  <a href="./docs/mcp-ai-agent-guide.md">MCP 智能体接入指南</a> •
  <a href="./README_EN.md">English</a>
</p>

---

## 核心工程特性（直击多账号团队高频痛点）

**梦真AI浏览器** 是面向跨境电商多店铺运营、海外社媒团队与自动化技术工作室打造的安全沙盒多账号浏览器，专注于**纯净、稳定、防误操作与高性价比团队协同**：

### 1. 开窗前 0.85 秒断网硬拦截 + 代理查重预警（告别裸奔毁号）
- 每次启动环境前在本地毫秒级核验代理隧道连通性与出口时区/语言一致性；**代理一旦掉线或超时立即硬阻断启动**，杜绝页面裸奔暴露本机网络特征。
- 内置 **本地静默代理转发网关（零系统认证弹窗）**，原生支持带账密 `SOCKS5`（RFC 1928/1929 远程 DNS 解析防泄露）、`HTTP`、`HTTPS` 独立代理，自由适配任意第三方代理服务商，支持企业 IP 池重复绑定智能预警。

### 2. 本机主密码零知识加密云同步 + 历史快照一键回滚（告别丢 Cookie 与云端泄密焦虑）
- 支持启用 **本机主密码端到端加密（Zero-Knowledge E2EE，`PBKDF2 + AES-256-GCM`）**，派生密钥全程不出本机，云端服务器仅存储密文快照。
- 运行期间自动提取落盘最新会话状态，配备**多设备并发运行互斥锁**与**云同步历史快照回滚上一版**机制，彻底规避异地双开覆盖与同步异常丢登录态。

### 3. 自带磁盘管家与纯净多开体验（告别 C 盘爆满、弹窗广告与切错窗口）
- **0 营销弹窗广告**：纯净办公工作台，无任何充值或推广弹窗打扰。
- **一键无损迁移非系统盘**：支持一键将环境沙盒目录从 C 盘无损迁至 D/E 盘，并支持**保留登录 Cookie 专清图片视频冗余缓存**。
- **Windows 任务栏一窗一彩色大编号图标**：底层分配独立应用标识，按业务平台生成高辨识度配色与大字号序号图标，同时开数十个窗口在任务栏独立排列一眼分清。

### 4. C++ 双物理引擎底座 + 团队子账号防泄密锁
- 深入 **多世代 Chromium + Firefox (Camoufox) C++ 编译底层** 隔离硬件与渲染特征，持续同步官方主线最新稳定版本，同时支持**存量老店铺永久锁定原代内核**（升级前自动保留本地双备份可一键回退）。
- 套餐自带充足员工子账号配额，支持按分组或单环境精细授权，并可从内核层对员工**隐藏账密、禁止导出明文 Cookie、禁用 F12 开发者工具**。

### 5. 原生兼容行业双栈 Local API 协议 & MCP 多窗口控制
- 本地守护服务默认监听 `http://127.0.0.1:54388`，同时原生支持以下两套主流标准协议，存量自动化脚本仅需修改本地端口号即可无缝运行：
  - **协议栈 A（GET 规范）**：`GET /api/v1/browser/start`、`GET /api/v1/browser/stop`、`GET /api/v1/browser/active`
  - **协议栈 B（POST 规范）**：`POST /api/v1/browser/open`、`POST /api/v1/browser/close`
- 一键拉起独立沙盒窗口并返回标准 **CDP WebSocket (`wsEndpoint`)** 与调试端口，无缝对接 **Playwright / Puppeteer / Selenium** 及本地 **MCP（Model Context Protocol）** 客户端。

---

## 快速开始（3 分钟跑通 Playwright 自动化）

### 第一步：下载并登录客户端
1. 前往 [梦真AI浏览器官方下载中心](https://www.mengzhen.net/downloads) 下载并安装 Windows 64 位桌面客户端（注册即享 10 个永久免费独立隔离环境）。
2. 创建至少 1 个浏览器环境，记录其 **窗口序号**（如 `1`）或 **环境 ID**。
3. 在客户端 **「系统设置 → 本地 API 与安全」** 中查看本地端口（默认 `54388`）及 `LocalApiToken`（若启用了本地 API 安全鉴权锁）。

### 第二步：Node.js + Playwright 接管示例（`POST /api/v1/browser/open`）

完整代码见 [`examples/nodejs-playwright/open_and_automate.mjs`](./examples/nodejs-playwright/open_and_automate.mjs)：

```javascript
import { chromium } from 'playwright-core';

const LOCAL_API_BASE = process.env.MZ_LOCAL_API || 'http://127.0.0.1:54388';
const API_TOKEN = process.env.MZ_API_TOKEN || '';

async function run() {
  const res = await fetch(`${LOCAL_API_BASE}/api/v1/browser/open`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(API_TOKEN ? { 'X-Api-Key': API_TOKEN } : {}),
    },
    body: JSON.stringify({ id: process.env.MZ_PROFILE_ID || '你的环境ID' }),
  });

  const payload = await res.json();
  if (!payload.success) throw new Error(`启动环境失败: ${payload.msg}`);

  const browser = await chromium.connectOverCDP(payload.data.ws);
  const context = browser.contexts()[0];
  const page = context.pages()[0] || (await context.newPage());

  await page.goto('https://browserleaks.com/ip', { waitUntil: 'domcontentloaded' });
  console.log('当前窗口标题:', await page.title());

  await browser.close(); // 仅断开 CDP 控制连接，不强关窗口
}

run().catch(console.error);
```

### 第三步：Python + Playwright 接管示例（`GET /api/v1/browser/start`）

完整代码见 [`examples/python-playwright/get_start_api_demo.py`](./examples/python-playwright/get_start_api_demo.py)：

```python
import os
import requests
from playwright.sync_api import sync_playwright

BASE_URL = os.getenv("MZ_LOCAL_API", "http://127.0.0.1:54388")
HEADERS = {"X-Api-Key": os.getenv("MZ_API_TOKEN", "")}

resp = requests.get(
    f"{BASE_URL}/api/v1/browser/start",
    params={"serial_number": "1"},
    headers=HEADERS,
    timeout=30,
).json()

assert resp["code"] == 0, f"启动失败: {resp}"
ws_endpoint = resp["data"]["ws"]["puppeteer"]

with sync_playwright() as p:
    browser = p.chromium.connect_over_cdp(ws_endpoint)
    page = browser.contexts[0].pages[0]
    page.goto("https://pixelscan.net")
    print("Connected Profile Title:", page.title())
```

---

## 仓库目录结构

| 目录 / 文件 | 说明 |
| :--- | :--- |
| [`docs/local-api-reference.md`](./docs/local-api-reference.md) | 本地 RPA Local API 双栈接口、参数、鉴权头与返回结构说明 |
| [`docs/dual-stack-api-migration.md`](./docs/dual-stack-api-migration.md) | 存量自动化脚本双栈协议平滑接入与 CSV/Excel 环境批量导入指南 |
| [`docs/mcp-ai-agent-guide.md`](./docs/mcp-ai-agent-guide.md) | MCP 协议接入指南：连接本机 AI 客户端静默并发辅助多窗口作业 |
| [`examples/nodejs-playwright/`](./examples/nodejs-playwright/) | Node.js + Playwright 单窗接管与多窗口并发自动化示例 |
| [`examples/python-playwright/`](./examples/python-playwright/) | Python + Playwright `GET /start` 与 `POST /open` 双协议示例 |

---

## 全球多语言官网入口 (Global Websites)

- 简体中文官网：[https://www.mengzhen.net/browser](https://www.mengzhen.net/browser)
- English Official Site：[https://www.mengzhen.net/en/browser](https://www.mengzhen.net/en/browser)
- Tiếng Việt：[https://www.mengzhen.net/vi/browser](https://www.mengzhen.net/vi/browser)
- Português (Brasil)：[https://www.mengzhen.net/pt/browser](https://www.mengzhen.net/pt/browser)
- Español：[https://www.mengzhen.net/es/browser](https://www.mengzhen.net/es/browser)
- Русский：[https://www.mengzhen.net/ru/browser](https://www.mengzhen.net/ru/browser)
- Bahasa Indonesia：[https://www.mengzhen.net/id/browser](https://www.mengzhen.net/id/browser)
- ไทย：[https://www.mengzhen.net/th/browser](https://www.mengzhen.net/th/browser)
- 客户端官方下载中心：[https://www.mengzhen.net/downloads](https://www.mengzhen.net/downloads)

---

## 许可证 (License)

本仓库中的 SDK 示例脚本与接口文档采用 [MIT License](./LICENSE) 开源授权。
