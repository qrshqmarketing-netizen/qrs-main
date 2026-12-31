import { apiHandlers } from '@/lib/openapi';
import { SERVER } from '@/lib/mcpServer';

// /v1/<tool>/: the addresses /openapi.json describes (lib/openapi.js)
export const { GET, POST, OPTIONS } = apiHandlers(SERVER);
