# 从 AdsPower / 比特浏览器无缝迁移到梦真AI浏览器指南

针对拥有 50 ~ 1000+ 窗口的跨境电商团队、海外社媒矩阵与 RPA 技术工作室，**梦真AI浏览器** 提供了**「环境数据一键搬家 + 自动化脚本双栈零改迁移」**方案，把切换工具的技术成本降到最低。

---

## 一、 自动化脚本如何 1 分钟完成切换？

梦真本地引擎（默认地址 `http://127.0.0.1:54388`）在协议层直接兼容主流指纹浏览器的两套标准接口：

### 场景 1：你原本使用 AdsPower 脚本
- **原本请求地址**：`http://local.adspower.net:50325/api/v1/browser/start?serial_number=1`（或 `user_id=xxx`）
- **迁移后请求地址**：`http://127.0.0.1:54388/api/v1/browser/start?serial_number=1`
- **返回 JSON 结构完全一致**：
  - `resp.data.ws.puppeteer` -> 直接传给 Playwright `connect_over_cdp()` 或 Puppeteer `connect({ browserWSEndpoint })`
  - `resp.data.ws.selenium` / `resp.data.debug_port` -> 直接传给 Selenium `debuggerAddress`

### 场景 2：你原本使用比特浏览器（BitBrowser）脚本
- **原本请求地址**：`POST http://127.0.0.1:54345/browser/open` 或 `/api/v1/browser/open`
- **迁移后请求地址**：`POST http://127.0.0.1:54388/api/v1/browser/open`
- **请求体与返回字段**：传入 `{ "id": "<环境ID>" }`，读取返回的 `data.ws` 与 `data.http` 即可直接驱动 Playwright / Puppeteer。

> **安全提示**：如客户端启用了本地 API 鉴权锁，只需在 HTTP Header 中加一行 `'X-Api-Key': '<LocalApiToken>'` 即可。

---

## 二、 存量环境、Cookie 与代理如何批量迁入？

在梦真AI浏览器桌面客户端点击顶部 **「导入 / 搬家」**，支持三种批量迁入方式：

1. **本机环境自动识别导入**：自动扫描并导入本机已有的浏览器环境配置。
2. **Excel / CSV / JSON 批量导入**：支持一键批量导入几百个窗口的名称、分组、平台网址、账密备注、Cookie JSON 以及 `SOCKS5 / HTTP / HTTPS` 代理列表。
3. **口令加密接户**：团队之间交接环境支持加密口令快速接收，无需明文传输敏感 Cookie 文件。

---

## 三、 迁移后的三大体验升级

1. **17 大双引擎 C++ 物理内核池（原代锁核 + 前沿跃升兼备）**：内置 **`Chromium 130 ~ 158` 全跨度 15 个世代纯血零 JS C++ 内核**（新建默认最新 `Chromium 158`）及 **`Camoufox 152 / 158`（Firefox Gecko C++ 异构内核）**。迁入的存量老店铺可 **1:1 锁定原世代内核**（保持 TLS 握手与 Client Hints 零突变，避免触发平台风控复审），新店铺与百窗矩阵则可跨代混排或一键受管升级并自带本地备份回滚。
2. **多窗口 AI Agent 接管**：除传统 Python/Node 脚本外，运营人员可直接用自然语言（或通过 MCP 接入 Claude / Cursor）并发巡检多个窗口的 WhatsApp / TikTok 询盘、批量自动填表存草稿与一键注入本地 2FA 动态验证码。
3. **大幅降低千窗与多员工席位成本**：更高的基础席位配额与透明灵活的套餐体系，详情可前往 [梦真AI浏览器官网](https://www.mengzhen.net/browser) 实时试算。
