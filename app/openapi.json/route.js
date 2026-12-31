import { openapiFile } from '@/lib/openapi';
import { SERVER } from '@/lib/mcpServer';

// /openapi.json: the site's tools for AI assistants, described in the OpenAPI format (lib/openapi.js)
export const GET = () => openapiFile(SERVER);
