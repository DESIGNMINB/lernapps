(() => {
'use strict';

/* ================================================================
   Helpers
   ================================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = (n, d = 2) => n.toFixed(d);
const MEDIA = '../../ux-evaluation/media/';

// Same prefix as the German version: progress and quiz results are shared between both languages
const store = {
  get(k, d) { try { const v = localStorage.getItem('ue1:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ue1:' + k, JSON.stringify(v)); } catch (e) { /* storage not available */ } }
};

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}


/* ================================================================
   Navigation and page structure
   ================================================================ */
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  einleitung: 'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z',
  prozess: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4',
  nutzende: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a7 7 0 0 1 14 0v1M17 11a3 3 0 1 0 0-6M22 21v-1a5 5 0 0 0-4-4.9',
  navigation: 'M3 5h18M3 12h18M3 19h18M7 5v0',
  'ue-navigation': 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 17h6M17 14v6',
  mobile: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  zugang: 'M12 4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM5 9.5l7 1.5 7-1.5M12 11v4M12 15l-3 5M12 15l3 5',
  methoden: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  experten: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5M8 11h6M11 8v6',
  testen: 'M3 5h18v11H3zM8 21h8M12 16v5M9 9l2 2 4-4',
  messen: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  auswerten: 'M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h5',
  'ue-daumen': 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM9 15a3 3 0 0 0 6 0',
  'ue-heuristik': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5M11 8v3M11 14h.01',
  'ue-aufgaben': 'M9 5h11M9 12h11M9 19h11M4 5l1 1 2-2M4 12l1 1 2-2M4 19h2',
  'ue-sus': 'M4 4h16v16H4zM8 15l3-3 2 2 4-5',
  'ue-schwere': 'M12 3l10 18H2zM12 10v4M12 17h.01',
  'ue-testplan': 'M9 3h6v3H9zM6 5H4v16h16V5h-2M8 11h8M8 15h8M8 19h5',
  quiz: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  literatur: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4'
};

const PAGES = [
  { id: 'home', t: 'Overview' },
  { id: 'einleitung', t: 'Introduction', sub: 'UX in the media project', group: 'Design' },
  { id: 'prozess', t: 'User-Centred Process', sub: 'Iterate instead of guessing' },
  { id: 'nutzende', t: 'Understanding Users', sub: 'Interviews, personas, context' },
  { id: 'mobile', t: 'Mobile UX', sub: 'Thumbs, gestures, platforms' },
  { id: 'zugang', t: 'Accessible Apps', sub: 'WCAG, screen readers, BFSG' },
  { id: 'navigation', t: 'Navigation and Patterns', sub: 'Patterns for apps and websites' },
  { id: 'methoden', t: 'Evaluation Methods', sub: 'Which method when?', group: 'Evaluate' },
  { id: 'experten', t: 'Heuristic Evaluation', sub: 'Experts check the app' },
  { id: 'testen', t: 'Usability Tests', sub: 'Testing with real users' },
  { id: 'messen', t: 'Measuring and Questionnaires', sub: 'SUS, UEQ, metrics' },
  { id: 'auswerten', t: 'Analysing and Reporting', sub: 'Findings, severity, report' },
  { id: 'ue-daumen', t: 'Thumb Zone Check', sub: 'Placing controls correctly', group: 'Exercises', ex: 1 },
  { id: 'ue-navigation', t: 'Choosing Navigation Patterns', sub: 'The right pattern for each situation', ex: 2 },
  { id: 'ue-heuristik', t: 'Heuristics Detective', sub: 'Finding problems in an app screen', ex: 3 },
  { id: 'ue-aufgaben', t: 'Writing Test Tasks', sub: 'Neutral instead of leading', ex: 4 },
  { id: 'ue-sus', t: 'Scoring the SUS', sub: 'Calculate and interpret the score', ex: 5 },
  { id: 'ue-schwere', t: 'Prioritising Findings', sub: 'Nielsen’s severity ratings', ex: 6 },
  { id: 'ue-testplan', t: 'Creating a Test Plan', sub: 'For your own project', ex: 7 },
  { id: 'quiz', t: 'Quiz', sub: '15 questions', group: 'Knowledge' },
  { id: 'literatur', t: 'Literature', sub: 'Further sources' },
  { id: 'glossar', t: 'Index of Terms', sub: 'Terms from A to Z' }
];
const EX_IDS = PAGES.filter((p) => p.ex).map((p) => p.id);
const pageById = (id) => PAGES.find((p) => p.id === id);

function icon(id) { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[id]}"/></svg>`; }

function renderNav() {
  let html = '';
  for (const p of PAGES) {
    if (p.group) html += `<div class="nav-label">${esc(p.group)}</div>`;
    html += `<a href="#${p.id}" data-nav="${p.id}">${icon(p.id)}<span>${esc(p.t)}</span>${p.ex ? '<span class="done-dot" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg><span class="visually-hidden">done</span></span>' : ''}</a>`;
  }
  $('#nav').innerHTML = html;
}

function renderTiles() {
  const mk = (p, num) => `<a class="ptile" href="#${p.id}" data-tile="${p.id}"><div class="art"><img class="bg" src="${MEDIA}tile-${p.id}.jpg" alt="" loading="lazy">${p.ex ? '<span class="tag-ex">Exercise</span><span class="tag-done" hidden>Done</span>' : ''}<span class="chip-num" aria-hidden="true">${num}</span></div><div class="tile-body"><h3>${esc(p.t)}</h3><p>${esc(p.sub)}</p><span class="go">${p.ex ? 'Start exercise' : 'Open chapter'}</span></div></a>`;
  $('#tiles-theory').innerHTML = PAGES.slice(1, 12).map((p, i) => mk(p, String(i + 1).padStart(2, '0'))).join('');
  $('#tiles-ex').innerHTML = PAGES.filter((p) => p.ex).map((p) => mk(p, 'E' + p.ex)).join('');
  $('#tiles-know').innerHTML = [['quiz', '?'], ['literatur', 'Lit'], ['glossar', 'A–Z']].map(([id, n]) => mk(pageById(id), n)).join('');
}

function renderPagers() {
  for (const el of $$('[data-pager]')) {
    const id = el.closest('.page').dataset.page;
    const i = PAGES.findIndex((p) => p.id === id);
    const prev = PAGES[i - 1], next = PAGES[i + 1];
    el.innerHTML = (prev ? `<a href="#${prev.id}"><span class="label">← Back</span><b>${esc(prev.t)}</b></a>` : '<span></span>') +
      (next ? `<a href="#${next.id}"><span class="label">Next →</span><b>${esc(next.t)}</b></a>` : '');
  }
}

const pageHooks = {};
function show(id, focus = false) {
  if (!pageById(id)) return false;
  for (const p of $$('.page')) p.classList.toggle('active', p.dataset.page === id);
  for (const a of $$('[data-nav]')) {
    if (a.dataset.nav === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  $('#app').classList.remove('nav-open');
  $('#menu-btn').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  document.title = (id === 'home' ? '' : pageById(id).t + ' · ') + 'UX & Evaluation Learning Module';
  // Move focus to the new heading on page change (WCAG 2.4.3)
  if (focus) { const h = $(`#p-${id} h1`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  if (pageHooks[id]) pageHooks[id]();
  store.set('last', id);
  return true;
}
function route(e) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) { show('home', !!e); return; }
  if (show(id, !!e)) return;
  // Jump target inside a chapter, e.g. #peer-test
  const t = document.getElementById(id), pg = t && t.closest('.page');
  if (pg) { show(pg.dataset.page); t.setAttribute('tabindex', '-1'); requestAnimationFrame(() => { t.scrollIntoView({ block: 'start' }); t.focus({ preventScroll: true }); }); return; }
  if (!$('.page.active')) show('home');
}

/* ================================================================
   Progress
   ================================================================ */
const done = new Set(store.get('done', []));
function setDone(id, v) {
  if (v) done.add(id); else done.delete(id);
  store.set('done', [...done]);
  updateProgress();
}
function markDone(id) {
  if (!done.has(id)) { setDone(id, true); toast('Exercise saved as done'); }
}
function updateProgress() {
  const n = EX_IDS.filter((id) => done.has(id)).length;
  const pct = (n / EX_IDS.length) * 100 + '%';
  $('#side-count').textContent = `${n}/${EX_IDS.length}`;
  $('#side-bar').style.width = pct;
  $('#home-bar').style.width = pct;
  $('#home-count').textContent = `${n} / ${EX_IDS.length} exercises`;
  for (const id of EX_IDS) {
    const dot = $(`[data-nav="${id}"] .done-dot`); if (dot) dot.hidden = !done.has(id);
    const tag = $(`[data-tile="${id}"] .tag-done`); if (tag) tag.hidden = !done.has(id);
  }
  for (const el of $$('.ex-done')) {
    const id = el.dataset.ex, d = done.has(id);
    el.innerHTML = `<span class="state${d ? ' is-done' : ''}">${d ? '✓ This exercise is done.' : 'Finished? Mark the exercise to save your progress.'}</span>
      <button class="btn ${d ? '' : 'btn-primary'}" type="button" data-toggle-done="${id}">${d ? 'Mark as open' : 'Mark as done'}</button>`;
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-toggle-done]');
  if (!b) return;
  const id = b.dataset.toggleDone;
  setDone(id, !done.has(id));
  toast(done.has(id) ? 'Exercise saved as done' : 'Exercise open again');
  const nb = $(`[data-toggle-done="${id}"]`); if (nb) nb.focus();
});

/* Toggle with aria-pressed (group of buttons) */
function pressGroup(root, btn) {
  for (const b of $$('button', root)) b.setAttribute('aria-pressed', String(b === btn));
}

/* ================================================================
   Chapter demos
   ================================================================ */
/* Chapter 10: SUS calculator as a small demo (same formula as in exercise 5) */
function susScore(a) {
  // a: 10 answers from 1 (strongly disagree) to 5 (strongly agree)
  let s = 0;
  a.forEach((v, i) => { s += i % 2 === 0 ? v - 1 : 5 - v; });
  return s * 2.5;
}
function susGrade(score) {
  // Adjective scale according to Bangor, Kortum & Miller (2009), rounded means
  if (score >= 85) return ['excellent', 'ok'];
  if (score >= 72) return ['good', 'ok'];
  if (score >= 68) return ['average to good', 'info'];
  if (score >= 51) return ['OK, below average', 'bad'];
  return ['poor', 'bad'];
}
// Original English wording by Brooke (1996), with “system” replaced by “app”
const SUS_ITEMS = [
  'I think that I would like to use this app frequently.',
  'I found the app unnecessarily complex.',
  'I thought the app was easy to use.',
  'I think that I would need the support of a technical person to be able to use this app.',
  'I found the various functions in this app were well integrated.',
  'I thought there was too much inconsistency in this app.',
  'I would imagine that most people would learn to use this app very quickly.',
  'I found the app very cumbersome to use.',
  'I felt very confident using the app.',
  'I needed to learn a lot of things before I could get going with this app.'
];

/* ================================================================
   Exercise 1: Thumb zone check
   ================================================================ */
// Screen 300 × 600 (corresponds to a 6.1-inch smartphone in pt, scaled down). Right-handed use.
const DZ_ELEMENTS = [
  { id: 'cta', label: 'Main action “Book now”', short: 'Book now', color: '#CC4E00' },
  { id: 'nav', label: 'Navigation (tab bar)', short: 'Home · Search · Bookings · Profile', color: '#64378C' },
  { id: 'search', label: 'Search', short: 'Search', color: '#374151' },
  { id: 'delete', label: 'Delete account', short: 'Delete account', color: '#B91C1C', destructive: true }
];
const DZ_W = 300, DZ_H = 600, DZ_TOP = 30, DZ_BOTTOM = 14;
const DZ_DEFAULT = { cta: { y: 0, side: 'left', size: 32 }, nav: { y: 8, side: 'left', size: 40 }, search: { y: 0, side: 'right', size: 44 }, delete: { y: 100, side: 'right', size: 44 } };
// Zone areas as paths so that display and assessment match (simplified after Hoober 2013)
const DZ_PATHS = {
  easy: 'M300 600 L300 330 Q 150 300 40 600 Z',
  hard: 'M0 0 H300 V120 Q 120 120 0 330 Z'
};
const DZ_ZONE = { easy: 'easy', mid: 'medium', hard: 'hard' };
function dzBox(e, s) {
  const w = e.id === 'nav' ? 268 : Math.max(s.size * 2.4, e.short.length * 6.4 + 20), h = s.size;
  const x = e.id === 'nav' ? 16 : s.side === 'left' ? 16 : s.side === 'right' ? DZ_W - 16 - w : DZ_W / 2 - w / 2;
  const y = DZ_TOP + (s.y / 100) * (DZ_H - DZ_BOTTOM - DZ_TOP - h);
  return { x, y, w, h };
}
let dzProbe;
function dzZoneAt(px, py) {
  if (!dzProbe) {
    dzProbe = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    dzProbe.setAttribute('width', '0'); dzProbe.setAttribute('height', '0'); dzProbe.style.position = 'absolute';
    dzProbe.innerHTML = `<path data-z="easy" d="${DZ_PATHS.easy}"/><path data-z="hard" d="${DZ_PATHS.hard}"/>`;
    document.body.appendChild(dzProbe);
  }
  const pt = dzProbe.createSVGPoint(); pt.x = px; pt.y = py;
  for (const z of ['easy', 'hard']) if (dzProbe.querySelector(`[data-z="${z}"]`).isPointInFill(pt)) return DZ_ZONE[z];
  return DZ_ZONE.mid;
}
function dzZoneOf(e, s) { const b = dzBox(e, s); return dzZoneAt(b.x + b.w / 2, b.y + b.h / 2); }
function initDaumen() {
  const saved = store.get('dz', null);
  // take over old saved states (top/middle/bottom)
  const fromOld = (s) => ({ y: s.y != null ? s.y : s.pos === 'bottom' ? 100 : s.pos === 'mid' ? 50 : 0, side: s.side || 'left', size: s.size });
  const state = saved && saved.cta ? Object.fromEntries(Object.entries(saved).map(([k, v]) => [k, fromOld(v)])) : structuredClone(DZ_DEFAULT);
  const ctl = $('#dz-controls');
  ctl.innerHTML = `<p class="small muted" style="margin:0 0 10px">Drag the elements directly on the smartphone or use the sliders.</p>` + DZ_ELEMENTS.map((e) => `
    <fieldset class="ue-dz-el">
      <legend>${esc(e.label)} <span class="small muted" data-zone="${e.id}"></span></legend>
      <label>Distance from top <input type="range" min="0" max="100" step="1" data-el="${e.id}" data-k="y" aria-valuetext=""><output data-yout="${e.id}"></output></label>
      ${e.id === 'nav' ? '<span class="small muted" style="align-self:end">full width</span>' : `<label>Side <select data-el="${e.id}" data-k="side"><option value="left">left</option><option value="center">centre</option><option value="right">right</option></select></label>`}
      <label>Height <input type="range" min="24" max="64" step="4" data-el="${e.id}" data-k="size"><output data-out="${e.id}"></output></label>
    </fieldset>`).join('');
  const syncControls = () => { for (const el of $$('[data-el]', ctl)) el.value = state[el.dataset.el][el.dataset.k]; };
  syncControls();
  const render = () => {
    store.set('dz', state);
    let svg = `<rect x="0" y="0" width="300" height="600" rx="28" fill="#fff" stroke="#1F2937" stroke-width="3"/>
      <path d="${DZ_PATHS.easy}" fill="#DCFCE7" opacity=".9"/>
      <path d="M300 330 Q 150 300 40 600 L0 600 L0 330 Q 120 120 300 120 Z" fill="#FEF3C7" opacity=".85"/>
      <path d="${DZ_PATHS.hard}" fill="#FEE2E2" opacity=".85"/>
      <text x="292" y="590" text-anchor="end" font-size="11" fill="#166534">easy</text><text x="10" y="320" font-size="11" fill="#92400E">medium</text><text x="10" y="20" font-size="11" fill="#991B1B">hard</text>`;
    // draw the tab bar first so smaller elements stay visible
    for (const e of [...DZ_ELEMENTS].sort((a, b) => (b.id === 'nav') - (a.id === 'nav'))) {
      const { x, y, w, h } = dzBox(e, state[e.id]);
      svg += `<g class="ue-dz-drag" data-drag="${e.id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(h / 2, 12)}" fill="${e.color}" stroke="#fff" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="600" fill="#fff" pointer-events="none">${esc(e.short)}</text></g>`;
    }
    $('#dz-phone').innerHTML = svg;
    for (const e of DZ_ELEMENTS) {
      const s = state[e.id], z = dzZoneOf(e, s);
      $(`[data-out="${e.id}"]`).textContent = s.size + ' pt';
      $(`[data-yout="${e.id}"]`).textContent = s.y + ' %';
      $(`[data-el="${e.id}"][data-k="y"]`).setAttribute('aria-valuetext', `${s.y} %, Zone ${z}`);
      $(`[data-zone="${e.id}"]`).textContent = `· Zone ${z}`;
    }
  };
  ctl.addEventListener('input', (ev) => {
    const el = ev.target.closest('[data-el]'); if (!el) return;
    state[el.dataset.el][el.dataset.k] = el.dataset.k === 'side' ? el.value : +el.value;
    $('#dz-fb').innerHTML = '';
    render();
  });
  // move freely with mouse, pen or finger directly on the phone
  const phone = $('#dz-phone');
  let drag = null;
  const toSvg = (ev) => { const r = phone.getBoundingClientRect(); return { x: (ev.clientX - r.left) * DZ_W / r.width, y: (ev.clientY - r.top) * DZ_H / r.height }; };
  phone.addEventListener('pointerdown', (ev) => {
    const g = ev.target.closest('[data-drag]'); if (!g) return;
    const e = DZ_ELEMENTS.find((d) => d.id === g.dataset.drag), b = dzBox(e, state[e.id]), p = toSvg(ev);
    drag = { e, dy: p.y - b.y };
    phone.setPointerCapture(ev.pointerId); ev.preventDefault();
  });
  phone.addEventListener('pointermove', (ev) => {
    if (!drag) return;
    const p = toSvg(ev), s = state[drag.e.id], h = s.size;
    const top = Math.min(Math.max(p.y - drag.dy, DZ_TOP), DZ_H - DZ_BOTTOM - h);
    s.y = Math.round((top - DZ_TOP) / (DZ_H - DZ_BOTTOM - DZ_TOP - h) * 100);
    if (drag.e.id !== 'nav') s.side = p.x < DZ_W / 3 ? 'left' : p.x > DZ_W * 2 / 3 ? 'right' : 'center';
    syncControls(); $('#dz-fb').innerHTML = ''; render();
  });
  const end = () => { drag = null; };
  phone.addEventListener('pointerup', end); phone.addEventListener('pointercancel', end);
  $('#dz-check').addEventListener('click', () => {
    const msgs = []; let ok = 0;
    const cta = state.cta, nav = state.nav, del = state.delete, srch = state.search;
    const el = (id) => DZ_ELEMENTS.find((d) => d.id === id);
    const zone = (s) => dzZoneOf(DZ_ELEMENTS.find((d) => state[d.id] === s), s);
    if (zone(cta) === DZ_ZONE.easy && cta.size >= 44) { ok++; msgs.push('✓ The main action is in the easy-to-reach zone and is big enough.'); }
    else msgs.push(`✗ Main action: it is in the “${zone(cta)}” zone with ${cta.size} pt. Frequent actions belong at the bottom near the thumb and need at least 44 pt.`);
    const navBox = dzBox(el('nav'), nav);
    if (navBox.y + navBox.h >= DZ_H - DZ_BOTTOM - 40 && nav.size >= 44) { ok++; msgs.push('✓ The tab bar sits at the bottom, as iOS and Android intend for the main navigation.'); }
    else msgs.push('✗ Navigation: a tab bar for the main areas belongs at the bottom edge and needs a height of at least 44 pt.');
    if (zone(del) !== DZ_ZONE.easy) { ok++; msgs.push('✓ “Delete account” is outside the comfort zone. Destructive actions should not be triggered by accident.'); }
    else msgs.push('✗ “Delete account” is right under the thumb. Destructive actions belong outside the comfort zone and need a confirmation.');
    if (srch.size >= 44) { ok++; msgs.push('✓ The search is big enough, even though it sits at the top. The top is fine for less frequent actions.'); }
    else msgs.push(`✗ Search: ${srch.size} pt is too small. Apple recommends at least 44 × 44 pt, Google 48 × 48 dp.`);
    // check overlaps
    const boxes = DZ_ELEMENTS.map((e) => ({ e, b: dzBox(e, state[e.id]) }));
    const pairs = [];
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].b, b = boxes[j].b;
      if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) pairs.push(`“${boxes[i].e.short}” and “${boxes[j].e.short}”`);
    }
    if (pairs.length) { const o = pairs.join(', '); msgs.push(`✗ Overlap: ${o} overlap. Elements must not cover each other, otherwise they cannot be operated.`); }
    const pass = ok === 4 && !pairs.length;
    $('#dz-fb').innerHTML = `<div class="feedback ${pass ? 'ok' : 'bad'}" role="status">${`<p><strong>${ok} of 4 criteria met.</strong></p>`}${msgs.map((m) => `<p>${esc(m)}</p>`).join('')}${pass ? '<p>Passed. Mark the exercise as done below.</p>' : ''}</div>`;
    if (pass) markDone('ue-daumen');
  });
  $('#dz-reset').addEventListener('click', () => {
    Object.assign(state, structuredClone(DZ_DEFAULT));
    syncControls();
    $('#dz-fb').innerHTML = '';
    render();
  });
  render();
}

/* ================================================================
   Chapter 06: responsive navigation (demo)
   ================================================================ */
const NV_ITEMS = ['Home', 'Timetable', 'Cafeteria', 'Library', 'Rooms', 'Events', 'Profile'];
const NV_MOB = ['Home', 'Timetable', 'Cafeteria', 'Rooms', 'More'];
const NV_TXT = {
  wide: 'Wide screen: all seven areas fit into the top navigation.',
  mid: (n) => `Priority+: ${n} areas stay visible, ${7 - n} move under “More”. The order follows how often they are used.`,
  tabs: 'Smartphone with tab bar: the four most important areas are always visible and within thumb reach, the rest is under “More”.',
  drawer: 'Smartphone with side menu: tidy, but no area is visible. Research by the Nielsen Norman Group shows that hidden navigation is used less. For main areas the tab bar is usually better.',
  more: 'More ▾'
};
function initNavDemo() {
  const w = $('#nv-w'); if (!w) return;
  const out = $('#nv-w-out'), screen = $('#nv-screen'), note = $('#nv-note');
  const render = () => {
    const width = +w.value, mob = $('[name="nv-mob"]:checked').value, h = width < 600 ? 420 : 280;
    out.textContent = width + ' px';
    const stage = screen.parentElement, scale = Math.min(1, (stage.clientWidth || width) / width);
    Object.assign(screen.style, { width: width + 'px', height: h + 'px', transform: `scale(${scale})` });
    stage.style.height = Math.round(h * scale) + 'px';
    const content = '<div class="ue-nv-content"><div class="ue-nv-h"></div><div class="ue-nv-l"></div><div class="ue-nv-l"></div><div class="ue-nv-l s"></div></div>';
    const items = (arr) => arr.map((t, i) => `<span${i === 0 ? ' class="on"' : ''}>${esc(t)}</span>`).join('');
    let html, txt;
    if (width >= 960) { html = `<div class="ue-nv-top"><b>Campus</b><nav>${items(NV_ITEMS)}</nav></div>${content}`; txt = NV_TXT.wide; }
    else if (width >= 600) { const n = width >= 780 ? 5 : 3; html = `<div class="ue-nv-top"><b>Campus</b><nav>${items(NV_ITEMS.slice(0, n))}<span class="more">${NV_TXT.more}</span></nav></div>${content}`; txt = NV_TXT.mid(n); }
    else if (mob === 'tabs') { html = `<div class="ue-nv-top"><b>Campus</b></div>${content}<div class="ue-nv-tabs">${NV_MOB.map((t, i) => `<span${i === 0 ? ' class="on"' : ''}><i></i>${esc(t)}</span>`).join('')}</div>`; txt = NV_TXT.tabs; }
    else { html = `<div class="ue-nv-top"><span class="burger">☰</span><b>Campus</b></div>${content}`; txt = NV_TXT.drawer; }
    screen.innerHTML = html;
    note.textContent = txt;
  };
  w.addEventListener('input', render);
  for (const r of $$('[name="nv-mob"]')) r.addEventListener('change', render);
  window.addEventListener('resize', render);
  pageHooks.navigation = render;
  render();
}

/* ================================================================
   Exercise 2: choosing navigation patterns
   ================================================================ */
const NM_PATTERNS = [
  ['tabbar', 'Tab bar'], ['drawer', 'Side menu'], ['topnav', 'Top navigation'], ['mega', 'Mega menu'],
  ['breadcrumb', 'Breadcrumbs'], ['tabs', 'Tabs'], ['stack', 'Hierarchical navigation'], ['search', 'Search'],
  ['pages', 'Page numbers'], ['infinite', 'Infinite scroll']
];
const NM_CASES = [
  ['A fitness app has four main areas: workout, plans, progress and profile. Users switch between them often during a workout.', ['tabbar'], 'A few equal areas with frequent switching: the tab bar keeps them visible and within thumb reach.'],
  ['A university website has nine faculties, each with many degree programmes and facilities. It is mainly used on desktop.', ['mega'], 'Many sub-areas can be shown grouped at a glance in a mega menu. A simple top navigation would be too flat.'],
  ['In an online shop a sneaker sits four levels deep: Women › Shoes › Sneakers › Model. Many people arrive on the product page directly from a search engine.', ['breadcrumb'], 'Breadcrumbs show where you are and lead one level up, even if you landed directly on the page.'],
  ['A banking app needs access to legal notice, privacy, help, language and sign-out. These items are rarely used.', ['drawer'], 'Rarely used, secondary destinations may sit behind a menu. The main areas stay in the tab bar.'],
  ['The detail page of a recipe shows ingredients, method and reviews. They are views of the same recipe.', ['tabs'], 'Tabs switch between views of the same content without leaving the area.'],
  ['An email app leads from the folders to the list of messages and from there to a single message.', ['stack'], 'From overview to detail and back again: that is hierarchical navigation with a visible way back.'],
  ['A notes app contains hundreds of entries. Users usually know exactly which note they are looking for.', ['search'], 'With large collections and a clear goal, search is the fastest way. Folders alone would lead to long browsing.'],
  ['A shop’s results list: users compare products, open some of them and then want to return to the same position.', ['pages'], 'Page numbers (or “Load more”) make the position easy to find again. Infinite scroll suits browsing feeds better.']
];
const NM_TXT = {
  choose: 'Choose pattern …', label: (i) => `Pattern for situation ${i}`, none: 'No pattern chosen yet.', better: (p) => `✗ Better: ${p}. `,
  sum: (ok, n) => `${ok} of ${n} chosen suitably.`, pass: 'Passed. Mark the exercise as done below.',
  fail: 'Read the explanations and adjust your selection. The table in chapter 06 helps.'
};
function initNavMuster() {
  const list = $('#nm-list'); if (!list) return;
  const state = store.get('nm', {});
  list.innerHTML = NM_CASES.map(([t], i) => `<div class="ue-nm-case"><p><span class="ue-nm-n" aria-hidden="true">${i + 1}</span>${esc(t)}</p><label class="sr-only" for="nm-${i}">${NM_TXT.label(i + 1)}</label><select id="nm-${i}" data-nm="${i}"><option value="">${NM_TXT.choose}</option>${NM_PATTERNS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select><p class="small ue-nm-fb" id="nm-fb-${i}"></p></div>`).join('');
  const sync = () => { for (const s of $$('[data-nm]', list)) s.value = state[s.dataset.nm] || ''; };
  sync();
  list.addEventListener('change', (ev) => {
    const s = ev.target.closest('[data-nm]'); if (!s) return;
    state[s.dataset.nm] = s.value; store.set('nm', state);
    const fb = $(`#nm-fb-${s.dataset.nm}`); fb.textContent = ''; fb.className = 'small ue-nm-fb';
    $('#nm-fb').innerHTML = '';
  });
  $('#nm-check').addEventListener('click', () => {
    let ok = 0;
    NM_CASES.forEach(([, right, why], i) => {
      const v = state[i] || '', good = right.includes(v);
      if (good) ok++;
      const fb = $(`#nm-fb-${i}`);
      fb.className = 'small ue-nm-fb ' + (good ? 'ok' : 'bad');
      fb.textContent = !v ? NM_TXT.none : (good ? '✓ ' : NM_TXT.better(NM_PATTERNS.find((p) => p[0] === right[0])[1])) + why;
    });
    const pass = ok >= 6;
    $('#nm-fb').innerHTML = `<div class="feedback ${pass ? 'ok' : 'bad'}" role="status"><p><strong>${NM_TXT.sum(ok, NM_CASES.length)}</strong></p><p>${pass ? NM_TXT.pass : NM_TXT.fail}</p></div>`;
    if (pass) markDone('ue-navigation');
  });
  $('#nm-reset').addEventListener('click', () => {
    for (const k of Object.keys(state)) state[k] = '';
    store.set('nm', state);
    sync();
    for (const f of $$('.ue-nm-fb', list)) { f.textContent = ''; f.className = 'small ue-nm-fb'; }
    $('#nm-fb').innerHTML = '';
  });
}

/* ================================================================
   Exercise 3: Heuristics detective
   ================================================================ */
const HEURISTICS = [
  'Visibility of system status',
  'Match between system and the real world',
  'User control and freedom',
  'Consistency and standards',
  'Error prevention',
  'Recognition rather than recall',
  'Flexibility and efficiency of use',
  'Aesthetic and minimalist design',
  'Recognise, diagnose and recover from errors',
  'Help and documentation'
];
const HD_SPOTS = [
  { id: 'h1', label: 'Payment progress', x: 20, y: 74, w: 260, h: 40, h_: 0, text: 'After tapping “Pay”, nothing happens for three seconds: no loading indicator, no feedback.', why: 'The app must show that it is working. A loading indicator or a disabled button saying “Paying …” prevents double taps.' },
  { id: 'h2', label: 'Error message', x: 20, y: 130, w: 260, h: 54, h_: 8, text: 'The error message reads “Error 0x80070057”.', why: 'Error messages should say in plain language what happened and how to fix it, e.g. “The card number is too short. Please check the 16 digits.”' },
  { id: 'h3', label: 'Card number field', x: 20, y: 200, w: 260, h: 48, h_: 4, text: 'The card number field opens the letter keyboard and accepts any characters.', why: 'Error prevention: a digits-only field with a matching keyboard (inputmode="numeric") and automatic grouping prevents typing errors.' },
  { id: 'h4', label: 'Close icon', x: 252, y: 18, w: 34, h: 34, h_: 2, text: 'There is no “Back”, and the close icon cancels without asking. The data entered is gone.', why: 'Users need a clearly marked way out and must not lose their input. A confirmation or saving the draft helps.' },
  { id: 'h5', label: 'Button label', x: 20, y: 520, w: 260, h: 52, h_: 3, text: 'The main button is called “Weiter” on this screen, “Submit” on the next and “OK” on the last.', why: 'The same actions should have the same name and follow platform conventions. Better: one language throughout and concrete: “Pay now”.' },
  { id: 'h6', label: 'Voucher code', x: 20, y: 268, w: 260, h: 48, h_: 5, text: 'The voucher code from the email has to be typed in from memory, because the app only showed it briefly on the previous screen.', why: 'Recognition rather than recall: information you need should be visible or easy to carry over, e.g. via a paste suggestion.' }
];
function initHeuristik() {
  const found = store.get('hd', {});
  const phone = $('#hd-phone');
  phone.innerHTML = `
    <div class="ue-hd-screen" aria-hidden="true">
      <div class="ue-hd-top"><span>Payment</span><span class="ue-hd-x">✕</span></div>
      <div class="ue-hd-row ue-hd-load">Processing payment …?</div>
      <div class="ue-hd-row ue-hd-err">Error 0x80070057</div>
      <div class="ue-hd-row ue-hd-field">Card number <span>abc|</span></div>
      <div class="ue-hd-row ue-hd-field">Voucher code <span>?</span></div>
      <div class="ue-hd-row ue-hd-sum">Total <b>€24.90</b></div>
      <div class="ue-hd-cta">Submit</div>
    </div>
    ${HD_SPOTS.map((s) => `<button type="button" class="ue-hd-spot${found[s.id] != null ? ' is-found' : ''}" data-spot="${s.id}" style="left:${s.x / 3}%;top:${s.y / 6}%;width:${s.w / 3}%;height:${s.h / 6}%" aria-label="Check area: ${esc(s.label)}"></button>`).join('')}`;
  const panel = $('#hd-panel');
  const renderCount = () => {
    const n = HD_SPOTS.filter((s) => found[s.id] === s.h_).length;
    $('#hd-count').textContent = `${n} of ${HD_SPOTS.length} problems assigned correctly`;
    if (n >= 5) markDone('ue-heuristik');
  };
  const open = (s) => {
    panel.innerHTML = `<h3 tabindex="-1" id="hd-h">${esc(s.label)}</h3><p>${esc(s.text)}</p>
      <label class="label" for="hd-sel">Which heuristic does this violate most clearly?</label>
      <select id="hd-sel"><option value="">Please choose …</option>${HEURISTICS.map((h, i) => `<option value="${i}">${i + 1}. ${esc(h)}</option>`).join('')}</select>
      <button class="btn btn-primary" type="button" id="hd-ok" style="margin-top:12px">Assign</button><div id="hd-fb" role="status"></div>`;
    if (found[s.id] != null) $('#hd-sel').value = found[s.id];
    $('#hd-h').focus();
    $('#hd-ok').addEventListener('click', () => {
      const v = $('#hd-sel').value; if (v === '') return;
      found[s.id] = +v; store.set('hd', found);
      const right = +v === s.h_;
      $(`[data-spot="${s.id}"]`).classList.add('is-found');
      $('#hd-fb').innerHTML = `<div class="feedback ${right ? 'ok' : 'bad'}"><p><strong>${right ? 'Correct.' : `Plausible, but heuristic ${s.h_ + 1} is meant: ${esc(HEURISTICS[s.h_])}.`}</strong></p><p>${esc(s.why)}</p></div>`;
      renderCount();
    });
  };
  phone.addEventListener('click', (e) => { const b = e.target.closest('[data-spot]'); if (b) open(HD_SPOTS.find((s) => s.id === b.dataset.spot)); });
  $('#hd-list').innerHTML = HD_SPOTS.map((s) => `<li><button type="button" class="btn btn-sm" data-spot-list="${s.id}">${esc(s.label)}</button></li>`).join('');
  $('#hd-list').addEventListener('click', (e) => { const b = e.target.closest('[data-spot-list]'); if (b) open(HD_SPOTS.find((s) => s.id === b.dataset.spotList)); });
  renderCount();
}

/* ================================================================
   Exercise 4: Writing test tasks
   ================================================================ */
const TASKS = [
  ['Click the heart icon at the bottom to save the recipe.', false, 'Gives away the solution and the icon. Better: “You want to find the recipe again later. What do you do?”'],
  ['You have guests tomorrow and are looking for a vegetarian main course that is ready in under 30 minutes. Find a suitable recipe.', true, 'Realistic scenario with a clear goal and an end point, without anticipating terms from the interface.'],
  ['How do you like the start page?', false, 'Asks for opinion instead of behaviour. Taste can be collected later in the interview or questionnaire.'],
  ['Find out when your next train to Ettlingen leaves and buy the right ticket.', true, 'Concrete goal from the persona’s everyday life with a recognisable end.'],
  ['Use the “Categories” filter to find shoes.', false, 'Names the function and so leads to the solution. Better: “You are looking for running shoes in size 43 for under €100.”'],
  ['That’s really easy, isn’t it? Change your profile picture.', false, 'Leading: anyone who fails feels guilty. Formulate tasks neutrally and do not judge the difficulty.'],
  ['Your course has been cancelled and you want to withdraw your registration. Show how you would go about it.', true, 'Scenario with a motivation, leaves the path open and checks a critical function.'],
  ['Test all functions of the app.', false, 'Too open: there is no goal and no end. Results are not comparable.']
];
function initAufgaben() {
  const ans = store.get('tq', {});
  const root = $('#tq-list');
  root.innerHTML = TASKS.map((t, i) => `
    <div class="ue-tq" data-i="${i}">
      <p class="ue-tq-text">“${esc(t[0])}”</p>
      <div class="toggle" role="group" aria-label="Rating for task ${i + 1}">
        <button type="button" data-v="1" aria-pressed="${ans[i] === 1}">Well formulated</button>
        <button type="button" data-v="0" aria-pressed="${ans[i] === 0}">Problematic</button>
      </div>
      <div class="ue-tq-fb" role="status"></div>
    </div>`).join('');
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]'); if (!b) return;
    const box = b.closest('.ue-tq'); const i = +box.dataset.i;
    ans[i] = +b.dataset.v; store.set('tq', ans);
    pressGroup(b.parentElement, b);
    $('.ue-tq-fb', box).innerHTML = '';
  });
  $('#tq-check').addEventListener('click', () => {
    let n = 0, open = 0;
    TASKS.forEach((t, i) => {
      const box = $(`.ue-tq[data-i="${i}"]`);
      if (ans[i] == null) { open++; $('.ue-tq-fb', box).innerHTML = ''; return; }
      const right = (ans[i] === 1) === t[1]; if (right) n++;
      $('.ue-tq-fb', box).innerHTML = `<div class="feedback ${right ? 'ok' : 'bad'}"><p><strong>${right ? 'Correct' : 'Not quite'}:</strong> ${t[1] ? 'well formulated.' : 'problematic.'} ${esc(t[2])}</p></div>`;
    });
    const pass = n >= 7;
    $('#tq-fb').innerHTML = `<div class="feedback ${pass ? 'ok' : 'bad'}" role="status"><p><strong>${n} of ${TASKS.length} correct.</strong> ${open ? `${open} still without a rating. ` : ''}${pass ? 'Passed.' : 'To pass you need 7 correct ratings.'}</p></div>`;
    if (pass) markDone('ue-aufgaben');
  });
}

/* ================================================================
   Exercise 5: Scoring the SUS
   ================================================================ */
// Five fictional test participants of a bike-sharing app
const SUS_DATA = [
  ['P1', [4, 2, 4, 1, 4, 2, 5, 2, 4, 1]],
  ['P2', [3, 3, 4, 2, 3, 3, 4, 3, 3, 2]],
  ['P3', [5, 1, 5, 1, 4, 1, 5, 1, 5, 2]],
  ['P4', [2, 4, 2, 4, 3, 3, 3, 4, 2, 4]],
  ['P5', [4, 2, 4, 2, 4, 2, 4, 2, 4, 2]]
];
function initSus() {
  const own = store.get('sus-own', Array(10).fill(3));
  $('#sus-form').innerHTML = SUS_ITEMS.map((q, i) => `
    <fieldset class="ue-sus-item"><legend><span class="mono">${i + 1}.</span> ${esc(q)}</legend>
      <div class="ue-likert">${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="sus${i}" value="${v}"${own[i] === v ? ' checked' : ''}><span>${v}</span></label>`).join('')}</div>
    </fieldset>`).join('');
  const calcOwn = () => {
    const s = susScore(own), [g, cls] = susGrade(s);
    $('#sus-out').innerHTML = `<div class="feedback ${cls}" role="status"><p><strong>SUS score: ${fmt(s, 1)}</strong> · ${esc(g)}</p></div>`;
  };
  $('#sus-form').addEventListener('change', (e) => { const m = e.target.name.match(/sus(\d)/); if (!m) return; own[+m[1]] = +e.target.value; store.set('sus-own', own); calcOwn(); });
  calcOwn();
  // Calculation task with the five data sets
  $('#sus-data').innerHTML = `<table><thead><tr><th>Person</th>${SUS_ITEMS.map((_, i) => `<th>Q${i + 1}</th>`).join('')}<th>Your score</th></tr></thead><tbody>${SUS_DATA.map(([p, a], r) => `<tr><td><strong>${p}</strong></td>${a.map((v) => `<td class="mono">${v}</td>`).join('')}<td><input type="text" inputmode="decimal" autocomplete="off" data-r="${r}" aria-label="SUS score for ${p}" class="ue-num"></td></tr>`).join('')}</tbody></table>`;
  $('#sus-check').addEventListener('click', () => {
    let ok = 0; const lines = [];
    SUS_DATA.forEach(([p, a], r) => {
      const inp = $(`[data-r="${r}"]`), v = parseFloat(String(inp.value).replace(',', '.')), s = susScore(a);
      const right = Math.abs(v - s) < 0.01; if (right) ok++;
      inp.classList.toggle('is-ok', right); inp.classList.toggle('is-bad', !right && inp.value !== '');
      lines.push(`${p}: ${fmt(s, 1)}`);
    });
    const mean = SUS_DATA.reduce((t, [, a]) => t + susScore(a), 0) / SUS_DATA.length;
    const pass = ok === SUS_DATA.length;
    $('#sus-fb').innerHTML = `<div class="feedback ${pass ? 'ok' : 'bad'}" role="status"><p><strong>${ok} of ${SUS_DATA.length} scores correct.</strong></p>${pass ? `<p>The mean is ${fmt(mean, 1)}, i.e. ${esc(susGrade(mean)[0])}. P4 stands out: a single very low value should be followed up in the interview.</p>` : '<p>Tip: odd questions: answer minus 1. Even questions: 5 minus answer. Sum times 2.5.</p>'}</div>`;
    if (pass) markDone('ue-sus');
  });
  $('#sus-solve').addEventListener('click', () => {
    $('#sus-fb').innerHTML = `<div class="feedback info" role="status"><p>Solution: ${SUS_DATA.map(([p, a]) => `${p} = ${fmt(susScore(a), 1)}`).join(' · ')}. Revealed solutions do not count as done.</p></div>`;
  });
}

/* ================================================================
   Exercise 6: Prioritising findings
   ================================================================ */
const SEV_LABELS = ['0 · not a problem', '1 · cosmetic', '2 · minor', '3 · major', '4 · catastrophe'];
const FINDINGS = [
  ['When registering, the app asks for the password twice. 2 of 6 people are annoyed, all manage it.', 1, 'Annoying, but does not prevent anything and only happens once. Cosmetic to minor.'],
  ['The “Continue” button in the checkout is under the keyboard. 5 of 6 people cannot find it and give up.', 4, 'Prevents the core task for almost everyone: catastrophic, fix before the release.'],
  ['The text in the legal notice is grey on light grey, contrast 2.8 : 1.', 2, 'Affects a rarely visited page, but violates WCAG 1.4.3. Minor, but must be fixed.'],
  ['The icon for “Favourites” is a star; in the rest of the app the star stands for ratings. 4 of 6 people tap the wrong thing first but find the right way.', 3, 'Frequent, recurring and costs time: major.'],
  ['One person would like a dark mode.', 0, 'A wish, not a usability problem. It belongs on the ideas list, not the error list.'],
  ['No confirmation appears after saving. 3 of 6 people save several times to be on the safe side.', 3, 'Missing feedback (heuristic 1), frequent, leads to duplicate actions: major.']
];
function initSchwere() {
  const ans = store.get('sev', {});
  $('#sev-list').innerHTML = FINDINGS.map((f, i) => `
    <div class="ue-sev" data-i="${i}">
      <p><span class="label">Finding ${i + 1}</span><br>${esc(f[0])}</p>
      <label class="small">Severity <select data-sev="${i}"><option value="">choose …</option>${SEV_LABELS.map((l, k) => `<option value="${k}"${ans[i] === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
      <div class="ue-sev-fb" role="status"></div>
    </div>`).join('');
  $('#sev-list').addEventListener('change', (e) => { const s = e.target.closest('[data-sev]'); if (!s) return; ans[+s.dataset.sev] = s.value === '' ? undefined : +s.value; store.set('sev', ans); });
  $('#sev-check').addEventListener('click', () => {
    let n = 0;
    FINDINGS.forEach((f, i) => {
      const box = $(`.ue-sev[data-i="${i}"] .ue-sev-fb`);
      if (ans[i] == null) { box.innerHTML = ''; return; }
      const d = Math.abs(ans[i] - f[1]); if (d <= 1) n++;
      box.innerHTML = `<div class="feedback ${d === 0 ? 'ok' : d === 1 ? 'info' : 'bad'}"><p><strong>${d === 0 ? 'Exactly.' : d === 1 ? 'Justifiable, one level off.' : 'Clearly off.'}</strong> Lecturer’s rating: ${SEV_LABELS[f[1]]}. ${esc(f[2])}</p></div>`;
    });
    const pass = n === FINDINGS.length;
    $('#sev-fb').innerHTML = `<div class="feedback ${pass ? 'ok' : 'bad'}" role="status"><p><strong>${n} of ${FINDINGS.length} within range.</strong> ${pass ? 'Passed. Severity ratings are judgements: being one level off is normal, which is why several people rate independently.' : 'Pay attention to frequency, impact and whether the problem keeps recurring.'}</p></div>`;
    if (pass) markDone('ue-schwere');
    // sorted list
    const sorted = FINDINGS.map((f, i) => [i, ans[i] ?? -1]).sort((a, b) => b[1] - a[1]);
    $('#sev-sorted').innerHTML = `<h3>Your priority list</h3><ol>${sorted.map(([i, v]) => `<li><strong>${v < 0 ? 'not rated' : SEV_LABELS[v]}</strong>: ${esc(FINDINGS[i][0].split('. ')[0].replace(/\.$/, ''))}.</li>`).join('')}</ol>`;
  });
}

/* ================================================================
   Exercise 7: Creating a test plan
   ================================================================ */
const TP_FIELDS = [
  ['app', 'Name and purpose of your app', 'e.g. “CampusMensa: shows the daily menu and allows pre-ordering”'],
  ['ziel', 'What do you want to find out? (test goal)', 'e.g. “Do first-year students find the pre-order, and do they understand the allergen labelling?”'],
  ['persona', 'Who tests? (persona, number, recruitment)', 'e.g. “5 first-semester students who use the canteen at least twice a week”'],
  ['prototyp', 'What is tested? (prototype, device)', 'e.g. “Figma prototype on own iPhone, version of 12 Nov”'],
  ['aufgaben', 'Test tasks (one per line)', 'e.g. “You have a nut allergy and want to eat in the canteen today …”'],
  ['metriken', 'What do you measure?', 'e.g. “Success rate per task, time, SUS questionnaire, observations while thinking aloud”'],
  ['ablauf', 'Location, procedure and roles', 'e.g. “Seminar room, 30 min.: welcome, consent, 4 tasks, SUS, final questions. Moderation: A, notes: B”']
];
/* ---------- Small PDF writer (A4, Helvetica, WinAnsi) without an external library ---------- */
const HELV_W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const WIN_ANSI = { '€': 128, '‚': 130, '„': 132, '…': 133, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '→': 0 };
function pdfChar(ch) {
  if (ch === '→') return '->';
  if (WIN_ANSI[ch]) return String.fromCharCode(WIN_ANSI[ch]);
  const c = ch.charCodeAt(0);
  if (c === 9) return ' ';
  return c < 256 ? ch : '?';
}
const pdfText = (t) => [...String(t)].map(pdfChar).join('');
function textWidth(t, size, bold) {
  let w = 0;
  for (const ch of t) { const c = ch.charCodeAt(0); w += (c >= 32 && c <= 126 ? HELV_W[c - 32] : 556); }
  return w * size / 1000 * (bold ? 1.08 : 1);
}
function wrap(t, size, max, bold) {
  const out = [];
  for (const para of String(t).split('\n')) {
    let line = '';
    for (const word of para.split(/ +/)) {
      const test = line ? line + ' ' + word : word;
      if (textWidth(test, size, bold) <= max || !line) line = test; else { out.push(line); line = word; }
    }
    out.push(line);
  }
  return out;
}
function makePdf(blocks, footer) {
  const W = 595.28, H = 841.89, M = 56, maxW = W - 2 * M;
  const pages = []; let ops = [], y = H - M;
  const esc = (t) => t.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const newPage = () => { pages.push(ops); ops = []; y = H - M; };
  const need = (h) => { if (y - h < M + 24) newPage(); };
  const text = (t, x, size, bold, rgb = '0.12 0.16 0.22') => ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${rgb} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${esc(t)}) Tj ET`);
  for (const b of blocks) {
    const size = b.size || 10.5, lh = size * 1.42, x = M + (b.indent || 0);
    if (b.space) y -= b.space;
    if (b.rule) { need(8); ops.push(`0.39 0.22 0.55 RG 1.6 w ${M} ${y.toFixed(2)} m ${W - M} ${y.toFixed(2)} l S`); y -= 14; continue; }
    const lines = wrap(pdfText(b.text), size, maxW - (b.indent || 0) - (b.box ? 18 : 0), b.bold);
    if (b.keep) need(lh * Math.min(lines.length, 2) + 30);
    lines.forEach((ln, i) => {
      need(lh);
      if (b.box && i === 0) {
        ops.push(`0.22 0.25 0.32 RG 0.9 w ${x} ${(y - 1.5).toFixed(2)} 9 9 re S`);
        if (b.checked) ops.push(`0.08 0.5 0.24 RG 1.4 w ${x + 2} ${(y + 3).toFixed(2)} m ${x + 4} ${(y + 0.5).toFixed(2)} l ${x + 7.5} ${(y + 6).toFixed(2)} l S`);
      }
      text(ln, x + (b.box ? 18 : 0), size, b.bold, b.rgb);
      y -= lh;
    });
    y -= b.after || 0;
  }
  pages.push(ops);
  const objs = [];
  const add = (o) => { objs.push(o); return objs.length; };
  add('<< /Type /Catalog /Pages 2 0 R >>');
  add(null);
  const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = [];
  pages.forEach((p, i) => {
    const foot = `BT /F1 8 Tf 0.29 0.33 0.39 rg ${M} 30 Td (${esc(pdfText(footer))}) Tj ET BT /F1 8 Tf ${W - M - 40} 30 Td (${esc(`Page ${i + 1}/${pages.length}`)}) Tj ET`;
    const stream = p.concat(foot).join('\n');
    const c = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${c} 0 R >>`));
  });
  objs[1] = `<< /Type /Pages /Kids [${kids.map((k) => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'; const offs = [];
  objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return new Blob([bytes], { type: 'application/pdf' });
}

/* ---------- Small DOCX writer (Office Open XML, uncompressed ZIP) without an external library ---------- */
const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC_T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(files) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  const now = new Date();
  const dt = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF;
  const dd = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
  for (const [name, text] of files) {
    const n = enc.encode(name), d = enc.encode(text), crc = crc32(d);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
    h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true);
    h.setUint16(26, n.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), n, d);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
    c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true);
    c.setUint16(28, n.length, true); c.setUint32(42, off, true);
    cen.push(new Uint8Array(c.buffer), n);
    off += 30 + n.length + d.length;
  }
  const cenLen = cen.reduce((a, b) => a + b.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cenLen, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, new Uint8Array(e.buffer)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
/* blocks: { h: 1|2 } heading, { eyebrow }, { meta } (grey, small), { n } numbered, { box, checked } checklist, otherwise body text */
function makeDocx(title, blocks) {
  const x = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const run = (t, rpr = '') => String(t).split('\n').map((ln, i) => `${i ? '<w:r><w:br/></w:r>' : ''}<w:r>${rpr ? `<w:rPr>${rpr}</w:rPr>` : ''}<w:t xml:space="preserve">${x(ln)}</w:t></w:r>`).join('');
  const body = blocks.map((b) => {
    if (b.h) return `<w:p><w:pPr><w:pStyle w:val="Heading${b.h}"/></w:pPr>${run(b.text)}</w:p>`;
    if (b.eyebrow) return `<w:p><w:pPr><w:spacing w:after="60"/></w:pPr>${run(b.text, '<w:b/><w:color w:val="CC4F00"/><w:sz w:val="16"/>')}</w:p>`;
    if (b.meta) return `<w:p><w:pPr><w:spacing w:after="240"/><w:pBdr><w:bottom w:val="single" w:sz="12" w:space="6" w:color="63388C"/></w:pBdr></w:pPr>${run(b.text, '<w:color w:val="4A5463"/><w:sz w:val="18"/>')}</w:p>`;
    if (b.n) return `<w:p><w:pPr><w:tabs><w:tab w:val="left" w:pos="397"/></w:tabs><w:spacing w:after="60"/><w:ind w:left="397" w:hanging="397"/></w:pPr>${run(b.n + '.\t' + b.text)}</w:p>`;
    if (b.box) return `<w:p><w:pPr><w:tabs><w:tab w:val="left" w:pos="397"/></w:tabs><w:spacing w:after="60"/><w:ind w:left="397" w:hanging="397"/></w:pPr>${run(b.checked ? '☒' : '☐', '<w:rFonts w:ascii="Segoe UI Symbol" w:hAnsi="Segoe UI Symbol" w:eastAsia="MS Gothic"/>')}${run('\t' + b.text)}</w:p>`;
    return `<w:p>${run((b.text || '').trim() || '–')}</w:p>`;
  }).join('');
  const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}>` +
    '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:eastAsia="Arial" w:cs="Arial"/><w:color w:val="1F2937"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="en-GB"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/></w:rPr></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="120" w:after="80"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="63388C"/><w:sz w:val="36"/><w:szCs w:val="36"/></w:rPr></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="60"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:color w:val="63388C"/><w:sz w:val="23"/><w:szCs w:val="23"/></w:rPr></w:style>' +
    '</w:styles>';
  const iso = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  return makeZip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>'],
    ['word/_rels/document.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['word/document.xml', doc],
    ['word/styles.xml', styles],
    ['docProps/core.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${x(title)}</dc:title><dc:language>en-GB</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${iso}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${iso}</dcterms:modified></cp:coreProperties>`]
  ]);
}

const TP_CHECK = ['Consent form prepared (recording, data protection)', 'Pilot test with one person from the team', 'Prototype checked on the test device', 'Log template for the observation'];
function initTestplan() {
  const st = store.get('tp-en', {});
  $('#tp-form').innerHTML = TP_FIELDS.map(([k, l, ph]) => `<label class="ue-tp-field"><span class="label">${esc(l)}</span>${k === 'aufgaben' || k === 'ablauf' ? `<textarea rows="4" data-tp="${k}" placeholder="${esc(ph)}"></textarea>` : `<input type="text" data-tp="${k}" placeholder="${esc(ph)}">`}</label>`).join('') +
    `<fieldset class="ue-tp-check"><legend class="label">Done before the test</legend>${TP_CHECK.map((c, i) => `<label><input type="checkbox" data-tpc="${i}"> ${esc(c)}</label>`).join('')}</fieldset>`;
  for (const el of $$('[data-tp]')) el.value = st[el.dataset.tp] || '';
  for (const el of $$('[data-tpc]')) el.checked = !!(st.c || [])[+el.dataset.tpc];
  const md = () => {
    const tasks = (st.aufgaben || '').split('\n').map((s) => s.trim()).filter(Boolean);
    return `# Usability test plan: ${st.app || '…'}\n\n## Test goal\n${st.ziel || '…'}\n\n## Participants\n${st.persona || '…'}\n\n## Prototype and device\n${st.prototyp || '…'}\n\n## Tasks\n${tasks.length ? tasks.map((t, i) => `${i + 1}. ${t}`).join('\n') : '…'}\n\n## Measures\n${st.metriken || '…'}\n\n## Procedure and roles\n${st.ablauf || '…'}\n\n## Checklist\n${['Consent form', 'Pilot test', 'Prototype checked', 'Log template'].map((c, i) => `- [${(st.c || [])[i] ? 'x' : ' '}] ${c}`).join('\n')}\n`;
  };
  const check = () => {
    const filled = TP_FIELDS.filter(([k]) => (st[k] || '').trim().length >= 10).length;
    const tasks = (st.aufgaben || '').split('\n').filter((s) => s.trim()).length;
    const issues = [];
    if (filled < TP_FIELDS.length) issues.push(`${TP_FIELDS.length - filled} fields are still empty or very short.`);
    if (tasks < 3) issues.push('Plan at least 3 tasks.');
    if (/\bclick|\btap on\b|\bbutton|\bmenu/i.test(st.aufgaben || '')) issues.push('A task names controls (“click”, “button”, “menu”). Formulate goals instead of paths.');
    if (!(st.c || [])[0]) issues.push('Without consent you must not make any video or audio recordings.');
    $('#tp-fb').innerHTML = `<div class="feedback ${issues.length ? 'bad' : 'ok'}" role="status">${issues.length ? `<p><strong>Not quite complete yet.</strong></p>${issues.map((i) => `<p>• ${esc(i)}</p>`).join('')}` : '<p><strong>Your test plan is complete.</strong> Download it and discuss it in your team.</p>'}</div>`;
    if (!issues.length) markDone('ue-testplan');
  };
  $('#tp-form').addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.tp) st[t.dataset.tp] = t.value;
    if (t.dataset.tpc) { st.c = st.c || []; st.c[+t.dataset.tpc] = t.checked; }
    store.set('tp-en', st);
  });
  $('#tp-check').addEventListener('click', check);
  $('#tp-dl').addEventListener('click', () => {
    const blob = new Blob([md()], { type: 'text/markdown' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'test-plan.md'; a.click(); URL.revokeObjectURL(a.href);
    toast('Test plan saved as test-plan.md');
  });
  $('#tp-docx').addEventListener('click', () => {
    const tasks = (st.aufgaben || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const title = 'Usability test plan: ' + ((st.app || '').trim() || '…');
    const d = new Date().toLocaleDateString('en-GB');
    const blocks = [
      { eyebrow: true, text: 'LEARNING MODULE 09 · UX & EVALUATION · TEST PLAN' },
      { h: 1, text: title },
      { meta: true, text: `Created on ${d} · designminb.github.io/lernapps` },
      { h: 2, text: 'Test goal' }, { text: st.ziel },
      { h: 2, text: 'Participants' }, { text: st.persona },
      { h: 2, text: 'Prototype and device' }, { text: st.prototyp },
      { h: 2, text: 'Tasks' },
      ...(tasks.length ? tasks.map((t, i) => ({ n: i + 1, text: t })) : [{ text: '' }]),
      { h: 2, text: 'Measures' }, { text: st.metriken },
      { h: 2, text: 'Procedure and roles' }, { text: st.ablauf },
      { h: 2, text: 'Checklist before the test' },
      ...TP_CHECK.map((c, i) => ({ box: true, checked: !!(st.c || [])[i], text: c }))
    ];
    const blob = makeDocx(title, blocks);
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'test-plan.docx'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Test plan saved as test-plan.docx');
  });
  $('#tp-pdf').addEventListener('click', () => {
    const tasks = (st.aufgaben || '').split('\n').map((x) => x.trim()).filter(Boolean);
    const P = '0.39 0.22 0.55';
    const sec = (t) => ({ text: t, bold: true, size: 11.5, rgb: P, space: 10, after: 3, keep: true });
    const body = (t) => ({ text: (t || '').trim() || '–', after: 2 });
    const blocks = [
      { text: 'LEARNING MODULE 09 · UX & EVALUATION · TEST PLAN', bold: true, size: 8, rgb: '0.8 0.31 0', after: 4 },
      { text: 'Usability test plan: ' + ((st.app || '').trim() || '…'), bold: true, size: 18, rgb: P, space: 10, after: 6 },
      { rule: true },
      sec('Test goal'), body(st.ziel),
      sec('Participants'), body(st.persona),
      sec('Prototype and device'), body(st.prototyp),
      sec('Tasks'),
      ...(tasks.length ? tasks.map((t, i) => ({ text: `${i + 1}.  ${t}`, after: 3 })) : [body('')]),
      sec('Measures'), body(st.metriken),
      sec('Procedure and roles'), body(st.ablauf),
      sec('Checklist before the test'),
      ...TP_CHECK.map((c, i) => ({ text: c, box: true, checked: !!(st.c || [])[i], after: 3 }))
    ];
    const d = new Date().toLocaleDateString('en-GB');
    const blob = makePdf(blocks, `Created on ${d} · Learning module 09 UX & Evaluation · designminb.github.io/lernapps`);
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'test-plan.pdf'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Test plan saved as test-plan.pdf');
  });
  $('#tp-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(md()); toast('Test plan copied to the clipboard'); } catch (e) { toast('Copying not possible, please use a download'); }
  });
}

/* Chapter 10: worked example + small SUS calculator */
const SX_ANSWERS = [4, 2, 5, 1, 4, 2, 4, 1, 4, 3]; // sum 32, SUS 80
const LIKERT = ['', 'strongly disagree', 'disagree', 'neutral', 'agree', 'strongly agree'];
function initMessen() {
  const contrib = (i, v) => (i % 2 === 0 ? v - 1 : 5 - v);
  const num = (el) => parseFloat(String(el.value).trim().replace(',', '.'));
  $('#sx-table').innerHTML = `<thead><tr><th>No.</th><th>Statement</th><th>Answer</th><th>Rule</th><th>Value</th></tr></thead><tbody>${SX_ANSWERS.map((v, i) => `<tr><td class="mono">${i + 1}</td><td>${esc(SUS_ITEMS[i])}</td><td><strong class="mono">${v}</strong><span class="small muted"> · ${esc(LIKERT[v])}</span></td><td class="mono small">${i % 2 === 0 ? 'answer − 1' : '5 − answer'}</td><td><input type="text" inputmode="numeric" autocomplete="off" class="ue-num ue-sx-in" data-sx="${i}" aria-label="Converted value for statement ${i + 1}"></td></tr>`).join('')}</tbody>`;
  const saved = store.get('sx', {});
  for (const el of $$('[data-sx]')) el.value = (saved.v || [])[+el.dataset.sx] ?? '';
  $('#sx-sum').value = saved.sum || ''; $('#sx-score').value = saved.score || '';
  const save = () => store.set('sx', { v: $$('[data-sx]').map((el) => el.value), sum: $('#sx-sum').value, score: $('#sx-score').value });
  $('#sx-table').closest('.demo').addEventListener('input', (e) => { if (e.target.matches('input')) { e.target.classList.remove('is-ok', 'is-bad'); save(); } });
  const mark = (el, ok) => { el.classList.toggle('is-ok', ok); el.classList.toggle('is-bad', !ok); };
  $('#sx-check').addEventListener('click', () => {
    let right = 0;
    for (const el of $$('[data-sx]')) { const ok = num(el) === contrib(+el.dataset.sx, SX_ANSWERS[+el.dataset.sx]); mark(el, ok); if (ok) right++; }
    const sum = SX_ANSWERS.reduce((a, v, i) => a + contrib(i, v), 0), score = sum * 2.5;
    const okSum = num($('#sx-sum')) === sum, okScore = Math.abs(num($('#sx-score')) - score) < 0.01;
    mark($('#sx-sum'), okSum); mark($('#sx-score'), okScore);
    const all = right === 10 && okSum && okScore;
    $('#sx-fb').innerHTML = `<div class="feedback ${all ? 'ok' : 'bad'}" role="status">${all
      ? `<p><strong>Calculated correctly: SUS = ${fmt(score, 1)}.</strong> That is above the average of about 68 and counts as ${esc(susGrade(score)[0])}. Transfer the example into the analysis and check the result.</p>`
      : `<p><strong>${right} of 10 values correct${okSum ? ', sum is right' : ''}${okScore ? ', score is right' : ''}.</strong></p><p>Tip: for odd statements, subtract 1 from the answer; for even ones, calculate 5 minus the answer. Each value lies between 0 and 4.</p>`}</div>`;
  });
  $('#sx-take').addEventListener('click', () => { AT.sus.addExample(); });
  $('#sx-reset').addEventListener('click', () => {
    for (const el of $$('#sx-table input, #sx-sum, #sx-score')) { el.value = ''; el.classList.remove('is-ok', 'is-bad'); }
    $('#sx-fb').innerHTML = ''; store.set('sx', {});
  });
}

/* Chapter 10: UEQ-S – worked example + calculator (official English item wording) */
const UEQS = [['obstructive', 'supportive'], ['complicated', 'easy'], ['inefficient', 'efficient'], ['confusing', 'clear'],
  ['boring', 'exciting'], ['not interesting', 'interesting'], ['conventional', 'inventive'], ['usual', 'leading edge']];
const UQ_ANSWERS = [6, 5, 6, 7, 4, 5, 3, 4]; // PQ 2.0 · HQ 0.0 · overall 1.0
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const ueqScores = (a) => { const t = a.map((v) => v - 4); return [mean(t.slice(0, 4)), mean(t.slice(4)), mean(t)]; };
const ueqLabel = (v) => (v > 0.8 ? 'positive' : v < -0.8 ? 'negative' : 'neutral');
const sgn = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v), 2);
function initUeq() {
  const num = (el) => parseFloat(String(el.value).trim().replace('−', '-').replace('+', '').replace(',', '.'));
  $('#uq-table').innerHTML = `<thead><tr><th>No.</th><th>Pair</th><th>Answer</th><th>Value (answer − 4)</th></tr></thead><tbody>${UQ_ANSWERS.map((v, i) => `<tr><td class="mono">${i + 1}</td><td>${esc(UEQS[i][0])} – ${esc(UEQS[i][1])}<span class="small muted"> · ${i < 4 ? 'pragmatic' : 'hedonic'}</span></td><td><strong class="mono">${v}</strong></td><td class="mono">${sgn(v - 4).replace('.00', '')}</td></tr>`).join('')}</tbody>`;
  const ids = ['#uq-pq', '#uq-hq', '#uq-all'];
  const saved = store.get('uq', {});
  ids.forEach((id, i) => { $(id).value = (saved.v || [])[i] || ''; });
  $('#uq-table').closest('.demo').addEventListener('input', (e) => { if (e.target.matches('input')) { e.target.classList.remove('is-ok', 'is-bad'); store.set('uq', { v: ids.map((id) => $(id).value) }); } });
  $('#uq-check').addEventListener('click', () => {
    const sc = ueqScores(UQ_ANSWERS); let right = 0;
    ids.forEach((id, i) => { const ok = Math.abs(num($(id)) - sc[i]) < 0.051; $(id).classList.toggle('is-ok', ok); $(id).classList.toggle('is-bad', !ok); if (ok) right++; });
    $('#uq-fb').innerHTML = `<div class="feedback ${right === 3 ? 'ok' : 'bad'}" role="status">${right === 3
      ? `<p><strong>Correct: pragmatic ${sgn(sc[0])}, hedonic ${sgn(sc[1])}, overall ${sgn(sc[2])}.</strong> Lena finds the app easy to use but not particularly stimulating. A typical result for a functional app: if it is also meant to delight, it is worth working on imagery, micro-interactions or moments of surprise.</p>`
      : `<p><strong>${right} of 3 values correct.</strong></p><p>Tip: subtract 4 from each answer. Then calculate the mean of pairs 1–4, of pairs 5–8 and of all eight.</p>`}</div>`;
  });
  $('#uq-reset').addEventListener('click', () => { ids.forEach((id) => { $(id).value = ''; $(id).classList.remove('is-ok', 'is-bad'); }); $('#uq-fb').innerHTML = ''; store.set('uq', {}); });
  $('#uq-take').addEventListener('click', () => { AT.ueq.addExample(); });
}

/* Chapter 10: analysis tool for your own test data (several people, two rounds, CSV) */
const median = (a) => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const AT = {};
function evalTool(root, cfg) {
  const n = cfg.items;
  let rows = store.get(cfg.key, null);
  if (!Array.isArray(rows) || !rows.length) rows = [1, 2, 3, 4, 5].map((i) => ({ p: 'P' + i, r: 1, v: Array(n).fill('') }));
  const save = () => store.set(cfg.key, rows);
  const parse = (x) => { const v = Number(String(x).trim().replace(',', '.')); return String(x).trim() !== '' && Number.isInteger(v) && v >= cfg.min && v <= cfg.max ? v : null; };
  const complete = (row) => row.v.every((x) => parse(x) !== null);
  const scoresOf = (row) => cfg.scores(row.v.map(parse));
  root.innerHTML = `
    <div class="row-btns ue-at-bar">
      <button class="btn btn-sm" type="button" data-at="add">+ Person</button>
      <button class="btn btn-sm" type="button" data-at="paste" aria-expanded="false">Paste from spreadsheet</button>
      <button class="btn btn-sm" type="button" data-at="csv">Download CSV</button>
      <button class="btn btn-sm" type="button" data-at="clear">Delete all</button>
    </div>
    <div class="ue-at-paste" hidden>
      <label class="label" for="${cfg.key}-ta">One row per person: optionally an ID, then ${n} answers (${cfg.min}–${cfg.max}), separated by tab, semicolon, comma or space.</label>
      <textarea id="${cfg.key}-ta" rows="5" placeholder="${esc(cfg.pasteExample)}"></textarea>
      <div class="row-btns"><button class="btn btn-primary btn-sm" type="button" data-at="import">Import rows</button><label class="ue-at-r"><input type="checkbox" data-at="r2"> as round 2</label></div>
    </div>
    <div class="ue-at-wrap"><table class="ue-at-table"><thead><tr><th scope="col">Person</th><th scope="col">Round</th>${Array.from({ length: n }, (_, i) => `<th scope="col" title="${esc(cfg.itemTitles[i])}">${cfg.itemShort(i)}</th>`).join('')}${cfg.scoreNames.map((h) => `<th scope="col" class="ue-at-sc">${esc(h)}</th>`).join('')}<th><span class="sr-only">Remove</span></th></tr></thead><tbody></tbody></table></div>
    <div class="ue-at-out" role="status" aria-live="polite"></div>`;
  const tbody = $('tbody', root), outEl = $('.ue-at-out', root);
  const scoreCells = (row) => complete(row) ? scoresOf(row).map((v) => `<td class="ue-at-sc mono">${cfg.fmt(v)}</td>`).join('') : cfg.scoreNames.map(() => '<td class="ue-at-sc small muted">–</td>').join('');
  const renderRows = () => {
    tbody.innerHTML = rows.map((row, r) => `<tr data-row="${r}"><td><input type="text" class="ue-at-name" value="${esc(row.p)}" data-f="p" aria-label="ID of person ${r + 1}"></td><td><select data-f="r" aria-label="Test round ${esc(row.p)}"><option value="1"${row.r === 1 ? ' selected' : ''}>1</option><option value="2"${row.r === 2 ? ' selected' : ''}>2</option></select></td>${row.v.map((x, i) => `<td><input type="text" inputmode="numeric" maxlength="1" class="ue-at-in${String(x).trim() !== '' && parse(x) === null ? ' is-bad' : ''}" value="${esc(x)}" data-i="${i}" aria-label="${esc(row.p)}, ${esc(cfg.itemTitles[i])}"></td>`).join('')}${scoreCells(row)}<td><button type="button" class="ue-at-del" data-at="del" aria-label="Remove ${esc(row.p)}">×</button></td></tr>`).join('');
  };
  const stats = (vals) => ({ n: vals.length, m: mean(vals), md: median(vals), lo: Math.min(...vals), hi: Math.max(...vals) });
  const renderOut = () => {
    const done = rows.filter(complete), open = rows.filter((r) => !complete(r) && r.v.some((x) => String(x).trim() !== ''));
    if (!done.length) { outEl.innerHTML = `<p class="small muted">No complete row yet. As soon as all ${n} answers of a person are entered, the results appear here.</p>`; return; }
    const rounds = [1, 2].map((rd) => done.filter((r) => r.r === rd)).filter((g) => g.length);
    const k = cfg.main;
    const card = (g) => {
      const rd = g[0].r, st = cfg.scoreNames.map((_, j) => stats(g.map((r) => scoresOf(r)[j])));
      const main = st[k];
      return `<div class="card soft ue-at-card"><div class="label">Round ${rd} · ${main.n} ${main.n === 1 ? 'person' : 'people'}</div>
        <p class="ue-at-big">${esc(cfg.scoreNames[k])}: ${cfg.fmt(main.m)}</p>
        <p class="small">${esc(cfg.grade(main.m))}</p>
        <ul class="ue-at-st">${cfg.scoreNames.map((h, j) => `<li><strong>${esc(h)}</strong> mean ${cfg.fmt(st[j].m)} · median ${cfg.fmt(st[j].md)} · range ${cfg.fmt(st[j].lo)} to ${cfg.fmt(st[j].hi)}</li>`).join('')}</ul></div>`;
    };
    let html = `<div class="grid g2">${rounds.map(card).join('')}</div>`;
    const notes = [];
    for (const g of rounds) {
      const vals = g.map((r) => scoresOf(r)[k]), md = median(vals);
      for (const r of g) { const v = scoresOf(r)[k]; if (g.length >= 3 && Math.abs(v - md) >= cfg.outlier) notes.push(`<strong>${esc(r.p)}</strong> (round ${r.r}) deviates strongly from the median ${cfg.fmt(md)} with ${cfg.fmt(v)}. Look at your notes and, if possible, follow up.`); }
    }
    if (rounds.length === 2) {
      const d = mean(rounds[1].map((r) => scoresOf(r)[k])) - mean(rounds[0].map((r) => scoresOf(r)[k]));
      notes.unshift(`From round 1 to round 2 the mean changed by <strong>${d >= 0 ? '+' : '−'}${cfg.fmt(Math.abs(d))}</strong>. With so few people this is a tendency, not statistical evidence.`);
    }
    for (const g of rounds) if (g.length < 5) notes.push(`Round ${g[0].r} has only ${g.length} ${g.length === 1 ? 'person' : 'people'} so far. The values are still very uncertain; plan at least five per round.`);
    if (open.length) notes.push(`${open.length} ${open.length === 1 ? 'row is incomplete or contains' : 'rows are incomplete or contain'} invalid values (allowed: whole numbers ${cfg.min}–${cfg.max}) and ${open.length === 1 ? 'is' : 'are'} not counted.`);
    if (notes.length) html += `<ul class="ue-at-notes">${notes.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    outEl.innerHTML = html;
  };
  const refreshRow = (tr) => { const row = rows[+tr.dataset.row]; const cells = $$('.ue-at-sc', tr); const tmp = document.createElement('tbody'); tmp.innerHTML = `<tr>${scoreCells(row)}</tr>`; $$('td', tmp).forEach((td, i) => { cells[i].replaceWith(td); }); };
  const render = () => { renderRows(); renderOut(); };
  root.addEventListener('input', (e) => {
    const t = e.target, tr = t.closest('tr[data-row]'); if (!tr) return;
    const row = rows[+tr.dataset.row];
    if (t.dataset.f === 'p') row.p = t.value;
    if (t.dataset.f === 'r') row.r = +t.value;
    if (t.dataset.i !== undefined) {
      row.v[+t.dataset.i] = t.value;
      t.classList.toggle('is-bad', t.value.trim() !== '' && parse(t.value) === null);
      if (parse(t.value) !== null) { const next = $(`[data-i="${+t.dataset.i + 1}"]`, tr); if (next) next.focus(); }
    }
    save(); refreshRow(tr); renderOut();
  });
  root.addEventListener('change', (e) => { if (e.target.dataset.f === 'r') { rows[+e.target.closest('tr').dataset.row].r = +e.target.value; save(); renderOut(); } });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-at]'); if (!b) return;
    const act = b.dataset.at;
    if (act === 'add') { rows.push({ p: 'P' + (rows.length + 1), r: rows.length ? rows[rows.length - 1].r : 1, v: Array(n).fill('') }); save(); render(); $$('.ue-at-name', root).pop().focus(); }
    if (act === 'del') { rows.splice(+b.closest('tr').dataset.row, 1); save(); render(); }
    if (act === 'clear') { if (!confirm('Delete all entered answers?')) return; rows = [1, 2, 3, 4, 5].map((i) => ({ p: 'P' + i, r: 1, v: Array(n).fill('') })); save(); render(); }
    if (act === 'paste') { const box = $('.ue-at-paste', root); box.hidden = !box.hidden; b.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden) $('textarea', box).focus(); }
    if (act === 'import') {
      const ta = $('textarea', root), r2 = $('[data-at="r2"]', root).checked ? 2 : 1;
      let added = 0, skipped = 0;
      const fresh = ta.value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((line) => {
        const parts = line.split(/[\t;, ]+/).filter(Boolean);
        const name = parts.length && parse(parts[0]) === null && !/^\d/.test(parts[0]) ? parts.shift() : '';
        const nums = parts.map(parse);
        if (nums.length !== n || nums.some((x) => x === null)) { skipped++; return null; }
        added++; return { p: name || 'P' + (rows.filter(complete).length + added), r: r2, v: nums.map(String) };
      }).filter(Boolean);
      rows = rows.filter((r) => r.v.some((x) => String(x).trim() !== '')).concat(fresh);
      if (!rows.length) rows = [{ p: 'P1', r: 1, v: Array(n).fill('') }];
      save(); render(); ta.value = '';
      toast(`${added} ${added === 1 ? 'row' : 'rows'} imported${skipped ? `, ${skipped} skipped (header or wrong number)` : ''}`);
    }
    if (act === 'csv') {
      const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
      const head = ['Person', 'Round', ...Array.from({ length: n }, (_, i) => cfg.itemShort(i)), ...cfg.scoreNames];
      const lines = rows.filter(complete).map((r) => [q(r.p), r.r, ...r.v.map(parse), ...scoresOf(r).map((v) => fmt(v, 2))].join(','));
      if (!lines.length) { toast('No complete row to export yet'); return; }
      const blob = new Blob(['﻿' + [head.join(','), ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = cfg.csv; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast(`Analysis saved as ${cfg.csv}`);
    }
  });
  render();
  return {
    addExample() {
      const ex = { p: cfg.example.p, r: 1, v: cfg.example.v.map(String) };
      const empty = rows.findIndex((r) => r.v.every((x) => String(x).trim() === ''));
      if (empty >= 0) rows[empty] = ex; else rows.push(ex);
      save(); render();
      root.closest('.demo').previousElementSibling.previousElementSibling.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      toast('Example transferred to the analysis');
    }
  };
}
function initAuswertung() {
  AT.sus = evalTool($('#at-sus'), {
    key: 'at-sus', items: 10, min: 1, max: 5, main: 0, outlier: 20, csv: 'sus-analysis.csv',
    itemShort: (i) => 'Q' + (i + 1), itemTitles: SUS_ITEMS.map((q, i) => `Question ${i + 1}: ${q}`),
    scoreNames: ['SUS'], scores: (a) => [susScore(a)], fmt: (v) => fmt(v, 1),
    grade: (m) => `${susGrade(m)[0]} · average across all studies about 68`,
    pasteExample: 'P1\t4\t2\t4\t1\t4\t2\t5\t2\t4\t1\nP2;3;3;4;2;3;3;4;3;3;2',
    example: { p: 'Jonas (example)', v: SX_ANSWERS }
  });
  AT.ueq = evalTool($('#at-ueq'), {
    key: 'at-ueq', items: 8, min: 1, max: 7, main: 2, outlier: 1.5, csv: 'ueq-s-analysis.csv',
    itemShort: (i) => 'U' + (i + 1), itemTitles: UEQS.map(([a, b], i) => `Pair ${i + 1}: ${a} – ${b}`),
    scoreNames: ['Pragmatic', 'Hedonic', 'Overall'], scores: (a) => ueqScores(a), fmt: (v) => sgn(v),
    grade: (m) => `Overall impression ${ueqLabel(m)} (above +0.8 positive, below −0.8 negative)`,
    pasteExample: 'P1\t6\t5\t6\t7\t4\t5\t3\t4\nP2;5;5;6;6;5;6;4;5',
    example: { p: 'Lena (example)', v: UQ_ANSWERS }
  });
}

/* Chapter 07: method finder */
const MF = [
  { q: 'Is there already something to try out?', a: [['No, just an idea', 'idee'], ['Sketches or wireframes', 'lowfi'], ['Clickable prototype', 'proto'], ['Finished app', 'app']] }
];
const MF_RESULT = {
  idee: ['Interviews and observation', 'First understand the users and their context (chapter 03). There is nothing to evaluate yet, but assumptions can be checked.'],
  lowfi: ['Paper prototype test and cognitive walkthrough', 'Fast, cheap, early. You find structural errors before time goes into the design.'],
  proto: ['Heuristic evaluation and moderated usability test', 'First find the obvious errors in the team with the heuristics, then test with 5 people.'],
  app: ['Usability test with SUS or UEQ, plus analytics', 'Now you can also measure: success rates, times, questionnaires. Analytics shows where many people drop off, the test shows why.']
};
function initMethoden() {
  const root = $('#mf');
  root.innerHTML = `<p class="label">${esc(MF[0].q)}</p><div class="chips" role="group" aria-label="${esc(MF[0].q)}">${MF[0].a.map(([l, k]) => `<button type="button" class="chip" data-mf="${k}" aria-pressed="false">${esc(l)}</button>`).join('')}</div><div id="mf-out" role="status" style="margin-top:14px"></div>`;
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mf]'); if (!b) return;
    pressGroup(b.parentElement, b);
    const [t, d] = MF_RESULT[b.dataset.mf];
    $('#mf-out').innerHTML = `<div class="feedback info"><p><strong>Recommendation: ${esc(t)}</strong></p><p>${esc(d)}</p></div>`;
  });
}

/* ================================================================
   Quiz
   ================================================================ */
const QUIZ = [
  ['What does usability describe according to ISO 9241-11?', ['How beautiful an app looks', 'How effectively, efficiently and satisfactorily specific users achieve specific goals in a specific context', 'How fast an app loads', 'How many functions an app has'], 1, 'Effectiveness, efficiency and satisfaction, always in relation to users, goals and context of use.'],
  ['Which standard describes the human-centred design process?', ['ISO 9241-210', 'ISO 9001', 'DIN 16518', 'ISO 27001'], 0, 'ISO 9241-210 describes four activities that are run through iteratively: understand the context, specify requirements, design solutions, evaluate.'],
  ['What distinguishes formative from summative evaluation?', ['Formative takes place during development and aims to improve, summative assesses a result', 'Formative is quantitative, summative qualitative', 'Formative needs no users', 'There is no difference'], 0, 'In the media project you mainly evaluate formatively: early, often and with the aim of improving the app.'],
  ['How large should a touch target in iOS be at least?', ['24 × 24 pt', '32 × 32 pt', '44 × 44 pt', '64 × 64 pt'], 2, 'Apple recommends 44 × 44 pt, Google 48 × 48 dp. WCAG 2.2 requires at least 24 × 24 CSS pixels at level AA.'],
  ['Where are frequently used actions best placed for one-handed use?', ['Top left', 'Top right', 'In the lower part of the screen', 'It does not matter, as long as they are big'], 2, 'The thumb reaches the lower area most easily. That is why tab bars and main actions sit at the bottom.'],
  ['What does a heuristic evaluation check?', ['How many people download the app', 'Whether the interface violates recognised design rules, judged by experts', 'The loading time of the app', 'The cost of development'], 1, 'Three to five experts check independently of each other using Nielsen’s ten heuristics.'],
  ['How many test participants per round does Jakob Nielsen recommend for qualitative usability tests?', ['1', 'about 5', 'at least 30', '100'], 1, 'According to Nielsen and Landauer, about five people find around 85 % of the problems, provided they belong to one target group. Several small rounds are better than one large one.'],
  ['What is important in the “thinking aloud” method?', ['The moderator helps as soon as someone hesitates', 'Test participants say what they are thinking, the moderator holds back', 'Only the time is measured', 'The test participant does not read the task'], 1, 'Helping distorts the result. Neutral questions such as “What do you expect now?” are allowed.'],
  ['Which test task is formulated best?', ['Click on “Basket”.', 'What do you think of the design?', 'You want to buy two cinema tickets for Saturday for a film starting after 8 pm.', 'Test the app.'], 2, 'A realistic scenario with a goal and an end, without anticipating the terms of the interface.'],
  ['How is the SUS score calculated?', ['Sum of all answers', 'Odd questions: answer − 1, even questions: 5 − answer, sum × 2.5', 'Mean × 10', 'Number of agreements × 10'], 1, 'This produces a value from 0 to 100. It is not a percentage.'],
  ['Which SUS score counts as roughly average?', ['50', '68', '80', '100'], 1, 'According to Jeff Sauro’s analyses, the average is around 68.'],
  ['What does the User Experience Questionnaire (UEQ) measure?', ['Only the loading time', 'Pragmatic and hedonic quality, e.g. efficiency, perspicuity, stimulation, novelty', 'Only the number of errors', 'Revenue'], 1, 'The UEQ has 26 pairs of opposites in six scales and also captures how stimulating and original a product feels.'],
  ['Which Nielsen severity applies to a problem that prevents the core task for most people?', ['1 – cosmetic', '2 – minor', '3 – major', '4 – catastrophe'], 3, 'Catastrophic problems must be fixed before a release.'],
  ['What do you have to do before running a test with screen and audio recording?', ['Nothing, they are only fellow students', 'Obtain informed, voluntary consent and explain purpose, storage and deletion', 'Start the recording secretly so nobody pretends', 'Share the recordings publicly'], 1, 'Recordings are personal data within the meaning of the GDPR. No consent, no recording.'],
  ['Since when has the German Accessibility Strengthening Act (BFSG) applied?', ['Since 2002', 'Since 28 June 2025', 'From 2030', 'It only applies to public authorities'], 1, 'It implements the European Accessibility Act and applies to e-commerce and many apps of private providers, among others.']
];

/* ================================================================
   Literature
   ================================================================ */
const LIT = [
  ['1993', 'Usability Engineering', 'Jakob Nielsen', 'San Diego: Academic Press', 'Foundational work with discount usability, heuristic evaluation and severity ratings.'],
  ['1993', 'A Mathematical Model of the Finding of Usability Problems', 'Jakob Nielsen, Thomas K. Landauer', 'Proceedings INTERCHI ’93, ACM', 'Origin of the rule of thumb that about five people per test round are enough.'],
  ['1996', 'SUS – A Quick and Dirty Usability Scale', 'John Brooke', 'In: Usability Evaluation in Industry, Taylor & Francis', 'Original publication of the System Usability Scale.'],
  ['2008', 'Construction and Evaluation of a User Experience Questionnaire', 'Bettina Laugwitz, Theo Held, Martin Schrepp', 'USAB 2008, Springer LNCS 5298', 'Development of the UEQ, freely available at ueq-online.org.'],
  ['2009', 'Determining What Individual SUS Scores Mean: Adding an Adjective Rating Scale', 'Aaron Bangor, Philip Kortum, James Miller', 'Journal of Usability Studies 4 (3)', 'Maps SUS values to adjectives such as “good” or “excellent”.'],
  ['2013', 'How Do Users Really Hold Mobile Devices?', 'Steven Hoober', 'UXmatters', 'Observational study on grips and thumb reach.'],
  ['2010', 'Rocket Surgery Made Easy', 'Steve Krug', 'Berkeley: New Riders', 'Practical guide to simple usability tests in a team, with test script and consent template.'],
  ['2016', 'Quantifying the User Experience', 'Jeff Sauro, James R. Lewis', '2nd ed., Cambridge: Morgan Kaufmann', 'Statistics for UX: success rates, times, SUS benchmarks.'],
  ['2016', 'Usability und UX kompakt', 'Michael Richter, Markus Flückiger', '4th ed., Berlin: Springer Vieweg', 'Compact German-language overview of methods in everyday project work.'],
  ['Spec', 'ISO 9241-210: Human-centred design for interactive systems', 'ISO', 'Edition 2019/2020', 'Process with the four activities context, requirements, design, evaluation.'],
  ['Spec', 'Web Content Accessibility Guidelines (WCAG) 2.2', 'W3C', 'w3.org/TR/WCAG22 · 2023', 'Success criteria on contrast, target sizes (2.5.8) and operability, also applicable to apps.'],
  ['Online', 'Human Interface Guidelines / Material Design 3', 'Apple / Google', 'developer.apple.com/design · m3.material.io', 'Platform conventions for iOS and Android: navigation, target sizes, gestures, accessibility.']
];

/* ================================================================
   Index of terms
   ================================================================ */
const GL = [
  ['A/B test', 'Measuring', 'Two variants are randomly shown to different users and compared using a metric.', 'methoden'],
  ['Affinity mapping', 'Analysis', 'Note observations on cards and group them by similarity to find patterns.', 'auswerten'],
  ['Accessibility Strengthening Act (BFSG)', 'Accessibility', 'German law implementing the European Accessibility Act, in force since 28 June 2025.', 'zugang'],
  ['Cognitive walkthrough', 'Methods', 'Experts go through a task step by step from the point of view of a new user and check whether each step is understandable.', 'experten'],
  ['Thumb zone', 'Mobile', 'Area of the screen that the thumb reaches comfortably in one-handed use.', 'mobile'],
  ['Breadcrumbs', 'Navigation', 'Path display on websites (Home › Study › Exams) that shows where you are in a deep hierarchy.', 'navigation'],
  ['Card sorting', 'Navigation', 'Method in which users sort content into groups and name them. Basis for an information architecture in their language.', 'navigation'],
  ['Information architecture', 'Navigation', 'Structure, naming and relationships of a product’s content. Navigation makes it visible.', 'navigation'],
  ['Empty state', 'Navigation', 'A view without content, such as an empty list. It explains why and offers the next step.', 'navigation'],
  ['Mega menu', 'Navigation', 'Large, grouped drop-down menu for websites with many sub-areas.', 'navigation'],
  ['Priority+', 'Navigation', 'Responsive pattern: as many navigation items as fit stay visible, the rest moves under “More”.', 'navigation'],
  ['Side menu', 'Navigation', 'Menu that slides in from the edge (navigation drawer), usually behind the menu icon. Suitable for many or rarely used areas.', 'navigation'],
  ['Tab bar', 'Navigation', 'Bar at the bottom of an app with 3–5 equal main areas (iOS tab bar, Android navigation bar).', 'navigation'],
  ['Tree testing', 'Navigation', 'Test of the information architecture without visual design: users look for content in a bare tree structure.', 'navigation'],
  ['Effectiveness', 'Basics', 'Accuracy and completeness with which users achieve a goal.', 'messen'],
  ['Efficiency', 'Basics', 'Effort in relation to the result, e.g. time or number of steps.', 'messen'],
  ['Consent', 'Testing', 'Voluntary, informed agreement to participation and recording, a prerequisite under the GDPR.', 'testen'],
  ['Success rate', 'Measuring', 'Share of people who solve a task without help.', 'messen'],
  ['Formative evaluation', 'Methods', 'Evaluation during development with the aim of improving the product.', 'methoden'],
  ['Heuristic', 'Methods', 'Proven rule of thumb for good design, e.g. Nielsen’s ten heuristics.', 'experten'],
  ['Heuristic evaluation', 'Methods', 'Experts check an interface independently of each other using heuristics.', 'experten'],
  ['Iteration', 'Process', 'Repeated cycle of designing and evaluating until the solution holds up.', 'prozess'],
  ['Thinking aloud', 'Testing', 'Test participants say what they think, look for and expect while using the product.', 'testen'],
  ['Moderated test', 'Testing', 'One person leads the test, observes and asks follow-up questions.', 'testen'],
  ['Context of use', 'Basics', 'Users, goals, tasks, environment and devices with which an app is used.', 'nutzende'],
  ['Persona', 'Users', 'Research-based model of a typical user group with goals and behaviour.', 'nutzende'],
  ['Pilot test', 'Testing', 'Trial run of the test to check tasks, technology and schedule.', 'testen'],
  ['Prototype', 'Process', 'Preliminary, testable version of an app, from paper sketch to clickable Figma model.', 'prozess'],
  ['Remote test', 'Testing', 'Test in which participant and moderator are in different places, e.g. via video call.', 'testen'],
  ['Severity rating', 'Analysis', 'Classification of a problem by frequency, impact and persistence, from 0 to 4 in Nielsen’s scale.', 'auswerten'],
  ['Screen reader', 'Accessibility', 'Software that reads content aloud; on smartphones VoiceOver (iOS) and TalkBack (Android).', 'zugang'],
  ['Summative evaluation', 'Methods', 'Final assessment of a finished product, often with metrics.', 'methoden'],
  ['System Usability Scale (SUS)', 'Measuring', 'Questionnaire with ten statements, results in a value from 0 to 100.', 'messen'],
  ['Time on task', 'Measuring', 'Time a person needs for a task.', 'messen'],
  ['Touch target', 'Mobile', 'Tappable area of a control. iOS: at least 44 × 44 pt, Android: 48 × 48 dp.', 'mobile'],
  ['UEQ', 'Measuring', 'User Experience Questionnaire with 26 pairs of opposites in six scales.', 'messen'],
  ['Usability', 'Basics', 'Fitness for use according to ISO 9241-11: effective, efficient and satisfactory.', 'einleitung'],
  ['User experience (UX)', 'Basics', 'Perceptions and responses before, during and after use (ISO 9241-210).', 'einleitung'],
  ['WCAG', 'Accessibility', 'Web Content Accessibility Guidelines of the W3C, currently 2.2, also applicable to apps.', 'zugang'],
  ['Satisfaction', 'Basics', 'Extent to which use is experienced as pleasant and meets expectations.', 'messen']
];

function initQuiz() {
  const root = $('#quiz');
  let i = 0, score = 0, answers = [];
  const render = (focus) => {
    if (i >= QUIZ.length) {
      const pct = Math.round((score / QUIZ.length) * 100), best = store.get('quiz-best', 0);
      if (score > best) store.set('quiz-best', score);
      root.innerHTML = `<div class="quiz-result"><div class="label">Your result</div><div class="big" tabindex="-1" id="quiz-res">${score}<small> / ${QUIZ.length}</small></div><p style="margin:12px auto;max-width:46ch">${pct >= 80 ? 'Very good. You know how to design and evaluate apps in a user-centred way.' : pct >= 50 ? 'A solid basis. Take another look at the explanations for the wrong answers.' : 'Read chapters 02 to 11 again and then try once more.'}</p><div class="dots" style="justify-content:center" aria-hidden="true">${answers.map((r) => `<span class="${r ? 'ok' : 'bad'}"></span>`).join('')}</div><p class="small muted">Best result so far: ${Math.max(best, score)} / ${QUIZ.length}</p><button class="btn btn-dark" type="button" id="quiz-restart">Repeat quiz</button></div>`;
      $('#quiz-res').focus();
      $('#quiz-restart').addEventListener('click', () => { i = 0; score = 0; answers = []; render(true); });
      return;
    }
    const [q, opts, a, ex] = QUIZ[i];
    root.innerHTML = `<div class="pq-count">Question ${i + 1} of ${QUIZ.length}</div><h2 class="quiz-q" tabindex="-1" id="quiz-q">${esc(q)}</h2><div class="options">${shuffle(opts.map((_, k) => k)).map((k, n) => `<button type="button" class="opt" data-k="${k}"><span class="k">${'ABCD'[n]}</span>${esc(opts[k])}</button>`).join('')}</div><div id="quiz-fb"></div><div class="dots" aria-hidden="true">${QUIZ.map((_, k) => `<span class="${k < answers.length ? (answers[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('')}</div>`;
    if (focus) $('#quiz-q').focus();
    for (const b of $$('.opt', root)) b.addEventListener('click', () => {
      const k = +b.dataset.k, right = k === a;
      if (right) score++;
      answers.push(right);
      for (const x of $$('.opt', root)) { x.disabled = true; if (+x.dataset.k === a) x.classList.add('right'); }
      if (!right) b.classList.add('wrong');
      $('#quiz-fb').innerHTML = `<div class="feedback ${right ? 'ok' : 'bad'}" role="status"><p><strong>${right ? 'Correct.' : 'Unfortunately wrong.'}</strong></p><p>${esc(ex)}</p></div><button class="btn btn-dark" type="button" id="quiz-next" style="margin-top:14px">${i + 1 < QUIZ.length ? 'Next question' : 'Show result'}</button>`;
      $('#quiz-next').addEventListener('click', () => { i++; render(true); });
      $('#quiz-next').focus();
    });
  };
  render();
}


function initLit() {
  $('#lit').innerHTML = LIT.map(([y, t, by, pub, d]) => `<div class="lit-item"><span class="yr">${y}</span><div><h3>${esc(t)}</h3><div class="by">${esc(by)} · ${esc(pub)}</div><p>${esc(d)}</p></div></div>`).join('');
}


function initGlossar() {
  const cats = ['All', ...[...new Set(GL.map((g) => g[1]))].sort((a, b) => a.localeCompare(b, 'en'))];
  let cat = 'All', q = '';
  $('#gl-cats').innerHTML = cats.map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  const norm = (s) => s.toLowerCase();
  const letterOf = (t) => (/^[0-9]/.test(t) ? '#' : t[0].toUpperCase());
  const render = () => {
    const list = GL.filter((g) => (cat === 'All' || g[1] === cat) && (!q || norm(g[0] + ' ' + g[2]).includes(norm(q)))).sort((a, b) => a[0].localeCompare(b[0], 'en'));
    const letters = [...new Set(list.map((g) => letterOf(g[0])))];
    $('#gl-count').textContent = `${list.length} ${list.length === 1 ? 'term' : 'terms'}`;
    $('#gl-az').innerHTML = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((L) => letters.includes(L) ? `<a href="#" data-jump="${L === '#' ? 'num' : L}">${L}</a>` : `<span aria-hidden="true">${L}</span>`).join('');
    if (!list.length) { $('#gl-list').innerHTML = `<p class="gl-empty">No term found. Check the spelling or choose “All”.</p>`; return; }
    let html = '', last = '';
    for (const [t, c, d, p] of list) {
      const L = letterOf(t);
      if (L !== last) { html += `<div class="gl-letter" id="gl-${L === '#' ? 'num' : L}">${L}</div>`; last = L; }
      html += `<div class="gl-item"><div><h3>${esc(t)}</h3><span class="cat">${esc(c)}</span></div><div><p>${esc(d)}</p><p class="see">→ <a href="#${p}">${esc(pageById(p).t)}</a></p></div></div>`;
    }
    $('#gl-list').innerHTML = html;
  };
  $('#gl-cats').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; pressGroup($('#gl-cats'), b); render(); });
  $('#gl-search').addEventListener('input', (e) => { q = e.target.value.trim(); render(); });
  $('#gl-az').addEventListener('click', (e) => { const a = e.target.closest('[data-jump]'); if (!a) return; e.preventDefault(); const t = $('#gl-' + a.dataset.jump); if (t) { t.setAttribute('tabindex', '-1'); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); t.focus({ preventScroll: true }); } });
  render();
}


/* ================================================================
   Start
   ================================================================ */
function boot() {
  renderNav();
  renderTiles();
  renderPagers();
  initMethoden();
  initMessen(); initUeq(); initAuswertung();
  initDaumen();
  initNavDemo();
  initNavMuster();
  initHeuristik();
  initAufgaben();
  initSus();
  initSchwere();
  initTestplan();
  initQuiz();
  initLit();
  initGlossar();
  updateProgress();
  // Attach column headings as labels to every cell so tables stay readable as cards on phones
  for (const t of $$('.table-wrap table')) {
    const heads = $$('thead th', t).map((th) => th.textContent.trim());
    for (const tr of $$('tbody tr', t)) [...tr.children].forEach((td, i) => { if (heads[i]) td.dataset.label = heads[i]; });
  }
  const closeNav = () => { $('#app').classList.remove('nav-open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); $('#menu-btn').setAttribute('aria-label', 'Open navigation'); };
  $('#menu-btn').addEventListener('click', () => {
    const open = $('#app').classList.toggle('nav-open');
    $('#menu-btn').setAttribute('aria-expanded', String(open));
    $('#menu-btn').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  document.addEventListener('click', (e) => {
    if ($('#app').classList.contains('nav-open') && !e.target.closest('#sidebar') && !e.target.closest('#menu-btn')) closeNav();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#app').classList.contains('nav-open')) { closeNav(); $('#menu-btn').focus(); } });
  window.addEventListener('hashchange', route);
  route();
}
boot();
})();
