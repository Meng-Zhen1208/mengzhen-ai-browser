/**
 * 梦真AI浏览器 (MengZhen AI Browser) — 多窗口毫秒级并发自动化示例
 * 同时拉起多个独立防关联指纹环境并并发巡检出口 IP / 页面状态
 *
 * 用法:
 *   $env:MZ_SERIALS="1,2,3"; $env:MZ_API_TOKEN="你的LocalApiToken"; npm run parallel
 */

import { chromium } from 'playwright-core';

const LOCAL_API_BASE = process.env.MZ_LOCAL_API || 'http://127.0.0.1:54388';
const API_TOKEN = process.env.MZ_API_TOKEN || '';
const SERIALS = (process.env.MZ_SERIALS || '1,2')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

async function runSingleProfile(serial) {
  const startUrl = new URL('/api/v1/browser/start', LOCAL_API_BASE);
  startUrl.searchParams.set('serial_number', serial);

  const res = await fetch(startUrl, {
    headers: API_TOKEN ? { 'X-Api-Key': API_TOKEN } : {},
  });
  const json = await res.json();
  if (json.code !== 0) {
    throw new Error(`[#${serial}] 启动失败: ${json.msg}`);
  }

  const browser = await chromium.connectOverCDP(json.data.ws.puppeteer);
  try {
    const context = browser.contexts()[0];
    const page = context.pages()[0] || (await context.newPage());
    await page.goto('https://api.ipify.org?format=json', {
      waitUntil: 'domcontentloaded',
      timeout: 25000,
    });
    const bodyText = (await page.textContent('body')) || '';
    return { serial, egressIpInfo: bodyText.trim() };
  } finally {
    await browser.close();
  }
}

async function main() {
  console.log(`正在并发驱动 ${SERIALS.length} 个独立指纹窗口: [${SERIALS.join(', ')}]...`);
  const results = await Promise.allSettled(SERIALS.map((s) => runSingleProfile(s)));

  for (const r of results) {
    if (r.status === 'fulfilled') {
      console.log(`✓ 窗口 #${r.value.serial} 独立出口验证:`, r.value.egressIpInfo);
    } else {
      console.error(`✗ 执行异常:`, r.reason?.message || r.reason);
    }
  }
}

main().catch(console.error);
