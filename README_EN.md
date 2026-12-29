<p align="center">
  <a href="./README_EN.md"><img src="https://img.shields.io/badge/Language-English%20(Current)-0f172a?style=for-the-badge" alt="Current: English" /></a>
  <a href="./README.md"><img src="https://img.shields.io/badge/%E8%AF%AD%E8%A8%80-%E5%88%87%E6%8D%A2%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87%20%E2%86%92-2563eb?style=for-the-badge" alt="切换至简体中文" /></a>
  <a href="https://www.mengzhen.net/en/downloads"><img src="https://img.shields.io/badge/Windows%20x64-10%20Free%20Profiles-16a34a?style=for-the-badge" alt="Download Windows x64" /></a>
  <a href="https://www.tensorblock.co/mcp/servers/github-meng-zhen1208-mengzhen-ai-browser-0a1e0667"><img src="https://mcp-index.tensorblock.co/v1/servers/github-meng-zhen1208-mengzhen-ai-browser-0a1e0667/badge.svg" alt="Indexed on TensorBlock MCP Index" /></a>
</p>

<p align="center">
  <a href="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser"><img src="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser/badges/score.svg" alt="MengZhen AI Browser MCP server" /></a>
  <a href="https://www.npmjs.com/package/mengzhen-ai-browser-mcp"><img src="https://img.shields.io/npm/v/mengzhen-ai-browser-mcp?label=npm%20%7C%20mengzhen-ai-browser-mcp&color=cb3837" alt="npm package" /></a>
</p>

<p align="center">
  <img src="./assets/mengzhen-logo.png" width="88" height="88" alt="MengZhen AI Browser - Dual-Engine Antidetect Browser Logo" />
</p>

<h1 align="center">MengZhen AI Browser — Official MCP Server & Local API Automation SDK</h1>

<p align="center">
  <b>🌐 需要中文版？ 👉 <a href="./README.md">点击查看完整简体中文文档 (README.md)</a></b>
</p>

<p align="center">
  <strong>C++ Dual-Engine Antidetect Browser · Zero-Knowledge E2EE Cookie Sync · Blind-Fill 2FA Team Vault · Humanized Multi-Window Synchronizer · Dual-Stack Local API & MCP</strong>
</p>

<p align="center">
  <a href="https://www.mengzhen.net/en/browser">Antidetect Browser Website</a> •
  <a href="https://www.mengzhen.net/en/downloads">Download Desktop Client</a> •
  <a href="./docs/en-antidetect-security-architecture.md">Antidetect Architecture & Comparison</a> •
  <a href="./docs/local-api-reference.md">Local API Reference</a> •
  <a href="./docs/dual-stack-api-migration.md">Dual-Stack API Guide</a> •
  <a href="./docs/mcp-ai-agent-guide.md">MCP Integration Guide</a> •
  <a href="./README.md">简体中文</a>
</p>

---

## Official Open-Source MCP Server (`@modelcontextprotocol/sdk` · Stdio & Docker)

This repository implements the official open-source **Model Context Protocol (MCP) Server** for MengZhen AI Browser in TypeScript using `@modelcontextprotocol/sdk` (see [`src/index.ts`](./src/index.ts) and [`Dockerfile`](./Dockerfile)). It connects **Claude Desktop, Claude Code, Cursor, Windsurf, Cline, OpenAI Codex**, and Dockerized MCP hosts to isolated multi-version C++ Chromium & Firefox dual-engine antidetect profiles running on your workstation (`http://127.0.0.1:54388` or `http://host.docker.internal:54388`).

### 1. Zero-Clone `npx` Quickstart or Source Build (`Stdio` / `Docker`)

Run directly via `npx` inside `claude_desktop_config.json`, Cursor, or Windsurf:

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

Or build from source:

```bash
git clone https://github.com/Meng-Zhen1208/mengzhen-ai-browser.git
cd mengzhen-ai-browser
npm install
npm run build
```

Add to `claude_desktop_config.json`, Cursor, or Windsurf:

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

Or build and run via Docker:

```bash
docker build -t mengzhen-ai-browser-mcp .
docker run -i --rm mengzhen-ai-browser-mcp
```

### Glama MCP Server Listing & Online Inspector

<a href="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser/badges/card.svg" alt="MengZhen AI Browser MCP server on Glama" />
</a>

Explore our official listing on [Glama MCP Servers](https://glama.ai/mcp/servers/Meng-Zhen1208/mengzhen-ai-browser) before installing:
- Browse all 15 antidetect browser automation tools and inspect the server's quality score;
- Test the server online using [MCP Inspector](https://glama.ai/mcp/inspector).

### 2. Included MCP Tools (15 Parallel Multi-Profile Tools)

- **Profile Lifecycle**: `list_profiles`, `open_browser`, `close_browser`, `arrange_windows`, `start_cookie_warmer`
- **Parallel Navigation & Batch Execution**: `navigate_page`, `batch_parallel`
- **Background CDP Virtual DOM Interaction**: `inspect_page_elements`, `click_element`, `fill_input`, `select_option`, `upload_local_file`, `capture_page_screenshot`
- **Encrypted 2FA Vault**:
  - `fill_2fa_code` *(Blind autofill — agent **cannot** read the code or TOTP secret)*
  - `get_totp_code` *(Ephemeral 30s 6-digit OTP read — requires explicit local user authorization; raw TOTP secret is **never** exposed)*

### 3. Security, User Approval, and 2FA TOTP Access Model

To protect multi-account credentials, **MengZhen AI Browser MCP** strictly separates **blind DOM autofill** from **ephemeral one-time code retrieval** and enforces multi-layer local user authorization:

1. **Can the connected AI agent read one-time codes (`fill_2fa_code` vs. `get_totp_code`)?**
   - **`fill_2fa_code` (Blind Autofill — Agent CANNOT Read Code)**: Computes the 6-digit RFC 6238 TOTP code inside the local MengZhen desktop daemon and injects it directly into the target page input over CDP. The tool returns only `{ ok: true, filled2FA: true, validSecondsLeft, target }` — **neither the 6-digit one-time code nor the underlying TOTP secret is returned to the connected agent**.
   - **`get_totp_code` (Ephemeral OTP Read — Agent CAN Read Temporary 6-Digit Code, NEVER Secret)**: When explicitly invoked by an authorized agent, returns `{ ok: true, code: "<6-digit OTP>", remainingSeconds }` (a short-lived 30-second one-time code) for verification flows where the agent must pass the OTP. **The underlying Base32 TOTP secret key, saved vault passwords, and raw browser cookies (`blockCookieExport: true` by default) are never readable or exported through any MCP tool.**
2. **What user approval and local authorization are required?**
   - **Active Signed-In Local Desktop Session (`127.0.0.1:54388`)**: `mengzhen-ai-browser-mcp` is a local-only stdio bridge to `http://127.0.0.1:54388/mcp` (no cloud relay). A human user must install, launch, and sign in to the MengZhen AI Browser desktop app on the same machine; locked or signed-out states reject all tool calls.
   - **Mandatory Local API Token (`requireApiToken: true` by default)**: On first launch, the desktop app enables `requireApiToken: true` and generates a 128-bit random token (`mz_local_<32-hex>`, `0600` local file permissions). The user must explicitly approve an AI client either by clicking **"One-Click Bind Local AI Client"** in **System Settings → Multi-Kernel & Local API** or by manually provisioning `MENGZHEN_API_TOKEN` (`X-Api-Key` / `Bearer`). Unauthorized requests fail with `HTTP 401 Unauthorized`.
   - **Per-Profile Opt-In Vault & MCP Host Tool Approval**: TOTP generation only works on profiles where the workspace owner explicitly configured a TOTP key in the encrypted vault. Because `fill_2fa_code` and `get_totp_code` are separate MCP tools, users can also enforce per-call human confirmation (or disable `get_totp_code` entirely while keeping `fill_2fa_code` enabled) in their MCP host client (Claude Desktop, Cursor, Windsurf, VS Code, etc.), alongside built-in local guardrails (`blockCookieExport: true`, `blockHighRiskActions: true`).

---

## How MengZhen AI Browser Solves the 6 Biggest Antidetect Browser Pain Points

Built for cross-border e-commerce teams, media buyers, affiliate studios, and automation engineers, **MengZhen AI Browser** is a C++ dual-engine **antidetect browser (anti-fingerprint browser)** engineered around operational reliability, zero-knowledge asset security, and transparent team pricing:

| Common Legacy Antidetect Browser Pain Points | MengZhen AI Browser (Antidetect Engineering Solution) |
| :--- | :--- |
| **1. Silent proxy drops ("naked launches"), CJK font leaks on US/EU profiles, WebGPU GPU leaks & local ISP DNS leaks** | **0.85s Pre-Launch Blocker & Deep C++ Isolation**: Hard-blocks profile startup if the proxy drops offline; isolates OS fonts, `WebGL / WebGPU` architecture, and `Sec-CH-UA` at the C++ compilation layer; built-in silent proxy gateway enforces `SOCKS5` remote DNS resolution (RFC 1928/1929). |
| **2. Lost cookies across devices & fear of cloud DB breaches or insider cookie theft** | **Zero-Knowledge Master-Passphrase E2EE**: Optional client-side `PBKDF2 (100k iterations) + AES-256-GCM` encryption where keys never leave your machine—not even MengZhen servers can decrypt your cookies. Includes multi-device mutex locks and one-click snapshot rollback. |
| **3. Chaotic 30-second 2FA code hunting, forms blocking Ctrl+V paste & departing staff exporting cookies via F12** | **Blind-Fill 2FA Vault & Human-Cadence Typing**: Auto-fills 6-digit 2FA codes and types vault passwords character-by-character (35–85ms cadence) without exposing plaintext secrets; locks F12 DevTools and rogue add-ons. |
| **4. Annoying promotional pop-up ads, 20 identical taskbar icons, bloated `C:\` drives & mixed-up downloaded CSV reports** | **Zero Pop-up Ads, Disk Manager & Isolated Downloads**: Ad-free workspace; colored numbered taskbar icons; 1-click lossless `D:\`/`E:\` migration; isolated per-profile download folders (`#001_Store`). |
| **5. Robotic window synchronizers clicking identical `(x, y)` coordinates at the exact same millisecond** | **Humanized Staggered Synchronizer**: Built-in `55–220ms` random stagger delay and `±3px` coordinate micro-jitter over CDP, plus per-window differential form filling (each profile types its own unique identity & 2FA code simultaneously). |
| **6. 1 req/s Local API 429 crashes, expensive per-seat team taxes, sneaky auto-renewals & data hostage lockouts** | **Zero-429 Queued API & Fair Billing**: Local port 54388 API features adaptive cold-start concurrency queuing (zero HTTP 429 errors); 10 free profiles forever; team seats included; zero sneaky auto-renewals or data lockouts. |

---

## Dual-Stack Local API Compatibility (`GET /start` & `POST /open`)

MengZhen's local daemon (`http://127.0.0.1:54388` by default) natively supports both widely used REST conventions for Playwright, Puppeteer, and Selenium over CDP—allowing existing scripts to connect by simply changing the local port:

- **GET Stack**: `GET /api/v1/browser/start`, `GET /api/v1/browser/stop`, `GET /api/v1/browser/active`
- **POST Stack**: `POST /api/v1/browser/open`, `POST /api/v1/browser/close`

```javascript
import { chromium } from 'playwright-core';

const BASE_URL = process.env.MZ_LOCAL_API || 'http://127.0.0.1:54388';
const API_TOKEN = process.env.MZ_API_TOKEN || '';

const res = await fetch(`${BASE_URL}/api/v1/browser/start?serial_number=1`, {
  headers: API_TOKEN ? { 'X-Api-Key': API_TOKEN } : {},
});
const json = await res.json();
if (json.code !== 0) throw new Error(json.msg);

const browser = await chromium.connectOverCDP(json.data.ws.puppeteer);
const page = browser.contexts()[0].pages()[0] || (await browser.contexts()[0].newPage());
await page.goto('https://browserleaks.com/webrtc');
console.log('Page Title:', await page.title());
await browser.close();
```

See [`docs/en-antidetect-security-architecture.md`](./docs/en-antidetect-security-architecture.md), [`examples/nodejs-playwright/`](./examples/nodejs-playwright/), and [`examples/python-playwright/`](./examples/python-playwright/) for deep technical details and runnable scripts.

---

## Official Verified Proxy Partners & Dual-Side Setup Guides

MengZhen AI Browser features **1-line smart proxy credential parsing (`HTTP / HTTPS / SOCKS5 / IPv4 / IPv6`)**, **0.85s pre-launch exit-IP geolocation checks**, and direct integrations with leading global proxy networks. Explore all partners at [https://www.mengzhen.net/en/partners](https://www.mengzhen.net/en/partners):

| Official Partner | Proxy Network Highlights | MengZhen Exclusive Perks | Official Link & Setup Tutorial |
| :--- | :--- | :--- | :--- |
| **IPFoxy** | Dedicated Static Residential ISP, Datacenter & Rotating Residential proxies across 220+ regions (built-in 1-click Open API sync) | Promo code `mengzhen` + free trial perks | [Partner Link](https://www.ipfoxy.com/invite/mengzhen) · [Illustrated Guide](https://www.mengzhen.net/en/guides/ipfoxy-static-residential-proxy-setup) |
| **Novproxy** | 100M+ ethical residential IPs (**non-expiring GB** from $0.50/GB) & dedicated Static Residential ISP | 10% OFF code `vip999` + 500 MB trial | [Partner Link](https://novproxy.com?kwd=tt-q&code=sqiramhym) · [Illustrated Guide](https://www.mengzhen.net/en/guides/novproxy-residential-static-isp-proxy-setup) |
| **IPRoyal** | 195-country Residential proxies (**non-expiring traffic** from $1.75/GB, city targeting & 7-day sticky sessions) & dedicated Static ISP (from $2.04/IP) | Flexible entry from 1 GB or 1 Static ISP IP | [Partner Link](https://iproyal.com/?r=mengzhen) · [Illustrated Guide](https://www.mengzhen.net/en/guides/iproyal-residential-static-isp-proxy-setup) |
| **Proxy-Seller** | 220+ countries Static Residential ISP (**1-IP / 1-week short-term rentals**, bulk from $0.98/IP), Dedicated IPv4 ($0.49+), IPv6 & Residential with **concurrent HTTP(S) + SOCKS5 dual ports** (1-click API v2 sync) | 15% OFF promo code `MENGZHEN` | [Partner Link](https://proxy-seller.com/?partner=6EFD452B20494B57) · [Illustrated Guide](https://www.mengzhen.net/en/guides/proxy-seller-static-isp-residential-proxy-setup) |
| **Webshare** | Self-serve proxy platform trusted by 4M+ developers offering **10 forever-free static IPs (1 GB/mo, no credit card)**, Comcast/AT&T Static Residential ISP ($6/mo+), and 195-country Residential (1-click API v2 sync) | 10 Forever-Free Static IPs + 100-IP packs from $2.99/mo | [Partner Link](https://www.webshare.io/?referral_code=k5kd5g8nblfe) · [Illustrated Guide](https://www.mengzhen.net/en/guides/webshare-free-static-residential-proxy-setup) |

---

## Global Editions

- English: [https://www.mengzhen.net/en/browser](https://www.mengzhen.net/en/browser)
- 简体中文: [https://www.mengzhen.net/browser](https://www.mengzhen.net/browser)
- Tiếng Việt: [https://www.mengzhen.net/vi/browser](https://www.mengzhen.net/vi/browser)
- Português (Brasil): [https://www.mengzhen.net/pt/browser](https://www.mengzhen.net/pt/browser)
- Español: [https://www.mengzhen.net/es/browser](https://www.mengzhen.net/es/browser)
- Русский: [https://www.mengzhen.net/ru/browser](https://www.mengzhen.net/ru/browser)
- Bahasa Indonesia: [https://www.mengzhen.net/id/browser](https://www.mengzhen.net/id/browser)
- ไทย: [https://www.mengzhen.net/th/browser](https://www.mengzhen.net/th/browser)

---

## License

The official MCP Server implementation ([`src/`](./src/)), [`Dockerfile`](./Dockerfile), automation SDK examples, and documentation in this repository are open-source under the [MIT License](./LICENSE).
