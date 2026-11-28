// The admin dashboard. Everything shown comes from the backend after signing in.
// Text is always added with textContent, so nothing a user typed can run here.
import { API_URL } from '../lib/analytics-config.js';

const TOKEN = 'ilrdays-admin';
const root = document.getElementById('admin');
const tip = document.getElementById('tip');

const storage = {
  get: () => { try { return localStorage.getItem(TOKEN) || ''; } catch { return ''; } },
  set: (v) => { try { v ? localStorage.setItem(TOKEN, v) : localStorage.removeItem(TOKEN); } catch { /* sign in again next time */ } },
};

const state = { token: storage.get(), tab: 'Overview', days: 30, env: 'prod', data: null, users: null, journey: null, error: '', busy: false };

/* ---------- small helpers ---------- */
function h(tag, props = {}, ...children) {
  const svg = ['svg', 'rect', 'line', 'text', 'path'].includes(tag);
  const node = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

const nf = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });
const n = (v) => nf.format(v ?? 0);
const words = (key) => String(key ?? 'unknown').replace(/_/g, ' ').replace(/^[a-z]/, (c) => c.toUpperCase());
const dayLabel = (day) => new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const when = (ms) => (ms ? new Date(ms).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '-');
const regions = new Intl.DisplayNames(['en'], { type: 'region' });
function country(code) {
  if (!/^[A-Z]{2}$/.test(code || '')) return 'Unknown';
  try { return regions.of(code) || code; } catch { return code; }
}

const tongues = new Intl.DisplayNames(['en'], { type: 'language' });
function languageName(code) {
  try { return code === 'unknown' ? 'Unknown' : tongues.of(code) || code; } catch { return code; }
}

/* ---------- server ---------- */
async function call(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(state.token ? { Authorization: `Bearer ${state.token}` } : {}) },
    });
  } catch {
    throw new Error(`Cannot reach the backend at ${API_URL}. Is it running?`);
  }
  if (res.status === 401 && path !== '/admin/login') {
    signOut();
    throw new Error('Your session ended. Sign in again.');
  }
  const renewed = res.headers.get('X-Admin-Token');
  if (renewed && state.token) {
    state.token = renewed;
    storage.set(renewed);
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    if (res.status === 429) throw new Error('Too many attempts. Wait 15 minutes and try again.');
    if (res.status === 404) throw new Error('This backend has no admin yet. Deploy the latest backend.');
    throw new Error(body.error || `The server answered ${res.status}.`);
  }
  return res;
}

const query = () => `days=${state.days}&env=${state.env}`;

async function load() {
  if (!state.token) return render();
  state.busy = true;
  state.error = '';
  render();
  try {
    const [summary, users] = await Promise.all([
      call(`/admin/summary?${query()}`).then((r) => r.json()),
      call(`/admin/users?${query()}`).then((r) => r.json()),
    ]);
    state.data = summary;
    state.users = users.users;
    state.journey = null;
  } catch (e) {
    state.error = e.message;
  }
  state.busy = false;
  return render();
}

function signOut() {
  state.token = '';
  state.data = null;
  storage.set('');
  render();
}

async function download(path, name) {
  const blob = await (await call(`${path}?${query()}`)).blob();
  const link = h('a', { href: URL.createObjectURL(blob), download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function copyReport(button) {
  try {
    await navigator.clipboard.writeText(await (await call(`/admin/report.txt?${query()}`)).text());
    button.textContent = 'Copied. Paste into ChatGPT or Claude';
  } catch (e) {
    button.textContent = e.message;
  }
  setTimeout(() => { button.textContent = 'Copy AI report'; }, 4000);
}

/* ---------- building blocks ---------- */
const card = (title, note, ...body) => h('section', { class: 'card' }, h('h2', {}, title), note ? h('p', { class: 'note' }, note) : null, ...body);
const grid = (...children) => h('div', { class: 'grid' }, ...children);
const empty = (text = 'No data yet.') => h('p', { class: 'empty' }, text);
const tile = (label, value, sub) => h('div', { class: 'tile' }, h('span', {}, label), h('strong', {}, value), sub ? h('small', {}, sub) : null);

function table(head, rows) {
  if (!rows.length) return empty();
  return h('div', { class: 'scroll' }, h('table', {},
    h('thead', {}, h('tr', {}, head.map((c) => h('th', {}, c)))),
    h('tbody', {}, rows.map((r) => h('tr', {}, r.map((c) => h('td', {}, c)))))));
}

// Ranked horizontal bars: name, bar, number.
function bars(items, { label = (i) => words(i.key), value = (i) => i.count, extra, badge } = {}) {
  if (!items?.length) return empty();
  const max = Math.max(...items.map(value), 1);
  return h('ul', { class: 'bars' }, items.map((item) => h('li', {},
    h('span', { class: 'name', title: label(item) }, label(item), badge?.(item) ? h('em', {}, badge(item)) : null),
    h('span', { class: 'track' }, h('i', { style: `width:${(value(item) / max) * 100}%` })),
    h('span', { class: 'val' }, n(value(item)), extra ? h('small', {}, ` ${extra(item)}`) : null))));
}

// Steps of a journey, each with the share of the first step.
function funnel(steps) {
  const base = steps[0]?.users || 0;
  return bars(steps, { label: (s) => s.label, value: (s) => s.users, extra: (s) => (base ? `${Math.round((s.users / base) * 100)}%` : '') });
}

// One value per day as columns, with a tooltip and a table of the same numbers.
function columns(title, rows, key) {
  const W = 640;
  const H = 180;
  const pad = { l: 34, r: 4, t: 8, b: 22 };
  const values = rows.map((r) => r[key] || 0);
  const peak = Math.max(...values, 0);
  const step = peak <= 4 ? 1 : 10 ** Math.floor(Math.log10(peak / 2));
  const max = peak <= 4 ? 4 : Math.ceil(peak / (step * 2)) * step * 2;
  const inner = { w: W - pad.l - pad.r, h: H - pad.t - pad.b };
  const slot = inner.w / rows.length;
  const width = Math.max(Math.min(slot - 2, 28), 1);
  const every = Math.ceil(rows.length / 7);
  const svg = h('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${title}, by day. Highest ${n(peak)}.` },
    [0, 0.5, 1].map((f) => {
      const y = pad.t + inner.h * (1 - f);
      return [h('line', { x1: pad.l, x2: W - pad.r, y1: y, y2: y, class: 'gridline' }), h('text', { x: pad.l - 6, y: y + 4, 'text-anchor': 'end' }, n(max * f))];
    }),
    rows.map((row, i) => {
      const x = pad.l + slot * i + (slot - width) / 2;
      const height = (values[i] / max) * inner.h;
      const top = pad.t + inner.h - height;
      const r = Math.min(4, width / 2, height);
      const mark = h('path', { class: 'mark', d: height ? `M${x} ${pad.t + inner.h}V${top + r}Q${x} ${top} ${x + r} ${top}H${x + width - r}Q${x + width} ${top} ${x + width} ${top + r}V${pad.t + inner.h}Z` : '' });
      const hit = h('rect', {
        x: pad.l + slot * i, y: pad.t, width: slot, height: inner.h, class: 'hit',
        onpointermove: (e) => {
          tip.textContent = `${dayLabel(row.day)}: ${n(values[i])}`;
          tip.hidden = false;
          tip.style.left = `${Math.min(e.clientX + 12, innerWidth - 140)}px`;
          tip.style.top = `${e.clientY - 34}px`;
        },
        onpointerleave: () => { tip.hidden = true; },
      });
      const axis = (rows.length - 1 - i) % every === 0 ? h('text', { x: x + width / 2, y: H - 6, 'text-anchor': 'middle' }, dayLabel(row.day)) : null;
      return [mark, hit, axis];
    }));
  return card(title, `Total ${n(values.reduce((a, b) => a + b, 0))}`.replace(/^Total/, key === 'activeUsers' ? 'Sum of daily figures' : 'Total'), svg,
    h('details', {}, h('summary', {}, 'Show numbers'), table(['Day', title], [...rows].reverse().map((r) => [dayLabel(r.day), n(r[key])]))));
}

/* ---------- tabs ---------- */
const TABS = {
  Overview(d) {
    return [
      h('div', { class: 'tiles' }, d.headline.map((m) => {
        const change = m.today - m.yesterday;
        return tile(m.label, n(m.today), `Yesterday ${n(m.yesterday)} (${change > 0 ? '▲ up' : change < 0 ? '▼ down' : 'same'}${change ? ` ${n(Math.abs(change))}` : ''}) · 7 days ${n(m.last7)} · ${d.range.days} days ${n(m.range)}`);
      })),
      h('p', { class: 'note' }, 'Large numbers are today so far.'),
      grid(columns('New users', d.daily, 'newUsers'), columns('Active users', d.daily, 'activeUsers'), columns('Sign ups', d.daily, 'signups'),
        columns('Paywall views', d.daily, 'paywallViews'), columns('Website visitors', d.daily, 'webVisitors'), columns('Visits from ChatGPT', d.daily, 'chatgptVisits')),
    ];
  },
  Users(d) {
    const u = d.users;
    const rate = (r) => (r ? `${r.rate}%` : '-');
    const detail = (r) => (r ? `${r.returned} of ${r.eligible} people` : 'Not enough data yet');
    return [
      h('div', { class: 'tiles' }, tile('Users all time', n(u.allTime)), tile(`Active in ${d.range.days} days`, n(u.active)),
        tile('Came back next day', rate(d.retention.day1), detail(d.retention.day1)), tile('Came back after 7 days', rate(d.retention.day7), detail(d.retention.day7))),
      grid(
        card('Countries', 'Where active users are', bars(u.countries, { label: (i) => country(i.key) })),
        card('Cities', 'Approximate, from the connection', bars(u.cities, { label: (i) => i.key })),
        card('Visa route', null, bars(u.routes)), card('Plan', null, bars(u.premium)), card('Sign in', null, bars(u.signIn)),
        card('Trips saved', 'How many trips each user has', bars(u.trips)), card('App version', null, bars(u.appVersions, { label: (i) => i.key })),
        card('iOS version', null, bars(u.osVersions, { label: (i) => i.key })), card('Phone language', 'Set on their iPhone', bars(u.languages, { label: (i) => i.key })),
        card('App language', 'The language the app is shown in', bars(u.appLanguages, { label: (i) => languageName(i.key) })),
      ),
    ];
  },
  Features(d) {
    const b = d.breakdowns;
    return [
      card('What people use', `In the last ${d.range.days} days`, table(['Feature', 'People', 'Times'], d.features.map((f) => [f.label, n(f.users), n(f.times)]))),
      grid(card('Screens opened', null, bars(d.screens)), card('Onboarding', 'Where new users stop', funnel(d.onboarding)),
        card('Where trips are added', null, bars(b.tripSources)), card('Length of trips added (days)', null, bars(b.tripLengths)),
        card('Simulator results', null, bars(b.simulatorResults)), card('Export format', null, bars(b.exportFormats)),
        card('Sign in method', null, bars(b.signInMethods)), card('Sign in problems', null, bars(b.signInFailures)),
        card('Reminders', null, bars(b.reminders)), card('Reminders opened', null, bars(b.notificationsOpened)),
        card('Accounts deleted', null, bars(b.deletions))),
    ];
  },
  Paywall(d) {
    const p = d.paywall;
    const s = d.survey;
    return [
      h('div', { class: 'tiles' }, tile('Closed the paywall', n(p.closed)), tile('Cancelled payment', n(p.cancelled)), tile('Payment failed', n(p.failed)), tile('Tapped restore', n(p.restores))),
      grid(card('Paywall journey', 'People at each step', funnel(p.funnel)), card('Opened from', null, bars(p.sources)),
        card('Plan picked', null, bars(p.plansSelected)), card('Plan bought (app report)', null, bars(p.plansBought)),
        card('Plan at cancelled payment', null, bars(p.cancelledPlans)), card('Failures', null, bars(p.failures))),
      h('h3', {}, 'Why people did not pay'),
      h('p', { class: 'note' }, `Asked ${n(s.shown)} times, ${n(s.total)} answered, ${n(s.skipped)} skipped.`),
      grid(card('Reason', null, bars(s.reasons)), card('What they wanted to do', null, bars(s.needs))),
      card('Latest answers', null, table(['Day', 'Reason', 'Wanted', 'Comment', 'Plan', 'Country'],
        s.answers.map((a) => [dayLabel(a.day), words(a.reason), a.need ? words(a.need) : '-', a.comment || '-', a.plan ? `${a.plan} ${a.price || ''}` : '-', country(a.country)]))),
    ];
  },
  Money(d) {
    const m = d.money;
    const subs = m.subscribers;
    return [
      h('p', { class: 'note' }, 'From RevenueCat webhooks. Revenue is before Apple’s fee. Use RevenueCat for accounting.'),
      h('div', { class: 'tiles' }, tile('Revenue (USD)', n(m.revenueUsd), `Last ${d.range.days} days`), tile('Sales', n(m.sales)), tile('Trials started', n(m.trials)), tile('Trials that paid', n(m.trialConversions))),
      grid(card('Customers right now', subs ? null : 'Could not load.', bars(Object.entries(subs || {}).filter(([k]) => k !== 'none').map(([key, count]) => ({ key, count })))),
        card('Store events', null, bars(m.events)), card('Why subscriptions ended', 'Reason given by the App Store', bars(m.cancelReasons)),
        columns('Revenue by day (USD)', d.daily, 'revenueUsd')),
      card('Latest store events', null, table(['Day', 'Event', 'Product', 'Type', 'Price', 'Country', 'Reason'],
        m.recent.map((e) => [dayLabel(e.day), words(e.type.toLowerCase()), e.productId.replace('ilrdays_premium_', ''), words((e.periodType || '').toLowerCase()), e.price ? `${n(e.price)} ${e.currency}` : '-', country(e.country), e.cancelReason ? words(e.cancelReason.toLowerCase()) : '-']))),
    ];
  },
  Website(d) {
    const w = d.web;
    return [
      h('div', { class: 'tiles' }, tile('Visitors', n(w.visitors), 'Counted once per day'), tile('Visits', n(w.visits)), tile('Page views', n(w.pageViews)), tile('Used the calculator', n(w.calculatorUsers)), tile('App Store taps', n(w.storeClicks))),
      grid(columns('Website visitors', d.daily, 'webVisitors'), columns('Calculator users', d.daily, 'calculatorUsers'),
        card('Where visitors come from', null, bars(w.channels, { label: (c) => c.label, badge: (c) => c.ai && 'AI', extra: (c) => `${c.share}%` })),
        card('Websites that sent them', null, bars(w.sources, { label: (i) => i.key })), card('Countries', null, bars(w.countries, { label: (i) => country(i.key) })),
        card('First page seen', null, bars(w.landingPages, { label: (i) => i.key })), card('Most viewed pages', null, bars(w.pages, { label: (i) => i.key })),
        card('Calculator users came from', null, bars(w.calculatorChannels))),
    ];
  },
  'AI & ChatGPT'(d) {
    const a = d.ai;
    return [
      h('div', { class: 'explain' },
        h('p', {}, h('strong', {}, 'Is ChatGPT recommending you? '), 'No tool can see inside ChatGPT chats. Two signals are shown here:'),
        h('ul', {},
          h('li', {}, h('strong', {}, 'Visits from ChatGPT: '), 'someone clicked a link to your site in an answer. This is the clearest proof.'),
          h('li', {}, h('strong', {}, 'Pages read to answer: '), 'ChatGPT opened your page while answering someone. It does not prove your site was shown.'))),
      h('div', { class: 'tiles' }, tile('Visits from ChatGPT', n(a.chatgptVisits)), tile('Visits from all AI', n(a.visits), `${a.share}% of all visits`), tile('Pages read to answer', n(a.answerFetches)), tile('Read for AI search', n(a.searchFetches)), tile('Read for training', n(a.trainingFetches))),
      grid(columns('Visits from ChatGPT', d.daily, 'chatgptVisits'), columns('Pages ChatGPT read to answer', d.daily, 'chatgptFetches'),
        card('Pages AI visitors land on', null, table(['Assistant', 'Page', 'Visits'], a.landingPages.map((r) => [r.channel, r.page, n(r.count)]))),
        card('Pages read to answer questions', null, bars(a.answerPages, { label: (i) => i.key })),
        card('Which crawlers came', 'Names as reported by each crawler', bars(a.bots, { label: (i) => i.key }))),
    ];
  },
  People() {
    const rows = state.users || [];
    return [
      h('p', { class: 'note' }, 'The latest app installs. Each is anonymous: no name or email. Choose one to see what they did.'),
      state.journey ? card(`Journey of ${state.journey.id.slice(-8)}`, 'Newest first', table(['Time', 'Action', 'Details'],
        state.journey.events.map((e) => [when(e.ts), words(e.name), Object.entries(e.props || {}).map(([k, v]) => `${k}: ${words(v)}`).join(', ') || '-']))) : null,
      card('Users', null, table(['User', 'First seen', 'Last seen', 'Place', 'Language', 'Route', 'Plan', 'Sign in', 'iOS', 'App'],
        rows.map((u) => [
          h('button', {
            class: 'link', type: 'button',
            onclick: async () => {
              try {
                state.journey = { id: u.id, ...(await (await call(`/admin/users/${u.id}`)).json()) };
              } catch (e) { state.error = e.message; }
              render();
              scrollTo({ top: 0, behavior: 'smooth' });
            },
          }, u.id.slice(-8)),
          when(u.firstSeen), when(u.lastSeen), [u.city, country(u.country)].filter(Boolean).join(', '),
          languageName(u.traits?.language || 'unknown'),
          words(u.traits?.route), words(u.traits?.premium), words(u.traits?.signIn ?? u.traits?.signin), u.osVersion || '-', u.appVersion || '-',
        ]))),
    ];
  },
};

/* ---------- page ---------- */
function loginView() {
  const username = h('input', { id: 'username', autocomplete: 'username', required: true });
  const password = h('input', { id: 'password', type: 'password', autocomplete: 'current-password', required: true });
  const error = h('p', { class: 'error', role: 'alert' }, state.error);
  const button = h('button', { class: 'primary' }, 'Sign in');
  return h('form', {
    class: 'login card',
    onsubmit: async (e) => {
      e.preventDefault();
      button.disabled = true;
      error.textContent = '';
      try {
        const res = await call('/admin/login', { method: 'POST', body: JSON.stringify({ username: username.value, password: password.value }) });
        state.token = (await res.json()).token;
        state.error = '';
        storage.set(state.token);
        load();
      } catch (err) {
        error.textContent = err.message;
        button.disabled = false;
      }
    },
  }, h('h1', {}, 'ILR Days admin'), h('p', { class: 'note' }, 'Sign in to see your analytics.'),
  h('label', { for: 'username' }, 'Username'), username, h('label', { for: 'password' }, 'Password'), password, error, button);
}

function select(label, value, options, onchange) {
  return h('select', { 'aria-label': label, onchange: (e) => onchange(e.target.value) },
    options.map(([v, text]) => h('option', { value: v, selected: String(v) === String(value) }, text)));
}

function render() {
  tip.hidden = true;
  if (!state.token) return root.replaceChildren(loginView());
  const d = state.data;
  const copy = h('button', { type: 'button', onclick: () => copyReport(copy) }, 'Copy AI report');
  const header = h('header', {},
    h('div', {}, h('h1', {}, 'ILR Days admin'),
      h('p', { class: 'note' }, d ? `${dayLabel(d.range.from)} to ${dayLabel(d.range.to)} · ${d.range.timeZone} · updated ${new Date(d.generatedAt).toLocaleTimeString('en-GB')}` : 'Loading…')),
    h('div', { class: 'controls' },
      select('Date range', state.days, [[7, 'Last 7 days'], [30, 'Last 30 days'], [90, 'Last 90 days'], [365, 'Last 365 days']], (v) => { state.days = Number(v); load(); }),
      select('Data', state.env, [['prod', 'Real users'], ['dev', 'Test data'], ['all', 'Everything']], (v) => { state.env = v; load(); }),
      h('button', { type: 'button', onclick: load, disabled: state.busy }, state.busy ? 'Loading…' : 'Refresh'),
      copy,
      h('button', { type: 'button', onclick: () => download('/admin/export.csv', 'ilr-days-daily.csv').catch((e) => { state.error = e.message; render(); }) }, 'Download CSV'),
      h('button', { type: 'button', onclick: signOut }, 'Sign out')));
  const tabs = h('nav', { 'aria-label': 'Sections' }, Object.keys(TABS).map((name) => h('button', {
    type: 'button', 'aria-current': state.tab === name ? 'page' : undefined,
    onclick: () => { state.tab = name; render(); },
  }, name)));
  return root.replaceChildren(header, tabs,
    ...(state.error ? [h('p', { class: 'error', role: 'alert' }, state.error)] : []),
    ...(d ? TABS[state.tab](d).filter(Boolean) : [empty(state.busy ? 'Loading…' : 'Nothing to show.')]));
}

load();
