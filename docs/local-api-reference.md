# 梦真AI浏览器（防关联指纹浏览器）Local API 接口参考文档 (Playwright / Puppeteer / Selenium)

**梦真AI浏览器**（C++ 双核防关联指纹浏览器）桌面客户端启动后，本地守护服务默认监听 `http://127.0.0.1:54388`（可通过环境变量 `ZHIWEN_LOCAL_CORE_PORT` 自定义端口），无需经过云端中转即可在本地直接拉起、查询和关闭独立的 C++ 防关联指纹环境，并返回标准 CDP WebSocket 调试地址。

- 防关联指纹浏览器官网：[https://www.mengzhen.net/browser](https://www.mengzhen.net/browser)
- 客户端下载：[https://www.mengzhen.net/downloads](https://www.mengzhen.net/downloads)

---

## 一、 本地安全鉴权 (Authentication)

为防止第三方恶意网页扫描本地端口，梦真AI浏览器默认支持 **本地 API 安全鉴权锁**。

当客户端开启鉴权锁时，请在所有 `/api/v1/browser/*` 请求中任选一种方式携带 `LocalApiToken`（可在桌面客户端系统设置中查看或重置）：

1. **请求头 `X-Api-Key`（推荐）**：
   ```http
   X-Api-Key: <你的 LocalApiToken>
   ```
2. **标准 Bearer 头**：
   ```http
   Authorization: Bearer <你的 LocalApiToken>
   ```

若未携带或令牌不匹配，接口将返回 `HTTP 401`：
```json
{
  "code": -1,
  "success": false,
  "msg": "本地 API 已启用安全鉴权锁，请在请求头携带 X-Api-Key 或 Authorization: Bearer <LocalApiToken>"
}
```

---

## 二、 协议栈 A — `GET /api/v1/browser/*` 规范

支持按环境唯一 `user_id` 或客户端列表显示的窗口序号 `serial_number`（如 `1`、`2`）直接调用。

### 1. 启动环境 — `GET /api/v1/browser/start`

**请求参数（Query String）：**
- `user_id`（可选）：环境唯一 ID
- `serial_number`（可选）：客户端列表显示的窗口序号（如 `1`）

**请求示例：**
```bash
curl -H "X-Api-Key: <LocalApiToken>" \
  "http://127.0.0.1:54388/api/v1/browser/start?serial_number=1"
```

**成功响应（`HTTP 200`）：**
```json
{
  "code": 0,
  "msg": "success",
  "data": {
    "ws": {
      "puppeteer": "ws://127.0.0.1:59231/devtools/browser/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
      "selenium": "127.0.0.1:59231"
    },
    "debug_port": "59231",
    "webdriver": ""
  }
}
```

### 2. 关闭环境 — `GET /api/v1/browser/stop`

**请求示例：**
```bash
curl -H "X-Api-Key: <LocalApiToken>" \
  "http://127.0.0.1:54388/api/v1/browser/stop?serial_number=1"
```

**成功响应（`HTTP 200`）：**
```json
{
  "code": 0,
  "msg": "success"
}
```

### 3. 查询环境运行状态 — `GET /api/v1/browser/active`

- 传入 `user_id` 或 `serial_number` 时，返回单个窗口的在线状态与 `ws.puppeteer` 地址：
  ```json
  {
    "code": 0,
    "msg": "success",
    "data": {
      "status": "Active",
      "ws": {
        "puppeteer": "ws://127.0.0.1:59231/devtools/browser/..."
      }
    }
  }
  ```
- 不传参数时，返回本机当前所有运行中环境的状态集合。

---

## 三、 协议栈 B — `POST /api/v1/browser/*` 规范

### 1. 启动环境 — `POST /api/v1/browser/open`

启动指定 ID 的防关联环境（自动挂载该环境绑定的 SOCKS5/HTTP/HTTPS 代理隧道与云端最新快照），返回 CDP WebSocket 地址。

**请求示例：**
```http
POST http://127.0.0.1:54388/api/v1/browser/open
Content-Type: application/json
X-Api-Key: <LocalApiToken>

{
  "id": "profile_uuid_or_id"
}
```

**成功响应（`HTTP 200`）：**
```json
{
  "success": true,
  "data": {
    "id": "profile_uuid_or_id",
    "ws": "ws://127.0.0.1:59231/devtools/browser/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
    "http": "127.0.0.1:59231",
    "pid": 18420
  }
}
```

### 2. 关闭环境 — `POST /api/v1/browser/close`

安全关闭指定环境并触发加密会话快照保存。

**请求示例：**
```http
POST http://127.0.0.1:54388/api/v1/browser/close
Content-Type: application/json
X-Api-Key: <LocalApiToken>

{
  "id": "profile_uuid_or_id"
}
```

**成功响应（`HTTP 200`）：**
```json
{
  "success": true
}
```

---

## 四、 高阶增强能力：高并发平滑排队与仿真人逐字敲击

### 1. 高并发冷启动自动平滑排队（零 `429 Too Many Requests` 报错）
不同于传统本地接口人为限制“每秒 1 次调用”并抛出 `429` 中断脚本，梦真本地守护引擎内置**自适应冷启动并发排队池**（按本机 CPU 核心数自动调节同时冷启动进程数）。即便多线程脚本在同一秒并发请求启动 30 个不同窗口，所有 HTTP 请求也会在本地队列中平滑分批拉起并依次返回 `ws` 地址，既不抛 429 错误，也不压垮电脑内存。

### 2. 仿真人逐字敲击输入 — `POST /api/v1/browser/human-type`
针对前端禁用 `Ctrl+V` 粘贴事件（`onpaste`）或校验键盘击键间隔的登录框与支付绑卡表单，可调用本接口按真人 `35~85ms` 随机击键节奏逐字敲入自定义文本或本窗保险箱密码（无需暴露明文密码）：

```http
POST http://127.0.0.1:54388/api/v1/browser/human-type
Content-Type: application/json
X-Api-Key: <LocalApiToken>

{
  "id": "profile_uuid_or_id",
  "source": "custom",
  "text": "YourComplexString#2027"
}
```
> `source` 可选 `"custom"`（敲入 `text` 字段内容）、`"vault_password"`（盲敲本窗保险箱登录密码）、`"vault_account"` 或 `"totp"`。
