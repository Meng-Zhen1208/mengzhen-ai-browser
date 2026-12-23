<p align="center">
  <img src="./assets/mengzhen-logo.png" width="88" height="88" alt="MengZhen Browser Logo" />
</p>

<h1 align="center">MengZhen Browser — Official Local API & Automation SDK</h1>

<p align="center">
  <strong>C++ Dual-Engine Sandbox · Zero-Knowledge E2EE Cookie Sync · Blind-Fill 2FA Team Vault · Humanized Multi-Window Synchronizer · Dual-Stack Local API & MCP</strong>
</p>

<p align="center">
  <a href="https://www.mengzhen.net/en/browser">Official Website</a> •
  <a href="https://www.mengzhen.net/en/downloads">Download Desktop Client</a> •
  <a href="./docs/en-antidetect-security-architecture.md">Security & Architecture Comparison</a> •
  <a href="./docs/local-api-reference.md">Local API Reference</a> •
  <a href="./docs/dual-stack-api-migration.md">Dual-Stack API Guide</a> •
  <a href="./docs/mcp-ai-agent-guide.md">MCP Integration Guide</a> •
  <a href="./README.md">简体中文</a>
</p>

---

## How MengZhen Solves the 6 Biggest Multi-Account Browser Pain Points

Built for cross-border e-commerce teams, media buyers, affiliate studios, and automation engineers, **MengZhen Browser** focuses on operational reliability, zero-knowledge asset security, and transparent team pricing:

| Common Legacy Antidetect Browser Pain Points | MengZhen Browser Engineering Solution |
| :--- | :--- |
| **1. Silent proxy drops ("naked launches"), CJK font leaks on US/EU profiles, WebGPU GPU leaks & local ISP DNS leaks** | **0.85s Pre-Launch Blocker & Deep C++ Isolation**: Hard-blocks profile startup if the proxy drops offline; isolates OS fonts, `WebGL / WebGPU` architecture, and `Sec-CH-UA` at the C++ compilation layer; built-in silent proxy gateway enforces `SOCKS5` remote DNS resolution (RFC 1928/1929). |
| **2. Lost cookies across devices & fear of cloud DB breaches or insider cookie theft** | **Zero-Knowledge Master-Passphrase E2EE**: Optional client-side `PBKDF2 (100k iterations) + AES-256-GCM` encryption where keys never leave your machine—not even MengZhen servers can decrypt your cookies. Includes multi-device mutex locks and one-click snapshot rollback. |
| **3. Chaotic 30-second 2FA code hunting, rogue extension hijacks & departing staff exporting cookies via F12** | **Blind-Fill 2FA Vault & Anti-Exfiltration RBAC**: Built-in encrypted TOTP vault generates and auto-fills 6-digit 2FA codes inside each window without exposing raw secrets to staff; centralized extension policy blocks rogue add-ons while locking F12 DevTools and plaintext cookie export. |
| **4. Annoying promotional pop-up ads, 20 identical taskbar icons & bloated `C:\` system drives** | **Zero Pop-up Ads & Disk Manager**: Ad-free workspace; distinct per-window platform colors and large profile numbers on the Windows taskbar; smart detection of `D:\` / `E:\` drives for one-click lossless sandbox migration and cookie-safe cache cleanup. |
| **5. Robotic window synchronizers clicking identical `(x, y)` coordinates at the exact same millisecond** | **Humanized Staggered Synchronizer**: Built-in `55–220ms` random stagger delay and `±3px` coordinate micro-jitter over CDP, plus per-window differential form filling (each profile types its own unique identity & 2FA code simultaneously). |
| **6. Expensive per-seat team taxes, sneaky auto-renewal charges & data hostage lockouts on expiry** | **Transparent Anti-Lock-In Billing**: 10 free profiles forever; generous team seats included in base plans; 100% open to any third-party proxy; manual one-time payments with **zero sneaky auto-renewals** and **zero data hostage lockouts** if a plan expires. |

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

MIT License — see [LICENSE](./LICENSE).
