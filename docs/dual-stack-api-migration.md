# 指纹浏览器双栈标准 Local API 平滑接入与批量环境导入指南（梦真AI浏览器）

针对拥有多窗口矩阵的跨境电商团队、海外社媒运营与 RPA 技术工作室，**梦真AI浏览器（C++ 双核防关联指纹浏览器）** 提供了**「环境配置一键批量导入 + 行业双栈标准指纹浏览器 Local API 协议支持」**，无需重写既有自动化工程即可平滑接入。

---

## 一、 既有自动化脚本如何 1 分钟对接？

梦真本地守护引擎（默认地址 `http://127.0.0.1:54388`）原生同时支持业界主流的两套标准本地控制协议：

### 1. 使用 `GET /api/v1/browser/start` 规范的脚本
- **请求地址**：`http://127.0.0.1:54388/api/v1/browser/start?serial_number=1`（或传入 `user_id=<环境ID>`）
- **返回字段映射**：
  - `resp.data.ws.puppeteer` -> 直接传给 Playwright `connect_over_cdp()` 或 Puppeteer `connect({ browserWSEndpoint })`
  - `resp.data.ws.selenium` / `resp.data.debug_port` -> 直接传给 Selenium `debuggerAddress`
- **关闭接口**：`GET http://127.0.0.1:54388/api/v1/browser/stop?serial_number=1`

### 2. 使用 `POST /api/v1/browser/open` 规范的脚本
- **请求地址**：`POST http://127.0.0.1:54388/api/v1/browser/open`
- **请求体与返回字段**：JSON 请求体传入 `{ "id": "<环境ID>" }`，读取返回的 `data.ws` 与 `data.http` 即可直接驱动 Playwright / Puppeteer。
- **关闭接口**：`POST http://127.0.0.1:54388/api/v1/browser/close`

> **安全提示**：如客户端启用了本地 API 安全鉴权锁，只需在 HTTP Header 中添加 `'X-Api-Key': '<LocalApiToken>'` 即可。

---

## 二、 存量环境、Cookie 与代理如何批量导入？

在梦真AI浏览器桌面客户端点击顶部 **「导入 / 搬家」**，支持三种批量导入方式：

1. **本机环境配置识别导入**：快速扫描并还原本地环境基础档案。
2. **Excel / CSV / JSON 批量导入**：一键批量导入数百个窗口的名称、分组、平台网址、账密备注、Cookie JSON 以及 `SOCKS5 / HTTP / HTTPS` 代理列表。
3. **加密口令接户**：团队间交接环境支持加密口令安全接收，避免明文传输敏感 Cookie 文件。

---

## 三、 接入后的核心工程保障

1. **持续更新的 C++ 双物理引擎 + 老号锁核保护**：新建环境可使用持续跟进主线的稳定版 Chromium 或 Firefox (Camoufox) 异构底座；存量老店铺支持永久锁定原代内核版本（受管升级前自动保存本地双备份，支持一键回退）。
2. **开窗前断网阻断与磁盘无损迁移**：每次启动自动拦截失效代理防裸奔，支持一键将沙盒缓存目录迁至 D/E 盘释放系统盘空间。
3. **高性价比多员工协作**：套餐自带充足员工席位配额，支持禁止员工导出明文 Cookie 与禁用 F12 调试，详情可前往 [梦真AI浏览器（防关联指纹浏览器官网）](https://www.mengzhen.net/browser) 查看。
