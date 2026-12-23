# 梦真AI浏览器 Local API 接口参考文档 (Local API Reference)

梦真AI浏览器桌面客户端启动后，本地守护服务默认监听 `http://127.0.0.1:54388`（可通过环境变量 `ZHIWEN_LOCAL_CORE_PORT` 自定义端口），无需经过云端中转即可在本地直接拉起、查询和关闭独立的 `Chromium 130~158` 多世代 C++ 防关联指纹环境，并返回标准 CDP WebSocket 调试地址。

- 官方网站：[https://www.mengzhen.net/browser](https://www.mengzhen.net/browser)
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

## 二、 比特浏览器（BitBrowser）兼容接口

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

## 三、 AdsPower 兼容接口

适合原先基于 AdsPower Local API 构建自动化脚本的工作室无缝切换。支持按环境 `user_id` 或窗口序号 `serial_number`（如 `1`、`2`）直接调用。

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
