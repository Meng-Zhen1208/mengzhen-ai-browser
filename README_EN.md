<p align="center">
  <img src="./assets/mengzhen-logo.png" width="88" height="88" alt="MengZhen Browser Logo" />
</p>

<h1 align="center">MengZhen Browser — Official Local API & Automation SDK</h1>

<p align="center">
  <strong>C++ Dual-Engine Antidetect Sandbox · Pre-Launch Proxy Leak Blocker · Zero-Knowledge Encrypted Cloud Sync · Dual-Stack Local API & MCP Support</strong>
</p>

<p align="center">
  <a href="https://www.mengzhen.net/en/browser">Official Website</a> •
  <a href="https://www.mengzhen.net/en/downloads">Download Desktop Client</a> •
  <a href="./docs/local-api-reference.md">Local API Reference</a> •
  <a href="./docs/dual-stack-api-migration.md">Dual-Stack API Guide</a> •
  <a href="./docs/mcp-ai-agent-guide.md">MCP Integration Guide</a> •
  <a href="./README.md">简体中文</a>
</p>

---

## Why Teams & Studios Choose MengZhen Browser

**MengZhen Browser** is a clean, ad-free multi-account security sandbox browser built for e-commerce operators, social media teams, affiliate marketers, and browser automation engineers.

1. **0.85s Pre-Launch Proxy Disconnect Blocker & Duplicate-IP Alerts**
   - Verifies proxy tunnel connectivity and exit timezone/locale alignment before opening any browser window—blocking accidental "naked launches" if a proxy drops offline.
   - Built-in silent local proxy gateway supporting authenticated `SOCKS5` (remote DNS resolution), `HTTP`, and `HTTPS` proxies from any third-party provider with zero OS popups.

2. **Zero-Knowledge Master-Passphrase Cloud Sync & Snapshot Rollback**
   - Optional client-side Zero-Knowledge E2EE (`PBKDF2 + AES-256-GCM`) keeps encryption keys strictly on your device, paired with multi-device mutex locking and one-click rollback to previous cloud snapshots so sessions and cookies are never lost.

3. **Non-System Drive Sandbox Manager & Per-Window Colored Taskbar Badges**
   - One-click lossless migration of browser sandboxes from `C:\` to `D:\` / `E:\` drives, plus safe cache cleanup that preserves active login cookies.
   - Distinct per-window platform colors and large profile numbers on the Windows 10/11 taskbar, with **zero promotional pop-up ads**.

4. **Continuously Updated C++ Dual-Engine Architecture (`Chromium` + `Firefox / Camoufox`)**
   - Native C++ compilation-layer fingerprint isolation tracking upstream stable releases while allowing legacy accounts to stay permanently pinned to their original engine generation with local rollback backups.

5. **Dual-Stack Local API Compatibility (`GET /start` & `POST /open`)**
   - Local daemon (`http://127.0.0.1:54388` by default) natively supports both widely used REST conventions for Playwright, Puppeteer, and Selenium over CDP:
     - **GET Stack**: `GET /api/v1/browser/start`, `GET /api/v1/browser/stop`, `GET /api/v1/browser/active`
     - **POST Stack**: `POST /api/v1/browser/open`, `POST /api/v1/browser/close`

---

## Quick Start (Playwright + Local API)

1. Download and install the client from [MengZhen Downloads](https://www.mengzhen.net/en/downloads) (includes 10 permanent free isolated profiles).
2. Sign in, create a profile, and copy its **Serial Number** (e.g., `1`) or **Profile ID**.
3. Connect with Playwright over CDP:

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

See [`examples/nodejs-playwright/`](./examples/nodejs-playwright/) and [`examples/python-playwright/`](./examples/python-playwright/) for runnable scripts.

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
