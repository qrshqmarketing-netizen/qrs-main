// The pages with the slow, high-end motion (components/ui/LuxeMotion.jsx; owner, December 24 2026: the home page first, then "the rest of the main pages").
// Every page but the ones for filling in a form, reading or working: those keep the small site-wide effects (FormedMotion, SiteEffects), which skip these.
const PLAIN = [/^\/admin/, /^\/lp\//, /^\/el-nino/, /^\/start/, /^\/free-roof-estimate/, /^\/thank-you/, /^\/search/, /^\/(un)?subscribe/, /^\/blog\/[^/]+/, /^\/(privacy-policy|terms|accessibility)/, /^\/mcp/];
export const hasLuxeMotion = (path = '/') => !PLAIN.some((re) => re.test(path));
