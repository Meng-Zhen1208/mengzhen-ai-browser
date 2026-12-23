/**
 * 梦真AI浏览器 (MengZhen AI Browser) — 单窗口启动与 Playwright CDP 接管示例
 * 官网与客户端下载: https://www.mengzhen.net/browser
 *
 * 运行前准备:
 *   1. 启动梦真AI浏览器桌面客户端并登录
 *   2. npm install
 *   3. 设置环境变量后运行:
 *      PowerShell:
 *        $env:MZ_SERIAL="1"; $env:MZ_API_TOKEN="你的LocalApiToken"; npm run single
 */

import { chromium } from 'playwright-core';

const LOCAL_API_BASE = process.env.MZ_LOCAL_API || 'http://127.0.0.1:54388';
const API_TOKEN = process.env.MZ_API_TOKEN || '';
const SERIAL_NUMBER = process.env.MZ_SERIAL || '1';

async function main() {
  const headers = API_TOKEN ? { 'X-Api-Key': API_TOKEN } : {};

  console.log(`[1/3] 正在通过本地守护接口启动 #${SERIAL_NUMBER} 号指纹环境...`);
  const startUrl = new URL('/api/v1/browser/start', LOCAL_API_BASE);
  startUrl.searchParams.set('serial_number', SERIAL_NUMBER);

  const res = await fetch(startUrl, { headers });
  const json = await res.json();

  if (json.code !== 0) {
    throw new Error(`启动失败 (HTTP ${res.status}): ${json.msg || JSON.stringify(json)}`);
  }

  const wsEndpoint = json.data.ws.puppeteer;
  console.log(`[2/3] 环境已就绪，CDP WebSocket: ${wsEndpoint}`);

  const browser = await chromium.connectOverCDP(wsEndpoint);
  try {
    const context = browser.contexts()[0];
    const page = context.pages()[0] || (await context.newPage());

    await page.goto('https://browserleaks.com/ip', {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });

    console.log(`[3/3] 页面加载完成 | 标题: ${await page.title()} | URL: ${page.url()}`);
  } finally {
    // browser.close() 仅断开 CDP 控制连接，不会强制杀死用户正在查看的指纹窗口
    await browser.close();
  }
}

main().catch((err) => {
  console.error('执行出错:', err.message);
  process.exitCode = 1;
});
