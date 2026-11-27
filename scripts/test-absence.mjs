// Checks the website calculator gives the same numbers as the app.
// Run: npm test   (needs the app folder next to this one)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import * as web from '../src/lib/absence.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const t = (leave, back) => ({ leave, back });

assert.equal(web.daysCounted(t('2026-06-10', '2026-06-20')), 9);
assert.equal(web.daysCounted(t('2026-06-10', '2026-06-11')), 0);
assert.equal(web.worstWindow([t('2025-01-01', '2025-07-02')]).days, 181);
assert.equal(web.summarise([t('2025-01-01', '2025-07-02')], '2022-03-10', '2026-11-27').rows[0].status, 'over');
assert.equal(web.summarise([], '2022-03-10').applyFrom, '2027-02-10');

const appSrc = path.join(here, '..', '..', 'ILR-Days-App', 'src');
if (!fs.existsSync(appSrc)) {
  console.log('basic tests passed (app folder not found, comparison skipped)');
  process.exit(0);
}

// Load the app's own modules (they use imports without ".js").
const tmp = fs.mkdtempSync(path.join(here, '.tmp-'));
try {
  for (const [from, to] of [['utils/dates.js', 'dates.mjs'], ['data/rules.js', 'rules.mjs'], ['utils/absence.js', 'absence.mjs']]) {
    const code = fs.readFileSync(path.join(appSrc, from), 'utf8')
      .replace("'../data/rules'", "'./rules.mjs'")
      .replace("'./dates'", "'./dates.mjs'");
    fs.writeFileSync(path.join(tmp, to), code);
  }
  const app = await import(pathToFileURL(path.join(tmp, 'absence.mjs')));

  let seed = 7;
  const rand = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  const today = '2026-11-27';
  for (let run = 0; run < 300; run += 1) {
    const trips = Array.from({ length: 1 + rand(8) }, () => {
      const leave = web.addDays('2019-01-01', rand(2800));
      return t(leave, web.addDays(leave, rand(120)));
    });
    const a = app.getSummary({ startDate: '2022-03-10' }, trips, today);
    const w = web.summarise(trips, '2022-03-10', today);
    assert.equal(w.rows[1].value, a.checks[2].value, 'last 12 months');
    assert.equal(w.rows[2].value, a.checks[1].value, 'last 5 years');
    assert.equal(w.worst.days, app.maxRolling12(trips, '2099-01-01'), 'rolling 12 months');
    assert.equal(w.applyFrom, a.applyFrom);
  }
  console.log('calculator matches the app (300 random histories)');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
