// When the office answers the phone (owner, November 30 2026: "more calls during business hours, the detailed form after hours"). Pacific time.
// The hours are the ones both lists on the site agree on (BUSINESS.hours: Monday to Friday 8 am to 6 pm; the footer, FOOTER_HOURS: Friday until 5 pm,
// Sunday 10 am to 3 pm, Saturday closed): Monday to Thursday 8 am to 6 pm, Friday 8 am to 5 pm. The footer's Sunday hours aren't counted as open
// until the owner confirms them, so the site never says "open now" while nobody is answering. Closed on the usual office holidays.
// Pages are built ahead of time, so the open/closed state is worked out in the visitor's browser: OfficeScript (in <head>, before the first paint)
// sets <html data-office="open|closed">, CSS swaps the call and form buttons on it, and useOfficeState re-checks every minute.
export const OPEN_HOURS = { 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 17] }; // weekday (0 = Sunday): [opens, closes], 24-hour clock
export const TIME_ZONE = 'America/Los_Angeles';

const pad = (n) => String(n).padStart(2, '0');
const iso = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;
// The nth (1-based; -1 = last) given weekday of a month
function nthWeekday(y, m, weekday, n) {
  if (n > 0) {
    const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
    return iso(y, m, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7);
  }
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const last = new Date(Date.UTC(y, m - 1, lastDay)).getUTCDay();
  return iso(y, m, lastDay - ((last - weekday + 7) % 7));
}
// A fixed-date holiday on a weekend is observed on the Friday before or the Monday after
function observed(y, m, d) {
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const t = Date.UTC(y, m - 1, d) + (wd === 6 ? -1 : wd === 0 ? 1 : 0) * 86400000;
  return new Date(t).toISOString().slice(0, 10);
}
// New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving (and the Friday after) and Christmas
export function holidays(year) {
  const thanksgiving = nthWeekday(year, 11, 4, 4);
  const friday = new Date(Date.parse(`${thanksgiving}T12:00:00Z`) + 86400000).toISOString().slice(0, 10);
  return [observed(year, 1, 1), nthWeekday(year, 5, 1, -1), observed(year, 7, 4), nthWeekday(year, 9, 1, 1), thanksgiving, friday, observed(year, 12, 25)];
}

// The Pacific date, weekday and decimal hour of a moment
function pacific(now) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
  return { day: `${parts.year}-${parts.month}-${parts.day}`, weekday, hour: Number(parts.hour) + Number(parts.minute) / 60 };
}

const clock = (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`;
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// { open, closes: '6 pm' (while open), next: 'tomorrow at 8 am' / 'Monday at 8 am' / 'today at 8 am' (while closed) }
export function officeState(now = new Date(), extraHolidays = []) {
  const p = pacific(now);
  const off = (day) => {
    const y = Number(day.slice(0, 4));
    return [...holidays(y), ...extraHolidays].includes(day);
  };
  const hours = OPEN_HOURS[p.weekday];
  if (hours && !off(p.day) && p.hour >= hours[0] && p.hour < hours[1]) return { open: true, closes: clock(hours[1]) };
  // The next opening: later today, or the next working day
  if (hours && !off(p.day) && p.hour < hours[0]) return { open: false, next: `today at ${clock(hours[0])}` };
  for (let i = 1; i <= 10; i++) {
    const t = Date.parse(`${p.day}T12:00:00Z`) + i * 86400000;
    const day = new Date(t).toISOString().slice(0, 10);
    const wd = new Date(t).getUTCDay();
    if (OPEN_HOURS[wd] && !off(day)) return { open: false, next: `${i === 1 ? 'tomorrow' : DAY_NAMES[wd]} at ${clock(OPEN_HOURS[wd][0])}` };
  }
  return { open: false, next: 'on the next business day' };
}

// The inline <head> script (components/ui/OfficeScript.jsx): sets <html data-office> before the first paint. The holidays for this year and the
// next two are worked out when the page is built and written into it.
export function officeScriptCode(now = new Date()) {
  const y = now.getUTCFullYear();
  const days = [...holidays(y), ...holidays(y + 1), ...holidays(y + 2)];
  return `try{var H=${JSON.stringify(OPEN_HOURS)},X=${JSON.stringify(days)},f=new Intl.DateTimeFormat('en-US',{timeZone:'${TIME_ZONE}',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()),o={};f.forEach(function(p){o[p.type]=p.value});var w=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday),h=+o.hour+o.minute/60,d=o.year+'-'+o.month+'-'+o.day,r=H[w];document.documentElement.dataset.office=r&&X.indexOf(d)<0&&h>=r[0]&&h<r[1]?'open':'closed'}catch(e){}`;
}
