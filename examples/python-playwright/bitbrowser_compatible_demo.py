"""
梦真AI浏览器 (MengZhen AI Browser) — 比特浏览器 (BitBrowser) 兼容接口 Python + Playwright 示例
官网: https://www.mengzhen.net/browser

原有比特浏览器 Python 脚本可复用 POST /api/v1/browser/open 与 /api/v1/browser/close 结构无缝迁移。
用法:
    pip install -r requirements.txt
    set MZ_API_TOKEN=你的LocalApiToken
    set MZ_PROFILE_ID=你的环境ID
    python bitbrowser_compatible_demo.py
"""

import os
import requests
from playwright.sync_api import sync_playwright

BASE_URL = os.getenv("MZ_LOCAL_API", "http://127.0.0.1:54388")
API_TOKEN = os.getenv("MZ_API_TOKEN", "")
PROFILE_ID = os.getenv("MZ_PROFILE_ID", "")


def main() -> None:
    if not PROFILE_ID:
        raise ValueError("请先通过环境变量 MZ_PROFILE_ID 指定要启动的环境 ID")

    headers = {"Content-Type": "application/json"}
    if API_TOKEN:
        headers["X-Api-Key"] = API_TOKEN

    print(f"[1/3] 正在通过 POST /api/v1/browser/open 启动环境 {PROFILE_ID}...")
    resp = requests.post(
        f"{BASE_URL}/api/v1/browser/open",
        json={"id": PROFILE_ID},
        headers=headers,
        timeout=30,
    ).json()

    if not resp.get("success"):
        raise RuntimeError(f"启动环境失败: {resp}")

    ws_endpoint = resp["data"]["ws"]
    print(f"[2/3] CDP WebSocket 已连接: {ws_endpoint}")

    with sync_playwright() as p:
        browser = p.chromium.connect_over_cdp(ws_endpoint)
        context = browser.contexts[0]
        page = context.pages[0] if context.pages else context.new_page()

        page.goto("https://pixelscan.net", wait_until="domcontentloaded")
        print(f"[3/3] 页面标题: {page.title()}")
        browser.close()


if __name__ == "__main__":
    main()
