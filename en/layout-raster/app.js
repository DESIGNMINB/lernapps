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
const fmt = (n, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toFixed(d);
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const MEDIA = '../../layout-raster/media/';

// Same prefix as the German version: progress and quiz results are shared between both languages
const store = {
  get(k, d) { try { const v = localStorage.getItem('lr1:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('lr1:' + k, JSON.stringify(v)); } catch (e) { /* storage not available */ } }
};

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function copyText(text, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => toast(msg), () => toast('Copying not possible. Please select and copy.'));
  else toast('Copying not possible. Please select and copy.');
}
/* Checklist: ✓/✕ with text, never information through colour alone */
const checkRow = (ok, text, detail = '') => `<li class="${ok ? 'ok' : 'bad'}"><span aria-hidden="true">${ok ? '✓' : '✕'}</span><span>${text}<small>${ok ? 'met' : 'not met yet'}${detail ? ' · ' + detail : ''}</small></span></li>`;
/* Lines of text as grey strips in an SVG */
function lines(x, y, w, h, step = 12, hh = 5) {
  let s = '';
  const n = Math.max(1, Math.floor((h + step - hh) / step));
  for (let k = 0; k < n; k++) s += `<rect class="txt" x="${x}" y="${y + k * step}" width="${k === n - 1 && n > 1 ? w * 0.6 : w}" height="${hh}" rx="${hh / 2}"/>`;
  return s;
}

/* ================================================================
   Navigation and page structure
   ================================================================ */
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  einleitung: 'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z',
  satzspiegel: 'M5 3h14v18H5zM8.5 6.5h7v9h-7z',
  spalten: 'M3 4h18v16H3zM9 4v16M15 4v16',
  grundlinie: 'M3 5h18M3 9.5h18M3 14h18M3 18.5h12',
  modular: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
  komposition: 'M3 3h18v18H3zM3 9h18M9 9v12',
  responsive: 'M2 5h14v10H2zM6 19h6M9 15v4M18 8h4v12h-4z',
  bild: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9h.01',
  'ki-generierung': 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  'ki-bearbeitung': 'M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5M9 9h6v6H9z',
  'ue-satzspiegel': 'M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2',
  'ue-raster': 'M5 3h14v18H5zM8 7h8M8 12h2M14 12h2M8 16h2M14 16h2',
  'ue-platzieren': 'M3 3h18v18H3zM7 7h6v4H7zM7 15h10',
  'ue-responsive': 'M3 4h13v10H3zM7 18h5M9.5 14v4M18 9h3v11h-3z',
  'ue-ausschnitt': 'M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14',
  'ue-ki': 'M4 4h16v12H4zM8 20h8M8 8l2.5 2L8 12M13 12h3',
  quiz: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  literatur: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4'
};

const PAGES = [
  { id: 'home', t: 'Overview' },
  { id: 'einleitung', t: 'Introduction', sub: 'Why order works', group: 'Theory & Basics' },
  { id: 'satzspiegel', t: 'Format and Type Area', sub: 'Margins and divisions' },
  { id: 'spalten', t: 'Column Grid', sub: 'Columns and line length' },
  { id: 'grundlinie', t: 'Baseline Grid', sub: 'Text in register' },
  { id: 'modular', t: 'Modular Grid', sub: 'Fields after Müller-Brockmann' },
  { id: 'komposition', t: 'Composition', sub: 'White space and eye guidance', group: 'Design & Apply' },
  { id: 'responsive', t: 'Responsive Grid', sub: '12 columns and breakpoints' },
  { id: 'bild', t: 'Image in the Layout', sub: 'Format, crop, object-fit' },
  { id: 'ki-generierung', t: 'Generating Images with AI', sub: 'Prompts for the grid' },
  { id: 'ki-bearbeitung', t: 'Editing Images with AI', sub: 'Expanding, retouching, law' },
  { id: 'ue-satzspiegel', t: 'Constructing a Type Area', sub: 'Division into nine and twelve', group: 'Exercises', ex: 1 },
  { id: 'ue-raster', t: 'Calculating a Grid', sub: 'Column formula and CSS', ex: 2 },
  { id: 'ue-platzieren', t: 'Poster on the Grid', sub: 'Applying a modular grid', ex: 3 },
  { id: 'ue-responsive', t: 'Planning Breakpoints', sub: '4, 8 and 12 columns', ex: 4 },
  { id: 'ue-ausschnitt', t: 'Choosing a Crop', sub: 'Rule of thirds and direction of gaze', ex: 5 },
  { id: 'ue-ki', t: 'AI Image for the Layout', sub: 'Prompt and editing', ex: 6 },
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
  const mk = (p, num) => `<a class="ptile" href="#${p.id}" data-tile="${p.id}"><div class="art"><img class="bg" src="${MEDIA}tile-${p.id}.webp" alt="" loading="lazy">${p.ex ? '<span class="tag-ex">Exercise</span><span class="tag-done" hidden>Done</span>' : ''}<span class="chip-num" aria-hidden="true">${num}</span></div><div class="tile-body"><h3>${esc(p.t)}</h3><p>${esc(p.sub)}</p><span class="go">${p.ex ? 'Start exercise' : 'Open chapter'}</span></div></a>`;
  $('#tiles-theory').innerHTML = PAGES.slice(1, 11).map((p, i) => mk(p, String(i + 1).padStart(2, '0'))).join('');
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
  document.title = (id === 'home' ? '' : pageById(id).t + ' · ') + 'Layout and Grid Learning Module';
  // Move focus to the new heading on page change (WCAG 2.4.3)
  if (focus) { const h = $(`#p-${id} h1`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  // Pause the video when leaving the page
  const v = $('#komp-video'); if (v && id !== 'komposition' && !v.paused) v.pause();
  if (pageHooks[id]) pageHooks[id]();
  store.set('last', id);
  return true;
}
function route(e) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) { show('home', !!e); return; }
  if (!show(id, !!e) && !$('.page.active')) show('home');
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
/* Wire up a toggle group: calls fn(button) on click */
function onToggle(root, fn) {
  root.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !root.contains(b)) return; pressGroup(root, b); fn(b); });
}

/* ================================================================
   Chapter 01 · With and without a grid
   ================================================================ */
function initEinleitung() {
  const svg = $('#intro-svg');
  const M = 40, G = 16, CW = (520 - 5 * G) / 6, ST = CW + G;
  const cx = (i) => M + i * ST, sw = (n) => n * CW + (n - 1) * G;
  const EL = {
    H: { w: sw(4), h: 48, draw: (w, h) => `<rect class="blk" width="${w}" height="${h}" rx="2"/><text x="16" y="32" fill="#fff" style="font:700 24px var(--f-body)">Headline</text>` },
    I: { w: sw(3), h: 168, draw: (w, h) => `<rect class="img" width="${w}" height="${h}" rx="2"/><path d="M0 ${h} L${w * 0.35} ${h * 0.45} L${w * 0.6} ${h * 0.75} L${w * 0.75} ${h * 0.6} L${w} ${h}Z" fill="rgba(80,40,120,.35)"/><circle cx="${w * 0.78}" cy="${h * 0.28}" r="16" fill="rgba(255,255,255,.7)"/>` },
    T1: { w: sw(2), h: 96, draw: (w, h) => lines(0, 0, w, h) },
    T2: { w: sw(2), h: 96, draw: (w, h) => lines(0, 0, w, h) },
    N: { w: sw(3), h: 22, draw: (w, h) => `<rect class="acc" width="${w}" height="${h}" rx="2"/><text x="10" y="15.5" fill="#fff" style="font:600 12px var(--f-body)">Info line · 14 May · Lecture hall E 201</text>` }
  };
  const POS = {
    free: { H: [95, 28, -2], I: [300, 92, 3], T1: [42, 150, 0], T2: [392, 284, -4], N: [130, 336, 2] },
    grid: { H: [cx(0), 40, 0], I: [cx(0), 104, 0], T1: [cx(3), 104, 0], T2: [cx(3), 216, 0], N: [cx(0), 290, 0] }
  };
  let guides = '';
  for (let i = 0; i < 6; i++) guides += `<rect class="guide-f" x="${cx(i)}" y="${M}" width="${CW}" height="${400 - 2 * M}"/>`;
  svg.innerHTML = `<rect class="pg" x="0.5" y="0.5" width="599" height="399" rx="6"/><g id="intro-g" style="display:none">${guides}</g>` +
    Object.entries(EL).map(([k, e]) => `<g class="el" data-k="${k}">${e.draw(e.w, e.h)}</g>`).join('');
  const CAP = {
    free: 'Freely placed: the five elements share no edges and are slightly rotated. The eye jumps back and forth and finds no clear entry point.',
    grid: 'On the grid: all elements sit on six columns and share edges. The order headline, image, text, info line is clear at once, and the empty sixth column gives breathing space.'
  };
  const draw = (m) => {
    for (const g of $$('.el', svg)) { const [x, y, r] = POS[m][g.dataset.k]; g.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`; }
    $('#intro-cap').textContent = CAP[m];
  };
  onToggle($('#intro-mode'), (b) => draw(b.dataset.m));
  $('#intro-guides').addEventListener('change', (e) => { $('#intro-g').style.display = e.target.checked ? '' : 'none'; });
  draw('free');
}

/* ================================================================
   Chapter 02 · Type area on the spread
   ================================================================ */
const PW = 210, PH = 297;
const SS = {
  9: { n: 'Division into nine', in: PW / 9, top: PH / 9, out: 2 * PW / 9, bot: 2 * PH / 9, d: 'Width and height each in 9 parts. Inner and head 1 part, outer and foot 2 parts. The corners lie on the diagonals.' },
  12: { n: 'Division into twelve', in: PW / 12, top: PH / 12, out: 2 * PW / 12, bot: 2 * PH / 12, d: 'Like the division into nine, but with 12 parts: narrower margins, more room for content. The corners also lie on the diagonals.' },
  mod: { n: 'Modern even', in: 20, top: 20, out: 20, bot: 25, d: '20 mm all round, 25 mm at the bottom. The diagonals play no role. The type area is large and matter-of-fact.' }
};
function initSatzspiegel() {
  const svg = $('#ss-svg'), X0 = 20, Y0 = 16;
  const draw = (k) => {
    const s = SS[k], w = PW - s.in - s.out, h = PH - s.top - s.bot;
    const L = X0, R = X0 + PW;
    let g = `<rect class="shadow" x="${L + 3}" y="${Y0 + 3}" width="${2 * PW}" height="${PH}"/><rect class="pg" x="${L}" y="${Y0}" width="${PW}" height="${PH}"/><rect class="pg" x="${R}" y="${Y0}" width="${PW}" height="${PH}"/><line x1="${R}" y1="${Y0}" x2="${R}" y2="${Y0 + PH}" stroke="var(--line)" stroke-width="1.5"/>`;
    g += `<rect class="ss" x="${L + s.out}" y="${Y0 + s.top}" width="${w}" height="${h}"/><rect class="ss" x="${R + s.in}" y="${Y0 + s.top}" width="${w}" height="${h}"/>`;
    if (k !== 'mod') {
      // Page diagonals from the top of the binding to the bottom outer corner and the two diagonals of the spread
      g += `<line class="diag" x1="${R}" y1="${Y0}" x2="${R + PW}" y2="${Y0 + PH}"/><line class="diag" x1="${R}" y1="${Y0}" x2="${L}" y2="${Y0 + PH}"/>`;
      g += `<line class="diag" x1="${L}" y1="${Y0 + PH}" x2="${R + PW}" y2="${Y0}"/><line class="diag" x1="${L}" y1="${Y0}" x2="${R + PW}" y2="${Y0 + PH}"/>`;
    }
    g += `<text class="lbl-s" x="${R + 4}" y="${Y0 + PH - 6}">inner</text><text class="lbl-s" x="${R + PW - 34}" y="${Y0 + PH - 6}">outer</text>`;
    svg.innerHTML = g;
    $('#ss-text').textContent = `${s.n}: ${s.d}`;
    const share = (w * h) / (PW * PH) * 100;
    $('#ss-vals').innerHTML = [['Inner margin', s.in], ['Head margin', s.top], ['Outer margin', s.out], ['Foot margin', s.bot]].map(([t, v]) => `<div><dt>${t}</dt><dd>${fmt(v, 2)} mm</dd></div>`).join('') +
      `<div><dt>Type area</dt><dd>${fmt(w, 1)} × ${fmt(h, 1)} mm</dd></div><div><dt>Share of the page</dt><dd>${fmt(share, 0)} %</dd></div>`;
  };
  onToggle($('#ss-mode'), (b) => draw(b.dataset.k));
  draw('9');
}

/* ================================================================
   Chapter 03 · Columns and line length
   ================================================================ */
function initSpalten() {
  const svg = $('#sp-svg'), M = 20, W = PW - 2 * M;
  const draw = () => {
    const n = +$('#sp-n').value, g = +$('#sp-g').value, pt = +$('#sp-f').value;
    $('#sp-n-o').textContent = n; $('#sp-g-o').textContent = `${g} mm`; $('#sp-f-o').textContent = `${pt} pt`;
    const cw = (W - (n - 1) * g) / n, chars = Math.round(cw / (0.5 * pt * 0.353));
    const lh = pt * 1.25 * 0.353;
    let s = `<rect class="pg" x="0" y="0" width="${PW}" height="${PH}"/>`;
    for (let i = 0; i < n; i++) s += `<rect class="guide-f" x="${M + i * (cw + g)}" y="${M}" width="${cw}" height="${PH - 2 * M}"/>`;
    s += `<rect class="blk" x="${M}" y="${M}" width="${W}" height="14"/>`;
    for (let i = 0; i < n; i++) {
      const x = M + i * (cw + g);
      for (let y = M + 24; y < PH - M - 2; y += lh) s += `<rect class="txt" x="${x}" y="${y}" width="${cw}" height="${Math.max(0.6, lh * 0.35)}"/>`;
    }
    svg.innerHTML = s;
    $('#sp-vals').innerHTML = `<div><dt>Type area width</dt><dd>${W} mm</dd></div><div><dt>Column width</dt><dd>${fmt(cw, 1)} mm</dd></div><div><dt>Characters per line (approx.)</dt><dd>${chars}</dd></div>`;
    let r;
    const pre = `Column width ${fmt(cw, 1)} mm, about ${chars} characters per line. `;
    if (chars < 35) r = '✕ Too short: many hyphenations, large word gaps, restless reading flow.';
    else if (chars < 45) r = '○ Tight: common for newspapers and marginal notes, rather too short for body text.';
    else if (chars <= 75) r = '✓ Easy to read: in the range of 45 to 75 characters.';
    else if (chars <= 90) r = '○ Long: the eye finds the start of the next line less easily. More line spacing helps.';
    else r = '✕ Too long: divide the area into more columns or enlarge the type.';
    $('#sp-rate').textContent = pre + r;
  };
  for (const id of ['sp-n', 'sp-g', 'sp-f']) $('#' + id).addEventListener('input', draw);
  draw();
}

/* ================================================================
   Chapter 04 · Baseline grid
   ================================================================ */
function initGrundlinie() {
  const st = $('#bl-stage');
  const cap = () => {
    $('#bl-cap').textContent = st.classList.contains('on')
      ? 'Spacing on the grid: the heading occupies exactly two baselines. After it, the lines on the left and right are at the same height again.'
      : 'Free spacing: heading and spacing are not matched to the grid unit. From the heading on, the lines on the left run beside the baselines.';
  };
  onToggle($('#bl-mode'), (b) => { st.classList.toggle('on', b.dataset.m === 'on'); cap(); });
  const lns = () => st.classList.toggle('lines', $('#bl-lines').checked);
  $('#bl-lines').addEventListener('change', lns);
  lns(); cap();
}

/* ================================================================
   Chapter 05 · Modular compositions
   ================================================================ */
function modLayout(C, R) {
  const fits = (occ, c, r, w, h) => { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (occ[y * C + x]) return false; return true; };
  const mark = (occ, c, r, w, h) => { for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) occ[y * C + x] = true; };
  const specs = [
    ['h', () => [rand(Math.ceil(C / 2), C), 1]],
    ['i', () => [rand(Math.max(1, Math.floor(C / 2)), C), rand(1, Math.max(1, R - 2))]],
    ['t', () => [rand(1, Math.max(1, Math.ceil(C / 2))), rand(1, Math.max(1, Math.ceil(R / 2)))]],
    ['a', () => [1, 1]]
  ];
  for (let tries = 0; tries < 400; tries++) {
    const occ = new Array(C * R).fill(false), out = [];
    let ok = true;
    for (const [k, f] of specs) {
      let placed = false;
      for (let t = 0; t < 60 && !placed; t++) {
        const [w, h] = f(), c = rand(0, C - w), r = rand(0, R - h);
        if (fits(occ, c, r, w, h)) { mark(occ, c, r, w, h); out.push({ k, c, r, w, h }); placed = true; }
      }
      if (!placed) { ok = false; break; }
    }
    const used = occ.filter(Boolean).length;
    const ar = (k) => { const e = out.find((x) => x.k === k); return e ? e.w * e.h : 0; };
    // The image is the largest element, and white space remains
    if (ok && used < C * R && (C * R < 12 || used <= C * R - 2) && ar('i') >= ar('t') && ar('i') >= (C * R >= 12 ? 2 : 1)) return out;
  }
  return [];
}
function initModular() {
  const row = $('#mod-row'), W = 210, H = 297, M = 14, G = 5;
  let grid = '3x4';
  const draw = () => {
    const [C, R] = grid.split('x').map(Number);
    const fw = (W - 2 * M - (C - 1) * G) / C, fh = (H - 2 * M - (R - 1) * G) / R;
    const rect = (c, r, w, h) => [M + c * (fw + G), M + r * (fh + G), w * fw + (w - 1) * G, h * fh + (h - 1) * G];
    const show = $('#mod-guides').checked;
    row.innerHTML = [1, 2, 3].map((n) => {
      let s = `<rect class="pg" x="0" y="0" width="${W}" height="${H}"/>`;
      if (show) for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const [x, y, w, h] = rect(c, r, 1, 1); s += `<rect class="guide-f" x="${x}" y="${y}" width="${w}" height="${h}"/>`; }
      for (const e of modLayout(C, R)) {
        const [x, y, w, h] = rect(e.c, e.r, e.w, e.h);
        if (e.k === 'h') s += `<rect class="blk" x="${x}" y="${y}" width="${w}" height="${Math.min(h, Math.max(18, h * 0.6))}"/>`;
        else if (e.k === 'i') s += `<rect class="img" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
        else if (e.k === 't') s += lines(x, y, w, h, 7, 3);
        else s += `<rect class="acc" x="${x}" y="${y}" width="${w}" height="${Math.min(h, fw)}"/>`;
      }
      return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Composition ${n} on a grid with ${C} columns and ${R} rows">${s}</svg>`;
    }).join('');
  };
  onToggle($('#mod-grid'), (b) => { grid = b.dataset.g; draw(); });
  $('#mod-new').addEventListener('click', draw);
  $('#mod-guides').addEventListener('change', draw);
  draw();
}

/* ================================================================
   Chapter 06 · Reading patterns
   ================================================================ */
function initKomposition() {
  const svg = $('#eye-svg');
  const base = `<rect class="pg" x="0.5" y="0.5" width="599" height="339" rx="6"/>
    <rect class="blk" x="40" y="26" width="70" height="20" rx="2"/>${lines(360, 33, 200, 6, 12, 6)}
    <rect class="blk" x="40" y="72" width="290" height="28" rx="2"/>${lines(40, 116, 290, 80, 13, 6)}
    <rect class="img" x="360" y="72" width="200" height="150" rx="2"/>
    ${lines(40, 240, 270, 50, 13, 6)}<rect class="acc" x="440" y="272" width="120" height="36" rx="18"/>`;
  const dot = (x, y, n) => `<circle class="eye-dot" cx="${x}" cy="${y}" r="13"/><text class="eye-n" x="${x}" y="${y}">${n}</text>`;
  const P = {
    z: { g: `<path class="eye-path" d="M75 36 L520 36 L75 290 L500 290"/>` + dot(75, 36, 1) + dot(520, 36, 2) + dot(75, 290, 3) + dot(500, 290, 4),
      c: 'Z pattern: a design heuristic for pages with little text, such as posters or landing pages. Logo top left, call to action bottom right at the end of the eye path.' },
    f: { g: `<path class="eye-path" d="M40 60 H560 M40 60 V320 M40 135 H380 M40 210 H220"/>` + dot(40, 60, 1) + dot(40, 135, 2) + dot(40, 210, 3),
      c: 'F pattern: scanning behaviour observed in eye-tracking studies on text-heavy pages, depending on design and task. Readers often skim the first lines and then the left edge; clear structure weakens the pattern. Important content belongs at the start of headings and paragraphs.' },
    third: { g: `<line class="third" x1="200" y1="0" x2="200" y2="340"/><line class="third" x1="400" y1="0" x2="400" y2="340"/><line class="third" x1="0" y1="113.3" x2="600" y2="113.3"/><line class="third" x1="0" y1="226.7" x2="600" y2="226.7"/>` +
      dot(200, 113.3, 1) + dot(400, 113.3, 2) + dot(200, 226.7, 3) + dot(400, 226.7, 4),
      c: 'Rule of thirds: two lines each divide the area horizontally and vertically. The four intersections are strong positions for eye-catchers, more interesting than the exact centre.' }
  };
  const draw = (m) => { svg.innerHTML = base + P[m].g; $('#eye-cap').textContent = P[m].c; };
  onToggle($('#eye-mode'), (b) => draw(b.dataset.m));
  draw('z');
}

/* ================================================================
   Chapter 07 · Responsive grid
   ================================================================ */
const BPS = [
  { id: 'mobil', n: 'Mobile', from: 0, cols: 4, g: 16, m: 16 },
  { id: 'tablet', n: 'Tablet', from: 600, cols: 8, g: 24, m: 32 },
  { id: 'desktop', n: 'Desktop', from: 1024, cols: 12, g: 24, m: 24, max: 1200 }
];
const bpFor = (w) => BPS.filter((b) => w >= b.from).pop();
const marginFor = (b, w) => (b.max ? Math.max(b.m, (w - b.max) / 2) : b.m);
function initResponsive() {
  const st = $('#rw-stage'), frame = st.parentElement;
  const draw = () => {
    const W = +$('#rw-w').value, b = bpFor(W), m = marginFor(b, W);
    const avail = Math.max(200, frame.clientWidth - 20), s = Math.min(1, avail / W);
    const inner = W - 2 * m, col = (inner - (b.cols - 1) * b.g) / b.cols;
    const span = b.cols === 12 ? 3 : 4, per = b.cols / span;
    $('#rw-w-o').textContent = `${W} px`;
    $('#rw-bp').textContent = `${b.n} · ${b.cols} columns of ${fmt(col, 1)} px`;
    st.style.width = W * s + 'px';
    const pad = `0 ${m * s}px`, gap = b.g * s + 'px', tpl = `repeat(${b.cols}, minmax(0, 1fr))`;
    st.innerHTML = `<div class="cols" style="grid-template-columns:${tpl};column-gap:${gap};padding:${pad}">${'<span></span>'.repeat(b.cols)}</div>
      <div class="content" style="grid-template-columns:${tpl};gap:${gap};padding:${12 * s}px ${m * s}px">
        <div class="navb" style="grid-column:1 / -1">Navigation</div>
        <div class="hero" style="grid-column:1 / -1">Hero · ${b.cols}/${b.cols}</div>
        ${[1, 2, 3, 4].map((k) => `<div class="card" style="grid-column:span ${span}">Card ${k} · ${span}/${b.cols}</div>`).join('')}
      </div>`;
    $('#rw-vals').innerHTML = [['Breakpoint', `${b.n} (from ${b.from} px)`], ['Columns', b.cols], ['Gutter', `${b.g} px`], ['Margin', `${fmt(m, 0)} px`], ['Column width', `${fmt(col, 1)} px`], ['Cards per row', `${per} (${span} columns each)`]]
      .map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('');
  };
  $('#rw-w').addEventListener('input', draw);
  pageHooks.responsive = draw;
  window.addEventListener('resize', () => { if ($('#p-responsive').classList.contains('active')) draw(); });
  draw();
}

/* ================================================================
   Chapter 08 · object-fit
   ================================================================ */
function initBild() {
  const row = $('#fit-row');
  const F = [['16 / 9', '16 : 9 · Hero'], ['1 / 1', '1 : 1 · Tile'], ['9 / 16', '9 : 16 · Story']];
  row.innerHTML = F.map(([r, l], i) => `<figure><div class="box" style="aspect-ratio:${r}"><img src="${MEDIA}ue-crop-motiv.webp" alt="${i === 0 ? 'Cyclist on a long bridge at sunrise' : ''}" loading="lazy"></div><figcaption>${l}</figcaption></figure>`).join('');
  let mode = 'cover';
  const draw = () => {
    const x = +$('#fit-x').value;
    $('#fit-x-o').textContent = `${x} %`;
    for (const img of $$('img', row)) { img.style.objectFit = mode; img.style.objectPosition = `${x}% 50%`; }
    $('#fit-cap').textContent = mode === 'cover'
      ? `cover fills every frame and crops. With object-position: ${x}% 50% you decide which part stays visible. At about 75 % the cyclist stays in the picture even in the narrow format.`
      : 'contain always shows the whole image. In other formats, empty areas appear (checkered here). object-position only moves the image within these areas.';
  };
  onToggle($('#fit-mode'), (b) => { mode = b.dataset.f; draw(); });
  $('#fit-x').addEventListener('input', draw);
  draw();
}

/* ================================================================
   Chapter 10 · Before and after
   ================================================================ */
function initBearbeitung() {
  const ba = $('#ba');
  const draw = () => {
    const r = +$('#ba-r').value, grid = $('#ba-grid').checked;
    $('#ba-r-o').textContent = `${r} %`;
    $('#ba-before').style.opacity = r / 100;
    for (const el of $$('.ov, .zone', ba)) el.remove();
    if (grid) ba.insertAdjacentHTML('beforeend', `<div class="ov" aria-hidden="true">${'<span></span>'.repeat(12)}</div><div class="zone">Study media informatics<small>Text zone across columns 8–12, with darkening</small></div>`);
    let c = r >= 50 ? 'The original in 4 : 5 format. It ends just to the left and right of the person.' : 'The result in 16 : 9 format. New pixels have been created on the left and right, the person is unchanged.';
    if (grid) c += ' Grid shown: the person stands roughly in columns 4 to 6. There is room for text on the right, but the background there is so busy that the line needs darkening.';
    $('#ba-cap').textContent = c;
  };
  $('#ba-r').addEventListener('input', draw);
  $('#ba-grid').addEventListener('change', draw);
  draw();
}

/* ================================================================
   Exercise 1 · Constructing a type area
   ================================================================ */
function initUeSatzspiegel() {
  const KEYS = [['in', 'Inner margin'], ['top', 'Head margin'], ['out', 'Outer margin'], ['bot', 'Foot margin']];
  const st = Object.assign({ in: 20, top: 20, out: 20, bot: 20 }, store.get('u1', {}));
  const solved = new Set(store.get('u1-solved', []));
  let target = '9';
  for (const [k] of KEYS) $('#u1-' + k).value = st[k];
  const score = () => { $('#u1-score').textContent = `Solved: ${solved.size} of 2${solved.size ? ' (' + [...solved].map((t) => SS[t].n).join(', ') + ')' : ''}`; };
  const draw = () => {
    for (const [k] of KEYS) { st[k] = +$('#u1-' + k).value; $(`#u1-${k}-o`).textContent = `${fmt(st[k], 1)} mm`; }
    store.set('u1', st);
    const w = PW - st.in - st.out, h = PH - st.top - st.bot;
    let s = `<rect class="pg" x="0" y="0" width="${PW}" height="${PH}"/><line x1="0.8" y1="0" x2="0.8" y2="${PH}" stroke="var(--ink-2)" stroke-width="1.6"/>`;
    if ($('#u1-diag').checked) s += `<line class="diag" x1="0" y1="0" x2="${PW}" y2="${PH}"/><line class="diag" x1="0" y1="${PH / 2}" x2="${PW}" y2="0"/>`;
    if (w > 0 && h > 0) s += `<rect class="ss" x="${st.in}" y="${st.top}" width="${w}" height="${h}" style="fill-opacity:.6"/>`;
    s += `<text class="lbl-s" x="4" y="${PH - 6}">inner</text>`;
    $('#u1-svg').innerHTML = s;
    const r1 = st.out / st.in, r2 = st.bot / st.top, prop = h / w;
    $('#u1-checks').innerHTML =
      checkRow(r1 >= 1.9 && r1 <= 2.1, 'Outer margin is twice as wide as the inner margin', `now 1 : ${fmt(r1, 2)}`) +
      checkRow(r2 >= 1.9 && r2 <= 2.1, 'Foot margin is twice as high as the head margin', `now 1 : ${fmt(r2, 2)}`) +
      checkRow(Math.abs(prop - PH / PW) <= 0.03, 'Type area has the proportion of the page (1 : 1.414)', `now 1 : ${fmt(prop, 3)}`);
  };
  onToggle($('#u1-target'), (b) => { target = b.dataset.t; $('#u1-fb').innerHTML = ''; });
  for (const [k] of KEYS) $('#u1-' + k).addEventListener('input', draw);
  $('#u1-diag').addEventListener('change', draw);
  $('#u1-check').addEventListener('click', () => {
    const T = SS[target], bad = [];
    for (const [k, n] of KEYS) { const d = st[k] - T[k]; if (Math.abs(d) > 1.5) bad.push(`${n} is ${d > 0 ? 'too large' : 'too small'}`); }
    if (!bad.length) {
      solved.add(target); store.set('u1-solved', [...solved]); score();
      $('#u1-fb').innerHTML = `<div class="feedback ok"><p><strong>Constructed correctly.</strong> ${T.n}: type area ${fmt(PW - T.in - T.out, 1)} × ${fmt(PH - T.top - T.bot, 1)} mm. ${solved.size < 2 ? 'Now solve the second target.' : 'Both constructions solved.'}</p></div>`;
      if (solved.size === 2) markDone('ue-satzspiegel');
    } else {
      $('#u1-fb').innerHTML = `<div class="feedback bad"><p><strong>Not quite yet.</strong> ${bad.join(', ')}. Tolerance: ± 1.5 mm.</p></div>`;
    }
  });
  $('#u1-hint').addEventListener('click', () => {
    const p = target === '9' ? 9 : 12;
    $('#u1-fb').innerHTML = `<div class="feedback ok"><p><strong>Calculation for ${SS[target].n}:</strong> one part of the width is 210 ÷ ${p} mm, one part of the height 297 ÷ ${p} mm. Inner margin = 1 part of the width, outer margin = 2 parts of the width. Head margin = 1 part of the height, foot margin = 2 parts of the height.</p></div>`;
  });
  draw(); score();
}

/* ================================================================
   Exercise 2 · Calculating a grid and generator
   ================================================================ */
function initUeRaster() {
  const TASKS = [
    { t: 'Magazine', q: 'A4 page, 210 mm wide. Inner margin 20 mm, outer margin 15 mm. 4 columns with a 5 mm gutter. How wide is one column?', u: 'mm', a: 40, W: 175, n: 4, g: 5 },
    { t: 'Newspaper', q: 'Type area 289 mm wide, 6 columns with a 4 mm gutter. How wide is one column?', u: 'mm', a: 269 / 6, W: 289, n: 6, g: 4 },
    { t: 'Website', q: 'Container 1200 px wide, 12 columns, each column 78 px wide. How large is the gutter?', u: 'px', a: 24, W: 1200, n: 12, g: 24 }
  ];
  const saved = store.get('u2', {});
  const prev = (T) => {
    const cw = (T.W - (T.n - 1) * T.g) / T.n, k = 300 / T.W;
    let s = `<rect class="pg" x="0" y="0" width="300" height="60"/>`;
    for (let i = 0; i < T.n; i++) s += `<rect class="guide-f" x="${i * (cw + T.g) * k}" y="0" width="${cw * k}" height="60"/>`;
    return s;
  };
  $('#u2-list').innerHTML = TASKS.map((T, i) => `<div class="item" data-i="${i}"><div><h3>${i + 1}. ${T.t}</h3><p>${esc(T.q)}</p>
    <div class="ans"><label class="visually-hidden" for="u2-in-${i}">Answer to task ${i + 1} in ${T.u}</label><input id="u2-in-${i}" inputmode="decimal" autocomplete="off" placeholder="0.0"><span>${T.u}</span><span class="res" aria-live="polite"></span></div></div>
    <svg viewBox="0 0 300 60" aria-hidden="true"><rect class="pg" x="0" y="0" width="300" height="60"/><text class="lbl-s" x="150" y="34" text-anchor="middle">Preview after a correct answer</text></svg></div>`).join('');
  const evalAll = () => {
    let n = 0;
    TASKS.forEach((T, i) => {
      const it = $(`#u2-list .item[data-i="${i}"]`), raw = $('input', it).value.trim().replace(',', '.'), v = parseFloat(raw);
      const ok = raw !== '' && Math.abs(v - T.a) <= 0.1;
      it.classList.toggle('ok', ok);
      const res = $('.res', it);
      res.className = 'res' + (raw ? (ok ? ' ok' : ' bad') : '');
      res.textContent = raw ? (ok ? `✓ correct (${fmt(T.a, T.a % 1 ? 2 : 0)} ${T.u})` : '✕ not right yet') : '';
      $('svg', it).innerHTML = ok ? prev(T) : `<rect class="pg" x="0" y="0" width="300" height="60"/><text class="lbl-s" x="150" y="34" text-anchor="middle">Preview after a correct answer</text>`;
      if (ok) n++;
      saved[i] = $('input', it).value;
    });
    store.set('u2', saved);
    $('#u2-status').textContent = `${n} of 3 correct.${n === 3 ? ' Exercise passed.' : ''}`;
    if (n === 3) markDone('ue-raster');
  };
  TASKS.forEach((T, i) => { if (saved[i]) $('#u2-in-' + i).value = saved[i]; $('#u2-in-' + i).addEventListener('input', evalAll); });
  evalAll();

  const gen = () => {
    const W = +$('#g-w').value, n = +$('#g-n').value, g = +$('#g-g').value, cw = (W - (n - 1) * g) / n;
    $('#g-w-o').textContent = `${W} px`; $('#g-n-o').textContent = n; $('#g-g-o').textContent = `${g} px`;
    $('#g-vals').innerHTML = `<div><dt>Column width</dt><dd>${fmt(cw, 2)} px</dd></div><div><dt>Share of one column</dt><dd>${fmt(cw / W * 100, 2)} %</dd></div><div><dt>Total gutter</dt><dd>${(n - 1) * g} px</dd></div>`;
    const p = $('#g-prev');
    p.style.gridTemplateColumns = `repeat(${n}, minmax(0, 1fr))`;
    p.style.columnGap = (g / W * 100) + '%';
    p.innerHTML = '<span></span>'.repeat(n);
    const half = Math.round(n / 2);
    $('#g-css').value = `.container {\n  max-width: ${W}px;\n  margin-inline: auto;\n  padding-inline: 16px;\n  display: grid;\n  grid-template-columns: repeat(${n}, minmax(0, 1fr));\n  column-gap: ${g}px;\n}\n/* one column is ${fmt(cw, 2)}px wide */\n.span-all  { grid-column: 1 / -1; }\n.span-half { grid-column: span ${half}; }`;
  };
  for (const id of ['g-w', 'g-n', 'g-g']) $('#' + id).addEventListener('input', gen);
  $('#g-copy').addEventListener('click', () => copyText($('#g-css').value, 'CSS copied'));
  gen();
}

/* ================================================================
   Exercise 3 · Placing a poster on the grid (6 × 8 fields)
   ================================================================ */
function initUePlatzieren() {
  const C = 6, R = 8;
  const EL = [
    { k: 'h', n: 'Headline', label: 'Open Day' },
    { k: 'i', n: 'Image', label: 'Image' },
    { k: 't', n: 'Text', label: 'Text' },
    { k: 'a', n: 'Date', label: '14 May' }
  ];
  const SAMPLE = { h: { c: 1, w: 6, r: 1, h: 2 }, i: { c: 1, w: 4, r: 3, h: 4 }, t: { c: 5, w: 2, r: 3, h: 4 }, a: { c: 5, w: 2, r: 8, h: 1 } };
  const randomLayout = () => {
    const o = {};
    for (const e of EL) { const w = rand(1, 4), h = rand(1, 3); o[e.k] = { c: rand(1, C - w + 1), w, r: rand(1, R - h + 1), h }; }
    return o;
  };
  let L = store.get('u3', null) || randomLayout(), sel = 'h';
  // The unchanged sample solution does not count as your own solution
  let fromSample = store.get('u3-sample', false);
  const poster = $('#u3-poster');
  poster.innerHTML = `<div class="gridl">${'<span></span>'.repeat(C * R)}</div><div class="els">${EL.map((e) => `<div class="el ${e.k}" data-k="${e.k}">${esc(e.label)}</div>`).join('')}</div>`;
  $('#u3-pick').innerHTML = EL.map((e) => `<button type="button" class="chip" data-k="${e.k}" aria-pressed="${e.k === sel}">${e.n}</button>`).join('');
  const FIELDS = [['c', 'Start column', C], ['w', 'Width (columns)', C], ['r', 'Start row', R], ['h', 'Height (rows)', R]];
  const ctrl = () => {
    const p = L[sel];
    $('#u3-ctrl').innerHTML = FIELDS.map(([f, n, max]) => `<div class="field"><label for="u3-${f}">${n}</label><select id="u3-${f}" data-f="${f}">${Array.from({ length: max }, (_, i) => `<option value="${i + 1}"${p[f] === i + 1 ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></div>`).join('');
  };
  const area = (p) => p.w * p.h;
  const overlap = (a, b) => a.c < b.c + b.w && b.c < a.c + a.w && a.r < b.r + b.h && b.r < a.r + a.h;
  const draw = () => {
    const bad = new Set();
    for (let i = 0; i < EL.length; i++) for (let j = i + 1; j < EL.length; j++) if (overlap(L[EL[i].k], L[EL[j].k])) { bad.add(EL[i].k); bad.add(EL[j].k); }
    for (const el of $$('.el', poster)) {
      const p = L[el.dataset.k];
      el.style.gridColumn = `${p.c} / span ${p.w}`; el.style.gridRow = `${p.r} / span ${p.h}`;
      el.classList.toggle('sel', el.dataset.k === sel);
      el.classList.toggle('bad', bad.has(el.dataset.k));
    }
    const used = EL.reduce((s, e) => s + area(L[e.k]), 0), empty = C * R - used;
    const { h, i, t } = L;
    const rules = [
      [!bad.size, 'No elements overlap', bad.size ? 'marked with red dashes' : ''],
      [h.w >= 4, 'The headline occupies at least 4 columns', `now ${h.w}`],
      [t.w >= 2 && t.w <= 3, 'The text is 2 or 3 columns wide', `now ${t.w}`],
      [EL.every((e) => e.k === 'i' || area(i) > area(L[e.k])), 'The image is the largest element', `${area(i)} fields`],
      [i.c === t.c || i.r === t.r, 'Image and text align: same left edge or same top edge', ''],
      [!bad.size && empty >= Math.ceil(C * R * 0.2), 'At least 20 % of the fields stay empty', `${empty} of ${C * R} empty`]
    ];
    $('#u3-checks').innerHTML = rules.map(([ok, txt, d]) => checkRow(ok, txt, d)).join('');
    const n = rules.filter((r) => r[0]).length;
    $('#u3-status').textContent = n < rules.length ? `${n} of ${rules.length} rules met.` : fromSample ? 'The sample solution meets all 6 rules. Change it into your own design to complete the exercise.' : '✓ All 6 rules met. A clear, calm poster.';
    store.set('u3', L); store.set('u3-sample', fromSample);
    if (n === rules.length && !fromSample) markDone('ue-platzieren');
  };
  const pick = (k) => { sel = k; pressGroup($('#u3-pick'), $(`#u3-pick [data-k="${k}"]`)); ctrl(); draw(); };
  $('#u3-pick').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) pick(b.dataset.k); });
  poster.addEventListener('click', (e) => { const el = e.target.closest('.el'); if (el) pick(el.dataset.k); });
  $('#u3-ctrl').addEventListener('change', (e) => {
    const f = e.target.dataset.f, p = L[sel]; p[f] = +e.target.value; fromSample = false;
    // The element always stays within the format: on overflow, the other value is adjusted
    if (p.c + p.w - 1 > C) { if (f === 'w') p.c = C - p.w + 1; else p.w = C - p.c + 1; }
    if (p.r + p.h - 1 > R) { if (f === 'h') p.r = R - p.h + 1; else p.h = R - p.r + 1; }
    ctrl(); draw(); const s = $('#u3-' + f); if (s) s.focus();
  });
  $('#u3-shuffle').addEventListener('click', () => { L = randomLayout(); fromSample = false; ctrl(); draw(); });
  $('#u3-sample').addEventListener('click', () => { L = JSON.parse(JSON.stringify(SAMPLE)); fromSample = true; ctrl(); draw(); toast('Sample solution loaded. Vary it!'); });
  $('#u3-guides').addEventListener('change', (e) => poster.classList.toggle('noguides', !e.target.checked));
  ctrl(); draw();
}

/* ================================================================
   Exercise 4 · Planning breakpoints
   ================================================================ */
function initUeResponsive() {
  const B = [
    { id: 'mobil', n: 'Mobile', W: 360, cols: 4, g: 16, m: 16 },
    { id: 'tablet', n: 'Tablet', W: 768, cols: 8, g: 24, m: 32 },
    { id: 'desktop', n: 'Desktop', W: 1280, cols: 12, g: 24, m: 40 }
  ];
  const ITEMS = [['hero', 'Hero'], ['c1', 'Card 1'], ['c2', 'Card 2'], ['c3', 'Card 3'], ['c4', 'Card 4']];
  const S = store.get('u4', {});
  for (const b of B) S[b.id] = Object.assign({ hero: 2, c1: 2, c2: 2, c3: 2, c4: 2 }, S[b.id]);
  let cur = 'mobil';
  const colW = (b) => (b.W - 2 * b.m - (b.cols - 1) * b.g) / b.cols;
  const wOf = (b, span) => span * colW(b) + (span - 1) * b.g;
  const evalBp = (b) => {
    const s = S[b.id], cards = ['c1', 'c2', 'c3', 'c4'].map((k) => s[k]);
    const widths = cards.map((sp) => wOf(b, sp));
    const eq = cards.every((x) => x === cards[0]);
    const fill = eq && b.cols % cards[0] === 0 && cards.length % (b.cols / cards[0]) === 0;
    return { hero: s.hero === b.cols, size: widths.map((w) => w >= 260 && w <= 480), eq, fill, widths };
  };
  const solved = (b) => { const r = evalBp(b); return r.hero && r.size.every(Boolean) && r.eq && r.fill; };
  const bpBtns = () => {
    $('#u4-bp').innerHTML = B.map((b) => `<button type="button" data-b="${b.id}" aria-pressed="${b.id === cur}">${solved(b) ? '✓ ' : ''}${b.n} · ${b.W} px</button>`).join('');
  };
  const ctrl = () => {
    const b = B.find((x) => x.id === cur), s = S[cur];
    $('#u4-ctrl').innerHTML = ITEMS.map(([k, n]) => `<div class="field"><label for="u4-${k}">${n} occupies columns</label><select id="u4-${k}" data-k="${k}">${Array.from({ length: b.cols }, (_, i) => `<option value="${i + 1}"${s[k] === i + 1 ? ' selected' : ''}>${i + 1} of ${b.cols}</option>`).join('')}</select></div>`).join('');
  };
  const draw = () => {
    const b = B.find((x) => x.id === cur), s = S[cur], r = evalBp(b);
    const frame = $('#u4-frame'), avail = Math.max(200, frame.clientWidth - 20), k = Math.min(1, avail / b.W);
    const st = $('#u4-stage');
    st.style.width = b.W * k + 'px';
    const tpl = `repeat(${b.cols}, minmax(0, 1fr))`, gap = b.g * k + 'px';
    st.innerHTML = `<div class="cols" style="grid-template-columns:${tpl};column-gap:${gap};padding:0 ${b.m * k}px">${'<span></span>'.repeat(b.cols)}</div>
      <div class="content" style="grid-template-columns:${tpl};gap:${gap};padding:${12 * k}px ${b.m * k}px">
      <div class="hero${r.hero ? '' : ' bad'}" style="grid-column:span ${s.hero}">Hero · ${s.hero}/${b.cols}</div>
      ${['c1', 'c2', 'c3', 'c4'].map((c, i) => `<div class="card${r.size[i] ? '' : ' bad'}" style="grid-column:span ${s[c]}">Card ${i + 1}<br>${Math.round(r.widths[i])} px</div>`).join('')}</div>`;
    $('#u4-meta').textContent = `Viewport ${b.W} px · ${b.cols} columns of ${fmt(colW(b), 1)} px · gutter ${b.g} px · margin ${b.m} px. Marked red: rule violated.`;
    const minW = Math.min(...r.widths), maxW = Math.max(...r.widths);
    $('#u4-checks').innerHTML =
      checkRow(r.hero, 'The hero occupies the full width', `${s.hero} of ${b.cols} columns`) +
      checkRow(r.size.every(Boolean), 'Each card is 260 to 480 px wide', minW === maxW ? `${Math.round(minW)} px` : `${Math.round(minW)} to ${Math.round(maxW)} px`) +
      checkRow(r.eq, 'All cards are equally wide', '') +
      checkRow(r.fill, 'The cards fill their rows without gaps', r.eq && b.cols % s.c1 === 0 ? `${b.cols / s.c1} per row` : '');
    const n = B.filter(solved).length;
    $('#u4-score').textContent = `Solved: ${n} of 3 breakpoints`;
    bpBtns();
    store.set('u4', S);
    if (n === 3) markDone('ue-responsive');
  };
  $('#u4-bp').addEventListener('click', (e) => { const btn = e.target.closest('[data-b]'); if (!btn) return; cur = btn.dataset.b; ctrl(); draw(); const nb = $(`#u4-bp [data-b="${cur}"]`); if (nb) nb.focus(); });
  $('#u4-ctrl').addEventListener('change', (e) => { const k = e.target.dataset.k; if (!k) return; S[cur][k] = +e.target.value; draw(); });
  pageHooks['ue-responsive'] = draw;
  window.addEventListener('resize', () => { if ($('#p-ue-responsive').classList.contains('active')) draw(); });
  ctrl(); draw();
}

/* ================================================================
   Exercise 5 · Choosing a crop
   ================================================================ */
const IMG_R = 1920 / 1080, SUBJ = { x: 0.770, y: 0.628, hw: 0.035, hh: 0.06 };
function cropGeo(a, st) {
  const z = st.z / 100, ch = 1 / z, cw = (a / IMG_R) / z;
  const left = (st.x / 100) * (1 - cw), top = (st.y / 100) * (1 - ch);
  return { cw, ch, left, top, fx: (SUBJ.x - left) / cw, fy: (SUBJ.y - top) / ch };
}
function cropImgStyle(g) { return `width:${100 / g.cw}%;height:${100 / g.ch}%;left:${-g.left / g.cw * 100}%;top:${-g.top / g.ch * 100}%`; }
function initUeAusschnitt() {
  const F = [{ id: '1x1', n: '1 : 1', a: 1 }, { id: '4x5', n: '4 : 5', a: 0.8 }, { id: '9x16', n: '9 : 16', a: 0.5625 }];
  const S = store.get('u5', {}), saved = store.get('u5-saved', {});
  for (const f of F) S[f.id] = Object.assign({ z: 100, x: 50, y: 50 }, S[f.id]);
  let cur = '1x1';
  const rules = (f, st) => {
    const g = cropGeo(f.a, st);
    const vis = SUBJ.x - SUBJ.hw >= g.left && SUBJ.x + SUBJ.hw <= g.left + g.cw && SUBJ.y - SUBJ.hh >= g.top && SUBJ.y + SUBJ.hh <= g.top + g.ch;
    const dx = Math.min(Math.abs(g.fx - 1 / 3), Math.abs(g.fx - 2 / 3)), dy = Math.min(Math.abs(g.fy - 1 / 3), Math.abs(g.fy - 2 / 3));
    return { g, vis, third: vis && dx <= 0.08 && dy <= 0.1, room: vis && g.fx >= 0.5 };
  };
  const fmtBtns = () => { $('#u5-fmt').innerHTML = F.map((f) => `<button type="button" data-f="${f.id}" aria-pressed="${f.id === cur}">${saved[f.id] ? '✓ ' : ''}${f.n}</button>`).join(''); };
  const savedView = () => {
    $('#u5-saved').innerHTML = F.filter((f) => saved[f.id]).map((f) => { const g = cropGeo(f.a, saved[f.id]); return `<figure><div class="lr-crop" style="width:${120 * f.a}px"><img src="${MEDIA}ue-crop-motiv.webp" alt="" style="${cropImgStyle(g)}"></div><figcaption>✓ ${f.n}</figcaption></figure>`; }).join('');
    $('#u5-score').textContent = `Saved: ${Object.keys(saved).length} of 3 formats`;
  };
  const load = () => { const st = S[cur]; $('#u5-z').value = st.z; $('#u5-x').value = st.x; $('#u5-y').value = st.y; };
  const draw = () => {
    const f = F.find((x) => x.id === cur), st = S[cur];
    st.z = +$('#u5-z').value; st.x = +$('#u5-x').value; st.y = +$('#u5-y').value;
    $('#u5-z-o').textContent = `${st.z} %`; $('#u5-x-o').textContent = `${st.x} %`; $('#u5-y-o').textContent = `${st.y} %`;
    const crop = $('#u5-crop'), h = crop.clientHeight || 360;
    crop.style.width = h * f.a + 'px';
    const r = rules(f, st);
    $('#u5-img').setAttribute('style', cropImgStyle(r.g));
    $('#u5-th').classList.toggle('off', !$('#u5-thirds').checked);
    $('#u5-checks').innerHTML = checkRow(r.vis, 'The cyclist is completely in the picture', '') +
      checkRow(r.third, 'He is close to a third point', r.vis ? `Position ${fmt(r.g.fx * 100, 0)} % / ${fmt(r.g.fy * 100, 0)} %` : '') +
      checkRow(r.room, 'There is more space in front of him (left) than behind', '');
    store.set('u5', S);
  };
  $('#u5-fmt').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (!b) return; cur = b.dataset.f; fmtBtns(); load(); draw(); $('#u5-fb').innerHTML = ''; const nb = $(`#u5-fmt [data-f="${cur}"]`); if (nb) nb.focus(); });
  for (const id of ['u5-z', 'u5-x', 'u5-y']) $('#' + id).addEventListener('input', draw);
  $('#u5-thirds').addEventListener('change', draw);
  $('#u5-save').addEventListener('click', () => {
    const f = F.find((x) => x.id === cur), r = rules(f, S[cur]);
    if (r.vis && r.third && r.room) {
      saved[cur] = Object.assign({}, S[cur]); store.set('u5-saved', saved); fmtBtns(); savedView();
      const left = F.filter((x) => !saved[x.id]).map((x) => x.n);
      $('#u5-fb').innerHTML = `<div class="feedback ok"><p><strong>Saved.</strong> ${left.length ? 'Still open: ' + left.join(', ') + '.' : 'All three formats are done.'}</p></div>`;
      if (!left.length) markDone('ue-ausschnitt');
    } else {
      $('#u5-fb').innerHTML = `<div class="feedback bad"><p><strong>Not saved yet.</strong> Meet all three rules first. Tip: he is riding to the left, so he belongs in the right third.</p></div>`;
    }
  });
  pageHooks['ue-ausschnitt'] = draw;
  fmtBtns(); load(); draw(); savedView();
}

/* ================================================================
   Exercise 6 · AI image for the layout
   ================================================================ */
function initUeKi() {
  const PB = [
    { n: 'Subject', o: [
      ['students working together on laptops in a bright learning space', 1, 'Concrete and suited to the degree programme. The AI knows what should be visible.'],
      ['a laptop', 0, 'Too vague. The AI fills the gaps with clichés, the result is arbitrary.'],
      ['students in front of the university logo with the lettering “Media Informatics”', 0, 'The AI generates text and logos unreliably. Type belongs in the layout, not in the image.']] },
    { n: 'Aspect ratio', o: [
      ['square, 1 : 1', 0, 'A square would have to be heavily cropped or expanded for the hero.'],
      ['wide landscape, 21 : 9', 1, 'Fits a hero across 12 columns. Defining the format from the start saves cropping.'],
      ['portrait, 9 : 16', 0, 'That is a story format, unsuitable for a wide banner.']] },
    { n: 'Free space and composition', o: [
      ['people filling the frame in the centre of the image', 0, 'Then the headline lies over faces. Text needs a calm zone.'],
      ['people on the left, lots of details on the right', 0, 'Headline and button are on the left. Text and people would clash here.'],
      ['people in the right half of the image, calm, blurred area on the left', 1, 'Columns 1–5 stay free for headline and button. The image works with the grid.']] },
    { n: 'Light and style', o: [
      ['natural daylight, documentary photo style, shallow depth of field', 1, 'Credible for a university. Shallow depth of field calms the background behind the text.'],
      ['dramatic neon light, high contrast, lots of detail', 0, 'Restless and loud. Text on it is hard to read.'],
      ['comic style, garish colours', 0, 'Does not match the other photos on the website and looks unprofessional.']] },
    { n: 'Exclusions', o: [
      ['none specified', 0, 'Without exclusions, the AI likes to invent lettering, logos or watermarks.'],
      ['with the headline “Apply now” at the top left', 0, 'Text in the image is neither accessible nor translatable and often contains errors.'],
      ['no text, no logos, no watermarks', 1, 'Clean image; the layout sets the type over it as real text.']] }
  ];
  const choice = store.get('u6-pb', {});
  let st = store.get('u6', { a: false, b: false });
  $('#u6-pb').innerHTML = PB.map((r, i) => `<div class="row" data-r="${i}"><h3 id="u6-h-${i}">${i + 1}. ${r.n}</h3><div class="chips" role="group" aria-labelledby="u6-h-${i}">${r.o.map((o, k) => `<button type="button" class="chip" data-k="${k}" aria-pressed="${choice[i] === k}">${esc(o[0])}</button>`).join('')}</div><p class="why" hidden></p></div>`).join('');
  const prompt = () => {
    const parts = PB.map((r, i) => (choice[i] != null ? r.o[choice[i]][0] : null)).filter((x) => x && x !== 'none specified');
    $('#u6-prompt').value = parts.length ? 'Photograph: ' + parts.join(', ') + '.' : '';
  };
  const check = () => {
    const done = st.a && st.b;
    if (done) markDone('ue-ki');
  };
  $('#u6-pb').addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const row = b.closest('.row'), i = +row.dataset.r;
    choice[i] = +b.dataset.k; store.set('u6-pb', choice);
    pressGroup(row, b); row.classList.remove('ok', 'bad'); $('.why', row).hidden = true; prompt();
  });
  $('#u6-check').addEventListener('click', () => {
    let right = 0, open = 0;
    PB.forEach((r, i) => {
      const row = $(`#u6-pb .row[data-r="${i}"]`), c = choice[i], why = $('.why', row);
      if (c == null) { open++; row.classList.remove('ok', 'bad'); why.hidden = true; return; }
      const ok = r.o[c][1] === 1; if (ok) right++;
      row.classList.toggle('ok', ok); row.classList.toggle('bad', !ok);
      why.hidden = false; why.textContent = (ok ? '✓ ' : '✕ ') + r.o[c][2];
    });
    if (open) { $('#u6-fb').innerHTML = `<div class="feedback bad"><p>Please choose a building block in all ${PB.length} rows. Still open: ${open}.</p></div>`; return; }
    const ok = right === PB.length;
    if (ok) { st.a = true; store.set('u6', st); }
    $('#u6-fb').innerHTML = ok
      ? `<div class="feedback ok"><p><strong>Part A passed.</strong> The prompt defines format, free space and style to suit the grid. You can copy it and try it in an image generator.${st.b ? '' : ' Continue with part B.'}</p></div>`
      : `<div class="feedback bad"><p><strong>${right} of ${PB.length} building blocks fit.</strong> Read the explanations in the rows marked red and choose again.</p></div>`;
    check();
  });
  $('#u6-copy').addEventListener('click', () => { if ($('#u6-prompt').value) copyText($('#u6-prompt').value, 'Prompt copied'); else toast('Choose building blocks first.'); });

  const TECH = [['out', 'Outpainting (expanding)'], ['in', 'Inpainting (retouching)'], ['frei', 'Cutting out'], ['up', 'Upscaling'], ['light', 'Relighting']];
  const CASES = [
    ['out', 'The portrait photo is to run as a 16 : 9 banner across the full width without cutting off the person’s head.'],
    ['in', 'Next to the person’s face there is a rubbish bin that distracts from the subject.'],
    ['frei', 'The product photo is to be placed on a coloured area in the grid without its background.'],
    ['up', 'The image is only 800 px wide, the hero needs at least 2400 px to look sharp.'],
    ['light', 'A team photo is lit from behind, the face is too dark. It should match the other portraits.']
  ];
  const bsel = store.get('u6-b', {});
  const order = shuffle(CASES.map((_, i) => i));
  const opts = `<option value="">– please choose –</option>` + TECH.map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
  $('#u6-cases').innerHTML = order.map((ix, n) => `<div class="fg-kq-item" data-k="${CASES[ix][0]}"><label for="u6-c-${n}" class="label">Case ${n + 1}</label><p class="small">${esc(CASES[ix][1])}</p><select id="u6-c-${n}">${opts}</select><span class="fg-kq-res" aria-live="polite"></span></div>`).join('');
  for (const it of $$('#u6-cases .fg-kq-item')) { const v = bsel[it.dataset.k]; if (v) $('select', it).value = v; }
  $('#u6-cases').addEventListener('change', () => { const o = {}; for (const it of $$('#u6-cases .fg-kq-item')) o[it.dataset.k] = $('select', it).value; store.set('u6-b', o); });
  $('#u6-bcheck').addEventListener('click', () => {
    let right = 0;
    for (const it of $$('#u6-cases .fg-kq-item')) {
      const v = $('select', it).value, ok = v === it.dataset.k; if (ok) right++;
      it.classList.toggle('ok', ok); it.classList.toggle('bad', !ok);
      $('.fg-kq-res', it).textContent = ok ? '✓ correct' : v ? `✕ better: ${TECH.find((t) => t[0] === it.dataset.k)[1]}` : '✕ nothing selected yet';
    }
    const pass = right >= 4;
    if (pass) { st.b = true; store.set('u6', st); }
    $('#u6-bfb').innerHTML = `<div class="feedback ${pass ? 'ok' : 'bad'}"><p><strong>${right} of 5 correct.</strong> ${pass ? (st.a ? 'Part B passed. The exercise is now done.' : 'Part B passed. Now solve part A as well.') : 'Part B is passed with 4 correct assignments.'}</p></div>`;
    check();
  });
  $('#u6-breset').addEventListener('click', () => { for (const it of $$('#u6-cases .fg-kq-item')) { $('select', it).value = ''; it.classList.remove('ok', 'bad'); $('.fg-kq-res', it).textContent = ''; } store.set('u6-b', {}); $('#u6-bfb').innerHTML = ''; });
  prompt();
}

/* ================================================================
   Quiz
   ================================================================ */
const QUIZ = [
  ['What is the type area?', ['The usable area of a page within the margins', 'The table of contents of a book', 'The space between two columns', 'The paper format'], 0, 'The type area is the area for text and image. The margins around it frame it.'],
  ['How wide is the inner margin of an A4 page (210 mm) with the division into nine?', ['21 mm', '23.3 mm', '33 mm', '46.7 mm'], 1, '210 ÷ 9 = 23.3 mm. The inner margin gets one part, the outer margin two.'],
  ['Which margin is the widest in classic type areas?', ['Inner margin', 'Head margin', 'Foot margin', 'All are equally wide'], 2, 'The wide foot margin gives the type area visual support, so that it does not seem to slide down.'],
  ['A type area is 170 mm wide and has 3 columns with a 5 mm gutter. How wide is one column?', ['51.7 mm', '53.3 mm', '55 mm', '56.7 mm'], 1, '(170 − 2 × 5) ÷ 3 = 160 ÷ 3 = 53.3 mm.'],
  ['How many characters per line are considered easy to read for body text?', ['10 to 20', '45 to 75', '90 to 120', 'The number of characters does not matter'], 1, 'Shorter lines break up the text, longer ones make it hard to find the start of the next line.'],
  ['What does “in register” mean?', ['All lines sit on a common baseline grid', 'The text is justified', 'The document has an index at the end', 'All images are the same size'], 0, 'Then the lines of neighbouring columns align and, with thin paper, do not show through between the lines on the back.'],
  ['Why do many websites use a grid with 12 columns?', ['Because browsers can only display 12 columns', 'Because 12 is divisible by 1, 2, 3, 4, 6 and 12', 'Because the WCAG require it', 'Because screens are 12 inches wide'], 1, 'With 12 columns, halves, thirds, quarters and sixths can be formed without a remainder.'],
  ['What is a gutter?', ['The outer edge of the page', 'The space between two columns', 'A breakpoint for tablets', 'The line spacing'], 1, 'Also called column gap. On the web usually 16 to 32 px.'],
  ['What makes up a modular grid?', ['Only columns', 'Columns and horizontal divisions that form fields', 'Randomly distributed boxes', 'The golden ratio alone'], 1, 'The fields (modules) are the building blocks. Elements occupy one or more of them.'],
  ['For which page does the Z pattern of eye guidance fit best?', ['A long specialist article', 'A table of measurements', 'A poster or a landing page with little text', 'A form with many fields'], 2, 'With little text, the eye moves from top left to top right, then diagonally down to the left and on to the bottom right.'],
  ['What does object-fit: cover do?', ['It shows the whole image and leaves margins', 'It fills the frame and crops overhanging parts', 'It distorts the image to the frame size', 'It halves the image size'], 1, 'contain shows the whole image, fill distorts. With object-position you control which part stays visible with cover.'],
  ['A cyclist in the picture is riding to the left. Where do you place him in the crop?', ['In the left third, close to the edge', 'Exactly in the centre', 'In the right third, with space to the left', 'At the very right edge, cut off'], 2, 'Movement needs space in the direction of movement. Otherwise it looks as if he is riding out of the picture.'],
  ['An AI image should leave room for a headline on the left. Which prompt building block helps?', ['“with the headline at the top left”', '“subject filling the frame in the centre”', '“subject on the right, calm, blurred area on the left”', '“lots of detail, high contrast”'], 2, 'Composition and free space belong in the prompt. The text itself is set by the layout, not by the AI.'],
  ['A portrait format is to become a 16 : 9 banner without cropping the subject. Which technique fits?', ['Upscaling', 'Cutting out', 'Outpainting', 'Inpainting'], 2, 'Outpainting (generative expansion) adds the missing areas on the left and right. Check the result carefully.'],
  ['What applies to deceptively realistic AI images under the EU AI Act (Art. 50)?', ['They may not be published', 'They must be recognisable as AI-generated', 'Labelling is only required for advertising', 'There are no rules'], 1, 'Label generated and heavily edited images, for example in the caption or the image credits.']
];
function initQuiz() {
  const root = $('#quiz');
  let i = 0, score = 0, answers = [];
  const render = (focus) => {
    if (i >= QUIZ.length) {
      const pct = Math.round((score / QUIZ.length) * 100), best = store.get('quiz-best', 0);
      if (score > best) store.set('quiz-best', score);
      root.innerHTML = `<div class="quiz-result"><div class="label">Your result</div><div class="big" tabindex="-1" id="quiz-res">${score}<small> / ${QUIZ.length}</small></div><p style="margin:12px auto;max-width:46ch">${pct >= 80 ? 'Very good. You have mastered the basics of layout and grids.' : pct >= 50 ? 'A solid basis. Take another look at the explanations for the wrong answers.' : 'Read chapters 01 to 10 again and then try once more.'}</p><div class="dots" style="justify-content:center" aria-hidden="true">${answers.map((r) => `<span class="${r ? 'ok' : 'bad'}"></span>`).join('')}</div><p class="small muted">Best result so far: ${Math.max(best, score)} / ${QUIZ.length}</p><button class="btn btn-dark" type="button" id="quiz-restart">Repeat quiz</button></div>`;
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
  ['1964', 'Programme entwerfen (Designing Programmes)', 'Karl Gerstner', 'Teufen: Arthur Niggli', 'The grid as a programme: Gerstner’s “mobile” grid for the magazine Capital is an early example of systematic design.'],
  ['1975', 'Ausgewählte Aufsätze über Fragen der Gestalt des Buches und der Typographie', 'Jan Tschichold', 'Basel: Birkhäuser', 'Contains the essay on the proportions of the book page and type area with the diagonal construction (in German; English edition: The Form of the Book).'],
  ['1981', 'Grid Systems in Graphic Design', 'Josef Müller-Brockmann', 'Teufen: Arthur Niggli', 'The standard work on the modular grid, bilingual German and English. Still in print today.'],
  ['1992', 'The Elements of Typographic Style', 'Robert Bringhurst', 'Vancouver: Hartley & Marks', 'Chapters on page proportions, type area and line length, with many historical examples.'],
  ['1997', 'Lesetypografie', 'Hans Peter Willberg, Friedrich Forssman', 'Mainz: Verlag Hermann Schmidt', 'The German-language standard work on type area, columns and kinds of reading.'],
  ['2002', 'Making and Breaking the Grid', 'Timothy Samara', 'Gloucester: Rockport', 'Many case studies with grid analysis, including deliberately breaking the grid.'],
  ['2004', 'Grid Systems: Principles of Organizing Type', 'Kimberly Elam', 'New York: Princeton Architectural Press', 'Compact introduction with exercises on arranging text on grids.'],
  ['2006', 'F-Shaped Pattern For Reading Web Content', 'Jakob Nielsen', 'Nielsen Norman Group · nngroup.com', 'Eye-tracking study describing the F pattern when reading web pages.'],
  ['2010', 'Thinking with Type', 'Ellen Lupton', 'New York: Princeton Architectural Press, 2nd edition', 'Readable introduction to letter, text and grid, with a chapter on grids on the web.'],
  ['Web', 'Layout: Understanding layout', 'Google', 'Material Design 3 · m3.material.io', 'Columns, margins and breakpoints of a widely used design system.'],
  ['Web', 'CSS Grid Layout', 'MDN Web Docs', 'developer.mozilla.org', 'Reference and tutorials on grid-template-columns, gap and placing items in rows and columns.'],
  ['Spec', 'Regulation (EU) 2024/1689 (AI Act)', 'European Union', 'Official Journal of the EU, 2024', 'Article 50 sets out transparency obligations for AI-generated and manipulated content.']
];
function initLit() {
  $('#lit').innerHTML = LIT.map(([y, t, by, pub, d]) => `<div class="lit-item"><span class="yr">${y}</span><div><h3>${esc(t)}</h3><div class="by">${esc(by)} · ${esc(pub)}</div><p>${esc(d)}</p></div></div>`).join('');
}

/* ================================================================
   Index of terms
   ================================================================ */
const GL = [
  ['Bleed', 'Format', 'Image or area runs beyond the type area to the edge of the sheet. In print set up with a 3 mm bleed allowance.', 'satzspiegel'],
  ['Outer margin', 'Format', 'Margin between type area and outer edge of the sheet. In classic divisions twice as wide as the inner margin.', 'satzspiegel'],
  ['Bento grid', 'Web', 'Layout of tiles of different sizes in a grid, named after the Japanese bento box.', 'responsive'],
  ['Eye guidance', 'Composition', 'Directing the eye through the position, size, contrast and direction of elements.', 'komposition'],
  ['Breakpoint', 'Web', 'Viewport width from which a layout changes, e.g. from 4 to 8 columns.', 'responsive'],
  ['Inner margin', 'Format', 'Margin of a page towards the binding.', 'satzspiegel'],
  ['Container', 'Web', 'Element that limits the content of a website to a maximum width and centres it.', 'responsive'],
  ['Content Credentials', 'AI', 'Provenance data according to the C2PA standard that documents how a file was created and edited.', 'ki-bearbeitung'],
  ['CSS Grid', 'Web', 'CSS layout module for two-dimensional grids with columns, rows and gaps.', 'responsive'],
  ['Diagonal construction', 'Format', 'Classic construction of the type area with page and spread diagonals (Villard, van de Graaf, Tschichold).', 'satzspiegel'],
  ['Rule of thirds', 'Composition', 'Division of the area by two horizontal and two vertical lines. The intersections are strong image positions.', 'komposition'],
  ['F pattern', 'Composition', 'Observed scanning behaviour on text-heavy web pages, depending on design and task: across the first lines, then down the left edge.', 'komposition'],
  ['Focal point', 'Image', 'Part of the image that should remain visible in every crop. Controlled on the web via object-position.', 'bild'],
  ['Cutting out', 'AI', 'Separating a subject from its background in order to place it on another surface.', 'ki-bearbeitung'],
  ['Foot margin', 'Format', 'Bottom margin of a page, classically the widest margin.', 'satzspiegel'],
  ['Golden ratio', 'Composition', 'Ratio of division of about 1 : 1.618, often perceived as particularly harmonious.', 'komposition'],
  ['Baseline grid', 'Grid', 'Horizontal guide lines at the distance of the line spacing on which all lines of text sit.', 'grundlinie'],
  ['Gutter', 'Grid', 'Space between two columns, also called column gap.', 'spalten'],
  ['Hierarchy', 'Composition', 'Ranking of the content, made visible through size, position, weight and colour.', 'komposition'],
  ['Inpainting', 'AI', 'Generatively filling a marked area of an image, e.g. to remove distracting objects.', 'ki-bearbeitung'],
  ['Running head', 'Format', 'Recurring line at the head or foot of a page, for example with chapter title and page number.', 'satzspiegel'],
  ['Head margin', 'Format', 'Top margin of a page.', 'satzspiegel'],
  ['Marginal column', 'Grid', 'Narrow column at the edge for captions, notes and quotes.', 'spalten'],
  ['Modular grid', 'Grid', 'Grid of columns and rows that divides the area into fields of equal size.', 'modular'],
  ['Division into nine', 'Format', 'Type area construction: width and height in 9 parts, inner and head 1 part, outer and foot 2 parts.', 'satzspiegel'],
  ['object-fit', 'Web', 'CSS property that defines how an image fills its frame: cover, contain, fill.', 'bild'],
  ['Outpainting', 'AI', 'Generatively expanding an image beyond its edges, e.g. for a different aspect ratio.', 'ki-bearbeitung'],
  ['Prompt', 'AI', 'Text instruction to a generative model. For layouts it should include format, free space and style.', 'ki-generierung'],
  ['Breaking the grid', 'Composition', 'Deliberately deviating from the grid to emphasise an element.', 'komposition'],
  ['Grid field', 'Grid', 'Smallest unit of a modular grid, also called a module.', 'modular'],
  ['Register', 'Typography', 'All lines sit on a common baseline grid, also across columns and pages.', 'grundlinie'],
  ['Relighting', 'AI', 'Generatively changing the light direction and lighting mood of an image.', 'ki-bearbeitung'],
  ['Type area', 'Format', 'Usable area of a page for text and image within the margins.', 'satzspiegel'],
  ['Aspect ratio', 'Image', 'Ratio of width to height, e.g. 16 : 9, 4 : 5 or 1 : 1.', 'bild'],
  ['Column grid', 'Grid', 'Vertical division of the type area into columns with fixed gutters.', 'spalten'],
  ['Upscaling', 'AI', 'Enlarging an image with AI that adds missing details.', 'ki-bearbeitung'],
  ['Vertical rhythm', 'Web', 'Line heights and spacing as multiples of a base unit, e.g. 8 px.', 'grundlinie'],
  ['Viewport', 'Web', 'Visible area of the browser window. Its width determines the breakpoint.', 'responsive'],
  ['White space', 'Composition', 'Unfilled area in the layout. It separates, structures and emphasises.', 'komposition'],
  ['Z pattern', 'Composition', 'Heuristic for the eye path with little text: across the top, diagonally back, across the bottom.', 'komposition'],
  ['Line length', 'Typography', 'Number of characters per line. 45 to 75 characters are easy to read.', 'spalten'],
  ['Division into twelve', 'Format', 'Type area construction like the division into nine, but with 12 parts and a larger type area.', 'satzspiegel'],
  ['8 px grid', 'Web', 'Base unit for spacing and sizes in design systems: 8, 16, 24, 32 … px.', 'responsive'],
  ['12-column grid', 'Web', 'Widely used web grid, because 12 is divisible by 1, 2, 3, 4, 6 and 12.', 'responsive']
];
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
  const inits = [initEinleitung, initSatzspiegel, initSpalten, initGrundlinie, initModular, initKomposition, initResponsive, initBild, initBearbeitung,
    initUeSatzspiegel, initUeRaster, initUePlatzieren, initUeResponsive, initUeAusschnitt, initUeKi, initQuiz, initLit, initGlossar];
  // An error in one demo should not break the whole module
  for (const f of inits) { try { f(); } catch (err) { console.error(f.name, err); } }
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
