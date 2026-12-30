import { aiCatalog } from '@/lib/mcp';
import { SERVER } from '@/lib/mcpServer';

// /.well-known/ai-catalog.json: how an AI assistant given only the domain finds the MCP server
export const GET = () => aiCatalog(SERVER);
