#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  type Tool,
} from '@modelcontextprotocol/sdk/types.js';

const DEFAULT_LOCAL_API_URL = 'http://127.0.0.1:54388';

function resolveLocalMcpEndpoint(): string {
  const raw = (
    process.env.MENGZHEN_LOCAL_API_URL ||
    process.env.MZ_MCP_URL ||
    DEFAULT_LOCAL_API_URL
  )
    .trim()
    .replace(/\/+$/, '');
  return raw.endsWith('/mcp') ? raw : `${raw}/mcp`;
}

function resolveApiToken(): string {
  return (process.env.MENGZHEN_API_TOKEN || process.env.MZ_API_TOKEN || '').trim();
}

const PROFILE_ID_DESC =
  'Target profile identifier: sequence number (e.g. "1", "#001"), comma-separated batch ("1,2,3"), "running" (all open profiles), "all", profile name, or UUID.';

const PROFILE_IDS_PROP = {
  type: 'array',
  items: { type: 'string' },
  description:
    'Concurrent multi-window targets executed in parallel (e.g. ["1", "2", "3"] or ["running"] for all active windows).',
} as const;

export const MENGZHEN_MCP_TOOLS: Tool[] = [
  {
    name: 'list_profiles',
    description:
      'List all isolated antidetect browser profiles on the workstation (including sequence #001/#002, name, target platform, proxy region, 2FA vault status, and runtime state).',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'open_browser',
    description:
      'Launch one or multiple isolated multi-version C++ Chromium / Firefox antidetect browser profiles concurrently, aligning proxy timezone/language/WebRTC and restoring AES-256-GCM encrypted session state.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
      },
    },
  },
  {
    name: 'close_browser',
    description:
      'Cleanly close one or multiple running antidetect browser profiles concurrently and persist encrypted cookies/IndexedDB snapshots.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
      },
    },
  },
  {
    name: 'navigate_page',
    description:
      'Navigate one or multiple isolated profiles to a URL (or assign distinct URLs per profile via urls[]) in the background over CDP without hijacking the physical mouse.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        url: { type: 'string', description: 'Target http:// or https:// URL.' },
        urls: {
          type: 'array',
          items: { type: 'string' },
          description:
            'Optional per-window URL list assigned concurrently in order, or explicit "1=https://..." pairs.',
        },
        newTab: { type: 'boolean', description: 'Open in a new tab instead of the active tab.' },
      },
    },
  },
  {
    name: 'inspect_page_elements',
    description:
      'Extract interactive DOM inputs, buttons, selects, and file inputs across one or multiple profiles concurrently, assigning compact element refs (e1, e2, ...) and flagging high-risk actions.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        selectorFilter: { type: 'string', description: 'Optional CSS selector scope.' },
      },
    },
  },
  {
    name: 'fill_input',
    description:
      'Type text with human-cadence keystrokes into an input field across one or multiple profiles concurrently via background CDP virtual input.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        target: {
          type: 'string',
          description: 'Element ref (e.g. "e3"), CSS selector, or placeholder/label text.',
        },
        value: { type: 'string', description: 'Text value to enter.' },
        clearFirst: {
          type: 'boolean',
          description: 'Clear existing field text before typing (default: true).',
        },
        pressEnter: {
          type: 'boolean',
          description: 'Press Enter after typing (default: false).',
        },
      },
      required: ['target', 'value'],
    },
  },
  {
    name: 'fill_2fa_code',
    description:
      'Generate a live 6-digit TOTP 2FA code directly inside the profile encrypted vault and blind-fill it into the verification field without exposing raw TOTP secrets.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        target: {
          type: 'string',
          description: '2FA input element ref (e.g. "e5") or CSS selector.',
        },
      },
      required: ['target'],
    },
  },
  {
    name: 'select_option',
    description:
      'Select an option by visible label or value in a <select> dropdown across one or multiple profiles concurrently.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        target: { type: 'string', description: 'Dropdown element ref or CSS selector.' },
        optionValueOrText: {
          type: 'string',
          description: 'Option visible text or value attribute.',
        },
      },
      required: ['target', 'optionValueOrText'],
    },
  },
  {
    name: 'click_element',
    description:
      'Click a button or link using humanized Bezier-curve virtual pointer trajectories across one or multiple profiles concurrently (protected by draft-only payment/delete guardrails).',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        target: {
          type: 'string',
          description: 'Element ref (e.g. "e8"), button text, or CSS selector.',
        },
      },
      required: ['target'],
    },
  },
  {
    name: 'upload_local_file',
    description:
      'Inject local media, product images, videos, or spreadsheets into a file upload input across one or multiple profiles without opening OS file dialogs.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        target: {
          type: 'string',
          description: 'File input ref or CSS selector (auto-detects first file input if omitted).',
        },
        filePaths: {
          type: 'array',
          items: { type: 'string' },
          description: 'Absolute local paths of files to upload.',
        },
      },
      required: ['filePaths'],
    },
  },
  {
    name: 'capture_page_screenshot',
    description:
      'Silently capture viewport screenshots of one or multiple running profiles in the background over CDP.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
      },
    },
  },
  {
    name: 'arrange_windows',
    description:
      'Tile running antidetect browser windows into an organized desktop grid layout (or tile only specific profileIds without disturbing other windows).',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: 'Optional specific window IDs (e.g. "1,2,3").' },
        profileIds: PROFILE_IDS_PROP,
        layout: {
          type: 'string',
          enum: [
            'auto_grid',
            'grid_2x2',
            'grid_3x2',
            'horizontal_split',
            'cascade',
            'custom_grid',
          ],
        },
        cols: { type: 'number', description: 'Column count (1-8) when layout is custom_grid.' },
      },
    },
  },
  {
    name: 'batch_parallel',
    description:
      'Execute heterogeneous or multi-URL actions across multiple isolated browser profiles simultaneously in a single parallel batch.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
        urls: {
          type: 'array',
          items: { type: 'string' },
          description: 'Concurrent URLs distributed across target profiles or "1=https://..." pairs.',
        },
        tasks: {
          type: 'array',
          description: 'Heterogeneous parallel tasks, each specifying a tool and profile arguments.',
          items: {
            type: 'object',
            properties: {
              tool: { type: 'string' },
              profileId: { type: 'string' },
              profileIds: { type: 'array', items: { type: 'string' } },
              url: { type: 'string' },
              newTab: { type: 'boolean' },
              target: { type: 'string' },
              value: { type: 'string' },
              clearFirst: { type: 'boolean' },
              pressEnter: { type: 'boolean' },
              optionValueOrText: { type: 'string' },
              filePaths: { type: 'array', items: { type: 'string' } },
              selectorFilter: { type: 'string' },
            },
            required: ['tool'],
          },
        },
        arrangeLayout: {
          type: 'string',
          enum: [
            'auto_grid',
            'grid_2x2',
            'grid_3x2',
            'horizontal_split',
            'cascade',
            'custom_grid',
          ],
          description: 'Optional window grid layout applied after parallel tasks complete.',
        },
      },
    },
  },
  {
    name: 'start_cookie_warmer',
    description:
      'Run automated profile pre-warming (pre_warm for fresh profiles) or zero-click session keep-alive checks (keep_alive for authenticated accounts).',
    inputSchema: {
      type: 'object',
      properties: {
        profileIds: {
          type: 'array',
          items: { type: 'string' },
          description: 'Target profile sequence numbers, names, or UUIDs.',
        },
        mode: { type: 'string', enum: ['pre_warm', 'keep_alive'] },
        dwellSeconds: {
          type: 'number',
          description: 'Base dwell time per site in seconds (4-60).',
        },
      },
      required: ['profileIds'],
    },
  },
  {
    name: 'get_totp_code',
    description:
      'Compute the current 6-digit TOTP 2FA verification code and remaining validity seconds for one or multiple profiles.',
    inputSchema: {
      type: 'object',
      properties: {
        profileId: { type: 'string', description: PROFILE_ID_DESC },
        profileIds: PROFILE_IDS_PROP,
      },
    },
  },
];

interface JsonRpcResponse {
  jsonrpc?: string;
  id?: string | number | null;
  result?: {
    isError?: boolean;
    content?: Array<Record<string, unknown>>;
  };
  error?: {
    code?: number;
    message?: string;
  };
}

async function forwardToolCallToLocalDaemon(
  name: string,
  args: Record<string, unknown>
): Promise<{
  isError?: boolean;
  content: Array<Record<string, unknown>>;
}> {
  const endpoint = resolveLocalMcpEndpoint();
  const token = resolveApiToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (token) {
    headers['X-Api-Key'] = token;
    headers['Authorization'] = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: Date.now(),
        method: 'tools/call',
        params: {
          name,
          arguments: args,
        },
      }),
      signal: AbortSignal.timeout(60_000),
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text:
            `Unable to reach MengZhen AI Browser local daemon at ${endpoint} (${detail}).\n` +
            '• [EN] Please install & launch the MengZhen AI Browser desktop client first (10 forever-free profiles): https://www.mengzhen.net/en/browser | Direct Downloads: https://www.mengzhen.net/en/downloads\n' +
            '• [中文] 请先下载并启动【梦真AI浏览器桌面客户端】（注册即送 10 个永久免费独立防关联环境，启动后自动监听本地 127.0.0.1:54388）：https://www.mengzhen.net/browser | 安装包下载：https://www.mengzhen.net/downloads\n' +
            '• [Docker / Remote] If connecting from a container, set MENGZHEN_LOCAL_API_URL=http://host.docker.internal:54388',
        },
      ],
    };
  }

  const rawText = await response.text();
  let payload: JsonRpcResponse;
  try {
    payload = JSON.parse(rawText) as JsonRpcResponse;
  } catch {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: `Unexpected non-JSON response (HTTP ${response.status}) from ${endpoint}: ${rawText.slice(0, 300)}`,
        },
      ],
    };
  }

  if (!response.ok || payload.error) {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text:
            payload.error?.message ||
            `MengZhen Local API returned HTTP ${response.status}. If Local API Token authentication is enabled, set MENGZHEN_API_TOKEN.`,
        },
      ],
    };
  }

  if (payload.result && Array.isArray(payload.result.content)) {
    return {
      isError: Boolean(payload.result.isError),
      content: payload.result.content,
    };
  }

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(payload.result ?? payload, null, 2),
      },
    ],
  };
}

export function createMengZhenMcpServer(): Server {
  const server = new Server(
    {
      name: 'mengzhen-ai-browser-mcp',
      version: '1.0.2',
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: MENGZHEN_MCP_TOOLS,
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const toolName = request.params.name;
    const args = (request.params.arguments ?? {}) as Record<string, unknown>;
    if (!MENGZHEN_MCP_TOOLS.some((t) => t.name === toolName)) {
      return {
        isError: true,
        content: [{ type: 'text', text: `Unknown tool: ${toolName}` }],
      };
    }
    return forwardToolCallToLocalDaemon(toolName, args);
  });

  return server;
}

async function main(): Promise<void> {
  const server = createMengZhenMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  process.stderr.write(
    `[mengzhen-ai-browser-mcp] Fatal error: ${err instanceof Error ? err.stack || err.message : String(err)}\n`
  );
  process.exit(1);
});
