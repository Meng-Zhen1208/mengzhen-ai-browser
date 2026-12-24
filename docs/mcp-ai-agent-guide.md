# 指纹浏览器 MCP 协议接入指南：用 AI Agent 毫秒级并发操控梦真AI浏览器多指纹窗口

**梦真AI浏览器（C++ 双核防关联指纹浏览器）** 原生内置了面向防关联多账号场景深度优化的 **MCP（Model Context Protocol）服务**，让 Claude Desktop、Cursor、Windsurf、Antigravity 等 AI 智能体能够安全、静默、并发地操控本机防关联店铺窗口。

---

## 一、 核心架构优势

1. **全程走 CDP 虚拟输入静默通道，绝不抢占物理鼠标**
   - 传统桌面 RPA / Computer Use 会抢夺你的屏幕鼠标和键盘焦点，一次只能点一个窗口；
   - 梦真 MCP 引擎通过底层 Chromium DevTools Protocol 在后台直接驱动各独立指纹窗口，**你在前台正常聊天写文档，后台 10 个指纹窗口同时自动干活**。
2. **严守防关联边界，绝不误开系统普通 Chrome**
   - AI 的每一次跳转、截图、点击都在该窗口专属的 **C++ 反指纹沙盒 + 独立 SOCKS5/HTTP 代理隧道** 内执行，杜绝真实硬件指纹或本机 IP 串号。
3. **原生多窗口毫秒级并发（`profileIds` & `batch_parallel`）**
   - 支持传入 `["1", "2", "3"]` 或 `["running"]`（当前所有已打开窗口），底层通过 `Promise.all` 在同一毫秒同时向多窗口下发指令，无需串行排队。
4. **企业级 AI 安全护栏（默认开启）**
   - **高危动作拦截**：默认拦截“确认支付”、“删除店铺”、“立即扣费发布”等不可逆高危按钮，自动停在“保存草稿”交由人工复核。
   - **禁止明文导出 Cookie**：AI 可在页面内协助操作，但无法将店铺明文会话凭证窃取外发。
   - **本地保险箱 2FA 盲填**：AI 调用 `fill_2fa_code` 时，由本地内核直接计算并填入 6 位 TOTP 验证码，2FA 密钥全程不出本机加密保险箱。

---

## 二、 核心 MCP 工具清单

| 工具名称 | 功能说明 | 多窗并发支持 |
| :--- | :--- | :--- |
| `list_profiles` | 查询本机环境列表、分组、运行状态与代理地区 | - |
| `open_browser` / `close_browser` | 按窗口序号（如 `1,2,3`）或环境名批量拉起/关闭防关联窗口 | 支持批量并发 |
| `arrange_windows` | 多窗口一键自动并排排窗（`horizontal_split`, `grid_2x2`, `grid_3x2`, `auto_grid`） | 支持指定窗口或全部运行窗 |
| `navigate_page` | 控制单窗或多窗同时跳转指定业务网址 | 支持 `profileIds` 同跳或异构并发 |
| `inspect_page_elements` | 提取当前页面可交互元素语义编号（`e1`, `e2`...），省去高昂全图 Token 消耗 | 支持并发读取 |
| `fill_input` / `select_option` | 拟人轨迹自动填写商品标题、价格、表单与下拉框 | 支持并发填写 |
| `upload_local_file` | 免系统文件选择弹窗，直接向页面注入本地商品主图、视频或表格 | 支持多文件注入 |
| `fill_2fa_code` | 从本地加密保险箱自动填入当前窗口的 6 位 2FA 动态验证码 | 支持 |
| `capture_page_screenshot` | 后台静默截取单窗或全部运行窗口画面供多模态大模型视觉识图 | 支持批量并发截图 |
| `start_cookie_warmer` | 新环境按代理国家本土站点自动预热（`pre_warm`）与已登录老号零点击保活（`keep_alive`） | 支持批量并发 |

---

## 三、 一键接入主流 AI 客户端

1. 下载并打开 [梦真AI浏览器（防关联指纹浏览器桌面客户端）](https://www.mengzhen.net/downloads)（产品详情见 [梦真AI防关联指纹浏览器官网](https://www.mengzhen.net/browser)）。
2. 进入客户端 **「AI 助手 / MCP 智能体接入」** 页面，点击 **「一键绑定本机 AI 客户端」**，客户端会自动将本地 MCP 桥接配置写入 Claude Desktop / Cursor / Antigravity 等工具。
3. 直接用自然语言对 AI 说：
   - *“把 1、2、3 号窗口打开并横向并排排好”*
   - *“帮我后台截图看看 5 号窗口的 WhatsApp 有没有新客户询盘”*
   - *“对 1 号和 2 号新配好美国代理的窗口执行登号前本土 Cookie 预热”*
