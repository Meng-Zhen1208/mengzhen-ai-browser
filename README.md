<p align="center">
  <a href="./README_EN.md"><img src="https://img.shields.io/badge/Language-English%20Documentation%20%E2%86%92-2563eb?style=for-the-badge" alt="Switch to English Documentation" /></a>
  <a href="./README.md"><img src="https://img.shields.io/badge/%E8%AF%AD%E8%A8%80-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87%20(%E5%BD%93%E5%89%8D)-0f172a?style=for-the-badge" alt="当前：简体中文" /></a>
  <a href="https://www.mengzhen.net/en/downloads"><img src="https://img.shields.io/badge/Windows%20x64-10%20Free%20Profiles-16a34a?style=for-the-badge" alt="Download Windows x64" /></a>
  <a href="https://www.tensorblock.co/mcp/servers/github-meng-zhen1208-mengzhen-ai-browser-0a1e0667"><img src="https://mcp-index.tensorblock.co/v1/servers/github-meng-zhen1208-mengzhen-ai-browser-0a1e0667/badge.svg" alt="Indexed on TensorBlock MCP Index" /></a>
</p>

<p align="center">
  <a href="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser"><img src="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser/badges/score.svg" alt="MengZhen AI Browser MCP server" /></a>
  <a href="https://www.npmjs.com/package/mengzhen-ai-browser-mcp"><img src="https://img.shields.io/npm/v/mengzhen-ai-browser-mcp?label=npm%20%7C%20mengzhen-ai-browser-mcp&color=cb3837" alt="npm package" /></a>
</p>

<p align="center">
  <img src="./assets/mengzhen-logo.png" width="88" height="88" alt="MengZhen AI Browser - Antidetect Fingerprint Browser Logo" />
</p>

<h1 align="center">梦真AI浏览器 (MengZhen AI Browser) — 官方 MCP Server & Local API 自动化套件</h1>

<p align="center">
  <b>🌐 Looking for English? 👉 <a href="./README_EN.md">Read the Full English Documentation (README_EN.md)</a></b>
</p>

<p align="center">
  <strong>C++ 双物理引擎防关联指纹浏览器 · 本机主密码零知识加密 · 2FA 保险箱盲填防飞单 · 拟人错峰同步器 · 双栈标准 Local API & MCP 接入</strong>
</p>

<p align="center">
  <a href="https://www.mengzhen.net/browser">防关联指纹浏览器官网</a> •
  <a href="https://www.mengzhen.net/downloads">免费下载客户端</a> •
  <a href="./docs/multi-account-security-checklist.md">指纹浏览器防关联避坑与选型表</a> •
  <a href="./docs/local-api-reference.md">Local API 接口文档</a> •
  <a href="./docs/dual-stack-api-migration.md">双栈接口平滑接入</a> •
  <a href="./docs/mcp-ai-agent-guide.md">MCP 智能体接入</a> •
  <a href="./README_EN.md">English</a>
</p>

---

## 官方开源 MCP Server 实现 (`@modelcontextprotocol/sdk` · Stdio & Docker)

本仓库内置基于官方 `@modelcontextprotocol/sdk` 实现的开源 **Model Context Protocol (MCP) 服务端**（源码位于 [`src/index.ts`](./src/index.ts)，配套容器镜像构建文件 [`Dockerfile`](./Dockerfile)），支持 **Claude Desktop、Claude Code、Cursor、Windsurf、Cline、OpenAI Codex** 等所有标准 `stdio` 与容器化 MCP 客户端一键接入操控本机隔离指纹窗口：

### 1. 一键 `npx` 免编译启动或本地源码构建 (`Node.js >= 18`)

推荐直接在 `claude_desktop_config.json`、Cursor 或 Windsurf 中使用 `npx` 免克隆一键接入：

```json
{
  "mcpServers": {
    "mengzhen-ai-browser": {
      "command": "npx",
      "args": ["-y", "mengzhen-ai-browser-mcp"],
      "env": {
        "MENGZHEN_LOCAL_API_URL": "http://127.0.0.1:54388",
        "MENGZHEN_API_TOKEN": ""
      }
    }
  }
}
```

也可克隆本仓库从源码构建运行：

```bash
git clone https://github.com/Meng-Zhen1208/mengzhen-ai-browser.git
cd mengzhen-ai-browser
npm install
npm run build
```

在 `claude_desktop_config.json` 或 Cursor MCP 配置中添加：

```json
{
  "mcpServers": {
    "mengzhen-ai-browser": {
      "command": "node",
      "args": ["/path/to/mengzhen-ai-browser/dist/index.js"],
      "env": {
        "MENGZHEN_LOCAL_API_URL": "http://127.0.0.1:54388",
        "MENGZHEN_API_TOKEN": ""
      }
    }
  }
}
```

> 若通过 Docker 容器运行（默认自动连接宿主机 `http://host.docker.internal:54388`）：
> `docker build -t mengzhen-ai-browser-mcp . && docker run -i --rm mengzhen-ai-browser-mcp`

### Glama MCP 官方目录与在线调试 (Glama MCP Directory & Inspector)

<a href="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser/badges/card.svg" alt="MengZhen AI Browser MCP server on Glama" />
</a>

您可以在 [Glama MCP Server 官方收录主页](https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser) 在线体验本服务：
- 浏览全部 15 个防关联浏览器工具的完整 JSON Schema 定义与质量评分（Quality Score）；
- 使用 [Glama MCP Inspector](https://glama.ai/mcp/inspector) 在安装前在线预览与调试 MCP 工具协议。

### 2. 内置 15 项并发防关联控窗工具 (MCP Tools)

| 工具名 | 功能说明 |
| :--- | :--- |
| `list_profiles` | 列出所有隔离指纹浏览器环境（序号 `#001`、平台、代理地区、2FA 状态与运行状态） |
| `open_browser` / `close_browser` | 毫秒级并发启动或关闭 1~N 个隔离窗口，自动对齐出口时区/WebRTC 并加密持久化 Cookie |
| `navigate_page` / `batch_parallel` | 多窗口后台同时跳转相同或不同网址、异构任务并行执行（走底层 CDP 通道，不抢占物理鼠标） |
| `inspect_page_elements` | 并发提取网页表单、按钮、下拉框与上传框结构，自动生成 `e1`/`e2` 快捷引用编号 |
| `fill_input` / `select_option` / `click_element` | 拟人节奏并发输入、下拉选择与贝塞尔轨迹点击（内置支付/删店高危按钮防误触保护） |
| `fill_2fa_code` | **盲填模式（AI 读不到验证码）**：在本地守护进程内计算 6 位 TOTP 动态码并经 CDP 直接填入输入框，仅返回填充状态与剩余秒数，**不向 AI 返回验证码数字或原始秘钥** |
| `get_totp_code` | **显式读码模式（需本机授权）**：经本机 `X-Api-Key` 鉴权通过后，返回当前 30 秒有效的 6 位一次性验证码（`code` + `remainingSeconds`），**绝不暴露底层 Base32 TOTP 原始秘钥** |
| `upload_local_file` / `capture_page_screenshot` | 免系统弹窗注入本地商品图片/视频/表格，后台静默并发截取多窗口画面 |
| `arrange_windows` / `start_cookie_warmer` | 多窗口网格自动并排平铺；新号首方 Cookie 预热与老号零点击保活 |

### 3. MCP 安全授权与 2FA TOTP 读码边界说明

为保障多账号资产安全，**梦真AI浏览器 MCP** 对一次性动态验证码（TOTP 2FA）实行严格的**“盲填 / 读码物理分离”**与**多重本机用户授权门禁**（英文完整说明同步见 [`README_EN.md#3-security-user-approval-and-2fa-totp-access-model`](./README_EN.md#3-security-user-approval-and-2fa-totp-access-model)）：

1. **连接的 AI Agent 能否读取到一次性验证码？（Can the connected agent read a one-time code?）**
   - **`fill_2fa_code`（默认推荐 · 盲填模式，Agent 无法读取验证码）**：本地客户端直接在浏览器输入框内完成填充，MCP 仅返回 `{ ok: true, filled2FA: true, validSecondsLeft, target }`，**连接的 AI Agent 既看不到 6 位一次性验证码，也拿不到底层 TOTP 秘钥**。
   - **`get_totp_code`（显式读取 30 秒临时码，Agent 可读当前 6 位临时 OTP，但永不可读底层秘钥）**：仅在已获本机授权的 Agent 显式调用该工具时，返回当前 30 秒有效的 `{ ok: true, code, remainingSeconds }` 一次性数字码；**底层 Base32 TOTP 原始秘钥、保险箱明文密码与浏览器原始 Cookie（默认开启 `blockCookieExport: true`）在任何 MCP 接口中均彻底隔离、永不返回**。
2. **需要什么样的用户授权与批准？（What user approval is required?）**
   - **本机桌面端登录态门禁（`127.0.0.1:54388`）**：MCP 服务仅桥接本机回环地址（无远程云端中转），必须由用户在本机启动桌面客户端并登录账号后方可响应；未登录或关闭客户端时拒绝一切工具调用。
   - **默认强制本机 API 密钥鉴权（`requireApiToken: true`）**：客户端首次启动即默认开启鉴权锁并生成本机专属随机密钥（`mz_local_<32位随机十六进制>`，本地 `0600` 权限存储）。必须由用户在客户端 **「系统设置 → 多内核引擎与 API」** 中点击 **「一键绑定本机 AI 客户端」** 或手动配置 `MENGZHEN_API_TOKEN`（`X-Api-Key` / `Bearer`）授权后，AI 客户端才能调用；未授权请求一律返回 `HTTP 401 Unauthorized`。
   - **单环境保险箱显式配置 + 宿主 AI 客户端逐次审批**：仅管理员主动录入过 2FA 秘钥的环境可生成动态码；且由于 `fill_2fa_code` 与 `get_totp_code` 为两个独立 MCP 工具，用户可在 Claude Desktop / Cursor / Windsurf 等宿主客户端中开启调用确认弹窗（或单独禁用 `get_totp_code`、仅允许 `fill_2fa_code` 盲填），配合本地默认开启的 `blockHighRiskActions: true` 高危动作拦截护栏确保全程可控。

---

## 为什么老卖家与技术工作室转向梦真AI浏览器？（6 大指纹浏览器反痛点工程设计）

**梦真AI浏览器（MengZhen AI Browser）** 是一款面向跨境电商多店铺矩阵、海外社媒投放团队与自动化技术工作室打造的 **C++ 双物理内核防关联指纹浏览器（Antidetect Browser）**。我们不堆砌营销弹窗，也不搞隐形收费套路，而是从底层逐一解决多账号指纹浏览器从业者最头疼的 **6 大真实痛点**：

| 传统指纹浏览器常见痛点 | 梦真AI浏览器底层工程解法 |
| :--- | :--- |
| **1. 代理暗中掉线没拦住，开窗“裸奔”或漏中文字体 / WebGPU / 本地 DNS** | **【零裸奔】** 开窗前 **0.85 秒**本地硬核验代理连通性与时区一致性（断连立即阻断启动）；C++ 编译层阻断跨系统中文字体越界、对齐 `WebGL / WebGPU` 显卡架构；本地静默网关支持 `SOCKS5` 远程 DNS 解析（RFC 1928/1929），零本地运营商 DNS 泄露。 |
| **2. 云同步莫名“丢 Cookie”，或担心云端数据库泄露/内部人员查看明文资产** | **【零泄密】** 支持开启 **本机主密码零知识端到端加密（`PBKDF2 10万次迭代 + AES-256-GCM`）**，派生密钥永不出本机，连官方服务器也无法解密任何一条 Cookie；运行中定时落盘会话，支持**多端并发互斥锁**与**历史快照一键回滚上一版**。 |
| **3. 登录弹 2FA 验证码要翻手机/喊老板，禁用 Ctrl+V 的绑卡框难输密码，员工按 F12 偷走 Cookie** | **【防飞单】** 内置**本窗加密保险箱自动算 2FA 动态码盲填 + 仿真人逐字手敲输入（破除禁粘贴限制）**，员工全程看不见明文密码与 2FA 密钥；主账号统一管插件，对子账号**物理禁用 F12 并禁止导出明文 Cookie**。 |
| **4. 满屏促销“牛皮癣”弹窗广告、任务栏图标全一样切错号、C 盘塞爆、多店下载报表混在一起** | **【真顺手】** **0 营销弹窗广告**；任务栏**一窗一彩色大编号独立图标**；自带磁盘管家**一键无损迁出 C 盘**；**一窗一独立专属下载文件夹**防止多店铺财务报表混淆串号。 |
| **5. 传统同步器同毫秒同坐标死板点击触发群控风控，且无法给各窗口填不同资料** | **【不机械】** 多窗拟真同步器默认内置 **`55~220ms` 随机错峰延迟与 `±3px` 坐标微抖动**，走底层 CDP 通道不丢中文输入，并支持**「一窗一档」差异化自动填入各窗口专属身份资料与各自独立的 2FA 验证码**。 |
| **6. 本地 API 限每秒 1 次狂报 429、按员工收昂贵“人头税”、暗开自动扣费、到期绑架数据** | **【反套路】** 本地 54388 双栈 API **内置高并发冷启动平滑排队池（零 429 限流报错）**；10 窗永久免费，付费套餐**自带充足员工席位**；**0 自动续费暗扣陷阱**，到期温和回落保留账号档案，绝不绑架客户资产。 |

---

## 原生兼容行业双栈 Local API 协议 & MCP 多窗口控制

本地守护服务默认监听 `http://127.0.0.1:54388`，同时原生支持业界两套主流标准 REST 协议，既有 Playwright / Puppeteer / Selenium 自动化脚本**仅需修改本地端口号即可无缝运行**：

- **协议栈 A（GET 规范）**：`GET /api/v1/browser/start`、`GET /api/v1/browser/stop`、`GET /api/v1/browser/active`
- **协议栈 B（POST 规范）**：`POST /api/v1/browser/open`、`POST /api/v1/browser/close`
- **原生 MCP 智能体协议**：支持一键绑定 Claude Desktop、Cursor 等本机 AI 客户端，走后台 CDP 虚拟输入静默并发辅助多窗口作业，绝不抢占物理鼠标。

---

## 快速开始（3 分钟跑通 Playwright 自动化）

### 第一步：下载并登录客户端
1. 前往 [梦真AI浏览器（防关联指纹浏览器官方下载中心）](https://www.mengzhen.net/downloads) 下载并安装 Windows 64 位桌面客户端（注册即享 10 个永久免费独立指纹环境）。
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

## 技术文档与实战指南目录

| 文档 / 目录 | 核心内容 |
| :--- | :--- |
| [`docs/multi-account-security-checklist.md`](./docs/multi-account-security-checklist.md) | **跨境多账号防关联避坑与选型指南**：深度拆解丢 Cookie、WebGPU/中文字体穿帮、2FA 飞单与 C 盘爆满的底层根因与核验标准 |
| [`docs/en-antidetect-security-architecture.md`](./docs/en-antidetect-security-architecture.md) | **English Architecture Guide**: Zero-Knowledge E2EE Cookie Sync, C++ Dual-Engine Isolation & Non-Robotic Multi-Window Control |
| [`docs/local-api-reference.md`](./docs/local-api-reference.md) | 本地 RPA Local API 双栈接口、参数、鉴权头与返回结构完整参考 |
| [`docs/dual-stack-api-migration.md`](./docs/dual-stack-api-migration.md) | 既有自动化脚本双栈协议 1 分钟平滑接入与 CSV/Excel 环境批量导入指南 |
| [`docs/mcp-ai-agent-guide.md`](./docs/mcp-ai-agent-guide.md) | MCP 协议接入指南：如何用本机 AI 智能体后台静默并发操控多窗口 |
| [`examples/nodejs-playwright/`](./examples/nodejs-playwright/) | Node.js + Playwright 单窗接管与多窗口并发自动化示例 |
| [`examples/python-playwright/`](./examples/python-playwright/) | Python + Playwright `GET /start` 与 `POST /open` 双协议示例 |

---

## 官方认证代理 IP 合作伙伴与双端实截配置教程

梦真AI浏览器客户端内置 **一行账密智能解析（HTTP / HTTPS / SOCKS5 / IPv4 / IPv6）**、**开窗前 0.85s 出口连通归属地核验** 与 **严选代理资源池**。官方合作伙伴专区：[https://www.mengzhen.net/partners](https://www.mengzhen.net/partners)

| 官方合作伙伴 | 核心线路优势 | 梦真专属权益 / 优惠码 | 官方通道与双端图文教程 |
| :--- | :--- | :--- | :--- |
| **IPFoxy** | 全球 220+ 地区高纯净独享静态住宅 ISP、独享数据中心与动态住宅（客户端支持 Open API 一键同步） | 专属码 `mengzhen` + 免费试用流量 | [官方合作入口](https://www.ipfoxy.com/invite/mengzhen) · [双端图文教程](https://www.mengzhen.net/guides/ipfoxy-static-residential-proxy-setup) |
| **Novproxy** | 1 亿+ 海外真实住宅 IP（**动态流量永不过期**，$0.5/GB 起）与高纯净静态住宅 ISP | 9 折码 `vip999` + 500M 测试流量 | [官方合作入口](https://novproxy.com?kwd=tt-q&code=sqiramhym) · [双端图文教程](https://www.mengzhen.net/guides/novproxy-residential-static-isp-proxy-setup) |
| **IPRoyal** | 覆盖 195 国动态住宅代理（**流量永不清零**，$1.75/GB 起，支持城市级粘性会话）与独享静态 ISP（$2.04/条起） | 1GB / 单条静态 ISP 低门槛灵活起购 | [官方合作入口](https://iproyal.com/?r=mengzhen) · [双端图文教程](https://www.mengzhen.net/guides/iproyal-residential-static-isp-proxy-setup) |
| **Proxy-Seller** | 覆盖 220+ 国静态住宅 ISP（**支持 1 条 IP / 1 周灵活短租**，批量 $0.98/IP 起）、独享 IPv4/IPv6 与动态住宅，**单 IP 并发 HTTP(S)+SOCKS5 双端口**（客户端支持 API v2 一键同步） | 85 折码 `MENGZHEN`（全品类立减 15%） | [官方合作入口](https://proxy-seller.com/?partner=6EFD452B20494B57) · [双端图文教程](https://www.mengzhen.net/guides/proxy-seller-static-isp-residential-proxy-setup) |
| **Webshare** | 全球 400 万+ 开发者使用的自助代理平台，**注册免绑卡送 10 条永久免费静态 IP（1GB/月）**，同时提供 Comcast/AT&T 静态住宅 ISP（$6/月起）与 195 国动态住宅（客户端支持 API v2 一键同步） | 免绑卡永久免费 10 条静态 IP + 100 条包 $2.99/月起 | [官方合作入口](https://www.webshare.io/?referral_code=k5kd5g8nblfe) · [双端图文教程](https://www.mengzhen.net/guides/webshare-free-static-residential-proxy-setup) |

---

## 全球多语言官网入口 (Global Websites)

- 简体中文官网（梦真AI防关联指纹浏览器）：[https://www.mengzhen.net/browser](https://www.mengzhen.net/browser)
- English Official Site (MengZhen AI Antidetect Browser)：[https://www.mengzhen.net/en/browser](https://www.mengzhen.net/en/browser)
- Tiếng Việt：[https://www.mengzhen.net/vi/browser](https://www.mengzhen.net/vi/browser)
- Português (Brasil)：[https://www.mengzhen.net/pt/browser](https://www.mengzhen.net/pt/browser)
- Español：[https://www.mengzhen.net/es/browser](https://www.mengzhen.net/es/browser)
- Русский：[https://www.mengzhen.net/ru/browser](https://www.mengzhen.net/ru/browser)
- Bahasa Indonesia：[https://www.mengzhen.net/id/browser](https://www.mengzhen.net/id/browser)
- ไทย：[https://www.mengzhen.net/th/browser](https://www.mengzhen.net/th/browser)
- 客户端官方下载中心：[https://www.mengzhen.net/downloads](https://www.mengzhen.net/downloads)

---

## 许可证 (License)

本仓库中的官方 MCP Server 服务端源码（[`src/`](./src/)）、[`Dockerfile`](./Dockerfile)、自动化 SDK 示例脚本与接口文档均采用 [MIT License](./LICENSE) 开源授权。
