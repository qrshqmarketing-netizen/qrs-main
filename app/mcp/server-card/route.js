import { serverCard } from '@/lib/mcp';
import { SERVER } from '@/lib/mcpServer';

// /mcp/server-card/: the MCP Server Card, the standard description of the site's MCP server
export const GET = () => serverCard(SERVER);
