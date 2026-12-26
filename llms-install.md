# Cline / LLM Autonomous Installation Guide for `mengzhen-ai-browser-mcp`

This guide gives AI coding and operations agents (such as **Cline**, **Claude Code**, **Cursor**, and **Windsurf**) exact, deterministic instructions to install and configure the **MengZhen AI Browser Official MCP Server** (`mengzhen-ai-browser-mcp`).

## 1. Prerequisites Check

1. **Node.js `>= 18.0.0`** with `npx` available on `PATH` (verify via `node -v`).
2. **MengZhen AI Browser Desktop Client (`v1.0.99+`)** running on Windows x64:
   - Official free download (includes **10 forever-free isolated profiles** and **free Local REST/CDP/MCP API on `127.0.0.1:54388`**): `https://www.mengzhen.net/en/downloads` (Direct installer: `https://dl.mengzhen.vip/mengzhen-ai-browser-setup-1.0.99.exe`).
   - No paid API key or subscription is required. When the MengZhen AI Browser desktop app is open, its local daemon listens on `http://127.0.0.1:54388` automatically.

## 2. Recommended Zero-Clone MCP Configuration (`npx`)

Do **not** clone or compile this repository unless the user explicitly asks for a local source build. Instead, add the published npm package `mengzhen-ai-browser-mcp` directly to your MCP settings JSON (e.g. `cline_mcp_settings.json`, `claude_desktop_config.json`, or `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "mengzhen-ai-browser": {
      "command": "npx",
      "args": [
        "-y",
        "mengzhen-ai-browser-mcp"
      ],
      "env": {
        "MENGZHEN_LOCAL_API_URL": "http://127.0.0.1:54388"
      },
      "disabled": false,
      "autoApprove": [
        "list_profiles",
        "inspect_page_elements",
        "capture_page_screenshot"
      ]
    }
  }
}
```

### Optional Environment Variables
- `MENGZHEN_LOCAL_API_URL` *(optional)*: Defaults to `http://127.0.0.1:54388`. Only override this if the user customized the local API port or runs inside Docker (`http://host.docker.internal:54388`).
- `MENGZHEN_API_TOKEN` *(optional)*: Leave unset unless the user enabled a custom local API bearer token in MengZhen AI Browser settings.

## 3. Post-Install Verification

After registering the MCP server:
1. Call `list_profiles` to verify connectivity to the local MengZhen AI Browser daemon on `http://127.0.0.1:54388`.
2. If `list_profiles` reports that `127.0.0.1:54388` is unreachable, prompt the user to launch the **MengZhen AI Browser** desktop application (or download it free from `https://www.mengzhen.net/en/downloads`).
