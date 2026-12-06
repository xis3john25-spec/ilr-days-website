// 1. Our own cookie-free visit counts, sent to our backend. Shows which visitors
//    came from ChatGPT and other places. Off if the browser asks not to be
//    tracked or the visitor turns it off on the privacy page.
// 2. Google Analytics (through Firebase), only after the visitor says yes.
import { API_URL, FIREBASE_CONFIG, LIVE_HOSTS } from '../lib/analytics-config.js';

const VISITOR = 'ilrdays-visitor';
const SOURCE = 'ilrdays-source';
export const STATS_OFF = 'ilrdays-stats-off';
export const GA_CHOICE = 'ilrdays-ga';

const read = (store, key) => {
  try { return window[store].getItem(key); } catch { return null; }
};
const write = (store, key, value) => {
  try { window[store].setItem(key, value); } catch { /* storage blocked */ }
};

const live = LIVE_HOSTS.includes(location.hostname);
const askedNotTo = () => navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;
const statsOn = () => !askedNotTo() && read('localStorage', STATS_OFF) !== '1'
  && navigator.webdriver !== true && !location.pathname.startsWith('/admin');

function visitorId() {
  let id = read('localStorage', VISITOR);
  if (!id) {
    id = `web-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    write('localStorage', VISITOR, id);
  }
  return id;
}

// Where this visit came from: a utm_source in the link (ChatGPT adds one) or
// the previous website. Remembered while the tab stays open.
function attribution() {
  const fromLink = new URLSearchParams(location.search).get('utm_source');
  let saved = null;
  try { saved = JSON.parse(read('sessionStorage', SOURCE)); } catch { /* new visit */ }
  if (saved && !fromLink) return { ...saved, fresh: false };
  let referrer = null;
  try {
    const host = document.referrer && new URL(document.referrer).hostname;
    if (host && host !== location.hostname) referrer = host;
  } catch { /* no referrer */ }
  const next = { source: fromLink || referrer || 'direct', landing: location.pathname };
  write('sessionStorage', SOURCE, JSON.stringify(next));
  return { ...next, fresh: true };
}

let from = null;
function send(name) {
  if (!statsOn()) return;
  from ??= attribution();
  fetch(`${API_URL}/v1/web`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true, // finishes even if the tap leaves the page
    body: JSON.stringify({ name, visitorId: visitorId(), env: live ? 'prod' : 'dev', source: from.source, landing: from.landing, page: location.pathname }),
  }).catch(() => {});
}

let google = null;
export async function startGoogle() {
  if (google || !live || read('localStorage', GA_CHOICE) !== 'yes') return;
  try {
    const [{ initializeApp }, ga] = await Promise.all([import('firebase/app'), import('firebase/analytics')]);
    if (!(await ga.isSupported())) return;
    const analytics = ga.getAnalytics(initializeApp(FIREBASE_CONFIG));
    google = (name) => ga.logEvent(analytics, name);
  } catch { /* blocked by the browser: the site works without it */ }
}

function track(name) {
  send(name);
  google?.(name);
}

if (statsOn()) {
  from = attribution();
  if (from.fresh) send('web_visit');
  send('page_view');
}
startGoogle();

// The calculator announces its first use.
window.addEventListener('ilr:calculator', () => {
  if (read('sessionStorage', 'ilrdays-used-calculator')) return;
  write('sessionStorage', 'ilrdays-used-calculator', '1');
  track('calculator_used');
});
document.addEventListener('click', (e) => {
  if (e.target.closest?.('a.store, a[data-store]')) track('store_click');
});
