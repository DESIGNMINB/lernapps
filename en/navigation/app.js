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
const MEDIA = '../../navigation/media/';

// Same prefix as the German version: progress and quiz results are shared between both languages
const store = {
  get(k, d) { try { const v = localStorage.getItem('nv1:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('nv1:' + k, JSON.stringify(v)); } catch (e) { /* storage not available */ } }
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
  struktur: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  muster: 'M3 5h18M3 12h18M3 19h18',
  responsive: 'M2 4h14v10H2zM6 18h6M9 14v4M17 8h5v12h-5zM19 17h1',
  screens: 'M4 3h7v18H4zM14 3h6v8h-6zM14 14h6v7h-6zM6 7h3M6 10h3',
  plattformen: 'M3 5h12v9H3zM1 17h16M18 7h4v12h-4zM20 16h0',
  'ue-muster': 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 17h6M17 14v6',
  quiz: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  literatur: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4'
};

const PAGES = [
  { id: 'home', t: 'Overview' },
  { id: 'struktur', t: 'Structure First', sub: 'Information architecture', group: 'Structure & Design' },
  { id: 'muster', t: 'Navigation Patterns', sub: 'Nine patterns at a glance' },
  { id: 'responsive', t: 'Responsive Navigation', sub: 'From monitor to smartphone' },
  { id: 'screens', t: 'Screen Patterns', sub: 'List, form, empty state' },
  { id: 'plattformen', t: 'Web and App', sub: 'What differs' },
  { id: 'ue-muster', t: 'Choosing Navigation Patterns', sub: 'The right pattern for each situation', group: 'Exercise', ex: 1 },
  { id: 'quiz', t: 'Quiz', sub: '13 questions', group: 'Knowledge' },
  { id: 'literatur', t: 'Literature', sub: 'Further sources' },
  { id: 'glossar', t: 'Index of Terms', sub: 'Terms from A–Z' }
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
  $('#tiles-theory').innerHTML = PAGES.slice(1, 6).map((p, i) => mk(p, String(i + 1).padStart(2, '0'))).join('');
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
  document.title = (id === 'home' ? '' : pageById(id).t + ' · ') + 'Navigation & Interface Patterns Learning Module';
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
  $('#home-count').textContent = `${n} / ${EX_IDS.length} ${EX_IDS.length === 1 ? 'exercise' : 'exercises'}`;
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
   Chapter 03: responsive navigation (demo)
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
    if (width >= 840) { html = `<div class="ue-nv-top"><b>Campus</b><nav>${items(NV_ITEMS)}</nav></div>${content}`; txt = NV_TXT.wide; }
    else if (width >= 600) { const n = width >= 720 ? 5 : 3; html = `<div class="ue-nv-top"><b>Campus</b><nav>${items(NV_ITEMS.slice(0, n))}<span class="more">${NV_TXT.more}</span></nav></div>${content}`; txt = NV_TXT.mid(n); }
    else if (mob === 'tabs') { html = `<div class="ue-nv-top"><b>Campus</b></div>${content}<div class="ue-nv-tabs">${NV_MOB.map((t, i) => `<span${i === 0 ? ' class="on"' : ''}><i></i>${esc(t)}</span>`).join('')}</div>`; txt = NV_TXT.tabs; }
    else { html = `<div class="ue-nv-top"><span class="burger">☰</span><b>Campus</b></div>${content}`; txt = NV_TXT.drawer; }
    screen.innerHTML = html;
    note.textContent = txt;
  };
  w.addEventListener('input', render);
  for (const r of $$('[name="nv-mob"]')) r.addEventListener('change', render);
  window.addEventListener('resize', render);
  pageHooks.responsive = render;
  render();
}

/* ================================================================
   Exercise 1: choosing navigation patterns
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
  ['A sports club’s website has twelve areas, from the teams through fixtures to the club rules. It is mostly visited in a smartphone browser.', ['drawer'], 'On mobile websites the menu icon is common when many areas do not fit into a bar. The most important thing, such as the next match, still belongs visibly on the home page. In an app, Apple and Google would instead recommend a tab bar with a “More” area.'],
  ['The detail page of a recipe shows ingredients, method and reviews. They are views of the same recipe.', ['tabs'], 'Tabs switch between views of the same content without leaving the area.'],
  ['An email app leads from the folders to the list of messages and from there to a single message.', ['stack'], 'From overview to detail and back again: that is hierarchical navigation with a visible way back.'],
  ['A notes app contains hundreds of entries. Users usually know exactly which note they are looking for.', ['search'], 'With large collections and a clear goal, search is the fastest way. Folders alone would lead to long browsing.'],
  ['A shop’s results list: users compare products, open some of them and then want to return to the same position.', ['pages'], 'Page numbers (or “Load more”) make the position easy to find again. Infinite scroll suits browsing feeds better.']
];
const NM_TXT = {
  choose: 'Choose pattern …', label: (i) => `Pattern for situation ${i}`, none: 'No pattern chosen yet.', better: (p) => `✗ Better: ${p}. `,
  sum: (ok, n) => `${ok} of ${n} chosen suitably.`, pass: 'Passed. Mark the exercise as done below.',
  fail: 'Read the explanations and adjust your selection. The table in chapter 02 helps.'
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
    if (pass) markDone('ue-muster');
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
   Kapitel 02: Musterauswahl (Registerkarten mit Erklärtext)
   ================================================================ */
function initPatternTabs() {
  for (const list of $$('.nv-pt [role="tablist"]')) {
    const tabs = $$('[role="tab"]', list);
    const select = (t, focus) => {
      for (const x of tabs) {
        const on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        $('#' + x.getAttribute('aria-controls')).hidden = !on;
      }
      if (focus) t.focus();
    };
    list.addEventListener('click', (e) => { const t = e.target.closest('[role="tab"]'); if (t) select(t); });
    list.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement); if (i < 0) return;
      const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      select(tabs[(n + tabs.length) % tabs.length], true);
    });
  }
}
/* ================================================================
   Quiz
   ================================================================ */
const QUIZ = [
  ['What should be settled before you choose a navigation pattern?', ['The colour palette of the app', 'The information architecture: which areas exist, what they are called and how they relate', 'The transition animations', 'The logo'], 1, 'A navigation pattern only makes visible what the information architecture defines. Without a structure there is nothing meaningful to arrange.'],
  ['What does an open card sort deliver?', ['The loading time of every page', 'Groups and labels that users form themselves', 'A rating of the layout', 'The right font size'], 1, 'Users sort content freely into groups and name them. This produces categories in their language.'],
  ['How does tree testing differ from card sorting?', ['It checks an existing structure without visual design instead of letting users form groups', 'It requires a finished layout', 'It only measures click times on the home page', 'There is no difference'], 0, 'In tree testing users look for content in a bare tree structure. This shows whether labels and hierarchy work before the layout exists.'],
  ['How many items fit well into an app’s tab bar?', ['1–2', '3–5', '6–8', 'As many as needed'], 1, 'Three to five equal main areas. With more items the targets become too small and the labels unreadable.'],
  ['Which drawback of a side menu behind the menu icon has been shown by studies?', ['It is technically hard to build', 'Hidden navigation is used less than visible navigation', 'It does not work on Android', 'It can never be made accessible'], 1, 'Studies by the Nielsen Norman Group show that hidden navigation is used less. Main areas therefore should not sit behind the menu icon alone.'],
  ['What are tabs (segmented controls) meant for?', ['Switching between the main areas of an app', 'Switching between views of the same content', 'Settings only', 'Replacing search'], 1, 'Tabs switch, for example, between the ingredients, method and reviews of a recipe. The tab bar is there for main areas.'],
  ['When are breadcrumbs useful?', ['In deep hierarchies on websites, to show the path', 'As the only navigation of an app', 'In multi-step forms', 'In a feed for browsing'], 0, 'Breadcrumbs show where you are, even after arriving from a search engine. They supplement the main navigation and never replace it.'],
  ['What does the Priority+ pattern describe?', ['Important navigation items are shown larger', 'As many items as fit stay visible, the rest goes under “More”', 'The navigation only appears on large screens', 'Items are sorted alphabetically'], 1, 'That is why the most frequent destinations belong at the front: whatever is at the end disappears under “More” first.'],
  ['Where should a responsive navigation switch its pattern?', ['At fixed device sizes such as 768 and 1024 px', 'Where the labels no longer fit side by side', 'Never, it should always look the same', 'Always at exactly 600 px'], 1, 'Breakpoints follow from the content. Long labels need a solution earlier than short ones.'],
  ['What makes a good empty state, for example an empty list of bookings?', ['Just the message “No data”', 'An explanation of why the list is empty and the next step', 'A technical error code', 'An empty area'], 1, 'For example: “No bookings yet. Find a room”. This turns a dead end into a starting point.'],
  ['When is infinite scroll a poor choice?', ['For a feed meant for browsing', 'When users compare products and want to return to the same position', 'For an image gallery meant for browsing', 'Infinite scroll is never a poor choice'], 1, 'Page numbers or “Load more” make the position easy to find again, and the footer stays reachable.'],
  ['What must work on a website even in views that change via JavaScript?', ['Hover effects on all elements', 'The browser’s back button and a URL of its own for important views', 'An animation on every change', 'A side menu'], 1, 'Users expect the browser back button to work and to be able to share or bookmark a view.'],
  ['What has Google recommended instead of the navigation drawer since Material 3 Expressive (2025)?', ['A hamburger menu at the top right', 'The expanded navigation rail', 'More than five items in the navigation bar', 'Search only'], 1, 'The expanded navigation rail has largely the same functions as the drawer and adapts better to different screen sizes.']
];

function initQuiz() {
  const root = $('#quiz');
  let i = 0, score = 0, answers = [];
  const render = (focus) => {
    if (i >= QUIZ.length) {
      const pct = Math.round((score / QUIZ.length) * 100), best = store.get('quiz-best', 0);
      if (score > best) store.set('quiz-best', score);
      root.innerHTML = `<div class="quiz-result"><div class="label">Your result</div><div class="big" tabindex="-1" id="quiz-res">${score}<small> / ${QUIZ.length}</small></div><p style="margin:12px auto;max-width:46ch">${pct >= 80 ? 'Very good. You know how to organise content and choose the right navigation pattern.' : pct >= 50 ? 'A solid basis. Take another look at the explanations for the wrong answers.' : 'Read chapters 01 to 05 again and then try once more.'}</p><div class="dots" style="justify-content:center" aria-hidden="true">${answers.map((r) => `<span class="${r ? 'ok' : 'bad'}"></span>`).join('')}</div><p class="small muted">Best result so far: ${Math.max(best, score)} / ${QUIZ.length}</p><button class="btn btn-dark" type="button" id="quiz-restart">Repeat quiz</button></div>`;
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


/* ================================================================
   Literature
   ================================================================ */
const LIT = [
  ['2009', 'Card Sorting: Designing Usable Categories', 'Donna Spencer', 'Brooklyn: Rosenfeld Media', 'Practical book on open and closed card sorting, from planning to analysis.'],
  ['2014', 'Don’t Make Me Think, Revisited', 'Steve Krug', '3rd ed., Berkeley: New Riders', 'Classic on web navigation, with the “trunk test” for every page: where am I, what is here?'],
  ['2015', 'Information Architecture for the Web and Beyond', 'Louis Rosenfeld, Peter Morville, Jorge Arango', '4th ed., Sebastopol: O’Reilly', 'Standard work on organisation, labelling, navigation and search.'],
  ['2016', 'Hamburger Menus and Hidden Navigation Hurt UX Metrics', 'Kara Pernice, Raluca Budiu', 'Nielsen Norman Group, nngroup.com', 'Study showing that hidden navigation is used less than visible navigation.'],
  ['2020', 'Designing Interfaces', 'Jenifer Tidwell, Charles Brewer, Aynne Valencia', '3rd ed., Sebastopol: O’Reilly', 'Collection of proven interface patterns for navigation, lists, forms and mobile interfaces.'],
  ['Standard', 'Web Content Accessibility Guidelines (WCAG) 2.2', 'W3C', 'w3.org/TR/WCAG22 · 2023', 'Among others 2.4.5 Multiple Ways, 3.2.3 Consistent Navigation and 2.4.8 Location.'],
  ['Online', 'Human Interface Guidelines: Tab bars, Sidebars', 'Apple', 'developer.apple.com/design · as of iOS 26', 'When to use a tab bar, when a sidebar, and how many items; since iOS 26 with Liquid Glass and a sidebar that can be switched on iPad.'],
  ['Online', 'Material Design 3: Navigation bar, Navigation rail, Breakpoints', 'Google', 'm3.material.io · Material 3 Expressive, 2025', 'Navigation components by screen size; the expanded navigation rail replaces the navigation drawer.']
];

/* ================================================================
   Index of terms
   ================================================================ */
const GL = [
  ['Breadcrumbs', 'Patterns', 'Path display on websites (Home › Study › Exams) that shows where you are in a deep hierarchy.', 'muster'],
  ['Breakpoint', 'Responsive', 'Screen width at which the layout or navigation pattern changes. It should follow the content, not devices.', 'responsive'],
  ['Card sorting', 'Structure', 'Method in which users sort content into groups and name them. Basis for an information architecture in their language.', 'struktur'],
  ['Deep link', 'Web and app', 'Link that opens a specific view in an app directly, for example from a notification or an email.', 'plattformen'],
  ['Infinite scroll', 'Patterns', 'Long lists load more items automatically while scrolling. Suitable for browsing feeds, unsuitable for comparing and finding things again.', 'muster'],
  ['Global navigation', 'Structure', 'Navigation to the main areas that stays the same everywhere.', 'struktur'],
  ['Hierarchical navigation', 'Patterns', 'Navigation from overview to detail and back (stack, push), such as folders › list › message.', 'muster'],
  ['Information architecture', 'Structure', 'Structure, naming and relationships of a product’s content. Navigation makes it visible.', 'struktur'],
  ['Contextual navigation', 'Structure', 'Links within the content itself, such as “Similar recipes”.', 'struktur'],
  ['Empty state', 'Screens', 'A view without content, such as an empty list. It explains why and offers the next step.', 'screens'],
  ['Master–detail', 'Screens', 'List and detail view side by side on large screens, one after the other on small ones.', 'screens'],
  ['Mega menu', 'Patterns', 'Large, grouped drop-down menu for websites with many sub-areas.', 'muster'],
  ['Onboarding', 'Screens', 'Introduction for new users. Short, skippable and preferably in context rather than as a series of slides.', 'screens'],
  ['Priority+', 'Responsive', 'Responsive pattern: as many navigation items as fit stay visible, the rest moves under “More”.', 'responsive'],
  ['Tabs', 'Patterns', 'Switching between views of the same content (tabs, segmented control), not between areas.', 'muster'],
  ['Side menu', 'Patterns', 'Menu that slides in from the edge (navigation drawer), usually behind the menu icon. Common on mobile websites, replaced by the navigation rail in Android apps since 2025.', 'muster'],
  ['Tab bar', 'Patterns', 'Bar at the bottom of an app with 3–5 equal main areas (iOS tab bar, Android navigation bar).', 'muster'],
  ['Tree testing', 'Structure', 'Test of the information architecture without visual design: users look for content in a bare tree structure.', 'struktur'],
  ['Utility navigation', 'Structure', 'Navigation to helper functions such as account, language or help, usually small at the edge.', 'struktur'],
  ['Navigation rail', 'Patterns', 'Vertical navigation bar at the left edge for medium and large screens in Material Design. In its expanded form it has replaced the navigation drawer since 2025.', 'muster']
];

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
  initNavDemo();
  initPatternTabs();
  initNavMuster();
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
