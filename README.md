# 梦真AI浏览器 (MengZhen AI Browser) — 官方 Local API & MCP 自动化开发套件

<p align="center">
  <strong>Chromium 130–158 全世代 15 核 + Firefox Camoufox 异构双引擎（17 大 C++ 物理内核） · 原生 MCP 多窗口 AI 并发操控 · 零代码兼容 AdsPower & 比特 Local API</strong>
</p>

<p align="center">
  <a href="https://www.mengzhen.net/browser">官方网站</a> •
  <a href="https://www.mengzhen.net/downloads">免费下载客户端</a> •
  <a href="./docs/local-api-reference.md">Local API 接口文档</a> •
  <a href="./docs/migration-from-adspower-bitbrowser.md">AdsPower / 比特无缝平迁指南</a> •
  <a href="./docs/mcp-ai-agent-guide.md">MCP AI Agent 接入指南</a> •
  <a href="./README_EN.md">English</a>
</p>

---

## 为什么选择梦真AI指纹浏览器？

**梦真AI浏览器（MengZhen AI Security Sandbox Browser）** 是面向跨境电商多店铺矩阵、海外社媒运营（TikTok / WhatsApp / Facebook / Amazon / Shopee）与自动化技术工作室打造的新一代 **AI 防关联指纹浏览器**。

相比传统仅做“环境隔离”的指纹浏览器，梦真AI浏览器从底层重构了三大核心生产力：

### 1. 双引擎 17 大 C++ 物理内核矩阵（`Chromium 130–158` + `Camoufox 152/158`）
- **最新 `Chromium 158` 默认随包预装，跨 15 个世代（130 ~ 158）全覆盖**：内置 `130 / 132 / 134 / 136 / 138 / 140 / 142 / 144 / 146 / 148 / 150 / 152 / 154 / 156 / 158` 共 **15 个 v5 纯血零 JS 注入 C++ 物理内核**。新建环境默认采用最新 `Chromium 158`，存量老店铺跨平台迁入支持 **1:1 原代锁核**（保持原大版本与 BoringSSL TLS 握手特征零突变，避免升级触发二次验证），百窗大矩阵支持 **跨代物理混排** 打散内核集中度，并提供受管版本升级与本地备份回滚。
- **异构双物理底座（内置 `Camoufox 158 / 152` Firefox Gecko C++ 内核）**：除 Chromium 家族外，额外提供基于 Firefox Gecko C++ 底层重构的 `Camoufox 152` 与 `Camoufox 158` 异构引擎，具备与 Chromium 截然不同的 NSS TLS JA4 握手、HTTP/2 帧序与 SpiderMonkey 执行栈，专攻高敏反爬风控站点。
- **纯血编译层防关联 + 静默代理网关**：在 C++ 源码编译层原生接管 `Canvas 2D`（6 路原始 PNG 零差异）、`WebGL / WebGPU`、`AudioContext` 整数采样声纹、CSS `@media` 硬件视口、系统字体、CPU/内存、`Sec-CH-UA` 及 `WebRTC` 防泄露；内置零弹窗 `SOCKS5`（远程 DNS 解析防泄露）/ `HTTP` / `HTTPS` 代理隧道，轻松通过 `Pixelscan`、`BrowserLeaks`、`CreepJS`、`Whoer` 等严苛检测。

### 2. 一句话 AI 毫秒级并发操控多窗口（原生支持 MCP 协议）
- 内置 **MCP（Model Context Protocol）多窗口并发引擎**，可直接接入 Claude Desktop、Cursor、Antigravity 等主流 AI 客户端，也可在工作台内用自然语言直接下达指令。
- **不抢物理鼠标、不开普通 Chrome**：全程走本机 CDP 虚拟输入静默通道，一行指令即可让 **10+ 个防关联店铺窗口在同一毫秒并发打开网页、巡检 WhatsApp/社媒未读询盘、拟人填表上架商品草稿、免弹窗上传图片视频、自动填入本地保险箱 2FA 动态验证码**。
- 内置高危动作安全护栏（默认拦截未授权扣费/删店操作、禁止明文导出 Cookie）。

### 3. 零改代码无缝平迁：同时兼容比特风格与 AdsPower 风格 Local API
技术工作室迁移几百个环境的自动化脚本无需重写代码！梦真本地守护服务（默认监听 `http://127.0.0.1:54388`）**原生双栈兼容**：
- **比特浏览器（BitBrowser）风格接口**：`POST /api/v1/browser/open`、`POST /api/v1/browser/close`
- **AdsPower 风格接口**：`GET /api/v1/browser/start`、`GET /api/v1/browser/stop`、`GET /api/v1/browser/active`
- 一键拉起独立指纹环境并返回标准 **CDP WebSocket (`wsEndpoint`)** 与调试端口，供 **Playwright / Puppeteer / Selenium** 直接接管。

### 4. 企业级团队协作与加密云同步
- 采用 `ZWP1`（`AES-256-GCM`）加密快照同步环境登录态与历史版本，支持多设备异地免扫码续接会话与双开互斥锁。
- 支持 **主账号 + 员工子账号分组授权**，可精细限制员工导出明文 Cookie、禁止F12调试或篡改代理配置，守护团队店铺核心资产。

---

## 快速开始（3 分钟跑通 Playwright 自动化）

### 第一步：下载并登录客户端
1. 前往 [梦真AI浏览器官方下载中心](https://www.mengzhen.net/downloads) 下载并安装 Windows 64 位桌面客户端。
2. 登录账号并创建至少 1 个指纹浏览器环境（记录环境列表中的 **环境 ID** 或 **窗口序号**，如 `1`）。
3. 在客户端 **「系统设置 → 本地 API 与 AI 接入」** 中查看本地监听端口（默认 `54388`）及 `LocalApiToken`（若启用了本地 API 安全鉴权锁）。

### 第二步：使用 Node.js + Playwright 接管指纹窗口

完整代码见 [`examples/nodejs-playwright/open_and_automate.mjs`](./examples/nodejs-playwright/open_and_automate.mjs)：

```javascript
import { chromium } from 'playwright-core';

const LOCAL_API_BASE = process.env.MZ_LOCAL_API || 'http://127.0.0.1:54388';
const API_TOKEN = process.env.MZ_API_TOKEN || ''; // 如开启本地API鉴权锁则填写

async function run() {
  // 1. 拉起指定指纹环境（兼容比特风格 POST /api/v1/browser/open）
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

  // 2. 通过返回的 CDP WebSocket 地址直接连接 Playwright
  const browser = await chromium.connectOverCDP(payload.data.ws);
  const context = browser.contexts()[0];
  const page = context.pages()[0] || (await context.newPage());

  await page.goto('https://browserleaks.com/ip', { waitUntil: 'domcontentloaded' });
  console.log('当前防关联窗口标题:', await page.title());

  // 断开自动化控制连接（保持窗口继续运行，如需关窗可调 /api/v1/browser/close）
  await browser.close();
}

run().catch(console.error);
```

### 第三步：原有 AdsPower Python 脚本零代码迁移示例

完整代码见 [`examples/python-playwright/adspower_compatible_demo.py`](./examples/python-playwright/adspower_compatible_demo.py)：

```python
import os
import requests
from playwright.sync_api import sync_playwright

# 仅需将原脚本端口改为梦真本地守护端口 54388，支持传 user_id 或窗口序号 serial_number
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
    print("Connected to MengZhen Chromium 158 Profile:", page.title())
```

---

## 仓库目录结构

| 目录 / 文件 | 说明 |
| :--- | :--- |
| [`docs/local-api-reference.md`](./docs/local-api-reference.md) | 本地 RPA Local API 完整接口、参数、鉴权头与返回结构说明 |
| [`docs/migration-from-adspower-bitbrowser.md`](./docs/migration-from-adspower-bitbrowser.md) | 工作室从 AdsPower / 比特浏览器一键搬家环境与脚本无缝迁移指南 |
| [`docs/mcp-ai-agent-guide.md`](./docs/mcp-ai-agent-guide.md) | MCP 协议接入指南：如何用 AI Agent 同时并发操控多店铺防关联窗口 |
| [`examples/nodejs-playwright/`](./examples/nodejs-playwright/) | Node.js + Playwright 单窗接管与多窗口并发自动化示例 |
| [`examples/python-playwright/`](./examples/python-playwright/) | Python + Playwright 兼容比特与 AdsPower 接口风格双示例 |

---

## 全球多语言官网入口 (Global Websites)

梦真AI浏览器已支持多语言界面与全球团队协作：

- 简体中文官网：[https://www.mengzhen.net/browser](https://www.mengzhen.net/browser)
- English Official Site：[https://www.mengzhen.net/en/browser](https://www.mengzhen.net/en/browser)
- Tiếng Việt (越南语)：[https://www.mengzhen.net/vi/browser](https://www.mengzhen.net/vi/browser)
- Português - Brasil (巴西葡语)：[https://www.mengzhen.net/pt/browser](https://www.mengzhen.net/pt/browser)
- Español (西班牙语)：[https://www.mengzhen.net/es/browser](https://www.mengzhen.net/es/browser)
- Русский (俄语)：[https://www.mengzhen.net/ru/browser](https://www.mengzhen.net/ru/browser)
- Bahasa Indonesia (印尼语)：[https://www.mengzhen.net/id/browser](https://www.mengzhen.net/id/browser)
- ไทย (泰语)：[https://www.mengzhen.net/th/browser](https://www.mengzhen.net/th/browser)
- 客户端官方下载中心：[https://www.mengzhen.net/downloads](https://www.mengzhen.net/downloads)

---

## 许可证 (License)

本仓库中的 SDK 示例脚本与接口文档采用 [MIT License](./LICENSE) 开源授权，可供跨境卖家、自动化开发者与技术工作室自由集成和二次开发。
