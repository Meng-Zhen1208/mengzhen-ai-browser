# MengZhen AI Browser — Official Local API & MCP Automation SDK

<p align="center">
  <strong>17 C++ Antidetect Kernels (Chromium 130–158 + Firefox Camoufox 152/158) · Native MCP Multi-Window AI Agent Control · Drop-in AdsPower & BitBrowser Local API Compatibility</strong>
</p>

<p align="center">
  <a href="https://www.mengzhen.net/en/browser">Official Website</a> •
  <a href="https://www.mengzhen.net/en/downloads">Download Desktop Client</a> •
  <a href="./docs/local-api-reference.md">Local API Reference</a> •
  <a href="./docs/migration-from-adspower-bitbrowser.md">Migration Guide</a> •
  <a href="./docs/mcp-ai-agent-guide.md">MCP AI Agent Guide</a> •
  <a href="./README.md">简体中文</a>
</p>

---

## Overview

**MengZhen AI Browser** is a next-generation multi-account antidetect fingerprint browser engineered for global e-commerce teams, social media matrix operators (TikTok, WhatsApp, Facebook, Amazon, Shopee), affiliate marketers, and RPA automation studios.

### Key Highlights for Developers & Studios

1. **Dual-Engine 17-Kernel C++ Antidetect Matrix (`Chromium 130–158` + `Camoufox 152/158`)**
   - **15 Generations of Zero-JS C++ Chromium Kernels (`130` through latest `158`)**: Pre-bundles **Chromium 158** as the default for new profiles while offering 15 distinct major generations (`130, 132, 134, 136, 138, 140, 142, 144, 146, 148, 150, 152, 154, 156, 158`). Supports **1:1 generation locking** for migrated legacy store accounts (preventing sudden UA/TLS fingerprint shifts) and **multi-generation mixing** across large 500+ profile matrices, complete with managed kernel upgrades and local backup rollback.
   - **Heterogeneous Firefox Gecko C++ Engine (`Camoufox 158` & `Camoufox 152`)**: Provides non-Chromium NSS TLS JA4 handshakes, HTTP/2 frame ordering, and SpiderMonkey execution stacks for strict anti-bot targets.
   - Hardware and browser fingerprints (`Canvas 2D`, `WebGL / WebGPU`, `AudioContext`, CSS `@media` viewport metrics, font enumeration, CPU/RAM, `Sec-CH-UA` Client Hints, and `WebRTC` leak protection) are isolated natively at the **C++ compilation layer** alongside a built-in silent `SOCKS5/HTTP/HTTPS` proxy gateway with remote DNS leak prevention.

2. **Drop-in Local API Compatibility (AdsPower & BitBrowser Dual-Stack)**
   - Migrate hundreds of existing Playwright, Puppeteer, or Selenium scripts **without rewriting endpoint logic**.
   - MengZhen's local daemon (`http://127.0.0.1:54388` by default) natively supports both:
     - **AdsPower-style endpoints**: `GET /api/v1/browser/start`, `GET /api/v1/browser/stop`, `GET /api/v1/browser/active`
     - **BitBrowser-style endpoints**: `POST /api/v1/browser/open`, `POST /api/v1/browser/close`

3. **Native MCP (Model Context Protocol) Multi-Window AI Execution**
   - Drive 10+ isolated fingerprint windows **concurrently in milliseconds** via natural language or AI coding/agent tools (Claude Desktop, Cursor, Antigravity) over background CDP virtual input—never hijacking your physical mouse or launching plain system Chrome.
   - Built-in enterprise guardrails: blocks unauthorized cookie exports, protects local 2FA TOTP vaults, and pauses before high-risk financial/publishing actions.

4. **End-to-End Encrypted Cloud Sync & Team Permissions**
   - `AES-256-GCM` (`ZWP1`) encrypted profile snapshots keep cookies and sessions synchronized across devices with profile mutex locking and fine-grained sub-account permissions.

---

## Quick Start (Playwright + Local API)

1. Download and install the client from [MengZhen Downloads](https://www.mengzhen.net/en/downloads).
2. Sign in, create a browser profile, and copy its **Profile ID** or **Serial Number** (e.g., `1`).
3. Connect with Playwright over CDP:

```javascript
import { chromium } from 'playwright-core';

const BASE_URL = process.env.MZ_LOCAL_API || 'http://127.0.0.1:54388';
const API_TOKEN = process.env.MZ_API_TOKEN || '';

// AdsPower-compatible GET /api/v1/browser/start?serial_number=1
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

See [`examples/nodejs-playwright/`](./examples/nodejs-playwright/) and [`examples/python-playwright/`](./examples/python-playwright/) for complete working scripts.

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
