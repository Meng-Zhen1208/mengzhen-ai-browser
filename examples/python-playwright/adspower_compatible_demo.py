"""
梦真AI浏览器 (MengZhen AI Browser) — AdsPower 兼容接口 Python + Playwright 示例
官网: https://www.mengzhen.net/browser

原有 AdsPower Python 自动化脚本只需把端口改为 54388 即可直接运行。
用法:
    pip install -r requirements.txt
    set MZ_API_TOKEN=你的LocalApiToken
    set MZ_SERIAL=1
    python adspower_compatible_demo.py
"""

import os
import requests
from playwright.sync_api import sync_playwright

BASE_URL = os.getenv("MZ_LOCAL_API", "http://127.0.0.1:54388")
API_TOKEN = os.getenv("MZ_API_TOKEN", "")
SERIAL_NUMBER = os.getenv("MZ_SERIAL", "1")


def main() -> None:
    headers = {"X-Api-Key": API_TOKEN} if API_TOKEN else {}

    print(f"[1/3] 正在启动 #{SERIAL_NUMBER} 号梦真防关联指纹窗口...")
    resp = requests.get(
        f"{BASE_URL}/api/v1/browser/start",
        params={"serial_number": SERIAL_NUMBER},
        headers=headers,
        timeout=30,
    ).json()

    if resp.get("code") != 0:
        raise RuntimeError(f"启动环境失败: {resp}")

    ws_endpoint = resp["data"]["ws"]["puppeteer"]
    print(f"[2/3] CDP WebSocket 已就绪: {ws_endpoint}")

    with sync_playwright() as p:
        browser = p.chromium.connect_over_cdp(ws_endpoint)
        context = browser.contexts[0]
        page = context.pages[0] if context.pages else context.new_page()

        page.goto("https://browserleaks.com/webrtc", wait_until="domcontentloaded")
        print(f"[3/3] 访问成功，当前标题: {page.title()}")
        browser.close()


if __name__ == "__main__":
    main()
