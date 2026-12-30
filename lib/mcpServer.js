import { BUSINESS, PHONE, SITE_URL } from '@/data/site';
import { connectSteps } from './mcp';
import { TOOLS } from './mcpTools';

// Who the site's MCP server says it is (app/mcp/route.js, the server card and the files in /.well-known/)
export const SERVER = {
  name: 'com.qualityroofingspecialists/site',
  slug: 'quality-roofing-specialists',
  title: BUSINESS.legalName,
  description: 'Check roofing service areas, look up services and projects, and request a free estimate.', // at most 100 characters
  version: '2.0.0',
  siteUrl: SITE_URL,
  icon: '/apple-touch-icon.png',
  fallback: `Call ${PHONE}.`,
  instructions:
    `Tools for ${SITE_URL}, the site of Quality Roofing Specialists, a licensed roofing contractor in California. Answer from the tools and link the page an answer comes from. ` +
    'request_estimate is the only tool that sends anything: it creates a real lead, so use it only with the person’s own details and their clear yes.',
  tools: TOOLS,
  page: () => landingPage(),
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// What a person sees at /mcp/ (linked from the footer)
function landingPage() {
  const steps = connectSteps(SERVER).map((s, i) => `<div class="step"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="box"><code id="c${i}">${esc(s.copy)}</code><button class="copy" aria-label="Copy for ${esc(s.title)}" onclick="copyText(this,'c${i}')">Copy</button></div></div>`).join('\n');
  const toolRows = TOOLS.map(
    (t) =>
      `<div class="tool"><div class="tool-head"><b>${esc(t.title)}</b></div><p>${esc(t.description.split(/(?<=\.) /)[0])}</p></div>`
  ).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Connect your AI assistant to ${esc(BUSINESS.name)}</title>
<meta name="description" content="Connect Claude, ChatGPT or another AI assistant to ${esc(BUSINESS.name)} to check your ZIP code, look up roofing services and request a free estimate.">
<link rel="canonical" href="${SITE_URL}/mcp/">
<link rel="alternate" type="application/ai-catalog+json" href="/.well-known/ai-catalog.json">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root{--navy:#062d57;--gold:#d4b572;--gold-ink:#826a35;--muted:#5b6b7c;--line:#e4eaf0;--wash:#f5f8fb}
  *{box-sizing:border-box}
  body{margin:0;font-family:'Open Sans',ui-sans-serif,system-ui,sans-serif;color:var(--navy);background:var(--wash);line-height:1.6}
  .wrap{max-width:760px;margin:0 auto;padding:56px 20px 80px}
  .brand{display:flex;align-items:center;gap:10px;margin-bottom:32px}
  .brand img{height:34px;width:auto;display:block}
  .brand span{font-weight:600;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--gold-ink);background:rgba(212,181,114,.16);padding:4px 10px;border-radius:999px}
  h1{font-size:clamp(28px,5vw,38px);font-weight:700;letter-spacing:-.02em;margin:0 0 12px}
  .lead{font-size:17px;color:var(--muted);margin:0 0 36px;max-width:60ch}
  h2{font-size:18px;font-weight:600;margin:0 0 12px}
  section{margin-bottom:40px}
  .box{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px 18px;display:flex;align-items:flex-start;gap:12px}
  .box code{flex:1;min-width:0;padding:12px 0;font:14px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--navy);white-space:pre-wrap;overflow-wrap:anywhere}
  .copy{flex:0 0 auto;border:0;background:var(--navy);color:#fff;font:600 13px/1 'Open Sans',sans-serif;min-height:44px;padding:0 16px;border-radius:8px;cursor:pointer;transition:background .15s}
  .copy:hover{background:#0a3969}
  .copy.copied{background:#1d7a58}
  .tool{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin-bottom:10px}
  .tool-head{display:flex;align-items:center;gap:10px;margin-bottom:4px}
  .tool code{font:600 13px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--navy);background:var(--wash);padding:3px 7px;border-radius:6px}
  .tool p{margin:0;color:var(--muted);font-size:14px}
  .step{margin-bottom:24px}.step h3{margin:0 0 2px;font-size:16px}.step p{margin:0 0 8px;color:var(--muted);font-size:15px}
  .links{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:14px}
  .links a{color:var(--navy);font-weight:600;text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}
  footer{border-top:1px solid var(--line);padding-top:20px;color:var(--muted);font-size:13px}
</style>
</head>
<body>
<div class="wrap">
  <div class="brand"><img src="/images/logo/qrs-logo-official-v2.webp" alt="${esc(BUSINESS.name)}"><span>MCP server</span></div>
  <h1>Connect your AI assistant to ${esc(BUSINESS.name)}</h1>
  <p class="lead">Your assistant can check your ZIP code, look up our roofing services and past projects, and send us an estimate request once you say yes. It’s free and needs no account.</p>

  <section>
    <h2>How to connect</h2>
    ${steps}
  </section>

  <section>
    <h2>What it can do</h2>
    ${toolRows}
  </section>

  <footer>
    <p class="links">
      <a href="/privacy-policy/">Privacy policy</a>
      <a href="/start/">Free estimate</a>
      <a href="tel:${esc(PHONE.replace(/[^\d+]/g, ''))}">Call ${esc(PHONE)}</a>
    </p>
  </footer>
</div>
<script>
function flash(btn, label) {
  var original = btn.textContent;
  btn.textContent = label;
  btn.classList.add('copied');
  setTimeout(function () { btn.textContent = original; btn.classList.remove('copied'); }, 1500);
}
function copyText(btn, id) {
  var node = document.getElementById(id);
  var text = node.textContent;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(function () { flash(btn, 'Copied'); }, function () { fallbackCopy(node, btn); });
  } else {
    fallbackCopy(node, btn);
  }
}
function fallbackCopy(node, btn) {
  var range = document.createRange();
  range.selectNodeContents(node);
  var sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  try {
    document.execCommand('copy');
    flash(btn, 'Copied');
  } catch (e) {
    flash(btn, 'Press ⌘C');
  }
  sel.removeAllRanges();
}
</script>
</body>
</html>`;
}
