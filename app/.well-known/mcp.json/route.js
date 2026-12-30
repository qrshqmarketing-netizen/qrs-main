import { mcpManifest } from '@/lib/mcp';
import { SERVER } from '@/lib/mcpServer';

// /.well-known/mcp.json: the older, informal pointer to the MCP server
export const GET = () => mcpManifest(SERVER);
