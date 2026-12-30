import { mcpHandlers } from '@/lib/mcp';
import { SERVER } from '@/lib/mcpServer';

// /mcp/: the site's MCP server for AI assistants, and the page that explains it for people (lib/mcp.js, lib/mcpTools.js, lib/mcpServer.js)
export const { GET, POST, OPTIONS } = mcpHandlers(SERVER);
