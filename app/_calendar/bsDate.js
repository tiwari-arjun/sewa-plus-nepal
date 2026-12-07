import { BS_MONTH_DAYS, MIN_YEAR, MAX_YEAR, ANCHOR } from './bsData';

const DAY = 86400000;
const anchorDay = Date.UTC(ANCHOR.ad[0], ANCHOR.ad[1] - 1, ANCHOR.ad[2]) / DAY;
const yearLen = (y) => BS_MONTH_DAYS[y].reduce((a, b) => a + b, 0);

// day number (days since 1970-01-01) of 1 Baisakh of year y
const yearStartCache = {};
function yearStart(y) {
  if (yearStartCache[y] != null) return yearStartCache[y];
  let d = anchorDay;
  for (let k = ANCHOR.bs[0]; k > y; k--) d -= yearLen(k - 1);
  yearStartCache[y] = d;
  return d;
}

export const monthLength = (y, m) => BS_MONTH_DAYS[y][m - 1];

// 1 <= m <= 12. Returns day number since epoch.
export function bsToDayNumber(y, m, d) {
  let n = yearStart(y);
  for (let i = 1; i < m; i++) n += monthLength(y, i);
  return n + d - 1;
}

export function bsToAd(y, m, d) {
  const dt = new Date(bsToDayNumber(y, m, d) * DAY);
  return { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1, day: dt.getUTCDate() };
}

export function adToBs(year, month, day) {
  const n = Date.UTC(year, month - 1, day) / DAY;
  for (let y = MAX_YEAR; y >= MIN_YEAR; y--) {
    const start = yearStart(y);
    if (n >= start) {
      let rest = n - start;
      if (rest >= yearLen(y)) return null; // after the data range
      for (let m = 1; m <= 12; m++) {
        const len = monthLength(y, m);
        if (rest < len) return { year: y, month: m, day: rest + 1 };
        rest -= len;
      }
    }
  }
  return null;
}

// 0 = Sunday .. 6 = Saturday
export function weekdayOf(y, m, d) {
  return new Date(bsToDayNumber(y, m, d) * DAY).getUTCDay();
}

// Today's date in Nepal (Asia/Kathmandu), independent of the visitor's device time zone.
export function bsToday() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kathmandu', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date()).split('-').map(Number);
  return adToBs(parts[0], parts[1], parts[2]);
}

const NP_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
export const toNepaliDigits = (n) => String(n).replace(/\d/g, (c) => NP_DIGITS[c]);

export const NP_MONTHS = ['वैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कार्तिक', 'मंसिर', 'पुष', 'माघ', 'फागुन', 'चैत'];
export const NP_WEEKDAYS = ['आइत', 'सोम', 'मंगल', 'बुध', 'बिहि', 'शुक्र', 'शनि'];
