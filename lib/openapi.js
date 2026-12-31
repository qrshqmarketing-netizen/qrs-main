import { CORS, clientIP } from './mcp';

// The site's AI tools (lib/mcpTools.js) as plain web addresses, for assistants that read an OpenAPI file instead of speaking MCP, and that file itself.
// The same file runs on the Golden City Remodeling and Quality Roofing Specialists sites: change both together.
//   GET  /v1/<tool>/   the read-only tools, inputs in the query string
//   POST /v1/<tool>/   the one tool that sends a real request, inputs as JSON; it keeps its own checks and limit
//   /openapi.json      built from the tools, so it always matches them
// Descriptions stay within 300 characters: ChatGPT's actions refuse longer ones.
const slug = (tool) => tool.name.replace(/_/g, '-');
const reads = (tool) => tool.annotations?.readOnlyHint === true;
const operationId = (tool) => tool.name.replace(/_(.)/g, (_, c) => c.toUpperCase());
const IGNORED = /^(utm_.+|gclid|fbclid|msclkid|ref|lang|_|v)$/; // tracking and cache-buster parameters: dropped, not refused
const MAX = 4000;

const short = (s, max = 300) => {
  if (s.length <= max) return s;
  let out = '';
  for (const part of s.split(/(?<=[.!?]) /)) {
    if (out.length + part.length + 1 > max) break;
    out += (out && ' ') + part;
  }
  return out || `${s.slice(0, max - 1)}…`;
};

const answer = (body, status, extra) => Response.json(body, { status, headers: { ...CORS, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', ...extra } });
const refuse = (status, error, message, more) => answer({ ok: false, error, message, ...more }, status);

// Checks the inputs against the tool's own schema and names the one that has to change
function problem({ inputSchema }, args) {
  const props = inputSchema.properties || {};
  for (const key of Object.keys(args)) {
    if (!props[key]) return { error: 'unknown_parameter', parameter: key, message: `There is no parameter "${key}".`, allowed: Object.keys(props) };
  }
  for (const key of inputSchema.required || []) {
    if (args[key] === undefined || args[key] === '') return { error: 'missing_parameter', parameter: key, message: `"${key}" is required: ${props[key].description}` };
  }
  for (const [key, value] of Object.entries(args)) {
    const { type, enum: allowed } = props[key];
    if (typeof value !== type) return { error: 'wrong_type', parameter: key, message: `"${key}" must be a ${type}.` };
    if (type === 'string' && value.length > MAX) return { error: 'too_long', parameter: key, message: `"${key}" can be at most ${MAX} characters.` };
    if (allowed && !allowed.includes(value)) return { error: 'not_allowed', parameter: key, message: `"${key}" must be one of the allowed values.`, allowed };
  }
  return null;
}

export function apiHandlers(server) {
  const handle = (method) => async (request, { params }) => {
    const { tool: name } = await params;
    const tool = server.tools.find((t) => slug(t) === name);
    if (!tool) return refuse(404, 'unknown_endpoint', `See ${server.siteUrl}/openapi.json for the endpoints.`, { allowed: server.tools.map((t) => `/v1/${slug(t)}/`) });
    const needs = reads(tool) ? 'GET' : 'POST';
    if (method !== needs) return answer({ ok: false, error: 'wrong_method', message: `Use ${needs} for this address.` }, 405, { Allow: `${needs}, OPTIONS` });
    let args;
    if (method === 'GET') {
      args = Object.fromEntries([...new URL(request.url).searchParams].filter(([k]) => !IGNORED.test(k)));
    } else {
      try {
        args = await request.json();
      } catch {
        args = null;
      }
      if (!args || typeof args !== 'object' || Array.isArray(args)) return refuse(400, 'bad_json', 'Send the inputs as one JSON object.');
    }
    const wrong = problem(tool, args);
    if (wrong) return answer({ ok: false, ...wrong }, 400);
    try {
      const result = await tool.run(args, { ip: clientIP(request) });
      const text = result.content.map((c) => c.text).join('\n');
      if (result.isError) return refuse(422, 'not_done', text);
      return answer({ ok: true, text }, 200, method === 'GET' ? { 'Cache-Control': 'public, max-age=300' } : {});
    } catch (err) {
      console.error('[v1]', tool.name, err);
      return refuse(500, 'server_error', `This could not be finished. ${server.fallback}`);
    }
  };
  return { GET: handle('GET'), POST: handle('POST'), OPTIONS: () => new Response(null, { status: 204, headers: CORS }) };
}

export function openapi(server) {
  const { siteUrl, title, tools } = server;
  const ref = (name) => ({ content: { 'application/json': { schema: { $ref: `#/components/schemas/${name}` } } } });
  const paths = {};
  for (const tool of tools) {
    const { properties = {}, required = [] } = tool.inputSchema;
    const read = reads(tool);
    paths[`/v1/${slug(tool)}/`] = {
      [read ? 'get' : 'post']: {
        tags: [read ? 'Look up' : 'Request'],
        operationId: operationId(tool),
        summary: tool.title,
        description: read
          ? short(tool.description)
          : 'Sends a real request: the office will contact the person. Use it only after they gave you their own details and clearly said yes, then send person_agreed: true. It gives no price and books no time. Don’t repeat a request that was sent.',
        'x-openai-isConsequential': !read,
        security: [{}],
        ...(read
          ? { parameters: Object.entries(properties).map(([name, { description, examples, ...schema }]) => ({ name, in: 'query', required: required.includes(name), description, schema: { ...schema, maxLength: MAX }, ...(examples && { example: examples[0] }) })) }
          : { requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties, required, additionalProperties: false } } } } }),
        responses: {
          200: { description: read ? 'The answer, as Markdown text.' : 'The request was sent.', ...ref('Answer') },
          400: { description: 'An input has to change: the answer names it, with the allowed values when there is a list.', ...ref('Refusal') },
          422: { description: read ? 'Nothing matches, or the input can’t be used.' : 'Not sent. The message says why and how the person can reach the office instead.', ...ref('Refusal') },
          500: { description: 'A fault on our side.', ...ref('Refusal') },
        },
      },
    };
  }
  const list = tools.map((t) => `- ${reads(t) ? 'GET ' : 'POST'} /v1/${slug(t)}/: ${t.title}`).join('\n');
  const sends = tools.filter((t) => !reads(t)).map((t) => `/v1/${slug(t)}/`).join(', ');
  return {
    openapi: '3.1.0',
    info: {
      title: `${title}: tools for AI assistants`,
      version: server.version,
      summary: server.description,
      description: [
        server.instructions,
        `Every address is open: no key, no account, no sign-in.\n\n${list}`,
        `Only ${sends} sends anything. Everything else reads the same content as the website. Link the page an answer comes from.`,
        'A refusal is JSON with a code, a message in plain English, the parameter to change and, where there is a list, the allowed values. 4xx: change the request. 5xx: try once more, then give the person the phone number.',
        `The same tools are an MCP server at ${siteUrl}/mcp/. For reading, see ${siteUrl}/llms.txt.`,
      ].join('\n\n'),
      contact: { name: title, url: `${siteUrl}/contact-us/` },
    },
    servers: [{ url: siteUrl }],
    externalDocs: { description: 'The site as plain text, for AI assistants', url: `${siteUrl}/llms.txt` },
    tags: [{ name: 'Look up', description: 'Read only.' }, { name: 'Request', description: 'Sends a real request to the office, with the person’s consent.' }],
    security: [{}],
    paths,
    components: {
      schemas: {
        Answer: { type: 'object', required: ['ok', 'text'], properties: { ok: { type: 'boolean', const: true }, text: { type: 'string', description: 'The answer as Markdown, with page addresses' } } },
        Refusal: {
          type: 'object',
          required: ['ok', 'error', 'message'],
          properties: {
            ok: { type: 'boolean', const: false },
            error: { type: 'string', enum: ['missing_parameter', 'unknown_parameter', 'wrong_type', 'too_long', 'not_allowed', 'bad_json', 'not_done', 'unknown_endpoint', 'wrong_method', 'server_error'] },
            message: { type: 'string' },
            parameter: { type: 'string', description: 'The input to change' },
            allowed: { type: 'array', items: { type: 'string' }, description: 'The values that are accepted' },
          },
        },
      },
    },
  };
}

export const openapiFile = (server) =>
  new Response(JSON.stringify(openapi(server), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' } });

// /.well-known/api-catalog (RFC 9727): where a tool given only the domain finds the OpenAPI file
export const apiCatalog = ({ siteUrl }) =>
  new Response(JSON.stringify({ linkset: [{ anchor: `${siteUrl}/v1/`, 'service-desc': [{ href: `${siteUrl}/openapi.json`, type: 'application/vnd.oai.openapi+json;version=3.1' }], 'service-doc': [{ href: `${siteUrl}/llms.txt`, type: 'text/plain' }] }] }, null, 2), {
    headers: { 'Content-Type': 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600', 'X-Robots-Tag': 'noindex' },
  });
