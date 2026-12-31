import { apiCatalog } from '@/lib/openapi';
import { SERVER } from '@/lib/mcpServer';

// /.well-known/api-catalog (RFC 9727): points to /openapi.json
export const GET = () => apiCatalog(SERVER);
