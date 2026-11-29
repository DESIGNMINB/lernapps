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
const MEDIA = '../../farbgestaltung/media/';
const fmt = (n, d = 2) => n.toFixed(d);

// Same prefix as the German version: progress and quiz results are shared between both languages
const store = {
  get(k, d) { try { const v = localStorage.getItem('fg1:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('fg1:' + k, JSON.stringify(v)); } catch (e) { /* storage not available */ } }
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
   Colour maths
   ================================================================ */
const C = {
  hex2rgb(h) {
    h = String(h).trim().replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  },
  rgb2hex(r, g, b) { return '#' + [r, g, b].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('').toUpperCase(); },
  hsl2rgb(h, s, l) {
    h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  },
  hsl2hex(h, s, l) { return C.rgb2hex(...C.hsl2rgb(h, s, l)); },
  rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0, s = 0; const l = (mx + mn) / 2;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (mx === r) h = 60 * (((g - b) / d) % 6); else if (mx === g) h = 60 * ((b - r) / d + 2); else h = 60 * ((r - g) / d + 4);
    }
    return [(h + 360) % 360, s * 100, l * 100];
  },
  hex2hsl(h) { return C.rgb2hsl(...C.hex2rgb(h)); },
  lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; },
  // Relative luminance according to WCAG 2.x
  lum(hex) { const [r, g, b] = C.hex2rgb(hex).map(C.lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; },
  contrast(a, b) { const la = C.lum(a), lb = C.lum(b); return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); },
  rgb2lab(r, g, b) {
    const [R, G, B] = [r, g, b].map(C.lin);
    const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047, Y = 0.2126 * R + 0.7152 * G + 0.0722 * B, Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883;
    const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
    return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
  },
  deltaE(a, b) { const A = C.rgb2lab(...a), B = C.rgb2lab(...b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); },
  // Naive conversion without a colour profile – for learning purposes
  rgb2cmyk(r, g, b) {
    const k = 1 - Math.max(r, g, b) / 255;
    if (k >= 1) return [0, 0, 0, 100];
    return [(1 - r / 255 - k) / (1 - k), (1 - g / 255 - k) / (1 - k), (1 - b / 255 - k) / (1 - k), k].map((v) => Math.round(v * 100));
  },
  // Text in black or white, whichever contrasts more strongly
  onColor(hex) { return C.contrast(hex, '#FFFFFF') >= C.contrast(hex, '#111111') ? '#FFFFFF' : '#111111'; },
  // Shift lightness in HSL space until a minimum contrast is reached
  fit(hex, bg, min) {
    const [h, s, l] = C.hex2hsl(hex);
    if (C.contrast(hex, bg) >= min) return hex;
    const darker = C.lum(bg) > 0.18;
    for (let i = 1; i <= 100; i++) {
      const L = clamp(darker ? l - i : l + i, 0, 100), c = C.hsl2hex(h, s, L);
      if (C.contrast(c, bg) >= min) return c;
    }
    return darker ? '#000000' : '#FFFFFF';
  }
};
const ratioText = (r) => fmt(Math.floor(r * 100) / 100) + ' : 1';

/* ================================================================
   Navigation and page structure
   ================================================================ */
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  einleitung: 'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z',
  wahrnehmung: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  mischung: 'M9 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM15 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
  modelle: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17.5h7M17.5 14v7',
  ordnungen: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4',
  kontraste: 'M12 3a9 9 0 1 0 0 18zM12 3a9 9 0 0 1 0 18',
  harmonien: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z',
  wirkung: 'M12 21s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.5 5.2 5.2 0 0 1 21.3 12C19 16.6 12 21 12 21z',
  interface: 'M3 4h18v13H3zM8 21h8M12 17v4M7 8h6M7 11h10',
  barrierefreiheit: 'M12 4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zM5 9.5l7 1.5 7-1.5M12 11v4M12 15l-3 5M12 15l3 5',
  'ue-mischer': 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9',
  'ue-codes': 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16',
  'ue-kontraste': 'M3 3h18v18H3zM9 9h6v6H9z',
  'ue-harmonie': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7l4.5 8h-9z',
  'ue-check': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5M8 11l2 2 4-4',
  'ue-palette': 'M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.8 0-1.4-1.3-1.9-1.3-3.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4-4-7.2-9-7.2zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01',
  quiz: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  literatur: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4'
};

const PAGES = [
  { id: 'home', t: 'Overview' },
  { id: 'einleitung', t: 'Introduction', sub: 'Why design with colour', group: 'Theory & Basics' },
  { id: 'wahrnehmung', t: 'Light and Perception', sub: 'Spectrum, eye, metamerism' },
  { id: 'mischung', t: 'Colour Mixing', sub: 'Additive and subtractive' },
  { id: 'modelle', t: 'Colour Models', sub: 'RGB, HEX, HSL, CMYK, Lab' },
  { id: 'ordnungen', t: 'Colour Systems', sub: 'From Newton to NCS' },
  { id: 'kontraste', t: 'Colour Contrasts', sub: 'Itten’s seven' },
  { id: 'harmonien', t: 'Colour Harmonies', sub: 'Schemes on the colour wheel', group: 'Design & Apply' },
  { id: 'wirkung', t: 'Colour Effect', sub: 'Psychology and culture' },
  { id: 'interface', t: 'Colour in the Interface', sub: 'Roles, tokens, dark mode' },
  { id: 'barrierefreiheit', t: 'Accessibility', sub: 'Contrast and colour vision' },
  { id: 'ue-mischer', t: 'Colour Mixer', sub: 'Mixing target colours', group: 'Exercises', ex: 1 },
  { id: 'ue-codes', t: 'Reading Colour Codes', sub: 'Interpreting HEX and HSL', ex: 2 },
  { id: 'ue-kontraste', t: 'Recognising Contrasts', sub: 'Simultaneous contrast and Itten', ex: 3 },
  { id: 'ue-harmonie', t: 'Harmony Colour Wheel', sub: 'Designing colour schemes', ex: 4 },
  { id: 'ue-check', t: 'Contrast Check', sub: 'Measure and simulate', ex: 5 },
  { id: 'ue-palette', t: 'Building a Palette', sub: 'Tokens for light and dark', ex: 6 },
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
  document.title = (id === 'home' ? '' : pageById(id).t + ' · ') + 'Colour Design Learning Module';
  // Move focus to the new heading on page change (WCAG 2.4.3)
  if (focus) { const h = $(`#p-${id} h1`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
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
/* Colour swatch with a visible label – never information through colour alone */
const swatch = (hex, label = '') => `<span class="fg-sw" style="--c:${hex};--on:${C.onColor(hex)}"><span>${esc(label)}${label ? '<br>' : ''}<span class="mono">${hex}</span></span></span>`;

/* ================================================================
   Chapter 02 · Spectrum and afterimage
   ================================================================ */
// Approximation wavelength → sRGB (after Dan Bruton)
function wl2hex(w) {
  let r = 0, g = 0, b = 0;
  if (w < 440) { r = -(w - 440) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; } else if (w < 510) { g = 1; b = -(w - 510) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; } else if (w < 645) { r = 1; g = -(w - 645) / 65; } else { r = 1; }
  const f = w < 420 ? 0.3 + 0.7 * (w - 380) / 40 : w > 700 ? 0.3 + 0.7 * (780 - w) / 80 : 1;
  return C.rgb2hex(...[r, g, b].map((v) => 255 * (v * f) ** 0.8));
}
function initWahrnehmung() {
  const stops = []; for (let w = 380; w <= 780; w += 10) stops.push(`${wl2hex(w)} ${((w - 380) / 4).toFixed(1)}%`);
  $('#spectrum').style.background = `linear-gradient(90deg, ${stops.join(',')})`;

  const AFTER = [['Red', '#E0301E', 'blue-green'], ['Yellow', '#F5C800', 'blue-violet'], ['Green', '#1E9E4A', 'pink to magenta'], ['Blue', '#1F4FD8', 'yellow to orange']];
  let cur = 0, white = false;
  const stage = $('#after-stage'), hint = $('#after-hint'), tgl = $('#after-toggle');
  $('#after-colors').innerHTML = AFTER.map(([n], i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${i === 0}">${n}</button>`).join('');
  const draw = () => {
    const [n, c, a] = AFTER[cur];
    stage.style.background = white ? '#FFFFFF' : c;
    tgl.textContent = white ? 'Show colour' : 'Show white';
    tgl.setAttribute('aria-pressed', String(white));
    hint.textContent = white ? `White area. Do you see a ${a} tinted afterimage?` : `Area: ${n.toLowerCase()} (${c}). Expected afterimage: ${a}.`;
  };
  tgl.addEventListener('click', () => { white = !white; draw(); });
  $('#after-colors').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; cur = +b.dataset.i; white = false; pressGroup($('#after-colors'), b); draw(); });
  draw();
}

/* ================================================================
   Chapter 03 · Additive and subtractive mixing
   ================================================================ */
function initMischung() {
  const svg = $('#venn'), desc = $('#venn-desc'), leg = $('#venn-legend');
  const P = [[150, 100], [105, 178], [195, 178]];
  const draw = (mode) => {
    const add = mode === 'add';
    const cols = add ? ['#FF0000', '#00FF00', '#0000FF'] : ['#00FFFF', '#FF00FF', '#FFFF00'];
    svg.innerHTML = `<rect x="0" y="0" width="300" height="280" rx="14" fill="${add ? '#000' : '#fff'}" stroke="var(--line)"/>
      <g style="isolation:isolate">${P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="74" fill="${cols[i]}" style="mix-blend-mode:${add ? 'screen' : 'multiply'}"/>`).join('')}</g>`;
    desc.innerHTML = add
      ? '<strong>Additive:</strong> three light beams on a black background. Where two overlap, the lighter mixed colours yellow, cyan and magenta appear. In the middle, all three add up to white.'
      : '<strong>Subtractive:</strong> three transparent printing inks on white paper. Where two lie on top of each other, the darker mixed colours red, green and blue appear. In the middle, (almost) black remains.';
    const rows = add
      ? [['Red + green', '#FFFF00', 'yellow'], ['Green + blue', '#00FFFF', 'cyan'], ['Blue + red', '#FF00FF', 'magenta'], ['all three', '#FFFFFF', 'white']]
      : [['Cyan + magenta', '#0000FF', 'blue'], ['Magenta + yellow', '#FF0000', 'red'], ['Yellow + cyan', '#00FF00', 'green'], ['all three', '#000000', 'black']];
    leg.innerHTML = rows.map(([a, c, n]) => `<div><i style="background:${c}"></i><span>${a} = <strong>${n}</strong></span></div>`).join('');
  };
  $('#mix-mode').addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (!b) return; pressGroup($('#mix-mode'), b); draw(b.dataset.mode); });
  draw('add');
}

/* ================================================================
   Chapter 04 · Colour picker
   ================================================================ */
function initModelle() {
  const h = $('#pk-h'), s = $('#pk-s'), l = $('#pk-l');
  const draw = () => {
    const H = +h.value, S = +s.value, L = +l.value;
    const rgb = C.hsl2rgb(H, S, L).map(Math.round), hex = C.rgb2hex(...rgb), cmyk = C.rgb2cmyk(...rgb), lab = C.rgb2lab(...rgb).map(Math.round);
    $('#pk-h-o').textContent = H + '°'; $('#pk-s-o').textContent = S + ' %'; $('#pk-l-o').textContent = L + ' %';
    $('#pk-swatch').style.background = hex;
    $('#pk-swatch-label').textContent = hex;
    $('#pk-swatch-label').style.color = C.onColor(hex);
    s.style.setProperty('--track', `linear-gradient(90deg, ${C.hsl2hex(H, 0, L)}, ${C.hsl2hex(H, 100, L)})`);
    l.style.setProperty('--track', `linear-gradient(90deg, #000, ${C.hsl2hex(H, S, 50)}, #fff)`);
    $('#pk-codes').innerHTML = [
      ['HEX', hex], ['RGB', `rgb(${rgb.join(' ')})`], ['HSL', `hsl(${H} ${S}% ${L}%)`],
      ['CMYK', `C ${cmyk[0]} · M ${cmyk[1]} · Y ${cmyk[2]} · K ${cmyk[3]}`], ['Lab', `L ${lab[0]} · a ${lab[1]} · b ${lab[2]}`],
      ['Perceived lightness', `L* ${lab[0]} (HSL says ${L} %)`]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd class="mono">${v}</dd></div>`).join('');
  };
  for (const el of [h, s, l]) el.addEventListener('input', draw);
  draw();
}

/* ================================================================
   Chapter 05 · Itten’s colour wheel
   ================================================================ */
const ITTEN = [
  ['Yellow', '#F4E300', 1], ['Yellow-orange', '#F7B500', 3], ['Orange', '#F18A00', 2], ['Red-orange', '#E65A1E', 3],
  ['Red', '#D7262B', 1], ['Red-violet', '#A9246E', 3], ['Violet', '#6E2B87', 2], ['Blue-violet', '#44358F', 3],
  ['Blue', '#1F5EA8', 1], ['Blue-green', '#00909A', 3], ['Green', '#3BA935', 2], ['Yellow-green', '#A9C92A', 3]
];
function arcPath(r1, r2, a0, a1) {
  const p = (r, a) => [(r * Math.sin(a)).toFixed(2), (-r * Math.cos(a)).toFixed(2)];
  const [x1, y1] = p(r2, a0), [x2, y2] = p(r2, a1), [x3, y3] = p(r1, a1), [x4, y4] = p(r1, a0);
  const big = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x1} ${y1}A${r2} ${r2} 0 ${big} 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 ${big} 0 ${x4} ${y4}z`;
}
function initOrdnungen() {
  const svg = $('#itten-wheel'), txt = $('#itten-text');
  const step = (Math.PI * 2) / 12;
  const draw = (lvl) => {
    svg.innerHTML = ITTEN.map(([n, c, k], i) => {
      const a0 = i * step - step / 2, a1 = a0 + step, am = i * step;
      const on = lvl === 'all' || +lvl === k;
      const tx = (128 * Math.sin(am)).toFixed(1), ty = (-128 * Math.cos(am) + 4).toFixed(1);
      return `<g opacity="${on ? 1 : 0.15}"><path d="${arcPath(70, 115, a0 + 0.01, a1 - 0.01)}" fill="${c}"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${k}</text><title>${n} (${['', 'primary colour', 'secondary colour', 'tertiary colour'][k]})</title></g>`;
    }).join('') +
      `<path d="M0 -62 53.7 31 -53.7 31z" fill="none" stroke="var(--line)" stroke-width="1.5"/>` +
      ['#F4E300', '#D7262B', '#1F5EA8'].map((c, i) => { const a = i * Math.PI * 2 / 3; return `<circle cx="${(40 * Math.sin(a)).toFixed(1)}" cy="${(-40 * Math.cos(a)).toFixed(1)}" r="13" fill="${c}" opacity="${lvl === 'all' || lvl === '1' ? 1 : 0.15}"/>`; }).join('');
    const names = (k) => ITTEN.filter((x) => x[2] === k).map((x) => x[0]).join(', ');
    txt.textContent = lvl === 'all' ? 'All twelve colours of the wheel. The numbers 1, 2 and 3 mark primary, secondary and tertiary colours.'
      : lvl === '1' ? `Primary colours (1): ${names(1)}. According to Itten, they cannot be mixed from other colours.`
        : lvl === '2' ? `Secondary colours (2): ${names(2)}. Each mixed from two primary colours, e.g. yellow + red = orange.`
          : `Tertiary colours (3): ${names(3)}. Mixed from a primary and a neighbouring secondary colour.`;
  };
  $('#itten-filter').addEventListener('click', (e) => { const b = e.target.closest('[data-lvl]'); if (!b) return; pressGroup($('#itten-filter'), b); draw(b.dataset.lvl); });
  draw('all');
}

/* ================================================================
   Chapter 06 · The seven contrasts (sample graphics are reused in exercise 3)
   ================================================================ */
const KT = [
  { id: 'farbe', t: 'Contrast of hue', short: 'Hue', d: 'Arises from pure, undimmed colours side by side. It is strongest with the primaries yellow, red and blue. Loud, colourful and powerful, typical of children’s products, folk art and pop art.', tip: 'Black or white dividing lines increase the luminosity of the colours.',
    svg: () => `<rect width="400" height="240" fill="#fff"/><rect x="20" y="20" width="160" height="200" fill="#D7262B"/><rect x="180" y="20" width="200" height="110" fill="#F4E300"/><rect x="180" y="130" width="120" height="90" fill="#1F5EA8"/><rect x="300" y="130" width="80" height="90" fill="#F4E300"/><path d="M180 20v200M180 130h200M300 130v90" stroke="#111" stroke-width="6"/>` },
  { id: 'helldunkel', t: 'Light-dark contrast', short: 'Light-dark', d: 'The opposition of light and dark colours, strongest between white and black. It is the most important contrast for legibility and hierarchy and works even without colour vision.', tip: 'Check designs in greyscale: whatever disappears then had too little light-dark contrast.',
    svg: () => `<rect width="400" height="240" fill="#14213D"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${30 + i * 58}" y="${150 - i * 18}" width="46" height="${60 + i * 18}" fill="${C.hsl2hex(45, 90, 15 + i * 15)}"/>`).join('')}<circle cx="330" cy="62" r="34" fill="#FFF6D6"/>` },
  { id: 'kaltwarm', t: 'Cold-warm contrast', short: 'Cold-warm', d: 'Warm colours such as red-orange seem to advance, cold ones such as blue-green recede. This creates spatial depth without perspective. Strongest pair: red-orange and blue-green.', tip: 'A warm accent in front of a cool background guides the eye.',
    svg: () => `<rect width="400" height="240" fill="#0E6E78"/><rect y="150" width="400" height="90" fill="#0A5560"/><circle cx="250" cy="120" r="70" fill="#E65A1E"/><circle cx="110" cy="80" r="26" fill="#3E9AA3"/>` },
  { id: 'komplementaer', t: 'Complementary contrast', short: 'Complementary', d: 'Opposite colours on the colour wheel intensify each other to the highest luminosity: red and green, blue and orange, yellow and violet. Mixed, they give a neutral grey.', tip: 'Unsuitable for text: complementary pairs of equal lightness flicker at the edge.',
    svg: () => `<rect width="400" height="240" fill="#6E2B87"/><rect x="0" y="0" width="200" height="240" fill="#F4E300"/><circle cx="200" cy="120" r="70" fill="#6E2B87"/><path d="M200 50a70 70 0 0 1 0 140z" fill="#F4E300"/>` },
  { id: 'simultan', t: 'Simultaneous contrast', short: 'Simultaneous', d: 'For every colour, the eye simultaneously produces its opposite colour and tints neighbouring neutral areas with it. A grey on red looks greenish, on green reddish, although both are the same.', tip: 'Always judge colours in their real surroundings, never in isolation.',
    svg: () => `<rect width="200" height="240" fill="#D7262B"/><rect x="200" width="200" height="240" fill="#2E9E4F"/><rect x="70" y="90" width="60" height="60" fill="#8C8C8C"/><rect x="270" y="90" width="60" height="60" fill="#8C8C8C"/>` },
  { id: 'qualitaet', t: 'Contrast of saturation', short: 'Saturation', d: 'The opposition between saturated, luminous colours and dimmed, dull ones. A pure colour looks particularly intense among muted tones.', tip: 'Ideal for emphasising a single accent without changing the colour family.',
    svg: () => `<rect width="400" height="240" fill="#B9A9A4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${20 + (i % 4) * 92}" y="${20 + Math.floor(i / 4) * 110}" width="80" height="90" fill="${i === 5 ? '#E3262D' : C.hsl2hex(356, 12 + (i % 3) * 8, 45 + (i % 4) * 7)}"/>`).join('')}` },
  { id: 'quantitaet', t: 'Contrast of extension', short: 'Extension', d: 'The opposition between large and small areas of colour. Because light colours have a stronger effect, a harmonious balance needs less yellow than violet. Goethe gave the light values yellow 9 and violet 3, i.e. an area ratio of about 1 : 3.', tip: 'A small, strong area can balance a large one.',
    svg: () => `<rect width="400" height="240" fill="#6E2B87"/><rect x="300" y="0" width="100" height="240" fill="#F4E300"/>` }
];
function ktSvg(k, label) { return `<svg viewBox="0 0 400 240" role="img" aria-label="${esc(label)}">${k.svg()}</svg>`; }
function initKontraste() {
  const pick = $('#kt-pick'), view = $('#kt-view');
  pick.innerHTML = KT.map((k, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${i === 0}">${i + 1} · ${esc(k.short)}</button>`).join('');
  const draw = (i) => {
    const k = KT[i];
    view.innerHTML = `<div class="fg-kt-pic">${ktSvg(k, 'Example ' + k.t)}</div><div><span class="label">Contrast ${i + 1} of 7</span><h3>${esc(k.t)}</h3><p>${esc(k.d)}</p><p class="small"><strong>In practice:</strong> ${esc(k.tip)}</p></div>`;
  };
  pick.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; pressGroup(pick, b); draw(+b.dataset.i); });
  draw(0);
}

/* ================================================================
   Chapter 07 · Harmonies
   ================================================================ */
const RULES = [
  { id: 'mono', t: 'Monochrome', d: 'One hue in different lightnesses and saturations. Calm, elegant, safe.', h: [0, 0, 0] , l: [25, 50, 80] },
  { id: 'analog', t: 'Analogous', d: 'Neighbouring hues, about 30° apart. Natural and harmonious, but low in contrast.', h: [-30, 0, 30] },
  { id: 'komp', t: 'Complementary', d: 'Two opposite hues (180°). Maximum tension, one colour should dominate.', h: [0, 180] },
  { id: 'split', t: 'Split complementary', d: 'Base hue plus the two neighbours of its complementary colour (150° and 210°). Exciting, but less harsh.', h: [0, 150, 210] },
  { id: 'triade', t: 'Triad', d: 'Three hues in an equilateral triangle (120° each). Lively and balanced.', h: [0, 120, 240] },
  { id: 'tetrade', t: 'Tetrad (square)', d: 'Four hues in a square (90° each). Very varied, needs a clear main colour.', h: [0, 90, 180, 270] }
];
function ruleColors(r, H, S = 70, L = 50) {
  if (r.id === 'mono') return r.l.map((l) => C.hsl2hex(H, S, l));
  return r.h.map((d) => C.hsl2hex(H + d, S, L));
}
function miniWheel(r, H) {
  let s = ''; for (let i = 0; i < 36; i++) s += `<path d="${arcPath(30, 46, i * Math.PI / 18, (i + 1) * Math.PI / 18 + 0.01)}" fill="${C.hsl2hex(i * 10, 70, 55)}"/>`;
  const pts = (r.id === 'mono' ? [0] : r.h).map((d) => { const a = (H + d) * Math.PI / 180; return [38 * Math.sin(a), -38 * Math.cos(a)]; });
  if (pts.length > 1) s += `<path d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}${pts.length > 2 ? 'z' : ''}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  s += pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#fff" stroke="var(--ink)" stroke-width="2"/>`).join('');
  return `<svg viewBox="-50 -50 100 100" aria-hidden="true">${s}</svg>`;
}
function initHarmonien() {
  $('#harm-grid').innerHTML = RULES.map((r) => `<div class="card fg-harm"><div class="fg-harm-top">${miniWheel(r, 210)}<div><h3>${r.t}</h3><p class="small muted">${r.d}</p></div></div><div class="fg-strip">${ruleColors(r, 210).map((c) => swatch(c)).join('')}</div></div>`).join('');
}

/* ================================================================
   Chapter 08 · Colour meanings
   ================================================================ */
const MEANING = [
  ['Red', '#D7262B', 'love, passion, energy, danger, prohibition', 'China: luck and celebration, traditional wedding colour'],
  ['Orange', '#F18A00', 'joie de vivre, warmth, sociability, inexpensive', 'Netherlands: national colour; Hinduism and Buddhism: saffron as a sacred colour'],
  ['Yellow', '#F4E300', 'sun, optimism, attention, but also envy and warning', 'China: historically the colour of the emperor'],
  ['Green', '#3BA935', 'nature, health, hope, permission, sustainability', 'Islam: colour of the Prophet and of paradise'],
  ['Blue', '#1F5EA8', 'trust, calm, competence, coolness, distance. The most popular colour in Heller’s survey', 'Frequently named as a favourite colour worldwide, often used for banks and technology'],
  ['Violet', '#6E2B87', 'magic, spirituality, extravagance, feminism', 'Thailand and Brazil: also a colour of mourning'],
  ['White', '#FFFFFF', 'purity, innocence, cleanliness, emptiness', 'parts of East Asia and India: traditional colour of mourning'],
  ['Black', '#111111', 'elegance, power, seriousness, mourning', 'in fashion for luxury and timelessness']
];
function initWirkung() {
  $('#meaning').innerHTML = MEANING.map(([n, c, eu, ot]) => `<div class="fg-mean"><div class="fg-mean-sw" style="background:${c}"></div><div><h3>${n} <span class="mono small muted">${c}</span></h3><p class="small"><strong>Europe:</strong> ${eu}.</p><p class="small muted"><strong>Other contexts:</strong> ${ot}.</p></div></div>`).join('');
}

/* ================================================================
   Chapter 09 · Interface preview (also in exercise 6)
   ================================================================ */
function uiMock(t, r = 12) {
  // t: { bg, surface, text, muted, line, primary, onPrimary, accent, onAccent, success, error }
  return `<div class="fg-mock" style="--bg:${t.bg};--sf:${t.surface};--tx:${t.text};--mu:${t.muted};--ln:${t.line};--pr:${t.primary};--op:${t.onPrimary};--ac:${t.accent};--oa:${t.onAccent};--ok:${t.success};--er:${t.error};--r:${r}px">
    <div class="fg-mock-bar"><b>${esc(t.name || 'Campus App')}</b><span class="fg-mock-nav"><span class="on">Today</span><span>Week</span><span>Profile</span></span></div>
    <div class="fg-mock-body">
      <div class="fg-mock-card"><span class="fg-mock-tag">New</span><h4>${esc(t.title || 'Dish of the day')}</h4><p>${esc(t.copy || 'Lentil curry with basmati rice and coriander yoghurt.')}</p><a href="#" tabindex="-1" onclick="return false">Learn more</a><div class="fg-mock-btns"><span class="fg-mock-btn">Reserve</span><span class="fg-mock-btn ghost">Save</span></div></div>
      <div class="fg-mock-msg ok">✓ Saved</div><div class="fg-mock-msg er">✕ Connection failed</div>
    </div></div>`;
}
const DM = {
  light: { bg: '#F4F1EC', surface: '#FFFFFF', text: '#1E2A3A', muted: '#5B6270', line: '#E2DDD5', primary: '#1E3A5F', onPrimary: '#FFFFFF', accent: '#C2410C', onAccent: '#FFFFFF', success: '#15803D', error: '#B91C1C' },
  dark: { bg: '#111827', surface: '#1F2937', text: '#F3F4F6', muted: '#9CA3AF', line: '#374151', primary: '#93C5FD', onPrimary: '#0B1B33', accent: '#FB923C', onAccent: '#1A0D05', success: '#4ADE80', error: '#F87171' }
};
function initInterface() {
  $('#r6030').innerHTML = `<div class="fg-6030-ui"><div class="n"></div><div class="c"><i></i><i></i><i></i></div><div class="c"><i></i><i></i><b>Book now</b></div></div>`;
  const ui = $('#dm-ui');
  const draw = (m) => { ui.innerHTML = uiMock({ ...DM[m], name: 'Canteen today' }); };
  $('#dm-toggle').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; pressGroup($('#dm-toggle'), b); draw(b.dataset.m); });
  draw('light');
}

/* ================================================================
   Chapter 10 · Grey ramp with contrast values
   ================================================================ */
function initBarrierefreiheit() {
  const grays = ['#DDDDDD', '#BBBBBB', '#AAAAAA', '#949494', '#858585', '#767676', '#595959', '#333333', '#000000'];
  $('#ramp').innerHTML = grays.map((g) => {
    const r = C.contrast(g, '#FFFFFF'), lvl = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'large only' : 'too weak';
    return `<div class="fg-ramp-i"><span class="fg-ramp-t" style="color:${g}">Aa</span><span class="mono small">${g}</span><b class="small">${ratioText(r)}</b><span class="fg-badge ${r >= 4.5 ? 'ok' : r >= 3 ? 'mid' : 'bad'}">${lvl}</span></div>`;
  }).join('');

  // Contrast lab: set colours yourself and check them according to WCAG
  const LAB_DEF = { fg: '#8A94A6', bg: '#FFFFFF', ac: '#93C5FD' };
  const LAB_NAME = { fg: 'Text colour', bg: 'Background', ac: 'Accent colour' };
  const LAB_TASKS = [
    { t: 'Strong colour background: background with at least 50 % saturation, body text reaches AA.', ok: (c) => c.hsl.bg[1] >= 50 && c.r >= 4.5 },
    { t: 'Body text at AAA without black, white or grey: both colours with at least 15 % saturation and a lightness between 5 and 95 %.', ok: (c) => c.r >= 7 && ['fg', 'bg'].every((k) => c.hsl[k][1] >= 15 && c.hsl[k][2] >= 5 && c.hsl[k][2] <= 95) },
    { t: 'Dark mode: background with at most 20 % lightness, body text reaches AA and accent at least 3 : 1.', ok: (c) => c.hsl.bg[2] <= 20 && c.r >= 4.5 && c.ra >= 3 }
  ];
  const lab = store.get('lab', { ...LAB_DEF });
  const labDone = store.get('lab-done', []);
  let labKey = 'fg';
  const hs = { h: $('#lab-h'), s: $('#lab-s'), l: $('#lab-l') };
  const labCtrl = () => {
    const [h, s, l] = C.hex2hsl(lab[labKey]).map(Math.round);
    hs.h.value = h; hs.s.value = s; hs.l.value = l;
    $('#lab-name').textContent = LAB_NAME[labKey];
    $('#lab-pick').setAttribute('aria-label', 'Set ' + LAB_NAME[labKey].toLowerCase() + ' in the colour picker');
    for (const k of ['h', 's', 'l']) hs[k].setAttribute('aria-label', `${{ h: 'Hue', s: 'Saturation', l: 'Lightness' }[k]} of the ${LAB_NAME[labKey].toLowerCase()}`);
    $('#lab-hex').value = lab[labKey]; $('#lab-hex').removeAttribute('aria-invalid');
  };
  const labDraw = (announce) => {
    const { fg, bg, ac } = lab, h = +hs.h.value, s = +hs.s.value, l = +hs.l.value;
    $('#lab-pick').value = lab[labKey].toLowerCase();
    $('#lab-h-o').textContent = h + '°'; $('#lab-s-o').textContent = s + ' %'; $('#lab-l-o').textContent = l + ' %';
    hs.h.style.setProperty('--track', `linear-gradient(90deg, ${[0, 60, 120, 180, 240, 300, 360].map((x) => C.hsl2hex(x, Math.max(s, 35), clamp(l, 25, 75))).join(', ')})`);
    hs.s.style.setProperty('--track', `linear-gradient(90deg, ${C.hsl2hex(h, 0, l)}, ${C.hsl2hex(h, 100, l)})`);
    hs.l.style.setProperty('--track', `linear-gradient(90deg, #000, ${C.hsl2hex(h, s, 50)}, #fff)`);
    const smp = $('#lab-sample'); smp.style.color = fg; smp.style.background = bg; smp.style.setProperty('--ac', ac);
    const r = C.contrast(fg, bg), ra = C.contrast(ac, bg);
    $('#lab-ratio').textContent = ratioText(r);
    const row = (t, v, min, lvl) => `<li class="${v >= min ? 'ok' : 'bad'}"><span>${v >= min ? '✓ met' : '✕ not met'}</span>${t} <small>${ratioText(v)} · ${lvl} at least ${fmt(min, 1)} : 1</small></li>`;
    $('#lab-res').innerHTML = row('Body text', r, 4.5, 'AA') + row('Body text', r, 7, 'AAA') + row('Large text', r, 3, 'AA') + row('Large text', r, 4.5, 'AAA') + row('Button border and icon (accent : background)', ra, 3, 'AA');
    const ctx = { r, ra, hsl: { fg: C.hex2hsl(fg), bg: C.hex2hsl(bg), ac: C.hex2hsl(ac) } };
    const fresh = [];
    LAB_TASKS.forEach((task, i) => { if (!labDone.includes(i) && task.ok(ctx)) { labDone.push(i); fresh.push(i); } });
    $('#lab-tasks').innerHTML = LAB_TASKS.map((task, i) => { const d = labDone.includes(i); return `<li class="${d ? 'ok' : ''}"><span>${d ? '✓ solved' : '○ open'}</span>${i + 1}. ${task.t}</li>`; }).join('');
    if (fresh.length) {
      store.set('lab-done', labDone);
      $('#lab-status').textContent = `Task ${fresh.map((i) => i + 1).join(' and ')} solved. ${labDone.length} of ${LAB_TASKS.length} tasks done.`;
    } else if (announce) $('#lab-status').textContent = `${labDone.length} of ${LAB_TASKS.length} tasks done.`;
    store.set('lab', lab);
  };
  for (const k of ['h', 's', 'l']) hs[k].addEventListener('input', () => {
    lab[labKey] = C.hsl2hex(+hs.h.value, +hs.s.value, +hs.l.value);
    $('#lab-hex').value = lab[labKey]; $('#lab-hex').removeAttribute('aria-invalid'); labDraw();
  });
  $('#lab-pick').addEventListener('input', (e) => { lab[labKey] = e.target.value.toUpperCase(); labCtrl(); labDraw(); });
  $('#lab-hex').addEventListener('input', (e) => {
    const v = e.target.value.trim(), rgb = C.hex2rgb(v);
    if (rgb && v.replace('#', '').length === 6) { lab[labKey] = C.rgb2hex(...rgb); const [h, s, l] = C.hex2hsl(lab[labKey]).map(Math.round); hs.h.value = h; hs.s.value = s; hs.l.value = l; e.target.removeAttribute('aria-invalid'); labDraw(); } else e.target.setAttribute('aria-invalid', 'true');
  });
  $('#lab-target').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; pressGroup($('#lab-target'), b); labKey = b.dataset.k; labCtrl(); labDraw(); });
  $('#lab-reset').addEventListener('click', () => { Object.assign(lab, LAB_DEF); labCtrl(); labDraw(true); });
  labCtrl(); labDraw(true);
}

/* ================================================================
   Exercise 1 · Colour mixer
   ================================================================ */
const MX_TARGETS = ['#E07A1F', '#2A9D8F', '#7B2CBF', '#F2C14E', '#3A5A40', '#D62839', '#4361EE', '#B5838D', '#6C584C', '#90BE6D', '#277DA1', '#F94144'];
function initMischer() {
  let mode = 'rgb', target = null, hits = store.get('mx-hits', []), solved = false, counted = false, revealed = false;
  const vals = { rgb: [128, 128, 128], cmy: [50, 50, 50] };
  const LBL = { rgb: [['R', 'Red', '#FF0000'], ['G', 'Green', '#00FF00'], ['B', 'Blue', '#0000FF']], cmy: [['C', 'Cyan', '#00FFFF'], ['M', 'Magenta', '#FF00FF'], ['Y', 'Yellow', '#FFFF00']] };
  const mine = () => mode === 'rgb' ? vals.rgb.slice() : vals.cmy.map((v) => 255 * (1 - v / 100));
  const newTarget = () => { let t; do { t = MX_TARGETS[Math.floor(Math.random() * MX_TARGETS.length)]; } while (t === target); target = t; solved = false; counted = false; revealed = false; $('#mx-check').disabled = false; $('#mx-fb').innerHTML = ''; draw(); };
  const sliders = () => {
    const max = mode === 'rgb' ? 255 : 100, unit = mode === 'rgb' ? '' : ' %';
    $('#mx-sliders').innerHTML = LBL[mode].map(([k, n, c], i) => `<div class="field"><label for="mx-${k}">${n} (${k}) <output id="mx-${k}-o">${vals[mode][i]}${unit}</output></label><input type="range" id="mx-${k}" data-i="${i}" min="0" max="${max}" value="${vals[mode][i]}" style="--track:linear-gradient(90deg, ${mode === 'rgb' ? '#000' : '#fff'}, ${c})"></div>`).join('');
    for (const el of $$('#mx-sliders input')) el.addEventListener('input', () => { vals[mode][+el.dataset.i] = +el.value; $(`#${el.id}-o`).textContent = el.value + unit; draw(); });
  };
  const draw = () => {
    const m = mine(), hex = C.rgb2hex(...m), de = C.deltaE(m, C.hex2rgb(target));
    $('#mx-target').style.background = target;
    $('#mx-mine').style.background = hex;
    $('#mx-target').innerHTML = solved ? `<span style="color:${C.onColor(target)}" class="mono">${target}</span>` : '';
    $('#mx-mine').innerHTML = `<span style="color:${C.onColor(hex)}" class="mono">${hex}</span>`;
    $('#mx-de').textContent = 'ΔE ' + fmt(de, 1);
    $('#mx-hint').textContent = de < 3 ? 'hardly distinguishable' : de < 10 ? 'very close' : de < 25 ? 'getting there' : 'still far away';
    const n = hits.length, cmy = hits.includes('cmy');
    $('#mx-score').textContent = `Hit: ${Math.min(n, 3)} of 3${n >= 2 && !cmy ? ' · none of them in CMY mode yet' : ''}`;
  };
  $('#mx-mode').addEventListener('click', (e) => { const b = e.target.closest('[data-mode]'); if (!b) return; mode = b.dataset.mode; pressGroup($('#mx-mode'), b); sliders(); draw(); });
  $('#mx-check').addEventListener('click', () => {
    const de = C.deltaE(mine(), C.hex2rgb(target));
    if (revealed) {
      $('#mx-fb').innerHTML = `<div class="feedback info"><p>The solution was revealed, so this colour does not count. Continue with “New target colour”.</p></div>`;
    } else if (de < 10) {
      // Each target colour only counts once
      hits.push(mode); store.set('mx-hits', hits); solved = true; counted = true; $('#mx-check').disabled = true;
      const ok = hits.length >= 3 && hits.includes('cmy');
      $('#mx-fb').innerHTML = `<div class="feedback ok"><p><strong>Hit, ΔE ${fmt(de, 1)}.</strong> The target colour was ${target}.</p>${ok ? '<p>You have passed the exercise.</p>' : '<p>Continue with “New target colour”.</p>'}</div>`;
      if (ok) markDone('ue-mischer');
    } else {
      const t = C.hex2rgb(target), m = mine(), names = ['red', 'green', 'blue'];
      const d = t.map((v, i) => v - m[i]), i = d.reduce((a, v, k) => (Math.abs(v) > Math.abs(d[a]) ? k : a), 0);
      const tip = mode === 'rgb' ? `The ${names[i]} channel is furthest off: ${d[i] > 0 ? 'more' : 'less'} ${names[i]}.` : `Your mix has ${d[i] > 0 ? 'too little' : 'too much'} ${names[i]}. In CMY mode, ${['cyan', 'magenta', 'yellow'][i]} controls this share: ${d[i] > 0 ? 'less' : 'more'} ${['cyan', 'magenta', 'yellow'][i]}.`;
      $('#mx-fb').innerHTML = `<div class="feedback bad"><p><strong>Not yet, ΔE ${fmt(de, 1)}.</strong> ${tip}</p></div>`;
    }
    draw();
  });
  $('#mx-next').addEventListener('click', newTarget);
  $('#mx-reveal').addEventListener('click', () => {
    const t = C.hex2rgb(target);
    if (mode === 'rgb') vals.rgb = t.slice(); else vals.cmy = t.map((v) => Math.round(100 * (1 - v / 255)));
    solved = true; revealed = true; sliders(); draw();
    $('#mx-fb').innerHTML = `<div class="feedback info"><p>Solution: ${mode === 'rgb' ? `R ${t[0]} · G ${t[1]} · B ${t[2]}` : `C ${vals.cmy[0]} % · M ${vals.cmy[1]} % · Y ${vals.cmy[2]} %`} gives ${target}. Revealed solutions do not count as hits.</p></div>`;
  });
  sliders(); newTarget();
}

/* ================================================================
   Exercise 2 · Reading colour codes
   ================================================================ */
const CQ = [
  ['#1E3A8A', 'dark, strong blue', 'Blue (8A) is the largest pair, all values are rather low: dark and clearly chromatic.'],
  ['#FDE68A', 'light, soft yellow', 'Red and green are high, blue lower. Red + green make yellow, all values high means light.'],
  ['#808080', 'medium grey', 'Three equal pairs always give grey. 80 is half of FF, so medium.'],
  ['hsl(0 85% 45%)', 'strong red', 'H 0° is red, S 85 % very colourful, L 45 % almost the pure colour.'],
  ['hsl(120 25% 30%)', 'muted, dark green', 'H 120° is green, S 25 % strongly greyed, L 30 % dark. Roughly an olive green.'],
  ['#F97316', 'strong orange', 'Red F9 very high, green 73 medium, blue 16 almost zero: between red and yellow, so orange.'],
  ['rgb(240 240 255)', 'very light, bluish white', 'All channels very high, blue slightly higher: almost white with a hint of blue.'],
  ['hsl(300 70% 80%)', 'light pastel pink', 'H 300° is magenta, L 80 % very light: a pastel pinkish violet.'],
  ['#0F172A', 'almost black navy', 'All values very low, blue (2A) is the highest: very dark blue.'],
  ['hsl(180 60% 35%)', 'dark turquoise (petrol)', 'H 180° is cyan. With L 35 % it becomes a dark petrol.'],
  ['#8B4513', 'medium brown', 'Red dominates, green half as strong, blue low, everything rather dark: a dark orange, i.e. brown.'],
  ['hsl(45 10% 92%)', 'warm, light grey (beige)', 'S 10 % is almost achromatic, L 92 % very light, H 45° gives a warm yellowish tinge.']
];
function cqColor(code) {
  if (code.startsWith('#')) return code;
  const n = code.match(/[\d.]+/g).map(Number);
  return code.startsWith('hsl') ? C.hsl2hex(n[0], n[1], n[2]) : C.rgb2hex(n[0], n[1], n[2]);
}
function initCodes() {
  const root = $('#cq');
  let qs, i, score;
  const start = () => { qs = shuffle(CQ).slice(0, 10); i = 0; score = 0; render(); };
  const render = (focus) => {
    if (i >= qs.length) {
      const ok = score >= 7;
      if (ok) markDone('ue-codes');
      root.innerHTML = `<div class="quiz-result"><div class="label">Your result</div><div class="big">${score}<small> / ${qs.length}</small></div><p style="margin:12px auto;max-width:46ch">${ok ? 'Passed. You read colour codes confidently.' : 'Not passed yet. Open the cheat sheet and try again.'}</p><button class="btn btn-dark" type="button" id="cq-restart">New round</button></div>`;
      $('#cq-restart').addEventListener('click', start);
      $('#cq-restart').focus();
      return;
    }
    const [code, right] = qs[i];
    const opts = shuffle([right, ...shuffle(CQ.filter((q) => q[1] !== right)).slice(0, 3).map((q) => q[1])]);
    root.innerHTML = `<div class="pq-count">Code ${i + 1} of ${qs.length} · ${score} correct</div><div class="quiz-q mono" tabindex="-1" id="cq-q">${esc(code)}</div><div class="options">${opts.map((o, n) => `<button type="button" class="opt" data-o="${esc(o)}"><span class="k">${'ABCD'[n]}</span>${esc(o)}</button>`).join('')}</div><div id="cq-fb"></div>`;
    if (focus) $('#cq-q').focus();
    for (const b of $$('.opt', root)) b.addEventListener('click', () => {
      const ok = b.dataset.o === right; if (ok) score++;
      for (const x of $$('.opt', root)) { x.disabled = true; if (x.dataset.o === right) x.classList.add('right'); }
      if (!ok) b.classList.add('wrong');
      const hex = cqColor(code);
      $('#cq-fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status"><div class="fg-cq-reveal"><span class="fg-cq-sw" style="background:${hex}"></span><div><p><strong>${ok ? 'Correct.' : 'Unfortunately wrong.'}</strong> ${esc(code)} is a ${esc(right)}.</p><p>${esc(qs[i][2])}</p></div></div></div><button class="btn btn-dark" type="button" id="cq-next" style="margin-top:14px">${i + 1 < qs.length ? 'Next code' : 'Show result'}</button>`;
      $('#cq-next').addEventListener('click', () => { i++; render(true); });
      $('#cq-next').focus();
    });
  };
  start();
}

/* ================================================================
   Exercise 3 · Simultaneous contrast and assignment
   ================================================================ */
const SIM = [
  { t: 'Light-dark', a: '#000000', b: '#FFFFFF', c: '#808080', cap: 'Grey #808080 on black and on white. On black it looks lighter, on white darker.' },
  { t: 'Red – green', a: '#D7262B', b: '#2E9E4F', c: '#8C8C8C', cap: 'Grey #8C8C8C on red and on green. On red it looks greenish, on green reddish: the eye adds the opposite colour.' },
  { t: 'Blue – yellow', a: '#1F4FA8', b: '#F6D23B', c: '#E8892B', cap: 'Orange #E8892B on blue and on yellow. On blue it glows strongly, on yellow it looks darker and redder.' }
];
function initUeKontraste() {
  let cur = 0, bridge = false, nobg = false;
  const svg = $('#sim-svg');
  $('#sim-pick').innerHTML = SIM.map((s, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${i === 0}">${s.t}</button>`).join('');
  const draw = () => {
    const s = SIM[cur], bgA = nobg ? 'var(--surface)' : s.a, bgB = nobg ? 'var(--surface)' : s.b;
    svg.innerHTML = `<rect width="300" height="260" fill="${bgA}"/><rect x="300" width="300" height="260" fill="${bgB}"/>` +
      (bridge ? `<rect x="150" y="115" width="300" height="30" fill="${s.c}"/>` : '') +
      `<rect x="110" y="90" width="80" height="80" fill="${s.c}"/><rect x="410" y="90" width="80" height="80" fill="${s.c}"/>`;
    $('#sim-cap').textContent = s.cap + (bridge ? ' The bridge shows: both squares are the same colour.' : '') + (nobg ? ' Without surroundings, both look the same.' : '');
    $('#sim-bridge').setAttribute('aria-pressed', String(bridge)); $('#sim-bridge').textContent = bridge ? 'Hide bridge' : 'Show bridge';
    $('#sim-bg').setAttribute('aria-pressed', String(nobg)); $('#sim-bg').textContent = nobg ? 'Show surroundings' : 'Remove surroundings';
  };
  $('#sim-pick').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; cur = +b.dataset.i; pressGroup($('#sim-pick'), b); draw(); });
  $('#sim-bridge').addEventListener('click', () => { bridge = !bridge; draw(); });
  $('#sim-bg').addEventListener('click', () => { nobg = !nobg; draw(); });
  draw();

  // Part B: its own sample graphics, not the same as in chapter 06
  const EX = [
    { k: 'farbe', svg: `<rect width="400" height="240" fill="#F4E300"/><circle cx="130" cy="120" r="80" fill="#D7262B"/><rect x="230" y="40" width="130" height="160" fill="#1F5EA8"/>`, hint: 'Red circle and blue rectangle on a yellow background.' },
    { k: 'helldunkel', svg: `<rect width="400" height="240" fill="#F5F0E6"/><rect x="40" y="40" width="320" height="160" fill="#1B1B1B"/><text x="200" y="140" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="56" fill="#F5F0E6">NIGHT</text>`, hint: 'The word “NIGHT” in cream white on a black area with a cream-white border.' },
    { k: 'kaltwarm', svg: `<rect width="400" height="240" fill="#2C6E7F"/><path d="M0 170 120 90l90 60 80-50 110 70v70H0z" fill="#1E5260"/><circle cx="300" cy="70" r="38" fill="#F26A21"/>`, hint: 'Petrol-coloured mountain landscape with an orange-red sun.' },
    { k: 'komplementaer', svg: `<rect width="400" height="240" fill="#1F5EA8"/><rect x="120" y="50" width="160" height="140" rx="70" fill="#F18A00"/>`, hint: 'Orange rounded shape in the centre on a blue background.' },
    { k: 'simultan', svg: `<rect width="400" height="240" fill="#F4E300"/><rect x="200" width="200" height="240" fill="#44358F"/><circle cx="100" cy="120" r="44" fill="#9A9A9A"/><circle cx="300" cy="120" r="44" fill="#9A9A9A"/>`, hint: 'Two grey circles, one on a yellow, one on a violet background.' },
    { k: 'qualitaet', svg: `<rect width="400" height="240" fill="#8E9A93"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${24 + i * 74}" y="60" width="60" height="120" fill="${i === 2 ? '#00B39B' : C.hsl2hex(170, 10 + i * 4, 40 + i * 6)}"/>`).join('')}`, hint: 'Five blue-green stripes on grey-green, four of them muted, the middle one luminous.' },
    { k: 'quantitaet', svg: `<rect width="400" height="240" fill="#1F5EA8"/><rect x="310" y="160" width="60" height="50" fill="#F18A00"/>`, hint: 'Large blue area with a small orange rectangle at the bottom right.' }
  ];
  const order = shuffle(EX.map((_, i) => i));
  const opts = `<option value="">Choose contrast …</option>` + KT.map((k) => `<option value="${k.id}">${k.t}</option>`).join('');
  $('#kq').innerHTML = order.map((ix, n) => `<div class="fg-kq-item" data-k="${EX[ix].k}"><svg viewBox="0 0 400 240" role="img" aria-label="Example ${n + 1}: ${esc(EX[ix].hint)}">${EX[ix].svg}</svg><label for="kq-${n}" class="label">Example ${n + 1}</label><p class="small muted">${esc(EX[ix].hint)}</p><select id="kq-${n}">${opts}</select><span class="fg-kq-res" aria-live="polite"></span></div>`).join('');
  const saved = store.get('kq', {});
  for (const it of $$('#kq .fg-kq-item')) { const v = saved[it.dataset.k]; if (v) $('select', it).value = v; }
  $('#kq').addEventListener('change', () => { const o = {}; for (const it of $$('#kq .fg-kq-item')) o[it.dataset.k] = $('select', it).value; store.set('kq', o); });
  $('#kq-check').addEventListener('click', () => {
    let n = 0, empty = 0;
    for (const it of $$('#kq .fg-kq-item')) {
      const v = $('select', it).value, ok = v === it.dataset.k; if (ok) n++; if (!v) empty++;
      it.classList.toggle('ok', ok); it.classList.toggle('bad', !ok);
      $('.fg-kq-res', it).textContent = ok ? '✓ correct' : v ? `✕ correct would be: ${KT.find((k) => k.id === it.dataset.k).t}` : '✕ nothing selected yet';
    }
    const pass = n >= 5; if (pass) markDone('ue-kontraste');
    $('#kq-fb').innerHTML = `<div class="feedback ${pass ? 'ok' : 'bad'}"><p><strong>${n} of 7 correct.</strong> ${pass ? 'Passed. Many examples contain several contrasts; the question was about the defining one in each case.' : empty ? `${empty} still without a selection. ` : 'Read the descriptions in chapter 06 again.'}</p></div>`;
  });
  $('#kq-reset').addEventListener('click', () => { for (const it of $$('#kq .fg-kq-item')) { $('select', it).value = ''; it.classList.remove('ok', 'bad'); $('.fg-kq-res', it).textContent = ''; } store.set('kq', {}); $('#kq-fb').innerHTML = ''; });
}

/* ================================================================
   Exercise 4 · Harmony colour wheel
   ================================================================ */
const HB = [
  ['University summer party', 'Summer Party', 'Fri 3 July · Campus'],
  ['Jazz concert in the studio', 'Late Night Jazz', 'Thu 12 March · 9 pm'],
  ['Farm shop with organic produce', 'Fresh from the Field', 'Sat 8 am–1 pm · Farm shop by the forest'],
  ['Media informatics tech meetup', 'Code & Coffee', 'Wed 6 pm · Room E 101']
];
function harmonyPalette(rule, H, S, L) {
  const r = RULES.find((x) => x.id === rule);
  if (rule === 'mono') {
    const a = L + 30 > 92 ? L - 30 : L + 30, b = L + 52 > 95 ? L - 52 : L + 52;
    return [L, a, b].map((l) => C.hsl2hex(H, S, clamp(l, 6, 96)));
  }
  const L2 = L > 50 ? L - 32 : L + 38;
  return r.h.map((d, i) => C.hsl2hex(H + d, S, i === 0 ? L : clamp(L2 + (i % 2 ? 0 : -8), 8, 92)));
}
function initHarmonie() {
  const st = Object.assign({ h: 200, s: 70, l: 30, rule: 'komp', rot: 0, brief: 0 }, store.get('hw', {}));
  const H = $('#hw-h'), S = $('#hw-s'), L = $('#hw-l');
  H.value = st.h; S.value = st.s; L.value = st.l;
  $('#hb-select').innerHTML = HB.map((b, i) => `<option value="${i}">${b[0]}</option>`).join('');
  $('#hb-select').value = st.brief;
  $('#hw-rule').innerHTML = RULES.map((r) => `<button type="button" class="chip" data-r="${r.id}" aria-pressed="${r.id === st.rule}">${r.t}</button>`).join('');
  const tried = new Set(store.get('hw-tried', [st.rule]));
  const draw = () => {
    Object.assign(st, { h: +H.value, s: +S.value, l: +L.value });
    store.set('hw', st);
    $('#hw-h-o').textContent = st.h + '°'; $('#hw-s-o').textContent = st.s + ' %'; $('#hw-l-o').textContent = st.l + ' %';
    S.style.setProperty('--track', `linear-gradient(90deg, ${C.hsl2hex(st.h, 0, 50)}, ${C.hsl2hex(st.h, 100, 50)})`);
    L.style.setProperty('--track', `linear-gradient(90deg, #000, ${C.hsl2hex(st.h, st.s, 50)}, #fff)`);
    const base = harmonyPalette(st.rule, st.h, st.s, st.l), n = base.length;
    const pal = base.map((_, i) => base[(i + st.rot) % n]);
    // Wheel
    const r = RULES.find((x) => x.id === st.rule);
    let w = ''; for (let i = 0; i < 72; i++) w += `<path d="${arcPath(78, 132, i * Math.PI / 36, (i + 1) * Math.PI / 36 + 0.01)}" fill="${C.hsl2hex(i * 5, st.s, 50)}"/>`;
    const pts = (st.rule === 'mono' ? [0] : r.h).map((d) => { const a = (st.h + d) * Math.PI / 180; return [105 * Math.sin(a), -105 * Math.cos(a)]; });
    if (pts.length > 1) w += `<path d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}${pts.length > 2 ? 'z' : ''}" fill="none" stroke="var(--ink)" stroke-width="3"/>`;
    w += pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="${base[i]}" stroke="#fff" stroke-width="4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`).join('');
    w += `<circle r="60" fill="${pal[0]}"/>`;
    $('#hw-wheel').innerHTML = w;
    // Poster
    const [, title, sub] = HB[st.brief];
    const bg = pal[0], tc = pal[1] || C.onColor(bg), acc = pal.slice(1);
    const subc = C.onColor(bg);
    // Split long titles over two lines, at the word space closest to the middle
    const words = title.split(' ');
    let lines = [title];
    if (title.length > 11 && words.length > 1) {
      let best = 1, diff = Infinity;
      for (let k = 1; k < words.length; k++) { const d = Math.abs(words.slice(0, k).join(' ').length - words.slice(k).join(' ').length); if (d < diff) { diff = d; best = k; } }
      lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
    }
    const shapes = acc.map((c, i) => [`<circle cx="${300 - i * 40}" cy="${90 + i * 30}" r="${70 - i * 12}" fill="${c}"/>`, `<rect x="${20 + i * 30}" y="${300 + i * 12}" width="${120 - i * 20}" height="${120 - i * 20}" fill="${c}" transform="rotate(${-8 + i * 10} 80 360)"/>`][i % 2]).join('');
    $('#hw-poster').innerHTML = `<svg viewBox="0 0 400 520" role="img" aria-label="Poster draft ${esc(title)} with the chosen palette"><rect width="400" height="520" fill="${bg}"/>${shapes}<text class="fg-poster-title" x="28" y="${lines.length > 1 ? 215 : 250}" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="52" fill="${tc}" letter-spacing="-1">${lines.map((t, k) => `<tspan x="28" dy="${k ? 56 : 0}">${esc(t)}</tspan>`).join('')}</text><text x="30" y="${lines.length > 1 ? 306 : 290}" font-family="IBM Plex Sans, sans-serif" font-weight="600" font-size="18" fill="${subc}">${esc(sub)}</text></svg>`;
    // The title must not run off the poster: reduce the font size if necessary
    const tEl = $('#hw-poster .fg-poster-title');
    try { const w = tEl.getBBox().width; if (w > 344) tEl.setAttribute('font-size', String(Math.floor(52 * 344 / w))); } catch (e) { /* not rendered */ }
    const cr = C.contrast(tc, bg);
    $('#hw-contrast').innerHTML = `Title on background: <strong>${ratioText(cr)}</strong> · ${cr >= 4.5 ? '✓ easy to read' : cr >= 3 ? '✓ sufficient for large text (at least 3 : 1)' : '✕ too weak: change lightness or swap roles'}`;
    $('#hw-pal').innerHTML = pal.map((c, i) => swatch(c, ['Background', 'Title', 'Accent', 'Accent 2'][i])).join('');
    $('#hw-rule-text').textContent = r.t + ': ' + r.d;
    tried.add(st.rule); store.set('hw-tried', [...tried]);
  };
  for (const el of [H, S, L]) el.addEventListener('input', draw);
  $('#hw-rule').addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (!b) return; st.rule = b.dataset.r; st.rot = 0; pressGroup($('#hw-rule'), b); draw(); });
  $('#hb-select').addEventListener('change', (e) => { st.brief = +e.target.value; $('#hb-brief').textContent = HB[st.brief][0]; draw(); });
  $('#hw-swap').addEventListener('click', () => { st.rot++; draw(); });
  $('#hw-copy').addEventListener('click', async () => {
    const txt = $$('#hw-pal .mono').map((e) => e.textContent).join(', ');
    try { await navigator.clipboard.writeText(txt); toast('HEX values copied'); } catch (e) { toast(txt); }
  });
  $('#hb-brief').textContent = HB[st.brief][0];
  draw();
}

/* ================================================================
   Exercise 5 · Contrast check, repair, simulation
   ================================================================ */
function initCheck() {
  const fg = $('#cc-fg'), bg = $('#cc-bg'), fgT = $('#cc-fg-t'), bgT = $('#cc-bg-t');
  const draw = () => {
    const f = fg.value.toUpperCase(), b = bg.value.toUpperCase(), r = C.contrast(f, b);
    const s = $('#cc-sample'); s.style.color = f; s.style.background = b; s.style.setProperty('--btn', f);
    $('#cc-ratio').textContent = ratioText(r);
    const row = (t, min, lvl) => `<li class="${r >= min ? 'ok' : 'bad'}"><span>${r >= min ? '✓ passed' : '✕ failed'}</span>${t} <small>${lvl} · at least ${fmt(min, 1)} : 1</small></li>`;
    $('#cc-res').innerHTML = row('Body text', 4.5, 'AA') + row('Large text', 3, 'AA') + row('Controls, icons', 3, 'AA') + row('Body text', 7, 'AAA');
  };
  const link = (picker, text) => {
    picker.addEventListener('input', () => { text.value = picker.value.toUpperCase(); text.removeAttribute('aria-invalid'); draw(); });
    text.addEventListener('input', () => {
      const v = text.value.trim(), rgb = C.hex2rgb(v);
      if (rgb && v.replace('#', '').length === 6) { picker.value = C.rgb2hex(...rgb).toLowerCase(); text.removeAttribute('aria-invalid'); draw(); } else text.setAttribute('aria-invalid', 'true');
    });
  };
  link(fg, fgT); link(bg, bgT);
  $('#cc-swap').addEventListener('click', () => { const a = fg.value; fg.value = bg.value; bg.value = a; fgT.value = fg.value.toUpperCase(); bgT.value = bg.value.toUpperCase(); draw(); });
  draw();

  // Part B · Repair
  const FIX = [['#9CA3AF', '#FFFFFF', 'Grey hint text'], ['#F59E0B', '#FFFFFF', 'Orange link'], ['#60A5FA', '#F1F5F9', 'Blue label'], ['#7C3AED', '#1F2937', 'Violet text in dark mode']];
  const fx = store.get('fix', FIX.map((f) => Math.round(C.hex2hsl(f[0])[2])));
  $('#fix').innerHTML = FIX.map(([c, b, n], i) => { const [h, s] = C.hex2hsl(c); return `<div class="fg-fix-i" data-i="${i}"><div class="fg-fix-prev" style="background:${b}"><span>${n}</span></div><div class="field"><label for="fix-${i}">Text lightness <output id="fix-${i}-o"></output></label><input type="range" id="fix-${i}" min="0" max="100" value="${fx[i]}" data-h="${h}" data-s="${s}"></div><span class="fg-fix-r"></span></div>`; }).join('');
  const drawFix = () => {
    let ok = 0;
    for (const it of $$('#fix .fg-fix-i')) {
      const i = +it.dataset.i, inp = $('input', it), c = C.hsl2hex(+inp.dataset.h, +inp.dataset.s, +inp.value), b = FIX[i][1], r = C.contrast(c, b);
      fx[i] = +inp.value;
      $('span', $('.fg-fix-prev', it)).style.color = c;
      $(`#fix-${i}-o`).textContent = `${inp.value} % · ${c}`;
      $('.fg-fix-r', it).innerHTML = `<b>${ratioText(r)}</b> ${r >= 4.5 ? '✓ AA' : '✕ too weak'}`;
      it.classList.toggle('ok', r >= 4.5);
      if (r >= 4.5) ok++;
    }
    store.set('fix', fx);
    $('#fix-status').textContent = `${ok} of ${FIX.length} combinations reach AA.` + (ok === FIX.length ? ' All repaired. On a light background the text gets darker, on a dark one lighter.' : '');
    return ok === FIX.length;
  };
  $('#fix').addEventListener('input', () => { if (drawFix()) markDone('ue-check'); });
  drawFix();

  // Part C · Simulation
  const stage = $('#cvd-stage');
  const drawCvd = () => {
    const sim = $('#cvd-sel').value, fix = $('#cvd-fix').checked;
    const pts1 = '20,130 70,100 120,110 170,60 220,70 270,40', pts2 = '20,150 70,140 120,90 170,120 220,100 270,110';
    stage.innerHTML = `<div class="fg-cvd-in" style="${sim === 'none' ? '' : `filter:url(#f-${sim})`}">
      <div class="fg-cvd-card"><h4>Visitor numbers</h4>
        <svg viewBox="0 0 340 170" role="img" aria-label="Line chart with two lines: website rises, app fluctuates">
          <polyline points="${pts1}" fill="none" stroke="#2E9E4F" stroke-width="4"/>
          <polyline points="${pts2}" fill="none" stroke="#D9372B" stroke-width="4" ${fix ? 'stroke-dasharray="10 7"' : ''}/>
          ${fix ? '<text x="278" y="44" font-size="14" font-family="IBM Plex Sans, sans-serif" fill="#1F2937">Website</text><text x="278" y="114" font-size="14" font-family="IBM Plex Sans, sans-serif" fill="#1F2937">App</text>' : ''}
        </svg>
        <div class="fg-cvd-leg"><span><i style="background:#2E9E4F"></i>${fix ? '— solid: ' : ''}Website</span><span><i style="background:#D9372B"></i>${fix ? '- - dashed: ' : ''}App</span></div>
      </div>
      <div class="fg-cvd-card"><h4>Server</h4>
        <ul class="fg-cvd-list">
          <li><i style="background:#2E9E4F"></i>Web server ${fix ? '<b>✓ online</b>' : ''}</li>
          <li><i style="background:#D9372B"></i>Database ${fix ? '<b>✕ offline</b>' : ''}</li>
          <li><i style="background:#2E9E4F"></i>Mail server ${fix ? '<b>✓ online</b>' : ''}</li>
          <li><i style="background:#E0A800"></i>Backup ${fix ? '<b>! delayed</b>' : ''}</li>
        </ul>
      </div>
    </div>`;
  };
  $('#cvd-sel').addEventListener('change', drawCvd);
  $('#cvd-fix').addEventListener('change', drawCvd);
  drawCvd();
}

/* ================================================================
   Exercise 6 · Building a palette
   ================================================================ */
const PL_BRIEFS = [
  ['Canteen today', '#2F6B3A', '#E8A33D', 'Effect: fresh, appetising, friendly.', 'Dish of the day', 'Lentil curry with basmati rice and coriander yoghurt.'],
  ['Library room booking', '#1E3A5F', '#F59E0B', 'Effect: calm, matter-of-fact, focused.', 'Group room 3', 'Free from 2 to 4 pm, 6 seats, screen available.'],
  ['Campus radio', '#C2185B', '#FFC94D', 'Effect: loud, young, energetic.', 'Live now', 'The morning show with music and campus news.'],
  ['Health service consultation', '#0E7490', '#A78BFA', 'Effect: trustworthy, clear, reassuring.', 'Next appointment', 'Tuesday, 10:30 am, room A 204.']
];
function plTokens(st) {
  const [hP] = C.hex2hsl(st.primary), t = st.tint;
  const light = { bg: C.hsl2hex(hP, t, 97), surface: '#FFFFFF', text: C.hsl2hex(hP, Math.min(40, t * 2), 13), muted: C.hsl2hex(hP, t, 38), line: C.hsl2hex(hP, t, 87), primary: st.primary, accent: st.accent, success: '#15803D', error: '#B91C1C' };
  const dbg = C.hsl2hex(hP, t, 8), dsf = C.hsl2hex(hP, t, 13);
  const dark = { bg: dbg, surface: dsf, text: C.hsl2hex(hP, t, 94), muted: C.hsl2hex(hP, t, 70), line: C.hsl2hex(hP, t, 24), primary: C.fit(st.primary, dsf, 4.5), accent: C.fit(st.accent, dbg, 3), success: '#4ADE80', error: '#F87171' };
  for (const m of [light, dark]) { m.onPrimary = C.onColor(m.primary); m.onAccent = C.onColor(m.accent); }
  return { light, dark };
}
function plChecks(t) {
  return [
    ['Text on background', t.text, t.bg, 4.5], ['Text on card', t.text, t.surface, 4.5], ['Secondary text on card', t.muted, t.surface, 4.5],
    ['Link (primary) on card', t.primary, t.surface, 4.5], ['Button label on primary', t.onPrimary, t.primary, 4.5],
    ['Accent as a control on background', t.accent, t.bg, 3], ['Error message on card', t.error, t.surface, 4.5]
  ].map(([n, a, b, min]) => ({ n, r: C.contrast(a, b), min }));
}
function initPalette() {
  const def = (i) => ({ brief: i, primary: PL_BRIEFS[i][1], accent: PL_BRIEFS[i][2], tint: 8, radius: 12, mode: 'light' });
  const st = Object.assign(def(0), store.get('pl', {}));
  // The exercise only counts as done after your own change, not with the starting colours
  let touched = !!st.touched;
  const P = $('#pl-primary'), Pt = $('#pl-primary-t'), A = $('#pl-accent'), At = $('#pl-accent-t'), T = $('#pl-tint'), R = $('#pl-radius');
  $('#pl-brief').innerHTML = PL_BRIEFS.map((b, i) => `<option value="${i}">${b[0]}</option>`).join('');
  const sync = () => { P.value = st.primary.toLowerCase(); Pt.value = st.primary; A.value = st.accent.toLowerCase(); At.value = st.accent; T.value = st.tint; R.value = st.radius; $('#pl-brief').value = st.brief; pressGroup($('#pl-mode'), $(`#pl-mode [data-m="${st.mode}"]`)); };
  const draw = () => {
    st.touched = touched; store.set('pl', st);
    const b = PL_BRIEFS[st.brief], tk = plTokens(st);
    $('#pl-brief-name').textContent = '“' + b[0] + '”'; $('#pl-brief-hint').textContent = b[3];
    $('#pl-tint-o').textContent = st.tint + ' %'; $('#pl-radius-o').textContent = st.radius + ' px';
    const t = tk[st.mode];
    $('#pl-ui').innerHTML = uiMock({ ...t, name: b[0], title: b[4], copy: b[5] }, st.radius);
    $('#pl-roles').innerHTML = [['Background', t.bg], ['Card', t.surface], ['Text', t.text], ['Secondary text', t.muted], ['Primary', t.primary], ['Accent', t.accent]].map(([n, c]) => swatch(c, n)).join('');
    let allOk = true;
    $('#pl-checks').innerHTML = ['light', 'dark'].map((m) => {
      const cs = plChecks(tk[m]);
      return `<li class="fg-checks-h">${m === 'light' ? 'Light' : 'Dark'}</li>` + cs.map((c) => { const ok = c.r >= c.min; if (!ok) allOk = false; return `<li class="${ok ? 'ok' : 'bad'}"><span aria-hidden="true">${ok ? '✓' : '✕'}</span><span>${c.n}<small>at least ${fmt(c.min, 1)} : 1 · ${ok ? 'passed' : 'failed'}</small></span><b>${ratioText(c.r)}</b></li>`; }).join('');
    }).join('') + `<li class="fg-checks-note small muted">In dark mode, primary and accent colour are lightened automatically until they have enough contrast.</li>`;
    if (allOk && touched) markDone('ue-palette');
    const v = (o) => `  --color-bg: ${o.bg};\n  --color-surface: ${o.surface};\n  --color-text: ${o.text};\n  --color-text-muted: ${o.muted};\n  --color-line: ${o.line};\n  --color-primary: ${o.primary};\n  --color-on-primary: ${o.onPrimary};\n  --color-accent: ${o.accent};\n  --color-on-accent: ${o.onAccent};\n  --color-success: ${o.success};\n  --color-error: ${o.error};\n  --radius: ${st.radius}px;`;
    $('#pl-css').value = `/* Palette “${b[0]}” */\n:root {\n${v(tk.light)}\n}\n[data-theme="dark"] {\n${v(tk.dark)}\n}`;
  };
  const link = (picker, text, key) => {
    picker.addEventListener('input', () => { st[key] = picker.value.toUpperCase(); text.value = st[key]; touched = true; draw(); });
    text.addEventListener('input', () => { const rgb = C.hex2rgb(text.value); if (rgb && text.value.replace('#', '').length === 6) { st[key] = C.rgb2hex(...rgb); picker.value = st[key].toLowerCase(); text.removeAttribute('aria-invalid'); touched = true; draw(); } else text.setAttribute('aria-invalid', 'true'); });
  };
  link(P, Pt, 'primary'); link(A, At, 'accent');
  T.addEventListener('input', () => { st.tint = +T.value; touched = true; draw(); });
  R.addEventListener('input', () => { st.radius = +R.value; touched = true; draw(); });
  $('#pl-mode').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; st.mode = b.dataset.m; pressGroup($('#pl-mode'), b); draw(); });
  $('#pl-brief').addEventListener('change', (e) => { Object.assign(st, def(+e.target.value), { mode: st.mode }); touched = false; sync(); draw(); });
  $('#pl-reset').addEventListener('click', () => { Object.assign(st, def(st.brief)); touched = false; sync(); draw(); });
  $('#pl-harm').addEventListener('click', () => { const [h, s, l] = C.hex2hsl(st.primary); st.accent = C.hsl2hex(h + 180, s, l); touched = true; sync(); draw(); });
  $('#pl-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#pl-css').value); toast('CSS copied'); } catch (e) { $('#pl-css').select(); toast('Please copy with Ctrl/Cmd + C'); } });
  sync(); draw();
}

/* ================================================================
   Quiz
   ================================================================ */
const QUIZ = [
  ['Which range of wavelengths is visible to humans?', ['approx. 100–300 nm', 'approx. 380–780 nm', 'approx. 800–1,200 nm', 'approx. 1–10 mm'], 1, 'Below it lies ultraviolet, above it infrared.'],
  ['Which cells of the retina enable colour vision in daylight?', ['Rods', 'Cones', 'Ganglion cells', 'Corneal cells'], 1, 'There are three types of cone (S, M, L). Rods are responsible for vision at dusk.'],
  ['What does additive mixing of red and green give?', ['Brown', 'Yellow', 'Cyan', 'Grey'], 1, 'Light plus light gets brighter. Red and green make yellow additively.'],
  ['Why is black (K) added in four-colour printing?', ['Because cyan, magenta and yellow together only give a muddy dark brown', 'Because black is cheaper than white', 'Because screens cannot display black', 'So that the paper does not show through'], 0, 'Real printing inks are not ideal. Black provides depth and sharp text, and saves ink.'],
  ['What does the HEX value #00FF00 mean?', ['Pure blue', 'Pure green', 'Medium grey', 'Black'], 1, 'Red 00, green FF, blue 00: only the green channel is fully lit.'],
  ['What does H stand for in HSL?', ['Brightness', 'Hue as an angle on the colour wheel', 'Hardness', 'Height in the colour space'], 1, 'Hue: 0° red, 120° green, 240° blue.'],
  ['What is a gamut?', ['A Pantone colour fan', 'The range of colours a device or process can display', 'A colour vision deficiency', 'A contrast ratio'], 1, 'Monitors usually have a larger gamut than offset printing.'],
  ['What does metamerism mean?', ['Two samples look the same under one type of light and different under another', 'Colours get lighter in print', 'Complementary colours flicker', 'A colour looks different on a large area'], 0, 'That is why prints are judged under standard light.'],
  ['What are the primary colours in Itten’s colour wheel?', ['Red, green, blue', 'Cyan, magenta, yellow', 'Yellow, red, blue', 'Orange, violet, green'], 2, 'From yellow, red and blue, Itten mixes the secondary and tertiary colours.'],
  ['A grey looks greenish on a red background. Which contrast is this?', ['Contrast of extension', 'Simultaneous contrast', 'Contrast of saturation', 'Cold-warm contrast'], 1, 'The eye produces the opposite colour to the surroundings and tints the grey with it.'],
  ['Why does a balance of yellow and violet need more violet than yellow?', ['Violet is more expensive', 'Yellow has a much higher luminosity', 'Violet is complementary to green', 'Because of the light-dark contrast in print'], 1, 'Contrast of extension: Goethe’s light values of yellow 9 and violet 3 give an area ratio of about 1 : 3.'],
  ['Which harmony uses three hues 120° apart?', ['Analogous', 'Complementary', 'Triad', 'Monochrome'], 2, 'The triad forms an equilateral triangle on the colour wheel.'],
  ['How does the 60-30-10 rule distribute colours?', ['60 % accent, 30 % text, 10 % area', '60 % base colour, 30 % secondary colour, 10 % accent', '60 % red, 30 % green, 10 % blue', '33 % each for three colours'], 1, 'A calm base colour dominates, the accent stays sparing and therefore effective.'],
  ['Which contrast ratio does WCAG AA require at least for normal body text?', ['2 : 1', '3 : 1', '4.5 : 1', '7 : 1'], 2, '3 : 1 applies to large text and controls, 7 : 1 is level AAA.'],
  ['A form marks errors only with a red border. What is the problem?', ['Red is too aggressive', 'Information is conveyed by colour alone (WCAG 1.4.1)', 'Red is not allowed in dark mode', 'There is no problem'], 1, 'People with red-green deficiency do not recognise the error. A symbol and text complement the colour.']
];
function initQuiz() {
  const root = $('#quiz');
  let i = 0, score = 0, answers = [];
  const render = (focus) => {
    if (i >= QUIZ.length) {
      const pct = Math.round((score / QUIZ.length) * 100), best = store.get('quiz-best', 0);
      if (score > best) store.set('quiz-best', score);
      root.innerHTML = `<div class="quiz-result"><div class="label">Your result</div><div class="big" tabindex="-1" id="quiz-res">${score}<small> / ${QUIZ.length}</small></div><p style="margin:12px auto;max-width:46ch">${pct >= 80 ? 'Very good. You have mastered the basics of colour design.' : pct >= 50 ? 'A solid basis. Take another look at the explanations for the wrong answers.' : 'Read chapters 02 to 10 again and then try once more.'}</p><div class="dots" style="justify-content:center" aria-hidden="true">${answers.map((r) => `<span class="${r ? 'ok' : 'bad'}"></span>`).join('')}</div><p class="small muted">Best result so far: ${Math.max(best, score)} / ${QUIZ.length}</p><button class="btn btn-dark" type="button" id="quiz-restart">Repeat quiz</button></div>`;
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
  ['1704', 'Opticks', 'Isaac Newton', 'London: Smith and Walford', 'Newton’s experiments with the prism and the arrangement of the spectral colours in a circle.'],
  ['1810', 'Zur Farbenlehre (Theory of Colours)', 'Johann Wolfgang von Goethe', 'Tübingen: Cotta', 'Colour as a perceptual experience, with the chapter on the “sensory-moral effect” of colours.'],
  ['1810', 'Die Farben-Kugel (The Colour Sphere)', 'Philipp Otto Runge', 'Hamburg: Perthes', 'The first three-dimensional colour system.'],
  ['1905', 'A Color Notation', 'Albert H. Munsell', 'Boston: Ellis', 'Basis of the Munsell system with hue, value and chroma.'],
  ['1961', 'Kunst der Farbe (The Art of Color)', 'Johannes Itten', 'Ravensburg: Otto Maier', 'The twelve-part colour wheel and the seven colour contrasts. Also available as an abridged student edition (The Elements of Color).'],
  ['1963', 'Interaction of Color', 'Josef Albers', 'New Haven: Yale University Press', 'Exercises showing how strongly colours depend on each other. Still a standard of design education today.'],
  ['1978', 'Das Grundgesetz der Farbenlehre', 'Harald Küppers', 'Cologne: DuMont', 'Colour theory that links additive and subtractive mixing in one system (in German).'],
  ['1989', 'Wie Farben wirken (Psychology of Colour)', 'Eva Heller', 'Reinbek: Rowohlt', 'Colour psychology, colour symbolism and creative colour design based on a survey.'],
  ['2009', 'A Physiologically-based Model for Simulation of Color Vision Deficiency', 'Gustavo M. Machado, Manuel M. Oliveira, Leandro A. F. Fernandes', 'IEEE Transactions on Visualization and Computer Graphics 15 (6)', 'Basis of the simulation in exercise 5.'],
  ['2016', 'The Secret Lives of Colour', 'Kassia St Clair', 'London: John Murray', 'Cultural history of 75 colours and pigments, entertaining and well researched.'],
  ['Spec', 'Web Content Accessibility Guidelines (WCAG) 2.2', 'W3C', 'w3.org/TR/WCAG22 · 2023', 'Contrast requirements 1.4.3, 1.4.11 and criterion 1.4.1 “Use of Color”.'],
  ['Spec', 'CIE 015 Colorimetry', 'Commission Internationale de l’Éclairage', 'current edition', 'CIE 1931 standard colorimetric system, CIELAB colour space and colour difference formulas.']
];
function initLit() {
  $('#lit').innerHTML = LIT.map(([y, t, by, pub, d]) => `<div class="lit-item"><span class="yr">${y}</span><div><h3>${esc(t)}</h3><div class="by">${esc(by)} · ${esc(pub)}</div><p>${esc(d)}</p></div></div>`).join('');
}

/* ================================================================
   Index of terms
   ================================================================ */
const GL = [
  ['Absorption', 'Light', 'A surface swallowing light. What is absorbed, we do not see.', 'wahrnehmung'],
  ['Achromatopsia', 'Accessibility', 'Complete colour blindness, only differences in lightness are perceived. Very rare.', 'barrierefreiheit'],
  ['Additive colour mixing', 'Mixing', 'Mixing of light colours. Each additional colour makes it lighter; red, green and blue make white.', 'mischung'],
  ['Analogous harmony', 'Harmony', 'Colour scheme of hues that are neighbours on the colour wheel.', 'harmonien'],
  ['Chroma', 'Models', 'Strength of colourfulness compared with a grey of the same lightness.', 'modelle'],
  ['CIELAB', 'Models', 'Perceptually uniform colour space of the CIE (1976) with L* (lightness), a* (green–red) and b* (blue–yellow).', 'modelle'],
  ['CMYK', 'Models', 'Colour model of four-colour printing with cyan, magenta, yellow and black (key).', 'modelle'],
  ['Dark mode', 'Interface', 'Dark display variant of an interface with its own matched colour values.', 'interface'],
  ['Delta E (ΔE)', 'Models', 'Measure of the perceived difference between two colours in Lab space. Visible to trained eyes from about 2.', 'ue-mischer'],
  ['Design token', 'Interface', 'Named variable for a design decision, e.g. --color-primary.', 'interface'],
  ['Deuteranopia', 'Accessibility', 'Absence of the green-sensitive M cones. Together with the weaker form, deuteranomaly, the most common red-green deficiency.', 'barrierefreiheit'],
  ['Display P3', 'Models', 'Colour space with a larger gamut than sRGB, common on modern displays.', 'modelle'],
  ['Contrast of hue', 'Contrasts', 'Contrast of pure, undimmed colours, strongest with yellow, red and blue.', 'kontraste'],
  ['Colour constancy', 'Light', 'The ability of the visual system to perceive object colours as the same despite changing lighting.', 'wahrnehmung'],
  ['Colour wheel', 'Systems', 'Circular arrangement of hues. Twelve-part in Itten’s version, made of primary, secondary and tertiary colours.', 'ordnungen'],
  ['Colour management', 'Models', 'Converting colours between devices and processes using ICC profiles.', 'modelle'],
  ['Hue', 'Models', 'The quality that makes a colour appear red, yellow, blue etc. Given as an angle in HSL.', 'modelle'],
  ['Gamut', 'Models', 'Range of colours a device or process can display.', 'modelle'],
  ['Opponent process theory', 'Light', 'Ewald Hering’s theory: the visual system processes signals in opposing pairs red–green, yellow–blue, light–dark.', 'wahrnehmung'],
  ['Primary colour', 'Systems', 'Colour from which others are mixed. Additive red, green, blue; subtractive cyan, magenta, yellow; in Itten’s system yellow, red, blue.', 'ordnungen'],
  ['Light-dark contrast', 'Contrasts', 'Contrast between light and dark colours. The most important contrast for legibility.', 'kontraste'],
  ['HEX', 'Models', 'Hexadecimal notation of RGB values, e.g. #FF8000.', 'modelle'],
  ['HSL', 'Models', 'Colour model of hue, saturation and lightness.', 'modelle'],
  ['HKS', 'Systems', 'German spot colour system for printing.', 'ordnungen'],
  ['ICC profile', 'Models', 'File that describes the colour space of a device or printing process.', 'modelle'],
  ['Cold-warm contrast', 'Contrasts', 'Contrast between warm (red-orange) and cold (blue-green) colours, creates spatial depth.', 'kontraste'],
  ['Complementary colour', 'Harmony', 'Colour opposite on the colour wheel. Complementary colours intensify each other.', 'harmonien'],
  ['Complementary contrast', 'Contrasts', 'Contrast between two complementary colours, e.g. blue and orange.', 'kontraste'],
  ['Contrast ratio', 'Accessibility', 'Ratio of the relative luminances of two colours according to WCAG, from 1 : 1 to 21 : 1.', 'barrierefreiheit'],
  ['Metamerism', 'Light', 'Two colours look the same under one type of light and different under another.', 'wahrnehmung'],
  ['Monochrome', 'Harmony', 'Colour scheme of a single hue in different lightnesses and saturations.', 'harmonien'],
  ['NCS', 'Systems', 'Natural Color System: describes colours by blackness, chromaticness and hue.', 'ordnungen'],
  ['Afterimage', 'Light', 'After looking at a colour for a long time, its opposite colour briefly appears.', 'wahrnehmung'],
  ['OKLCH', 'Models', 'Perceptually uniform colour space in CSS with lightness, chroma and hue.', 'modelle'],
  ['Pantone', 'Systems', 'Widely used system of numbered spot colours.', 'ordnungen'],
  ['Protanopia', 'Accessibility', 'Absence of the red-sensitive L cones. Red looks darker, red and green are confused.', 'barrierefreiheit'],
  ['Contrast of saturation', 'Contrasts', 'Contrast between saturated and dimmed colours.', 'kontraste'],
  ['Contrast of extension', 'Contrasts', 'Contrast through areas of colour of different sizes.', 'kontraste'],
  ['RAL', 'Systems', 'German register of standardised colour shades for industry and architecture.', 'ordnungen'],
  ['Reflection', 'Light', 'A surface sending light back. The reflected light determines the surface colour.', 'wahrnehmung'],
  ['RGB', 'Models', 'Colour model for screens of red, green and blue with values from 0 to 255.', 'modelle'],
  ['Saturation', 'Models', 'Purity of a colour between grey (0 %) and full colourfulness (100 %).', 'modelle'],
  ['Secondary colour', 'Systems', 'Mixture of two primary colours; in Itten’s system orange, violet and green.', 'ordnungen'],
  ['Simultaneous contrast', 'Contrasts', 'For a colour, the eye simultaneously produces its opposite colour and tints neighbouring areas with it.', 'kontraste'],
  ['Spectrum', 'Light', 'The totality of wavelengths. About 380 to 780 nm are visible.', 'wahrnehmung'],
  ['sRGB', 'Models', 'Standard colour space of the web (1996).', 'modelle'],
  ['Rods', 'Light', 'Light-sensitive cells for seeing in low light, without distinguishing colours.', 'wahrnehmung'],
  ['Subtractive colour mixing', 'Mixing', 'Mixing of surface colours. Each additional colour takes light away and makes it darker.', 'mischung'],
  ['Tertiary colour', 'Systems', 'Mixture of a primary and a neighbouring secondary colour, e.g. yellow-orange.', 'ordnungen'],
  ['Triad', 'Harmony', 'Colour scheme of three hues 120° apart.', 'harmonien'],
  ['Tritanopia', 'Accessibility', 'Absence of the blue-sensitive S cones; blue and yellow are confused.', 'barrierefreiheit'],
  ['WCAG', 'Accessibility', 'Web Content Accessibility Guidelines of the W3C, currently version 2.2.', 'barrierefreiheit'],
  ['Cones', 'Light', 'Light-sensitive cells for colour vision in daylight, in three types (S, M, L).', 'wahrnehmung'],
  ['60-30-10 rule', 'Interface', 'Rule of thumb for colour distribution: 60 % base colour, 30 % secondary colour, 10 % accent.', 'interface']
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
  initWahrnehmung();
  initMischung();
  initModelle();
  initOrdnungen();
  initKontraste();
  initHarmonien();
  initWirkung();
  initInterface();
  initBarrierefreiheit();
  initMischer();
  initCodes();
  initUeKontraste();
  initHarmonie();
  initCheck();
  initPalette();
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
