// The protocol half of the site's MCP server (Model Context Protocol, modelcontextprotocol.io), with no dependencies: the tools are in lib/mcpTools.js,
// the address is /mcp/. The same file runs on the Golden City Remodeling and Quality Roofing Specialists sites: change both together.
// It speaks both generations of the protocol on one address (spec 2026-07-28, "Dual-era"):
//   modern (2026-07-28): no handshake; every request carries its version in params._meta and in the headers; server/discover describes the server
//   legacy (2025-11-25 and earlier): initialize, then plain requests. Most assistants still use this one.
// Stateless: no sessions, no push stream, one JSON answer per POST. Public on purpose, so any Origin may call it; the one tool that sends something has
// its own checks and limit.
const MODERN = ['2026-07-28'];
const LEGACY = ['2025-11-25', '2025-06-18', '2025-03-26'];
export const MCP_VERSIONS = [...MODERN, ...LEGACY];
const KEY = 'io.modelcontextprotocol/';
const DAY = 86400000;

export const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name',
};

class RpcError extends Error {
  constructor(code, message, status = 200, data) {
    super(message);
    Object.assign(this, { code, status, data });
  }
}

const decodeHeader = (v) => {
  const m = /^=\?base64\?(.*)\?=$/.exec(v || '');
  return m ? Buffer.from(m[1], 'base64').toString('utf8') : v;
};
export const clientIP = (request) => request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
const say = (text, isError) => ({ content: [{ type: 'text', text }], ...(isError ? { isError: true } : {}) });

// server: { name, title, description, version, instructions, siteUrl, icon, tools }
export function mcpHandlers(server) {
  const { tools } = server;
  const info = { name: server.name, title: server.title, version: server.version };
  const listed = tools.map(({ name, title, description, inputSchema, annotations }) => ({ name, title, description, inputSchema, annotations: { title, ...annotations } }));

  // Which generation a request belongs to; throws when its version or headers don't add up
  function eraOf(msg, headers) {
    const header = headers.get('mcp-protocol-version');
    const meta = msg.params?._meta;
    const asked = meta?.[`${KEY}protocolVersion`] ?? header;
    const modern = meta?.[`${KEY}protocolVersion`] !== undefined || MODERN.includes(header) || msg.method === 'server/discover';
    if (msg.method !== 'initialize' && asked && !MCP_VERSIONS.includes(asked)) throw new RpcError(-32022, 'Unsupported protocol version', 400, { supported: MCP_VERSIONS, requested: asked });
    if (!modern) return false;
    if (typeof meta?.[`${KEY}protocolVersion`] !== 'string' || typeof meta?.[`${KEY}clientCapabilities`] !== 'object') throw new RpcError(-32602, `Every request needs _meta with ${KEY}protocolVersion and ${KEY}clientCapabilities`, 400);
    const expect = [['MCP-Protocol-Version', meta[`${KEY}protocolVersion`]], ['Mcp-Method', msg.method], ...(msg.method === 'tools/call' ? [['Mcp-Name', msg.params?.name]] : [])];
    for (const [name, value] of expect) {
      if (decodeHeader(headers.get(name)) !== value) throw new RpcError(-32020, `Header mismatch: ${name} must be present and match the request body`, 400);
    }
    return true;
  }

  async function run({ method, params }, modern, context) {
    if (method === 'tools/list') return { tools: listed, ...(modern && { ttlMs: DAY / 24, cacheScope: 'public' }) };
    if (method === 'tools/call') {
      const tool = tools.find((t) => t.name === params?.name);
      if (!tool) throw new RpcError(-32602, `Unknown tool: ${params?.name}`);
      const args = params?.arguments ?? {};
      if (typeof args !== 'object' || Array.isArray(args)) throw new RpcError(-32602, 'arguments must be an object');
      try {
        return await tool.run(args, context);
      } catch (err) {
        console.error('[mcp]', tool.name, err);
        return say(`The tool could not finish. ${server.fallback}`, true);
      }
    }
    if (modern && method === 'server/discover') return { supportedVersions: MCP_VERSIONS, capabilities: { tools: {} }, instructions: server.instructions, ttlMs: DAY / 24, cacheScope: 'public' };
    if (!modern && method === 'initialize') {
      const wanted = params?.protocolVersion;
      return { protocolVersion: LEGACY.includes(wanted) ? wanted : LEGACY[0], capabilities: { tools: {} }, serverInfo: info, instructions: server.instructions };
    }
    if (!modern && method === 'ping') return {};
    throw new RpcError(-32601, `Method not found: ${method}`, modern ? 404 : 200);
  }

  const json = (body, status = 200) => Response.json(body, { status, headers: { ...CORS, 'Cache-Control': 'no-store' } });
  const fail = (id, e) => json({ jsonrpc: '2.0', id: id ?? null, error: { code: e.code || -32603, message: e.code ? e.message : 'Internal error', ...(e.data && { data: e.data }) } }, e.status || 200);

  async function POST(request) {
    let msg;
    try {
      msg = await request.json();
    } catch {
      return fail(null, new RpcError(-32700, 'Parse error', 400));
    }
    if (!msg || Array.isArray(msg) || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return fail(msg?.id, new RpcError(-32600, 'Invalid Request', 400));
    if (msg.id === undefined) return new Response(null, { status: 202, headers: CORS }); // a notification: nothing to answer
    try {
      const modern = eraOf(msg, request.headers);
      const result = await run(msg, modern, { ip: clientIP(request) });
      return json({ jsonrpc: '2.0', id: msg.id, result: modern ? { resultType: 'complete', ...result, _meta: { [`${KEY}serverInfo`]: info } } : result });
    } catch (e) {
      return fail(msg.id, e);
    }
  }
  const OPTIONS = () => new Response(null, { status: 204, headers: CORS });

  // A person who opens the address gets the page that explains it; an assistant asking for the old push stream gets 405
  const GET = (request) =>
    request.headers.get('accept')?.includes('text/html')
      ? new Response(server.page(), { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
      : new Response('POST a JSON-RPC 2.0 request to this address.', { status: 405, headers: { ...CORS, Allow: 'POST, OPTIONS' } });
  return { GET, POST, OPTIONS };
}

// ---------- Discovery ----------
const discoveryFile = (body, type) => new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': type, 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' } });
const CARD = 'application/mcp-server-card+json';

// /mcp/server-card/: the MCP Server Card (SEP-2127)
export const serverCard = (s) =>
  discoveryFile({
    $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
    name: s.name, title: s.title, description: s.description, version: s.version, websiteUrl: `${s.siteUrl}/`,
    icons: [{ src: `${s.siteUrl}${s.icon}`, mimeType: 'image/png' }],
    remotes: [{ type: 'streamable-http', url: `${s.siteUrl}/mcp/`, supportedProtocolVersions: MCP_VERSIONS }],
  }, CARD);

// /.well-known/ai-catalog.json (ai-catalog.io, v0.9): where an assistant given only the domain finds the card
export const aiCatalog = (s) => {
  const host = new URL(s.siteUrl).hostname;
  return discoveryFile({
    specVersion: '0.9',
    host: { displayName: s.title, identifier: `did:web:${host}` },
    entries: [{ identifier: `urn:air:${host}:mcp:${s.name.split('/')[1]}`, type: CARD, url: `${s.siteUrl}/mcp/server-card/` }, { identifier: `urn:air:${host}:api:${s.name.split('/')[1]}`, type: 'application/vnd.oai.openapi+json;version=3.1', url: `${s.siteUrl}/openapi.json` }],
  }, 'application/ai-catalog+json');
};

// /.well-known/mcp.json: the older, informal pointer some tools still look for, in the shape of a client's own settings file
export const mcpManifest = (s) => discoveryFile({ mcpServers: { [s.slug]: { type: 'http', url: `${s.siteUrl}/mcp/`, description: s.description } } }, 'application/json');

// ---------- How to connect, for the page at /mcp/ ----------
export const connectSteps = (s) => {
  const url = `${s.siteUrl}/mcp/`;
  return [
    { title: 'Claude', text: 'In the settings, open Connectors, choose to add a custom connector and paste the address. No sign-in is needed.', copy: url },
    { title: 'Claude Code', text: 'Run this once in a terminal.', copy: `claude mcp add --transport http ${s.slug} ${url}` },
    { title: 'ChatGPT and other assistants', text: 'Look for “custom connector” or “MCP server” in the settings and paste the same address. It uses streamable HTTP and no authentication. Some plans don’t offer this yet.', copy: url },
    { title: 'Cursor, VS Code and other apps with a settings file', text: 'Add this to the app’s MCP settings. VS Code names the outer key “servers”.', copy: JSON.stringify({ mcpServers: { [s.slug]: { type: 'http', url } } }, null, 2) },
  ];
};
