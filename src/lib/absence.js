// Day counting, kept the same as the iPhone app (ILR-Days-App/src/utils/absence.js).
// Only whole days outside the UK count: not the departure day, not the return day.
const DAY = 86400000;

export function parse(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}
export const toIso = (ms) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (iso, n) => toIso(parse(iso) + n * DAY);
export function addYears(iso, n) {
  const d = new Date(parse(iso));
  d.setUTCFullYear(d.getUTCFullYear() + n);
  return toIso(d.getTime());
}
export const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / DAY);
export function todayIso() {
  const n = new Date();
  return toIso(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
export function fmt(iso) {
  return new Date(parse(iso)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export const daysCounted = (trip) => Math.max(0, diffDays(trip.leave, trip.back) - 1);

export function absenceDays(trips) {
  const set = new Set();
  for (const t of trips) {
    const n = daysCounted(t);
    for (let i = 1; i <= n; i += 1) set.add(addDays(t.leave, i));
  }
  return set;
}

function countBetween(days, from, to) {
  let n = 0;
  for (const d of days) if (d >= from && d <= to) n += 1;
  return n;
}

// The 365-day window with the most absence days, and where it starts and ends.
export function worstWindow(trips) {
  const days = [...absenceDays(trips)].sort();
  let best = { days: 0, from: null, to: null };
  let start = 0;
  for (let end = 0; end < days.length; end += 1) {
    while (diffDays(days[start], days[end]) >= 365) start += 1;
    if (end - start + 1 > best.days) best = { days: end - start + 1, from: days[start], to: days[end] };
  }
  return best;
}

export function status(value, limit) {
  const r = value / limit;
  if (r > 1) return 'over';
  if (r >= 0.5) return 'watch';
  return 'safe';
}

export function summarise(trips, startDate, today = todayIso()) {
  const days = absenceDays(trips);
  const worst = worstWindow(trips);
  const row = (id, title, value, limit) => ({ id, title, value, limit, status: status(value, limit), left: limit - value });
  const ilrDate = startDate ? addYears(startDate, 5) : null;
  return {
    worst,
    total: days.size,
    upcoming: countBetween(days, addDays(today, 1), '9999-12-31'),
    rows: [
      row('ilr', 'Most days away in any 12 months (ILR)', worst.days, 180),
      row('cit12', 'Days away in the last 12 months (citizenship)', countBetween(days, addDays(today, -364), today), 90),
      row('cit5', 'Days away in the last 5 years (citizenship)', countBetween(days, addYears(today, -5), today), 450),
      row('cit3', 'Days away in the last 3 years (married to a British citizen)', countBetween(days, addYears(today, -3), today), 270),
    ],
    ilrDate,
    applyFrom: ilrDate ? addDays(ilrDate, -28) : null,
  };
}
