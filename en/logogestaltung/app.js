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
let uid = 0;
const MEDIA = '../../logogestaltung/media/';
const nid = () => 'u' + (++uid);

const store = {
  get(k, d) { try { const v = localStorage.getItem('lg2:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('lg2:' + k, JSON.stringify(v)); } catch (e) { /* storage not available */ } }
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
  grundlagen: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  geschichte: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  logoarten: 'M4 4h7v7H4zM17.5 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM7.5 14 11 20H4zM14 14h7v7h-7z',
  piktogramme: 'M12 2.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM7 9.5h10M12 9.5v5M12 14.5l-3 6.5M12 14.5l3 6.5',
  gestaltung: 'M12 3l7 12-7 6-7-6zM12 3v8M12 11a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  prozess: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6',
  anwendung: 'M12 3 3 7.5l9 4.5 9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5',
  'ue-abstraktion': 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M14 4v4M8 10v4M16 16v4',
  'ue-deuten': 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  'ue-baukasten': 'M4 4h16v16H4zM4 12h16M12 4v16',
  'ue-logoarten': 'M4 5h6v6H4zM14 13h6v6h-6zM10 8h4a2 2 0 0 1 2 2v3M14 16h-4a2 2 0 0 1-2-2v-3',
  'ue-labor': 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9',
  'ue-check': 'M12 3l8.5 6.2-3.2 10H6.7L3.5 9.2zM12 8l4 3-1.5 4.5h-5L8 11z',
  quiz: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  literatur: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  animation: 'M5 12a7 7 0 0 1 12-5M19 12a7 7 0 0 1-12 5M17 3v4h-4M7 21v-4h4',
  ki: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4'
};

const PAGES = [
  { id: 'home', t: 'Overview' },
  { id: 'einleitung', t: 'Introduction', sub: 'Why design signs', group: 'Theory & Basics' },
  { id: 'grundlagen', t: 'Basics', sub: 'Sign, logo, brand' },
  { id: 'geschichte', t: 'History', sub: 'From stonemason to favicon' },
  { id: 'logoarten', t: 'Types of Logo', sub: 'Six types' },
  { id: 'piktogramme', t: 'Pictograms', sub: 'Grids and systems' },
  { id: 'gestaltung', t: 'Design Principles', sub: 'Shape, colour, type' },
  { id: 'prozess', t: 'Design Process', sub: 'From briefing to final artwork', group: 'Practice & Process' },
  { id: 'anwendung', t: 'Application', sub: 'Responsive and style guide' },
  { id: 'animation', t: 'Animated Logos', sub: 'Motion and icons' },
  { id: 'ki', t: 'AI and Logos', sub: 'Opportunities, limits, approach' },
  { id: 'ue-abstraktion', t: 'Abstraction', sub: 'From image to sign', group: 'Exercises · Pictogram', ex: 1 },
  { id: 'ue-deuten', t: 'Interpreting Pictograms', sub: 'Icon, index, symbol', ex: 2 },
  { id: 'ue-baukasten', t: 'Pictogram Builder', sub: 'Constructing on the grid', ex: 3 },
  { id: 'ue-logoarten', t: 'Classifying Logos', sub: 'Recognising types', group: 'Exercises · Logo', ex: 4 },
  { id: 'ue-labor', t: 'Logo Lab', sub: 'Design and test', ex: 5 },
  { id: 'ue-check', t: 'Logo Check', sub: 'Rating criteria', ex: 6 },
  { id: 'quiz', t: 'Quiz', sub: '14 questions', group: 'Knowledge' },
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
    html += `<a href="#${p.id}" data-nav="${p.id}">${icon(p.id)}<span>${esc(p.t)}</span>${p.ex ? '<span class="done-dot" hidden><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span>' : ''}</a>`;
  }
  $('#nav').innerHTML = html;
}

/* Tile graphics for the start page: each picks up the chapter topic */
// Own tile images that appear nowhere else on the page
const TILE_PHOTOS = Object.fromEntries(PAGES.filter((p) => p.id !== 'home').map((p) => [p.id, `${MEDIA}tile-${p.id}.webp`]));
function tileArt(id) {
  if (TILE_PHOTOS[id]) return `<img class="bg" src="${TILE_PHOTOS[id]}" alt="" loading="lazy">`;
  let bg = '#d5cdc2', a = '#bdb3a6', b = '#ece6de', c = '#a59b8e';
  const ex = id.startsWith('ue-');
  if (ex) { bg = '#1d1b1a'; a = '#ff4f0f'; b = '#3a3532'; c = '#6b625b'; }
  if (['quiz', 'literatur', 'glossar'].includes(id)) { bg = '#e3ded8'; a = '#cbc3b9'; b = '#f4f1ed'; c = '#b2a99d'; }
  let s = '';
  switch (id) {
    case 'einleitung': s = `<circle cx="270" cy="120" r="112" fill="${a}"/><rect x="70" y="50" width="150" height="150" fill="${b}"/><path d="M70 200 220 50" stroke="${c}" stroke-width="3"/>`; break;
    case 'grundlagen': s = `<path d="M50 190 110 120 170 190V250H50z" fill="${b}"/><ellipse cx="225" cy="200" rx="18" ry="30" fill="${a}"/><ellipse cx="260" cy="150" rx="18" ry="30" fill="${a}"/><circle cx="340" cy="120" r="44" fill="none" stroke="${c}" stroke-width="12"/>`; break;
    case 'geschichte': s = `<g fill="none" stroke="${a}" stroke-width="10">${[30, 60, 90, 120, 150].map((r) => `<circle cx="300" cy="80" r="${r}"/>`).join('')}</g><path d="M40 220h120M100 160v120" stroke="${b}" stroke-width="16"/>`; break;
    case 'logoarten': s = [[60, 50], [170, 50], [280, 50], [60, 160], [170, 160], [280, 160]].map(([x, y], i) => i % 3 === 0 ? `<rect x="${x}" y="${y}" width="80" height="80" fill="${i ? a : b}"/>` : i % 3 === 1 ? `<circle cx="${x + 40}" cy="${y + 40}" r="40" fill="${i > 2 ? b : c}"/>` : `<path d="M${x} ${y + 80} ${x + 40} ${y} ${x + 80} ${y + 80}z" fill="${a}"/>`).join(''); break;
    case 'piktogramme': s = `<g stroke="${b}" stroke-width="1">${Array.from({ length: 21 }, (_, i) => `<path d="M${i * 20} 0v300M0 ${i * 20}h400"/>`).join('')}</g><circle cx="200" cy="80" r="30" fill="${c}"/><rect x="170" y="125" width="60" height="110" rx="30" fill="${c}"/>`; break;
    case 'gestaltung': s = `<g fill="none" stroke="${a}" stroke-width="8"><path d="M330 260A230 230 0 0 1 100 30"/><path d="M330 120A142 142 0 0 0 188 262"/><rect x="100" y="30" width="230" height="230"/></g><circle cx="250" cy="190" r="50" fill="${b}"/>`; break;
    case 'prozess': s = `<path d="M30 230c60-120 90 40 150-60s70-120 190-110" fill="none" stroke="${b}" stroke-width="10" stroke-linecap="round"/><path d="M60 80c40 20 80-30 120 0s60 30 90 0" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round"/><circle cx="370" cy="60" r="16" fill="${c}"/>`; break;
    case 'anwendung': s = `<rect x="40" y="40" width="200" height="200" rx="12" fill="${b}"/><rect x="260" y="100" width="100" height="100" rx="10" fill="${a}"/><rect x="300" y="226" width="44" height="44" rx="8" fill="${c}"/>`; break;
    case 'ki': s = `<path d="M260 40l22 58 58 22-58 22-22 58-22-58-58-22 58-22z" fill="${a}"/><path d="M110 170l10 26 26 10-26 10-10 26-10-26-26-10 26-10z" fill="${b}"/>`; break;
    case 'animation': s = [0, 1, 2, 3, 4].map((i) => `<circle cx="${90 + i * 55}" cy="${180 - i * 22}" r="${26 + i * 4}" fill="${i === 4 ? '#ff4f0f' : a}" opacity="${.35 + i * .15}"/>`).join(''); break;
    case 'ue-abstraktion': s = [0, 1, 2, 3].map((i) => `<circle cx="${80 + i * 80}" cy="120" r="${44 - i * 8}" fill="${i === 3 ? a : b}"/>`).join(''); break;
    case 'ue-deuten': s = `<circle cx="250" cy="110" r="70" fill="${b}"/><circle cx="250" cy="110" r="30" fill="${a}"/><path d="M60 200h80M60 230h50" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`; break;
    case 'ue-baukasten': s = `<g stroke="${b}" stroke-width="1">${Array.from({ length: 21 }, (_, i) => `<path d="M${i * 20} 0v300M0 ${i * 20}h400"/>`).join('')}</g><rect x="160" y="60" width="140" height="100" fill="${a}"/><circle cx="300" cy="110" r="40" fill="${c}"/>`; break;
    case 'ue-logoarten': s = `<rect x="200" y="40" width="80" height="80" fill="${b}"/><rect x="300" y="40" width="80" height="80" fill="${a}"/><rect x="200" y="140" width="80" height="80" fill="${b}"/><rect x="300" y="140" width="80" height="80" fill="${b}"/>`; break;
    case 'ue-labor': s = `<circle cx="300" cy="100" r="60" fill="none" stroke="${a}" stroke-width="16"/><path d="M300 40a60 60 0 0 1 0 120z" fill="${a}"/><rect x="190" y="200" width="190" height="16" fill="${b}"/>`; break;
    case 'ue-check': s = `<path d="M290 30l80 58-30 94H240l-30-94z" fill="none" stroke="${b}" stroke-width="3"/><path d="M290 60l60 40-40 70h-50l-20-60z" fill="${a}" opacity=".85"/>`; break;
    case 'quiz': s = `<circle cx="300" cy="110" r="80" fill="${b}"/><text x="300" y="150" text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-weight="700" font-size="120" fill="${c}">?</text>`; break;
    case 'literatur': s = [0, 1, 2, 3, 4].map((i) => `<rect x="${200 + i * 34}" y="${40 + (i % 2) * 20}" width="28" height="${200 - (i % 2) * 20}" fill="${i === 2 ? c : a}"/>`).join(''); break;
    case 'glossar': s = `<text x="380" y="190" text-anchor="end" font-family="Archivo, sans-serif" font-weight="900" font-size="150" fill="${a}" style="font-stretch:125%">Az</text>`; break;
  }
  return `<svg class="bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${bg}"/>${s}</svg>`;
}

function renderTiles() {
  const mk = (p, num) => `<a class="ptile" href="#${p.id}" data-tile="${p.id}"><div class="art">${tileArt(p.id)}${p.ex ? '<span class="tag-ex">Exercise</span><span class="tag-done" hidden>Done</span>' : ''}<span class="chip-num" aria-hidden="true">${num}</span></div><div class="tile-body"><h3>${esc(p.t)}</h3><p>${esc(p.sub)}</p><span class="go">${p.ex ? 'Start exercise' : 'Open chapter'}</span></div></a>`;
  const theory = PAGES.slice(1, 11);
  $('#tiles-theory').innerHTML = theory.map((p, i) => mk(p, String(i + 1).padStart(2, '0'))).join('');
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
function show(id, scroll = true) {
  if (!pageById(id)) return false;
  for (const p of $$('.page')) p.classList.toggle('active', p.dataset.page === id);
  for (const a of $$('[data-nav]')) {
    if (a.dataset.nav === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  $('#app').classList.remove('nav-open');
  $('#menu-btn').setAttribute('aria-expanded', 'false');
  if (scroll) window.scrollTo(0, 0);
  if (pageHooks[id]) pageHooks[id]();
  store.set('last', id);
  return true;
}
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) { show('home'); return; }
  if (!show(id) && !$('.page.active')) show('home');
}

/* ================================================================
   Progress
   ================================================================ */
let done = new Set(store.get('done', []));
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
});

/* ================================================================
   Fictional sample logos
   ================================================================ */
const ACC = '#ff4f0f';
const PAPER = 'style="fill:var(--paper)"';
const LOGOS = {
  nordlicht: { cat: 'wort', label: 'nordlicht', svg: () => `<svg viewBox="0 0 270 70" role="img" aria-label="Wordmark nordlicht"><text x="135" y="47" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="300" font-size="40" letter-spacing="5" fill="currentColor" style="font-stretch:125%">nordlicht</text></svg>` },
  kontor: { cat: 'wort', label: 'Kontor', svg: () => `<svg viewBox="0 0 200 70" role="img" aria-label="Wordmark Kontor"><text x="100" y="50" text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-weight="700" font-size="46" fill="currentColor">Kontor<tspan fill="${ACC}">.</tspan></text></svg>` },
  km: { cat: 'buchstabe', label: 'km', svg: () => `<svg viewBox="0 0 130 80" role="img" aria-label="Lettermark km"><text x="65" y="63" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="68" letter-spacing="-5" fill="currentColor" style="font-stretch:125%">km</text><rect x="22" y="68" width="86" height="6" fill="${ACC}"/></svg>` },
  vogel: { cat: 'bild', label: 'Bird', svg: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Pictorial mark bird"><g fill="currentColor"><path d="M12 76A58 58 0 0 1 70 18V76z"/><circle cx="78" cy="30" r="12"/><path d="M88 25 100 31 88 37z" fill="${ACC}"/><path d="M70 76h24L70 56z"/></g><circle cx="81" cy="27" r="2.6" ${PAPER}/></svg>` },
  fuchs: { cat: 'bild', label: 'Fox', svg: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Pictorial mark fox"><path d="M12 12 38 40h24l26-28v42L50 92 12 54z" fill="currentColor"/><circle cx="35" cy="56" r="4" ${PAPER}/><circle cx="65" cy="56" r="4" ${PAPER}/><path d="M43 74h14l-7 9z" ${PAPER}/></svg>` },
  fahrwerk: { cat: 'wortbild', label: 'fahrwerk', svg: () => fahrwerk(1) },
  lumen: { cat: 'wortbild', label: 'lumen', svg: () => `<svg viewBox="0 0 250 90" role="img" aria-label="Combination mark lumen"><circle cx="45" cy="45" r="28" fill="none" stroke="currentColor" stroke-width="7"/><path d="M45 17a28 28 0 0 1 0 56z" fill="currentColor"/><text x="90" y="58" font-family="Archivo, sans-serif" font-weight="600" font-size="38" letter-spacing="1" fill="currentColor">lumen</text></svg>` },
  altstadt: { cat: 'emblem', label: 'Old Town Brewery', svg: () => { const id = nid(); return `<svg viewBox="0 0 120 120" role="img" aria-label="Emblem Old Town Brewery"><defs><path id="${id}" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs><circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="60" cy="60" r="35" fill="currentColor"/><text font-family="Archivo, sans-serif" font-weight="700" font-size="10" letter-spacing="1.6" fill="currentColor"><textPath href="#${id}" textLength="276" lengthAdjust="spacing">OLD TOWN BREWERY · SINCE 1898 ·</textPath></text><path d="M45 78V60l15-13 15 13v18z" ${PAPER}/><rect x="56" y="66" width="8" height="12" fill="currentColor"/></svg>`; } },
  prisma: { cat: 'abstrakt', label: 'Prisma', svg: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Abstract mark Prisma"><path d="M14 82 40 18h16L30 82z" fill="currentColor"/><path d="M44 82 70 18h16L60 82z" fill="${ACC}"/></svg>` },
  orbit: { cat: 'abstrakt', label: 'Orbit', svg: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Abstract mark Orbit"><circle cx="50" cy="50" r="38" fill="currentColor"/><circle cx="60" cy="42" r="22" ${PAPER}/><circle cx="66" cy="37" r="9" fill="${ACC}"/></svg>` }
};

/* Fahrwerk in four responsive levels: 0 = XL … 3 = S */
function fahrwerk(step) {
  const wheel = (cx, cy, r, spokes, sw) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ACC}" stroke-width="${sw}"/><circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="${ACC}"/>` +
    Array.from({ length: spokes }, (_, i) => { const a = (i / spokes) * Math.PI * 2 - Math.PI / 2; return `<path d="M${cx} ${cy}L${(cx + Math.cos(a) * r * .8).toFixed(1)} ${(cy + Math.sin(a) * r * .8).toFixed(1)}" stroke="${ACC}" stroke-width="${sw * .45}"/>`; }).join('');
  const word = (x, y, s) => `<text x="${x}" y="${y}" font-family="Archivo, sans-serif" font-weight="800" font-size="${s}" letter-spacing="-.5" fill="currentColor">fahrwerk</text>`;
  if (step === 0) return `<svg viewBox="0 0 290 100" role="img" aria-label="Fahrwerk, full version with claim">${wheel(40, 44, 28, 6, 7)}${word(84, 54, 38)}<text x="86" y="78" font-family="Archivo, sans-serif" font-weight="500" font-size="10" letter-spacing="1.5" fill="currentColor" opacity=".7">BICYCLES · WORKSHOP · SINCE 1987</text></svg>`;
  if (step === 1) return `<svg viewBox="0 0 280 80" role="img" aria-label="Combination mark fahrwerk">${wheel(40, 40, 28, 6, 7)}${word(84, 53, 38)}</svg>`;
  if (step === 2) return `<svg viewBox="0 0 160 80" role="img" aria-label="Fahrwerk, compact version">${wheel(40, 40, 28, 5, 8)}<text x="82" y="54" font-family="Archivo, sans-serif" font-weight="800" font-size="40" fill="currentColor">fw</text></svg>`;
  return `<svg viewBox="0 0 80 80" role="img" aria-label="Fahrwerk, pictorial mark">${wheel(40, 40, 30, 3, 11)}</svg>`;
}

function fillLogoSlots() {
  for (const el of $$('[data-logo]')) el.innerHTML = LOGOS[el.dataset.logo].svg();
}

/* ================================================================
   Chapter demos
   ================================================================ */
function initDemos() {
  // Isotype
  const person = `<svg viewBox="0 0 12 24" width="12" height="24" aria-hidden="true"><circle cx="6" cy="3.2" r="3" fill="currentColor"/><rect x="2" y="7.5" width="8" height="9" rx="2" fill="currentColor"/><rect x="2.6" y="15" width="2.8" height="9" fill="currentColor"/><rect x="6.6" y="15" width="2.8" height="9" fill="currentColor"/></svg>`;
  const rows = [['Public transport', 14, 'var(--ink)'], ['Bicycle', 9, 'var(--accent)'], ['On foot', 4, 'var(--ink)'], ['Car', 3, 'var(--muted)']];
  $('#isotype-demo').innerHTML = rows.map(([l, n, c]) => `<div style="display:grid;grid-template-columns:96px 1fr auto;gap:12px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)"><span class="small" style="font-weight:600">${l}</span><span style="display:flex;flex-wrap:wrap;gap:5px;color:${c}">${person.repeat(n)}</span><span class="mono small muted">${n * 10}</span></div>`).join('');

  // Keyline grid
  let g = '';
  for (let i = 0; i <= 48; i++) {
    const cls = i % 4 === 0 ? 'stroke="var(--faint)" stroke-width=".12"' : 'stroke="var(--line)" stroke-width=".06"';
    g += `<path d="M${i} 0V48M0 ${i}H48" ${cls}/>`;
  }
  $('#keyline-grid').innerHTML = g;

  // Optical compensation
  const oc = $('#oc-svg');
  const drawOc = (opt) => {
    const o = opt ? 2 : 0;
    oc.innerHTML = `<path class="base" d="M0 100H300M0 20H300"/>
      <rect class="f" x="15" y="20" width="80" height="80"/>
      <circle class="f" cx="150" cy="60" r="${40 + o}"/>
      <path class="f" d="M250 ${20 - o * 2.2}L${292 + o * .6} ${100 + o * .6}H${208 - o * .6}z"/>`;
    $('#oc-text').textContent = opt
      ? 'Circle and triangle now extend beyond the lines, the triangle more because of its point. Now the three shapes look the same size.'
      : 'All three shapes are exactly 80 units high. Circle and triangle still look smaller than the square.';
  };
  drawOc(false);
  for (const b of $$('[data-oc]')) b.addEventListener('click', () => {
    for (const x of $$('[data-oc]')) x.setAttribute('aria-pressed', String(x === b));
    drawOc(b.dataset.oc === 'opt');
  });

  // Responsive logo
  const respTexts = [
    'XL · Complete logo with claim. For posters, vehicle lettering and large website headers.',
    'L · Standard version without claim. For letterhead, website and presentations.',
    'M · Compact version with abbreviation. For mobile headers and social media profiles.',
    'S · Only the pictorial mark, with fewer spokes and a thicker stroke. For favicon and app icon from 16 px.'
  ];
  const respHeights = ['120px', '84px', '72px', '64px'];
  const drawResp = (s) => {
    $('#resp-view').innerHTML = fahrwerk(s);
    const svg = $('#resp-view svg'); svg.style.height = respHeights[s]; svg.style.maxWidth = '90%';
    $('#resp-text').textContent = respTexts[s];
  };
  drawResp(0);
  for (const b of $$('#resp-toggle button')) b.addEventListener('click', () => {
    for (const x of $$('#resp-toggle button')) x.setAttribute('aria-pressed', String(x === b));
    drawResp(+b.dataset.step);
  });

  // Application mistakes
  const lumen = LOGOS.lumen.svg();
  const donts = [
    ['ok', 'Original', '', ''],
    ['x', 'Distorted', 'transform:scaleX(1.5)', ''],
    ['x', 'Colour changed', 'color:#d0399a', ''],
    ['x', 'Effects added', 'filter:drop-shadow(3px 4px 2px rgba(0,0,0,.45)) blur(.3px);color:#888', ''],
    ['x', 'Rotated', 'transform:rotate(-14deg)', ''],
    ['x', 'Busy background', 'color:#161412', 'background:repeating-linear-gradient(45deg,#c9c2b8 0 8px,#ece7e0 8px 16px)'],
    ['x', 'Too little contrast', 'color:#ddd8d2', 'background:#f4f1ed'],
    ['x', 'Clear space violated', '', '', true]
  ];
  $('#dont-grid').innerHTML = donts.map(([k, t, st, bg, crowd]) => `<div class="dont"><div class="pic" style="${bg}"><span style="display:contents;color:var(--ink)"><span style="display:block;${st}">${lumen.replace('<svg', '<svg style="height:44px;display:block"')}</span></span>${crowd ? '<span style="position:absolute;inset:auto 6px 10px auto;font:700 10px/1 var(--f-body);background:var(--accent);color:#fff;padding:5px 6px;border-radius:4px">NOW -30 %</span><span style="position:absolute;left:8px;top:8px;width:30px;height:30px;border-radius:50%;background:var(--ink)"></span>' : ''}</div><div class="cap"><span class="x${k === 'ok' ? ' ok' : ''}">${k === 'ok' ? '✓' : '✕'}</span><span>${t}</span></div></div>`).join('');
}

/* ================================================================
   Exercise 1 · Abstraction
   ================================================================ */
const CUP = [
  { t: 'Image', d: 'Perspective, shadow, material and many details. Unambiguous, but illegible at small sizes and tied to this one cup shape.',
    svg: `<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><ellipse cx="48" cy="80" rx="40" ry="9"/><ellipse cx="48" cy="79" rx="24" ry="5"/><path d="M24 42c0 28 8 36 24 36s24-8 24-36"/><ellipse cx="48" cy="42" rx="24" ry="6"/><ellipse cx="48" cy="43" rx="20" ry="4.2" fill="currentColor" fill-opacity=".35"/><path d="M71 50c13-2 15 12 3 16M71 55c8-1 9 5 2 7"/><path d="M30 52c1 12 6 20 14 23M34 50c1 10 4 17 8 21M38 49c0 9 2 14 5 18" stroke-width=".9"/><path d="M38 34c-4-6 4-10 0-18M48 32c-4-6 4-10 0-20M58 34c-4-6 4-10 0-17" stroke-width="1.2"/><path d="M12 82c8 5 18 7 30 7" stroke-width=".9"/><path d="M58 76l22-12 6 2-24 13z" stroke-width="1.1"/></g>` },
  { t: 'Illustration', d: 'Areas instead of lines, the perspective remains. Hatching, spoon and reflections are dropped.',
    svg: `<g fill="currentColor"><ellipse cx="48" cy="80" rx="38" ry="8" opacity=".35"/><path d="M24 42c0 28 8 36 24 36s24-8 24-36z"/><path d="M70 49c14-3 17 14 3 18v-5c7-2 6-9-2-8z"/></g><ellipse cx="48" cy="42" rx="24" ry="6" ${PAPER} stroke="currentColor" stroke-width="2.5"/><path d="M40 33c-4-5 4-9 0-15M54 33c-4-5 4-9 0-15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>` },
  { t: 'Pictogram', d: 'Front view built from basic shapes. Saucer, handle and steam remain as typical features.',
    svg: `<g fill="currentColor"><rect x="14" y="78" width="66" height="7" rx="3.5"/><path d="M22 40h44v20a18 18 0 0 1-18 18h-8a18 18 0 0 1-18-18z"/><path d="M66 46h4a11 11 0 0 1 0 22h-5v-7h5a4 4 0 0 0 0-8h-4z"/><rect x="33" y="16" width="6" height="16" rx="3"/><rect x="49" y="16" width="6" height="16" rx="3"/></g>` },
  { t: 'Sign', d: 'Only body and handle remain. The handle is the feature that distinguishes a cup from a glass.',
    svg: `<g fill="currentColor"><path d="M18 30h50v34a14 14 0 0 1-14 14H32a14 14 0 0 1-14-14z"/><path d="M68 38h4a13 13 0 0 1 0 26h-4v-9h4a4 4 0 0 0 0-8h-4z"/></g>` },
  { t: 'Abstract sign', d: 'Only circle and area remain, the cup seen from above. Without context hardly readable as a cup: the meaning increasingly has to be learned. The further the abstraction goes, the closer the sign comes to a symbol in Peirce’s sense.',
    svg: `<circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" stroke-width="9"/><circle cx="50" cy="50" r="20" fill="currentColor"/>` }
];
const TREES = [
  { id: 'a', svg: `<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M46 92V60c0-6-8-10-14-14M54 92V58c0-6 8-8 12-14M50 64c0-8 2-14 0-22"/><circle cx="30" cy="38" r="12"/><circle cx="48" cy="26" r="15"/><circle cx="68" cy="36" r="13"/><circle cx="40" cy="48" r="9"/><circle cx="60" cy="50" r="10"/><path d="M26 34l4 3M44 22l5 3M64 32l4 4M38 46l3 2M58 48l3 2" stroke-width=".9"/><path d="M14 92h72M22 92l3-5M30 92l2-4M66 92l3-5M76 92l2-4" stroke-width="1"/></g>` },
  { id: 'b', svg: `<g fill="currentColor"><circle cx="34" cy="42" r="16"/><circle cx="52" cy="30" r="19"/><circle cx="66" cy="44" r="15"/><circle cx="50" cy="50" r="16"/><path d="M45 60h10l3 32H42z"/><ellipse cx="50" cy="92" rx="30" ry="3" opacity=".4"/></g>` },
  { id: 'c', svg: `<g fill="currentColor"><circle cx="50" cy="38" r="26"/><rect x="44" y="58" width="12" height="32"/></g>` },
  { id: 'd', svg: `<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><circle cx="50" cy="38" r="22"/><path d="M50 60v30"/></g>` }
];

function initAbstraktion() {
  const range = $('#abs-range');
  const draw = () => {
    const i = +range.value - 1, s = CUP[i];
    $('#abs-pic').innerHTML = `<svg viewBox="0 0 100 100" aria-label="Cup, level ${i + 1}: ${s.t}">${s.svg}</svg>`;
    $('#abs-step').textContent = `Level ${i + 1} of 5`;
    $('#abs-range').setAttribute('aria-valuetext', `Level ${i + 1} of 5: ${s.t}`);
    $('#abs-title').textContent = s.t;
    $('#abs-desc').textContent = s.d;
  };
  range.addEventListener('input', draw);
  draw();

  let order = [], items = shuffle(TREES);
  const grid = $('#order-grid');
  const render = (result) => {
    grid.innerHTML = items.map((t) => {
      const pos = order.indexOf(t.id);
      const cls = result ? (result[t.id] ? ' ok' : ' bad') : '';
      return `<button type="button" class="order-item${cls}" data-id="${t.id}" aria-label="Tree ${items.indexOf(t) + 1}${pos >= 0 ? ', chosen as position ' + (pos + 1) : ''}"><svg viewBox="0 0 100 100" aria-hidden="true">${t.svg}</svg>${pos >= 0 ? `<span class="pos">${pos + 1}</span>` : ''}</button>`;
    }).join('');
  };
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('.order-item'); if (!b) return;
    const id = b.dataset.id, i = order.indexOf(id);
    if (i >= 0) order.splice(i, 1); else order.push(id);
    $('#order-fb').innerHTML = '';
    render();
  });
  $('#order-check').addEventListener('click', () => {
    if (order.length < 4) { $('#order-fb').innerHTML = `<div class="feedback info"><p>First select all four trees in an order.</p></div>`; return; }
    const correct = ['a', 'b', 'c', 'd'];
    const res = {}; let ok = 0;
    order.forEach((id, i) => { res[id] = correct[i] === id; if (res[id]) ok++; });
    render(res);
    if (ok === 4) {
      $('#order-fb').innerHTML = `<div class="feedback ok"><p><strong>Correct.</strong> Image → illustration → pictogram → abstract sign.</p><p>In the last tree, crown and trunk are just a circle and a line, without area and without details. The ball pictogram before it, by contrast, still shows the typical silhouette of a deciduous tree.</p></div>`;
      markDone('ue-abstraktion');
    } else {
      $('#order-fb').innerHTML = `<div class="feedback bad"><p><strong>${ok} of 4 in the right position.</strong></p><p>Ask yourself for each image: how many features of the real tree are still present? The fewer, the more abstract.</p></div>`;
    }
  });
  $('#order-reset').addEventListener('click', () => { order = []; items = shuffle(TREES); $('#order-fb').innerHTML = ''; render(); });
  render();
}

/* ================================================================
   Exercise 2 · Interpreting pictograms
   ================================================================ */
const PQ = [
  { svg: `<circle cx="24" cy="24" r="21" fill="currentColor"/><circle cx="24" cy="13" r="3.4" ${PAPER}/><rect x="20.8" y="19" width="6.4" height="18" rx="1" ${PAPER}/>`,
    o: ['Information', 'Emergency call', 'Internet', 'Caution'], a: 0, type: 'Symbol',
    e: 'The “i” as an abbreviation for “information” is a convention. It only works because we have learned it, and it is standardised in ISO 7001.' },
  { svg: `<path d="M5 42V35h9.5v-7.5H24V20h9.5v-7.5H43V42z" fill="currentColor"/>`,
    o: ['Chart / statistics', 'Stairs', 'Escalator', 'Step-free'], a: 1, type: 'Icon',
    e: 'The steps directly resemble a staircase in profile. Purely iconic signs are the easiest to interpret.' },
  { svg: `<rect x="8" y="3" width="32" height="42" rx="3" fill="currentColor"/><path d="M24 9l9 10H15z" ${PAPER}/><path d="M24 39l-9-10h18z" ${PAPER}/>`,
    o: ['Volume', 'Sort', 'Lift', 'Scroll'], a: 2, type: 'Icon + symbol',
    e: 'The car is iconic, the up and down arrows are conventional. In buildings the interpretation is unambiguous thanks to the context.' },
  { svg: `<rect x="9" y="25" width="23" height="6" fill="currentColor"/><rect x="33" y="25" width="5" height="6" fill="currentColor"/><path d="M36 21c-3-3 3-5 0-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="24" cy="24" r="20" fill="none" stroke="#c8102e" stroke-width="4"/><path d="M10 10 38 38" stroke="#c8102e" stroke-width="4"/>`,
    o: ['Smoking area', 'No smoking', 'Fire hazard', 'Fire extinguisher'], a: 1, type: 'Icon + symbol',
    e: 'The cigarette is iconic. A red circle with a diagonal bar means “prohibition” according to ISO 7010. You have to know this convention.' },
  { svg: `<rect x="4" y="5" width="20" height="38" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M14 24h28M34 15l9 9-9 9" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    o: ['Exit', 'Entrance', 'Close door', 'Next'], a: 0, type: 'Icon + symbol',
    e: 'Door (icon) and arrow (symbol). The arrow points out of the door, hence “exit”. The direction decides the meaning.' },
  { svg: `<circle cx="24" cy="39" r="3.8" fill="currentColor"/><path d="M15 31a13 13 0 0 1 18 0M9 24a21.5 21.5 0 0 1 30 0M3 17a30 30 0 0 1 42 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`,
    o: ['Radio', 'Mobile signal strength', 'Wi-Fi', 'Loudspeaker'], a: 2, type: 'Symbol',
    e: 'Radio waves are invisible. The arcs are a learned convention and only become unambiguous through everyday use.' },
  { svg: `<path d="M12 5v11a5 5 0 0 0 4 4.9V43h4V20.9a5 5 0 0 0 4-4.9V5h-2.6v10h-1.8V5h-2.6v10h-1.8V5z" fill="currentColor"/><path d="M31 5c6 3 7 13 5 19h-1v19h-4z" fill="currentColor"/>`,
    o: ['Restaurant', 'Kitchen', 'Tools', 'Cutlery drawer'], a: 0, type: 'Icon (pars pro toto)',
    e: 'Fork and knife stand as a part for the whole: eating. This substitution (pars pro toto) is typical of pictograms.' },
  { svg: `<g fill="currentColor"><ellipse cx="16" cy="34" rx="4.5" ry="7" transform="rotate(-12 16 34)"/><circle cx="12.5" cy="24" r="1.7"/><circle cx="16" cy="23" r="1.7"/><circle cx="19.3" cy="24" r="1.6"/><ellipse cx="32" cy="18" rx="4.5" ry="7" transform="rotate(10 32 18)"/><circle cx="28.4" cy="8.5" r="1.7"/><circle cx="32" cy="7.6" r="1.7"/><circle cx="35.4" cy="8.8" r="1.6"/></g>`,
    o: ['Shoe shop', 'Footpath / this way', 'Chiropody', 'Dance school'], a: 1, type: 'Index',
    e: 'Footprints are the consequence of walking. They refer indexically to an action, not to an object.' }
];
function initDeuten() {
  const root = $('#pq');
  let i = 0, results = [];
  const render = () => {
    if (i >= PQ.length) {
      const ok = results.filter(Boolean).length;
      const pass = ok >= 6;
      root.innerHTML = `<div class="quiz-result"><div class="label">Result</div><div class="big">${ok}<small> / ${PQ.length}</small></div><p style="margin:12px auto;max-width:48ch">${pass ? 'Passed. You recognise when a sign works through resemblance and when through learned convention.' : 'Not passed yet. Read the section on icon, index and symbol in the chapter “Basics” and try again.'}</p><div class="dots" style="justify-content:center">${results.map((r) => `<span class="${r ? 'ok' : 'bad'}"></span>`).join('')}</div><button class="btn btn-dark" type="button" id="pq-restart" style="margin-top:18px">Try again</button></div>`;
      $('#pq-restart').addEventListener('click', () => { i = 0; results = []; render(); });
      if (pass) markDone('ue-deuten');
      return;
    }
    const q = PQ[i];
    const ord = shuffle(q.o.map((_, k) => k));
    root.innerHTML = `<div class="pq"><div class="pq-pic"><svg viewBox="0 0 48 48" aria-label="Pictogram ${i + 1}">${q.svg}</svg></div><div><div class="pq-count">Sign ${i + 1} of ${PQ.length}</div><div class="quiz-q">What does this sign mean?</div><div class="options">${ord.map((k, n) => `<button type="button" class="opt" data-k="${k}"><span class="k">${'ABCD'[n]}</span>${esc(q.o[k])}</button>`).join('')}</div><div id="pq-fb"></div><div class="dots">${PQ.map((_, k) => `<span class="${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('')}</div></div></div>`;
    for (const b of $$('.opt', root)) b.addEventListener('click', () => {
      const k = +b.dataset.k, right = k === q.a;
      results.push(right);
      for (const x of $$('.opt', root)) { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('right'); }
      if (!right) b.classList.add('wrong');
      $('#pq-fb').innerHTML = `<div class="feedback ${right ? 'ok' : 'bad'}"><p><strong>${right ? 'Correct.' : 'Not quite.'}</strong> Type of sign: ${esc(q.type)}</p><p>${esc(q.e)}</p></div><button class="btn btn-dark" type="button" id="pq-next" style="margin-top:14px">${i + 1 < PQ.length ? 'Next sign' : 'Show result'}</button>`;
      $('#pq-next').addEventListener('click', () => { i++; render(); });
      $('#pq-next').focus();
    });
  };
  render();
}

/* ================================================================
   Exercise 3 · Pictogram builder
   ================================================================ */
const BRIEFS = [
  ['Café', 'Cup, steam, saucer: which feature is indispensable?'],
  ['Bicycle parking', 'Two wheels and a frame are often enough.'],
  ['Library', 'Book, shelf or reading person?'],
  ['Wi-Fi zone', 'The waves are a learned convention.'],
  ['Canteen', 'Cutlery, tray or plate?'],
  ['First aid', 'The cross is a learned convention. The standard colour green from ISO 7010 comes later; here the shape is what counts.'],
  ['Quiet area', 'How do you show silence without text?'],
  ['Free topic', 'Choose a motif from your everyday life yourself.']
];
const SHAPES = {
  circle: ['Circle', '<circle cx="8" cy="8" r="6.5"/>'],
  rect: ['Rectangle', '<rect x="2" y="2" width="12" height="12"/>'],
  capsule: ['Capsule', '<rect x="1" y="5" width="14" height="6" rx="3"/>'],
  tri: ['Triangle', '<path d="M8 2 15 14H1z"/>'],
  half: ['Semicircle', '<path d="M1 12a7 7 0 0 1 14 0z"/>']
};
/* Sample pictograms, one per task (same order as BRIEFS) */
const C = (type, x, y, w, h, r = 0, neg = false) => ({ type, x, y, w, h, r, neg });
const EXAMPLES = [
  // Café
  [C('capsule', 17, 12.5, 3, 8), C('capsule', 25, 12.5, 3, 8), C('circle', 31, 29.5, 12, 12), C('circle', 31, 29.5, 6, 6, 0, true),
    C('half', 21, 30.5, 22, 11, 180), C('capsule', 21, 38.5, 28, 3)],
  // Bicycle parking
  [C('circle', 13, 32, 16, 16), C('circle', 13, 32, 10, 10, 0, true), C('circle', 35, 32, 16, 16), C('circle', 35, 32, 10, 10, 0, true),
    C('capsule', 24, 32, 22, 3), C('capsule', 27, 26, 15, 3, 300), C('capsule', 21, 26, 15, 3, 240), C('capsule', 24, 20, 14, 3),
    C('capsule', 17, 18, 8, 3), C('capsule', 33, 17, 7, 3)],
  // Library
  [C('rect', 12, 26, 6, 20), C('rect', 12, 20, 6, 1.5, 0, true), C('rect', 19.5, 24.5, 6, 23), C('rect', 19.5, 18, 6, 1.5, 0, true),
    C('rect', 31, 26.5, 6, 20, 15), C('capsule', 24, 39, 36, 3)],
  // Wi-Fi zone
  [C('half', 24, 26, 40, 20), C('half', 24, 27.5, 34, 17, 0, true), C('half', 24, 29, 28, 14), C('half', 24, 30.5, 22, 11, 0, true),
    C('half', 24, 32, 16, 8), C('half', 24, 33.5, 10, 5, 0, true), C('circle', 24, 40.5, 6, 6)],
  // Canteen
  [C('circle', 25, 24, 26, 26), C('circle', 25, 24, 20, 20, 0, true), C('circle', 25, 24, 13, 13),
    C('capsule', 8, 29, 3, 22), C('rect', 8, 13, 7, 9), C('rect', 6.75, 11, 1, 6, 0, true), C('rect', 9.25, 11, 1, 6, 0, true),
    C('capsule', 41, 24, 4, 32)],
  // First aid
  [C('rect', 24, 24, 36, 36), C('rect', 24, 24, 8, 24, 0, true), C('rect', 24, 24, 24, 8, 0, true)],
  // Quiet area
  [C('circle', 21, 27, 30, 30), C('circle', 29, 21, 25, 25, 0, true), C('circle', 37, 33, 3, 3), C('circle', 33, 40, 2, 2), C('tri', 38, 11, 5, 5)],
  // Free topic: person
  [C('circle', 24, 9.5, 8, 8), C('capsule', 24, 23, 10, 16), C('capsule', 21.5, 35, 4.5, 15), C('capsule', 26.5, 35, 4.5, 15),
    C('capsule', 15.5, 22, 4, 13, 20), C('capsule', 32.5, 22, 4, 13, 340)]
];

function shapeInner(s) {
  const w = s.w, h = s.h;
  switch (s.type) {
    case 'circle': return `<ellipse cx="0" cy="0" rx="${w / 2}" ry="${h / 2}"/>`;
    case 'rect': return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"/>`;
    case 'capsule': return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}"/>`;
    case 'tri': return `<polygon points="0,${-h / 2} ${w / 2},${h / 2} ${-w / 2},${h / 2}"/>`;
    // As an outline the semicircle stays open: only the arc, e.g. as a handle
    case 'half': return `<path d="M${-w / 2} ${h / 2}A${w / 2} ${h} 0 0 1 ${w / 2} ${h / 2}${s.o ? '' : 'Z'}"/>`;
  }
  return '';
}
const shapeTf = (s) => `translate(${s.x} ${s.y}) rotate(${s.r})`;

/* Export: every shape as a single path with absolute coordinates.
   Curves as Bézier curves, rotation and position included – so they stay
   round in Figma, Illustrator, Affinity & co. (no rx, no transform). */
const KAPPA = 0.5522847498;
function shapePath(s) {
  const a = (s.r * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const P = (x, y) => { const X = s.x + x * cos - y * sin, Y = s.y + x * sin + y * cos; return `${+X.toFixed(3)} ${+Y.toFixed(3)}`; };
  const w = s.w / 2, h = s.h / 2;
  // Quarter ellipse from (x0,y0) to (x1,y1) around centre (cx,cy) with radii rx, ry
  const q = (cx, cy, rx, ry, from, to) => {
    const pt = (ang) => [cx + rx * Math.cos(ang), cy + ry * Math.sin(ang)];
    const d = (ang) => [-rx * Math.sin(ang), ry * Math.cos(ang)];
    const [x0, y0] = pt(from), [x1, y1] = pt(to), [dx0, dy0] = d(from), [dx1, dy1] = d(to);
    const k = KAPPA * Math.sign(to - from);
    return `C${P(x0 + dx0 * k, y0 + dy0 * k)} ${P(x1 - dx1 * k, y1 - dy1 * k)} ${P(x1, y1)}`;
  };
  const H = Math.PI / 2;
  switch (s.type) {
    case 'rect': return `M${P(-w, -h)}L${P(w, -h)}L${P(w, h)}L${P(-w, h)}Z`;
    case 'tri': return `M${P(0, -h)}L${P(w, h)}L${P(-w, h)}Z`;
    case 'circle': return `M${P(w, 0)}${q(0, 0, w, h, 0, H)}${q(0, 0, w, h, H, 2 * H)}${q(0, 0, w, h, 2 * H, 3 * H)}${q(0, 0, w, h, 3 * H, 4 * H)}Z`;
    case 'half': return `M${P(-w, h)}${q(0, h, w, 2 * h, 2 * H, 3 * H)}${q(0, h, w, 2 * h, 3 * H, 4 * H)}${s.o ? '' : 'Z'}`;
    case 'capsule': {
      const r = Math.min(w, h);
      return `M${P(-w + r, -h)}L${P(w - r, -h)}${q(w - r, -h + r, r, r, 3 * H, 4 * H)}L${P(w, h - r)}${q(w - r, h - r, r, r, 0, H)}` +
        `L${P(-w + r, h)}${q(-w + r, h - r, r, r, H, 2 * H)}L${P(-w, -h + r)}${q(-w + r, -h + r, r, r, 2 * H, 3 * H)}Z`;
    }
  }
  return '';
}
function extent(s) {
  const a = (s.r * Math.PI) / 180, c = Math.abs(Math.cos(a)), n = Math.abs(Math.sin(a));
  const o = (s.o || 0) / 2; // The outline extends halfway beyond the shape
  return { ex: (s.w / 2) * c + (s.h / 2) * n + o, ey: (s.w / 2) * n + (s.h / 2) * c + o };
}

const PK_COLORS = [
  [null, 'Black', '#161412'], ['#64378C', 'IWI purple', '#64378C'], ['#DE6A10', 'Orange', '#DE6A10'],
  ['#1E6FD9', 'Blue', '#1E6FD9'], ['#2E9E5B', 'Green', '#2E9E5B'], ['#D7263D', 'Red', '#D7263D'], ['#F2B705', 'Yellow', '#F2B705']
];
const shapeStyle = (s) => { const st = (s.c && !s.neg ? `--c:${s.c};` : '') + (s.o ? `stroke-width:${s.o}` : ''); return st ? ` style="${st}"` : ''; };
const shapeClass = (s) => 'pk-shape' + (s.neg ? ' neg' : '') + (s.o ? ' outline' : '');

function initBaukasten() {
  const svg = $('#pk-svg');
  // Each task has its own drawing
  let brief = store.get('pk-brief', 0);
  if (!(brief >= 0 && brief < BRIEFS.length)) brief = 0;
  const key = (i) => 'pk-shapes-' + i;
  let counter = 0;
  const withIds = (arr) => arr.map((s) => ({ ...s, id: 's' + (++counter) }));
  const loadFor = (i, legacy = false) => {
    let a = store.get(key(i), null);
    if (!Array.isArray(a) && legacy) a = store.get('pk-shapes', null); // older version: one drawing for all
    if (!Array.isArray(a)) a = i === 0 ? EXAMPLES[0] : [];
    return withIds(a);
  };
  let shapes = loadFor(brief, true);
  let sel = null, drag = null;

  // Grid
  let g = '';
  for (let i = 0; i <= 48; i++) g += `<line x1="${i}" y1="0" x2="${i}" y2="48"${i % 4 === 0 ? ' class="major"' : ''}/><line x1="0" y1="${i}" x2="48" y2="${i}"${i % 4 === 0 ? ' class="major"' : ''}/>`;
  $('#pk-grid').innerHTML = g;

  // Briefing
  $('#brief-select').innerHTML = BRIEFS.map(([n], i) => `<option value="${i}">${esc(n)}</option>`).join('');
  const setBrief = () => {
    $('#brief-select').value = brief;
    $('#brief-name').textContent = BRIEFS[brief][0];
    $('#brief-hint').textContent = BRIEFS[brief][1];
  };
  $('#brief-select').addEventListener('change', (e) => {
    save();
    brief = +e.target.value; store.set('pk-brief', brief);
    shapes = loadFor(brief); sel = null;
    setBrief(); commit();
    toast(shapes.length ? `Your drawing for “${BRIEFS[brief][0]}” loaded` : `New task “${BRIEFS[brief][0]}”: empty canvas`);
  });
  setBrief();

  // Toolbar
  $('#pk-toolbar').innerHTML = Object.entries(SHAPES).map(([k, [label, ico]]) => `<button type="button" class="tool-btn" data-add="${k}"><svg viewBox="0 0 16 16" aria-hidden="true">${ico}</svg>${label}</button>`).join('');
  $('#pk-toolbar').addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const t = b.dataset.add;
    const [w, h] = { capsule: [16, 4], half: [16, 8] }[t] || [12, 12];
    const s = { id: 's' + (++counter), type: t, x: 24, y: 24, w, h, r: 0 };
    shapes.push(s); sel = s.id; commit();
  });

  const find = (id) => shapes.find((s) => s.id === id);
  const save = () => store.set(key(brief), shapes.map(({ id, ...rest }) => rest));

  const markup = () => shapes.map((s) => `<g class="${shapeClass(s)}" data-id="${s.id}"${shapeStyle(s)} transform="${shapeTf(s)}">${shapeInner(s)}</g>`).join('');

  function render() {
    $('#pk-shapes').innerHTML = markup();
    const s = find(sel);
    $('#pk-selection').innerHTML = s ? `<g transform="${shapeTf(s)}"><rect class="pk-sel" x="${-s.w / 2 - .6 - (s.o || 0) / 2}" y="${-s.h / 2 - .6 - (s.o || 0) / 2}" width="${s.w + 1.2 + (s.o || 0)}" height="${s.h + 1.2 + (s.o || 0)}" rx=".6"/></g>` : '';
    $('#pk-props').hidden = !s;
    $('#pk-noprops').hidden = !!s;
    if (s) {
      $('#pk-w').value = s.w; $('#pk-w-o').textContent = s.w;
      $('#pk-h').value = s.h; $('#pk-h-o').textContent = s.h;
      $('#pk-r').value = s.r; $('#pk-r-o').textContent = s.r + '°';
      $('#pk-neg').checked = !!s.neg;
      $('#pk-outline').checked = !!s.o;
      $('#pk-sw-field').hidden = !s.o;
      if (s.o) { $('#pk-sw').value = s.o; $('#pk-sw-o').textContent = s.o; }
      const known = PK_COLORS.find(([v]) => v === (s.c || null));
      $('#pk-colors').querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.c === (s.c || ''))));
      const own = $('#pk-c-own'); own.value = s.c || '#161412';
      own.parentElement.setAttribute('aria-checked', String(!known));
      own.parentElement.style.setProperty('--own', known ? 'transparent' : s.c);
      $('#pk-colors').classList.toggle('disabled', !!s.neg);
      $('#pk-c-o').textContent = s.neg ? 'Cut-out' : known ? known[1] : s.c.toUpperCase();
    }
  }
  function renderPreviews() {
    const m = markup().replace(/ data-id="[^"]*"/g, '');
    const sizes = [[16, ''], [24, ''], [48, ''], [48, 'inv'], [96, '']];
    $('#pk-previews').innerHTML = sizes.map(([px, inv]) => `<div class="prev"><div class="box ${inv}"><svg viewBox="0 0 48 48" width="${px}" height="${px}" aria-hidden="true">${m}</svg></div><span>${px}${inv ? ' rev.' : ' px'}</span></div>`).join('');
  }
  function renderChecks() {
    const n = shapes.length;
    const out = shapes.filter((s) => { const { ex, ey } = extent(s); return s.x - ex < 3.95 || s.x + ex > 44.05 || s.y - ey < 3.95 || s.y + ey > 44.05; }).length;
    let minX = 48, minY = 48, maxX = 0, maxY = 0;
    shapes.forEach((s) => { const { ex, ey } = extent(s); minX = Math.min(minX, s.x - ex); maxX = Math.max(maxX, s.x + ex); minY = Math.min(minY, s.y - ey); maxY = Math.max(maxY, s.y + ey); });
    const span = n ? Math.max(maxX - minX, maxY - minY) : 0;
    const neg = shapes.some((s) => s.neg);
    const cols = new Set(shapes.filter((s) => !s.neg).map((s) => s.c || '#161412'));
    const items = [
      [n >= 2 && n <= 10 ? 'ok' : 'warn', n === 0 ? 'No shape on the canvas yet.' : n <= 10 ? `Built from ${n} basic shape${n === 1 ? '' : 's'}. Well reduced.` : `${n} shapes. Can something be left out?`],
      [n && !out ? 'ok' : 'warn', out ? `${out} shape${out === 1 ? ' extends' : 's extend'} into the clear space (dashed line).` : 'Everything lies within the clear space.'],
      [span >= 26 ? 'ok' : 'warn', span >= 26 ? 'The sign makes good use of the area.' : 'The sign is rather small. Use the area up to the keyline.'],
      [neg ? 'ok' : '', neg ? 'Cut-out used: figure and ground work together.' : 'Tip: a cut-out creates details without an additional shape.'],
      ...(cols.size > 1 ? [[cols.size <= 3 ? 'ok' : 'warn', cols.size <= 3 ? `${cols.size} colours: used sparingly.` : `${cols.size} colours. Pictograms usually look clearer with one or two colours.`]] : []),
      ['', cols.size > 1 ? 'Self-check: does the sign also work in one colour? The reversed preview shows it without colour.' : 'Self-check: is the sign still recognisable at 16 px and reversed?']
    ];
    $('#pk-checks').innerHTML = items.map(([st, t]) => `<li><span class="st ${st}">${st === 'ok' ? '✓' : st === 'warn' ? '!' : '·'}</span><span>${t}</span></li>`).join('');
  }
  function commit(full = true) { render(); if (full) { renderPreviews(); renderChecks(); } save(); }

  const pt = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return p; };
  svg.addEventListener('pointerdown', (e) => {
    const g = e.target.closest('.pk-shape');
    if (!g) { sel = null; render(); return; }
    const s = find(g.dataset.id); sel = s.id;
    const p = pt(e);
    drag = { dx: p.x - s.x, dy: p.y - s.y, moved: false };
    svg.setPointerCapture(e.pointerId);
    svg.focus({ preventScroll: true });
    e.preventDefault();
    render();
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const s = find(sel); if (!s) return;
    const p = pt(e);
    const nx = clamp(Math.round((p.x - drag.dx) * 2) / 2, 0, 48), ny = clamp(Math.round((p.y - drag.dy) * 2) / 2, 0, 48);
    if (nx !== s.x || ny !== s.y) { s.x = nx; s.y = ny; drag.moved = true; render(); }
  });
  const end = () => { if (drag && drag.moved) commit(); drag = null; };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);
  svg.addEventListener('keydown', (e) => {
    const s = find(sel); if (!s) return;
    const step = e.shiftKey ? 4 : 1;
    const mv = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (mv) { s.x = clamp(s.x + mv[0], 0, 48); s.y = clamp(s.y + mv[1], 0, 48); commit(); e.preventDefault(); }
    if (e.key === 'Delete' || e.key === 'Backspace') { shapes = shapes.filter((x) => x !== s); sel = null; commit(); e.preventDefault(); }
  });

  const bindRange = (id, key) => $(id).addEventListener('input', (e) => {
    const s = find(sel); if (!s) return;
    s[key] = +e.target.value;
    // A semicircle stays a semicircle: width = 2 × height
    if (s.type === 'half' && key === 'w') s.h = s.w / 2;
    if (s.type === 'half' && key === 'h') { s.h = Math.min(s.h, 22); s.w = s.h * 2; }
    commit();
  });
  bindRange('#pk-w', 'w'); bindRange('#pk-h', 'h'); bindRange('#pk-r', 'r');
  $('#pk-neg').addEventListener('change', (e) => { const s = find(sel); if (!s) return; s.neg = e.target.checked; commit(); });
  // Outline instead of fill: stroke weight in grid units, default 4 as with the keylines
  $('#pk-outline').addEventListener('change', (e) => { const s = find(sel); if (!s) return; if (e.target.checked) s.o = 4; else delete s.o; commit(); });
  $('#pk-sw').addEventListener('input', (e) => { const s = find(sel); if (!s || !s.o) return; s.o = +e.target.value; commit(); });
  $('#pk-colors').innerHTML = PK_COLORS.map(([v, name, hex]) => `<button type="button" class="swatch" role="radio" data-c="${v || ''}" style="--sw:${hex}" title="${name}" aria-label="${name}"></button>`).join('')
    + '<label class="swatch swatch-own" role="radio" title="Custom colour" aria-label="Custom colour"><input type="color" id="pk-c-own" value="#161412" aria-label="Choose custom colour"></label>';
  const setColor = (c) => { const s = find(sel); if (!s) return; s.c = c || undefined; if (!c) delete s.c; s.neg = false; commit(); };
  $('#pk-colors').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) setColor(b.dataset.c); });
  $('#pk-c-own').addEventListener('input', (e) => setColor(e.target.value));
  $('#pk-front').addEventListener('click', () => { const s = find(sel); if (!s) return; shapes = shapes.filter((x) => x !== s).concat(s); commit(); });
  $('#pk-back').addEventListener('click', () => { const s = find(sel); if (!s) return; shapes = [s].concat(shapes.filter((x) => x !== s)); commit(); });
  $('#pk-dup').addEventListener('click', () => { const s = find(sel); if (!s) return; const c = { ...s, id: 's' + (++counter), x: clamp(s.x + 2, 0, 48), y: clamp(s.y + 2, 0, 48) }; shapes.push(c); sel = c.id; commit(); });
  $('#pk-del').addEventListener('click', () => { shapes = shapes.filter((x) => x.id !== sel); sel = null; commit(); });
  $('#pk-guides').addEventListener('change', (e) => $('#pk-stage').classList.toggle('hide-guides', !e.target.checked));
  const loadExample = (i) => {
    if (i !== brief) save();
    shapes = withIds(EXAMPLES[i]); sel = null;
    brief = i; store.set('pk-brief', i); setBrief(); commit(); toast(`Example “${BRIEFS[i][0]}” loaded`);
  };
  $('#pk-example').addEventListener('click', () => loadExample(brief));
  $('#pk-gallery').innerHTML = EXAMPLES.map((ex, i) => `<button type="button" data-ex-i="${i}" aria-label="Load example ${esc(BRIEFS[i][0])}"><svg viewBox="0 0 48 48" aria-hidden="true">${ex.map((s) => `<g class="${shapeClass(s)}"${shapeStyle(s)} transform="${shapeTf(s)}">${shapeInner(s)}</g>`).join('')}</svg><span>${esc(BRIEFS[i][0])}</span></button>`).join('');
  $('#pk-gallery').addEventListener('click', (e) => { const b = e.target.closest('[data-ex-i]'); if (b) loadExample(+b.dataset.exI); });
  $('#pk-clear').addEventListener('click', () => { shapes = []; sel = null; commit(); });
  $('#pk-copy').addEventListener('click', async () => {
    const body = shapes.map((s) => { const col = s.neg ? '#ffffff' : (s.c || '#000000');
      return s.o ? `  <path d="${shapePath(s)}" fill="none" stroke="${col}" stroke-width="${s.o}" stroke-linecap="round" stroke-linejoin="round"/>`
        : `  <path d="${shapePath(s)}" fill="${col}"/>`; }).join('\n');
    const code = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="480" height="480">\n  <title>${esc(BRIEFS[brief][0])}</title>\n${body}\n</svg>`;
    const fb = $('#pk-fallback');
    try { await navigator.clipboard.writeText(code); fb.hidden = true; toast('SVG code copied'); }
    catch (err) { fb.value = code; fb.hidden = false; fb.focus(); fb.select(); toast('Code selected, please copy manually'); }
  });
  commit();
}

/* ================================================================
   Exercise 4 · Classifying types of logo
   ================================================================ */
const CATS = [
  ['wort', 'Wordmark', 'type only'], ['buchstabe', 'Lettermark', 'initials'], ['bild', 'Pictorial mark', 'figurative image'],
  ['wortbild', 'Combination mark', 'image + type'], ['emblem', 'Emblem', 'enclosed unit'], ['abstrakt', 'Abstract mark', 'free form']
];
function initSort() {
  const ids = Object.keys(LOGOS);
  let place = {}, picked = null, order = shuffle(ids), checked = false;
  const svgs = {}; ids.forEach((id) => { svgs[id] = LOGOS[id].svg(); });
  const chip = (id) => `<div class="logo-chip${picked === id ? ' picked' : ''}${checked ? (place[id] === LOGOS[id].cat ? ' ok' : ' bad') : ''}" draggable="true" data-logo-id="${id}" role="button" tabindex="0" aria-label="${esc(LOGOS[id].label)}">${svgs[id]}</div>`;
  const render = () => {
    $('#sort-pool').innerHTML = order.filter((id) => !place[id]).map(chip).join('') || '<p class="small muted" style="grid-column:1/-1;margin:0;align-self:center">All logos are assigned. Now check your result.</p>';
    $('#sort-buckets').innerHTML = CATS.map(([k, t, h]) => `<div class="bucket${picked ? ' armed' : ''}" data-cat="${k}" role="button" tabindex="0" aria-label="Category ${t}"><h4>${t}</h4><span class="hint">${h}</span><div class="slots">${order.filter((id) => place[id] === k).map(chip).join('')}</div></div>`).join('');
  };
  const assign = (id, cat) => { checked = false; if (cat) place[id] = cat; else delete place[id]; picked = null; $('#sort-fb').innerHTML = ''; render(); };

  const area = $('#p-ue-logoarten');
  area.addEventListener('click', (e) => {
    const c = e.target.closest('.logo-chip');
    const b = e.target.closest('.bucket');
    if (c && c.closest('.bucket')) { assign(c.dataset.logoId, null); return; }
    if (c) { picked = picked === c.dataset.logoId ? null : c.dataset.logoId; render(); return; }
    if (b && picked) assign(picked, b.dataset.cat);
  });
  area.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.matches('.logo-chip, .bucket')) { e.preventDefault(); e.target.click(); }
  });
  area.addEventListener('dragstart', (e) => { const c = e.target.closest('.logo-chip'); if (!c) return; e.dataTransfer.setData('text/plain', c.dataset.logoId); e.dataTransfer.effectAllowed = 'move'; });
  area.addEventListener('dragover', (e) => { const b = e.target.closest('.bucket, #sort-pool'); if (!b) return; e.preventDefault(); b.classList.add('over'); });
  area.addEventListener('dragleave', (e) => { const b = e.target.closest('.bucket, #sort-pool'); if (b) b.classList.remove('over'); });
  area.addEventListener('drop', (e) => {
    const b = e.target.closest('.bucket, #sort-pool'); if (!b) return;
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (id && LOGOS[id]) assign(id, b.dataset.cat || null);
  });

  $('#sort-check').addEventListener('click', () => {
    const placed = ids.filter((id) => place[id]);
    if (placed.length < ids.length) { $('#sort-fb').innerHTML = `<div class="feedback info"><p>${ids.length - placed.length} logo(s) still without a category.</p></div>`; return; }
    checked = true; render();
    const ok = ids.filter((id) => place[id] === LOGOS[id].cat).length;
    if (ok === ids.length) {
      $('#sort-fb').innerHTML = `<div class="feedback ok"><p><strong>All ${ok} correct.</strong></p><p>Remember: the emblem joins type and image firmly in one shape. In the combination mark both stand side by side and can be separated.</p></div>`;
      markDone('ue-logoarten');
    } else {
      $('#sort-fb').innerHTML = `<div class="feedback bad"><p><strong>${ok} of ${ids.length} correct.</strong> You can click logos marked red and reassign them.</p><p>Tip: first check whether there is type, then whether image and type are firmly joined in one shape.</p></div><button class="btn btn-sm" type="button" id="sort-solution" style="margin-top:10px">Show solution</button>`;
      $('#sort-solution').addEventListener('click', () => {
        ids.forEach((id) => { place[id] = LOGOS[id].cat; });
        checked = true; render();
        $('#sort-fb').innerHTML = `<div class="feedback info"><p><strong>Solution shown.</strong> Compare it with your assignment and then shuffle again to do it yourself.</p></div>`;
      });
    }
  });
  $('#sort-reset').addEventListener('click', () => { place = {}; picked = null; checked = false; order = shuffle(ids); $('#sort-fb').innerHTML = ''; render(); });
  render();
}

/* ================================================================
   Exercise 5 · Logo lab
   ================================================================ */
const FONTS = [
  ['Archivo', 'Archivo, sans-serif', '100%'], ['Archivo Expanded', 'Archivo, sans-serif', '125%'], ['Archivo Condensed', 'Archivo, sans-serif', '70%'],
  ['Source Serif', '"Source Serif 4", Georgia, serif', ''], ['DM Serif Display', '"DM Serif Display", Georgia, serif', ''],
  ['Bodoni Moda', '"Bodoni Moda", Didot, serif', ''], ['Syne', 'Syne, sans-serif', ''], ['Outfit', 'Outfit, sans-serif', ''], ['Space Mono', '"Space Mono", monospace', '']
];
const LAB_COLORS = ['#0d5c74', '#ff4f0f', '#161412', '#2c7a4b', '#6a3fb5', '#c8102e', '#d99a00'];
const LAB_SYMS = {
  halb: '<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="5"/><path d="M24 6a18 18 0 0 1 0 36z" fill="currentColor"/>',
  welle: '<path d="M4 17q5-7 10 0t10 0 10 0 10 0M4 31q5-7 10 0t10 0 10 0 10 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  berg: '<path d="M2 41 18 13l9 15 5-8 14 21z" fill="currentColor"/>',
  hex: '<path fill="currentColor" fill-rule="evenodd" d="M24 3l18.2 10.5v21L24 45 5.8 34.5v-21zM24 14l9.5 5.5v11L24 36l-9.5-5.5v-11z"/>',
  funke: '<path d="M24 2l4.5 17.5L46 24l-17.5 4.5L24 46l-4.5-17.5L2 24l17.5-4.5z" fill="currentColor"/>',
  blatt: '<path d="M7 41C7 19 21 8 42 6c-1 21-13 35-35 35z" fill="currentColor"/>',
  mono: 'MONO',
  none: ''
};
const LAB_DEFAULT = { name: 'Harbourview', sym: 'welle', font: 0, weight: 700, track: 0, cs: 'none', layout: 'h', color: '#0d5c74', zone: false };
const labSlots = store.get('lab-slots', null) || {
  A: Object.assign({}, LAB_DEFAULT, store.get('lab', {})),
  B: Object.assign({}, LAB_DEFAULT, { sym: 'mono', font: 4, weight: 400, track: 60, cs: 'upper', color: '#161412' })
};
let labCur = 'A';
let lab = labSlots.A;

function labSymbol(st, cls = 'sym') {
  if (st.sym === 'none') return '';
  if (st.sym === 'mono') {
    const id = nid(), f = FONTS[st.font] || FONTS[0];
    const letter = esc((st.name.trim()[0] || 'A').toUpperCase());
    return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true"><defs><mask id="${id}"><rect width="48" height="48" fill="#fff"/><text x="24" y="33" text-anchor="middle" font-family='${f[1]}' font-weight="${st.weight}" font-size="26" fill="#000" style="font-stretch:${f[2] || '100%'}">${letter}</text></mask></defs><circle cx="24" cy="24" r="22" fill="currentColor" mask="url(#${id})"/></svg>`;
  }
  return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true">${LAB_SYMS[st.sym]}</svg>`;
}
function labLogo(st, opt = {}) {
  const f = FONTS[st.font] || FONTS[0];
  const color = opt.color || st.color;
  const layout = opt.layout || st.layout;
  const wm = `<span class="wm" style="font-family:${f[1].replace(/"/g, "'")};font-weight:${st.weight};${f[2] ? `font-stretch:${f[2]};` : ''}letter-spacing:${st.track / 1000}em;text-transform:${st.cs === 'lower' ? 'lowercase' : st.cs === 'upper' ? 'uppercase' : 'none'}">${esc(st.name || 'Brand')}</span>`;
  return `<div class="lg ${layout === 'v' ? 'v' : ''}${opt.zone ? ' zone' : ''}" style="--c:${color};font-size:${opt.size || 40}px">${labSymbol(st)}${opt.symbolOnly ? '' : wm}</div>`;
}
function labIcon(st, color, size) {
  if (st.sym === 'none') {
    const f = FONTS[st.font] || FONTS[0];
    return `<span style="font-family:${f[1].replace(/"/g, "'")};font-weight:${st.weight};${f[2] ? `font-stretch:${f[2]};` : ''}color:${color};font-size:${size}px;line-height:1">${esc((st.name.trim()[0] || 'A').toUpperCase())}</span>`;
  }
  return `<span style="color:${color};display:block;width:${size}px;height:${size}px">${labSymbol(st, '').replace('<svg class=""', `<svg width="${size}" height="${size}"`)}</span>`;
}

function initLabor() {
  $('#lab-font').innerHTML = FONTS.map(([n], i) => `<option value="${i}">${n}</option>`).join('');
  $('#lab-sym').innerHTML = Object.keys(LAB_SYMS).map((k) => `<button type="button" data-sym="${k}" aria-label="${k === 'none' ? 'No pictorial mark' : k === 'mono' ? 'Monogram' : 'Symbol ' + ({ halb: 'half', welle: 'wave', berg: 'mountain', hex: 'hexagon', funke: 'spark', blatt: 'leaf' }[k] || k)}">${k === 'none' ? '<span class="none">none</span>' : labSymbol({ ...lab, sym: k }, '')}</button>`).join('');
  $('#lab-colors').innerHTML = LAB_COLORS.map((c) => `<button type="button" class="sw" style="background:${c}" data-color="${c}" aria-label="Colour ${c}"></button>`).join('') + `<input type="color" id="lab-custom" aria-label="Custom colour">`;

  const sync = () => {
    $('#lab-name').value = lab.name;
    $('#lab-font').value = lab.font;
    $('#lab-weight').value = lab.weight; $('#lab-weight-o').textContent = lab.weight;
    $('#lab-track').value = lab.track; $('#lab-track-o').textContent = (lab.track / 1000).toFixed(2) + ' em';
    $('#lab-zone').checked = lab.zone;
    $('#lab-custom').value = lab.color;
    for (const b of $$('#lab-sym button')) b.setAttribute('aria-pressed', String(b.dataset.sym === lab.sym));
    for (const b of $$('#lab-colors .sw')) b.setAttribute('aria-pressed', String(b.dataset.color === lab.color));
    for (const b of $$('#lab-case button')) b.setAttribute('aria-pressed', String(b.dataset.v === lab.cs));
    for (const b of $$('#lab-layout button')) b.setAttribute('aria-pressed', String(b.dataset.v === lab.layout));
    for (const b of $$('#lab-slot button')) b.setAttribute('aria-pressed', String(b.dataset.v === labCur));
  };
  const draw = () => {
    // Update the monogram preview in the selection field
    const mb = $('#lab-sym [data-sym="mono"]'); if (mb) mb.innerHTML = labSymbol({ ...lab, sym: 'mono' }, '');
    $('#lab-hero').innerHTML = labLogo(lab, { size: 52, zone: lab.zone });
    const n = esc(lab.name || 'Brand');
    const ctx = [
      ['Browser tab', '16 px', `<div class="tabbar"><div class="tab"><span class="fav">${labIcon(lab, lab.color, 16)}</span><span>${n}</span></div></div>`, '#f3f1ee'],
      ['Business card', '85 × 55 mm', `<div class="bcard">${labLogo(lab, { size: 13 })}<div class="who"><b>Kim Example</b>Managing director · kim@example.com</div></div>`, '#e2ddd7'],
      ['App icon', '64 px', `<div class="appicon" style="background:${lab.color}">${labIcon(lab, '#fff', 36)}</div>`, '#efece8'],
      ['Dark background', 'reversed', labLogo(lab, { size: 24, color: '#ffffff' }), '#161412'],
      ['Single colour', 'stamp, fax', labLogo(lab, { size: 24, color: '#000000' }), '#ffffff'],
      ['Minimum size', 'approx. 12 px high', labLogo(lab, { size: 9 }), '#ffffff']
    ];
    $('#lab-ctx').innerHTML = ctx.map(([t, m, html, bg]) => `<div class="ctx"><div class="view" style="background:${bg}">${html}</div><div class="cap"><span>${t}</span><span>${m}</span></div></div>`).join('');
    $('#lab-compare').innerHTML = ['A', 'B'].map((k) => `<button type="button" class="cmp${k === labCur ? ' cur' : ''}" data-slot="${k}"><span class="label">Variant ${k}</span><span class="cmp-row"><span class="cmp-box" style="background:#fbfaf8">${labLogo(labSlots[k], { size: 18 })}</span><span class="cmp-box" style="background:#161412">${labLogo(labSlots[k], { size: 18, color: '#ffffff' })}</span></span></button>`).join('');
    fit();
    store.set('lab-slots', labSlots);
  };
  // Shrink long names so they fit into the context preview
  const fit = () => {
    for (const v of $$('#lab-hero, #lab-ctx .view, #lab-compare .cmp-box')) {
      const lg = v.querySelector('.lg'); if (!lg || !v.clientWidth) continue;
      const box = lg.closest('.bcard') || v;
      const max = box.clientWidth - 40;
      if (lg.offsetWidth > max) lg.style.fontSize = (parseFloat(lg.style.fontSize) * max / lg.offsetWidth).toFixed(1) + 'px';
    }
  };
  pageHooks['ue-labor'] = draw;
  window.addEventListener('resize', () => { if ($('#p-ue-labor').classList.contains('active')) draw(); });
  if (document.fonts) document.fonts.ready.then(() => { if ($('#p-ue-labor').classList.contains('active')) draw(); });
  const upd = (patch) => { Object.assign(lab, patch); sync(); draw(); };
  const setSlot = (k) => { labCur = k; lab = labSlots[k]; sync(); draw(); };
  $('#lab-slot').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) setSlot(b.dataset.v); });
  $('#lab-compare').addEventListener('click', (e) => { const b = e.target.closest('[data-slot]'); if (b) setSlot(b.dataset.slot); });

  $('#lab-name').addEventListener('input', (e) => { lab.name = e.target.value; draw(); });
  $('#lab-font').addEventListener('change', (e) => upd({ font: +e.target.value }));
  $('#lab-weight').addEventListener('input', (e) => upd({ weight: +e.target.value }));
  $('#lab-track').addEventListener('input', (e) => upd({ track: +e.target.value }));
  $('#lab-zone').addEventListener('change', (e) => upd({ zone: e.target.checked }));
  $('#lab-custom').addEventListener('input', (e) => upd({ color: e.target.value }));
  $('#lab-sym').addEventListener('click', (e) => { const b = e.target.closest('[data-sym]'); if (b) upd({ sym: b.dataset.sym }); });
  $('#lab-colors').addEventListener('click', (e) => { const b = e.target.closest('[data-color]'); if (b) upd({ color: b.dataset.color }); });
  $('#lab-case').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) upd({ cs: b.dataset.v }); });
  $('#lab-layout').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) upd({ layout: b.dataset.v }); });
  sync(); draw();
}

/* ================================================================
   Exercise 6 · Logo check
   ================================================================ */
const CRIT = [
  ['Simplicity', 'Few, clear shapes, nothing superfluous.'],
  ['Memorability', 'Stays in the memory after a brief glance and can be sketched from memory.'],
  ['Scalability', 'Works from the 16 px favicon to the poster.'],
  ['Single colour', 'Works in black and white, without gradient and shadow.'],
  ['Distinctiveness', 'Clearly differs from competitors, is not interchangeable.'],
  ['Timelessness', 'Follows no short-lived trend and lasts ten years and longer.']
];
const CHECK_LOGOS = {
  bohnen: { label: 'Lucky Bean', ref: [1, 2, 1, 1, 3, 2],
    why: ['Circle, beans, steam, lettering and subline compete for attention.', 'The script typeface has character, the pictorial mark stays vague.', 'Subline and bean details disappear below 120 px width.', 'Relies on gradient and drop shadow. In one colour, a dark blob remains.', 'The coffee bean is the expected industry motif; only the type sets it apart a little.', 'Gradient plus shadow looks like web design from the early 2000s.'],
    svg: () => { const g = nid(), s = nid(); return `<svg viewBox="0 0 330 140" role="img" aria-label="Fictional logo Lucky Bean"><defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f6c36a"/><stop offset=".55" stop-color="#b5541c"/><stop offset="1" stop-color="#4a1d0a"/></radialGradient><filter id="${s}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2" dy="3" stdDeviation="2" flood-opacity=".45"/></filter></defs><g filter="url(#${s})"><circle cx="64" cy="70" r="54" fill="url(#${g})"/><ellipse cx="50" cy="74" rx="13" ry="19" transform="rotate(-25 50 74)" fill="#3b1607"/><path d="M45 58c8 12 2 22 0 30" stroke="#f6c36a" stroke-width="2" fill="none"/><ellipse cx="78" cy="80" rx="11" ry="16" transform="rotate(20 78 80)" fill="#5a240c"/><path d="M75 66c6 9 3 19 2 27" stroke="#f6c36a" stroke-width="1.6" fill="none"/><path d="M56 40c-5-6 5-9 0-17M70 42c-5-6 5-9 0-17" stroke="#fff6e0" stroke-width="2.4" fill="none" stroke-linecap="round"/><text x="128" y="74" font-family="'Brush Script MT','Segoe Script','Snell Roundhand',cursive" font-style="italic" font-size="44" fill="#7a2e0e">Lucky Bean</text></g><text x="130" y="100" font-family="Georgia, serif" font-size="9.5" fill="#9a6a4a">Coffee roastery &amp; patisserie · handmade · since 2019</text><path d="M300 30l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f0b43a"/></svg>`; } },
  lumen: { label: 'lumen', ref: [5, 4, 5, 5, 4, 4],
    why: ['One circle, one half area, one lettering. Nothing more is needed.', 'The light-dark motif matches the name (Latin for light) and therefore sticks.', 'The pictorial mark alone also works as a favicon.', 'Is already designed in one colour.', 'Semicircle motifs are common; the connection to the name makes it distinctive.', 'Basic geometric shapes and a matter-of-fact sans serif age slowly.'],
    svg: () => LOGOS.lumen.svg() },
  tech: { label: 'TechSolutions', ref: [3, 1, 3, 3, 1, 2],
    why: ['Not overloaded formally, but globe, swoosh and subline are three messages.', 'A globe with a swoosh can be found at countless companies; nothing sticks.', 'The meridian lines clog up at small sizes.', 'Works in one colour, but looks even more arbitrary without colour.', 'Name and sign are interchangeable and say nothing of their own.', 'Italic type plus swoosh is typical of the turn of the millennium.'],
    svg: () => `<svg viewBox="0 0 330 110" role="img" aria-label="Fictional logo TechSolutions"><g fill="none" stroke="#1d57a8" stroke-width="3"><circle cx="52" cy="55" r="34"/><ellipse cx="52" cy="55" rx="14" ry="34"/><path d="M18 55h68M24 38h56M24 72h56"/></g><path d="M6 80c34 22 86 2 100-50-8 40-54 62-100 50z" fill="#3aa0e8"/><text x="114" y="62" font-family="Arial, Helvetica, sans-serif" font-style="italic" font-weight="700" font-size="30" fill="#1d57a8">TechSolutions</text><text x="116" y="82" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#5a6b80">Innovative solutions for tomorrow</text></svg>` },
  mein: { label: 'My logo', ref: null }
};

function initCheck() {
  let cur = 'lumen';
  const ratings = store.get('chk', {});
  const revealed = new Set(store.get('chk-rev', []));
  const svgs = {}; Object.keys(CHECK_LOGOS).forEach((k) => { if (k !== 'mein') svgs[k] = CHECK_LOGOS[k].svg(); });

  const pick = () => {
    $('#chk-pick').innerHTML = Object.entries(CHECK_LOGOS).map(([k, L]) => `<button type="button" class="artboard" data-k="${k}" aria-pressed="${k === cur}" aria-label="${esc(L.label)}">${k === 'mein' ? '<span>My logo<br><span class="muted" style="font-weight:500">from exercise 5</span></span>' : svgs[k]}</button>`).join('');
  };
  const radar = () => {
    const cx = 235, cy = 160, R = 112, n = CRIT.length;
    const P = (i, v) => { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; return [cx + Math.cos(a) * R * v / 5, cy + Math.sin(a) * R * v / 5]; };
    const poly = (vals) => vals.map((v, i) => P(i, v).map((x) => x.toFixed(1)).join(',')).join(' ');
    const me = ratings[cur] || CRIT.map(() => 3);
    let s = '';
    for (let r = 1; r <= 5; r++) s += `<polygon class="ring" points="${poly(CRIT.map(() => r))}"/>`;
    CRIT.forEach((c, i) => {
      const [x, y] = P(i, 5); s += `<line class="axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
      const [lx, ly] = P(i, 6.1);
      s += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${Math.abs(lx - cx) < 4 ? 'middle' : lx > cx ? 'start' : 'end'}">${c[0]}</text>`;
    });
    const ref = CHECK_LOGOS[cur].ref;
    if (ref && revealed.has(cur)) s += `<polygon class="ref" points="${poly(ref)}"/>`;
    s += `<polygon class="me" points="${poly(me)}"/>`;
    $('#chk-radar').innerHTML = s;
    $('#chk-leg-ref').hidden = !(ref && revealed.has(cur));
  };
  const crit = () => {
    const me = ratings[cur] || CRIT.map(() => 3);
    const L = CHECK_LOGOS[cur], show = L.ref && revealed.has(cur);
    $('#chk-crit').innerHTML = CRIT.map(([t, d], i) => `<div class="crit"><div class="top"><label for="chk-${i}">${t}</label><span>${me[i]} / 5${show ? ` · ref. ${L.ref[i]}` : ''}</span></div><input type="range" id="chk-${i}" min="1" max="5" step="1" value="${me[i]}" data-i="${i}"><p>${d}</p>${show ? `<p class="expert">${esc(L.why[i])}</p>` : ''}</div>`).join('');
    $('#chk-reveal').textContent = L.ref ? (show ? 'Hide reference' : 'Reveal reference') : 'Show hint';
  };
  const view = () => {
    if (cur === 'mein') $('#chk-view').innerHTML = labLogo(lab, { size: 34 });
    else $('#chk-view').innerHTML = svgs[cur];
  };
  const fb = () => {
    const L = CHECK_LOGOS[cur];
    if (!L.ref || !revealed.has(cur)) { $('#chk-fb').innerHTML = ''; return; }
    const me = ratings[cur] || CRIT.map(() => 3);
    const diff = me.reduce((a, v, i) => a + Math.abs(v - L.ref[i]), 0);
    $('#chk-fb').innerHTML = `<div class="feedback ${diff <= 6 ? 'ok' : 'info'}"><p><strong>Total deviation: ${diff} points.</strong></p><p>${diff <= 6 ? 'Your judgement is close to the reference.' : 'Your judgement deviates clearly. Read the reasons under the criteria. Deviations are allowed if you can justify them.'}</p></div>`;
  };
  const all = () => { pick(); view(); crit(); radar(); fb(); };

  $('#chk-pick').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; cur = b.dataset.k; all(); });
  $('#chk-crit').addEventListener('input', (e) => {
    const i = e.target.dataset.i; if (i === undefined) return;
    const me = ratings[cur] || CRIT.map(() => 3);
    me[+i] = +e.target.value; ratings[cur] = me; store.set('chk', ratings);
    e.target.closest('.crit').querySelector('.top span').textContent = `${me[i]} / 5${CHECK_LOGOS[cur].ref && revealed.has(cur) ? ` · ref. ${CHECK_LOGOS[cur].ref[i]}` : ''}`;
    radar(); fb();
  });
  $('#chk-reveal').addEventListener('click', () => {
    const L = CHECK_LOGOS[cur];
    if (!L.ref) { $('#chk-fb').innerHTML = `<div class="feedback info"><p><strong>There is no reference for your own logo.</strong></p><p>Ask a second person to rate your logo independently and compare both charts. Where are you furthest apart?</p></div>`; return; }
    if (revealed.has(cur)) revealed.delete(cur); else revealed.add(cur);
    store.set('chk-rev', [...revealed]);
    all();
    if (['bohnen', 'lumen', 'tech'].filter((k) => revealed.has(k)).length >= 2) markDone('ue-check');
  });
  pageHooks['ue-check'] = () => { if (cur === 'mein') view(); };
  all();
}

/* ================================================================
   Chapter 09 · Animated logos and icons
   ================================================================ */
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ANIM_LOGOS = {
  lumen: `<svg viewBox="0 0 250 90" role="img" aria-label="lumen"><circle class="a-ring" cx="45" cy="45" r="28" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="176" transform="rotate(-90 45 45)"/><path class="a-half" d="M45 17a28 28 0 0 1 0 56z" fill="currentColor"/><text class="a-text" x="90" y="58" font-family="Archivo, sans-serif" font-weight="600" font-size="38" letter-spacing="1" fill="currentColor">lumen</text></svg>`,
  fahrwerk: () => fahrwerk(1).replace('<svg', '<svg class="a-fw"'),
  prisma: `<svg viewBox="0 0 100 100" role="img" aria-label="Prisma"><path class="a-p1" d="M14 82 40 18h16L30 82z" fill="currentColor"/><path class="a-p2" d="M44 82 70 18h16L60 82z" fill="${ACC}"/></svg>`
};
function initAnimation() {
  let logo = 'lumen';
  const stage = $('#anim-stage');
  const durIn = $('#anim-dur');
  const v = $('#anim-video');
  pageHooks['animation'] = () => { if (v && !reduceMotion) v.play().catch(() => {}); };
  window.addEventListener('hashchange', () => { if (v && location.hash !== '#animation') v.pause(); });
  if (reduceMotion) $('#anim-note').textContent = 'Your system requests reduced motion. Animations only run when you start them yourself.';

  const draw = () => {
    const m = ANIM_LOGOS[logo];
    stage.innerHTML = typeof m === 'function' ? m() : m;
  };
  const play = () => {
    draw();
    const d = +durIn.value, easing = $('#anim-ease').value;
    const go = (el, kf, from, to) => el && el.animate(kf, { duration: d * (to - from), delay: d * from, easing, fill: 'both' });
    const svg = stage.querySelector('svg');
    if (logo === 'lumen') {
      go($('.a-ring', svg), [{ strokeDashoffset: 176 }, { strokeDashoffset: 0 }], 0, .5);
      const half = $('.a-half', svg); half.style.transformBox = 'fill-box'; half.style.transformOrigin = 'left center';
      go(half, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], .35, .7);
      go($('.a-text', svg), [{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }], .55, 1);
    } else if (logo === 'fahrwerk') {
      const parts = [...svg.children];
      const wheel = parts.filter((el) => el.tagName !== 'text');
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      wheel.forEach((el) => g.appendChild(el));
      svg.insertBefore(g, svg.firstChild);
      g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
      go(g, [{ transform: 'translateX(180px) rotate(360deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 0, .65);
      go($('text', svg), [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], .5, 1);
    } else {
      go($('.a-p1', svg), [{ opacity: 0, transform: 'translateY(-50px)' }, { opacity: 1, transform: 'none' }], 0, .6);
      go($('.a-p2', svg), [{ opacity: 0, transform: 'translateY(50px)' }, { opacity: 1, transform: 'none' }], .2, .8);
    }
  };
  for (const b of $$('#anim-logo button')) b.addEventListener('click', () => {
    logo = b.dataset.v;
    for (const x of $$('#anim-logo button')) x.setAttribute('aria-pressed', String(x === b));
    play();
  });
  durIn.addEventListener('input', () => { $('#anim-dur-o').textContent = durIn.value + ' ms'; });
  $('#anim-ease').addEventListener('change', play);
  $('#anim-play').addEventListener('click', play);
  draw();

  // Icon micro-interactions
  const ICON_DEMOS = [
    { id: 'menu', t: 'Menu ↔ close', d: '300 ms · morphing', svg: '<path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h16"/>' },
    { id: 'heart', t: 'Like', d: '250 ms · springy', svg: '<path class="hrt" d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>' },
    { id: 'check', t: 'Saved', d: '400 ms · line drawing', svg: '<circle cx="12" cy="12" r="9"/><path class="chk" d="M7.5 12.5l3 3 6-6.5" stroke-dasharray="14" stroke-dashoffset="14"/>' },
    { id: 'bell', t: 'Notification', d: '600 ms · swinging', svg: '<g class="bel"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></g>' },
    { id: 'load', t: 'Loading', d: '900 ms · loop', svg: '<circle cx="12" cy="12" r="8" opacity=".2"/><path class="spn" d="M12 4a8 8 0 0 1 8 8"/>' },
    { id: 'down', t: 'Download', d: '500 ms · sequence', svg: '<path class="arw" d="M12 4v10M8 10l4 4 4-4"/><path d="M5 19h14"/>' }
  ];
  $('#icon-grid').innerHTML = ICON_DEMOS.map((i) => `<button type="button" class="icon-demo" data-icon="${i.id}" aria-label="Animate ${i.t}"><svg viewBox="0 0 24 24" aria-hidden="true">${i.svg}</svg><b>${i.t}</b><span>${i.d}</span></button>`).join('');
  const spinners = new WeakMap();
  $('#icon-grid').addEventListener('click', (e) => {
    const b = e.target.closest('.icon-demo'); if (!b) return;
    const s = b.querySelector('svg');
    const fb = (el, kf, o) => { el.style.transformBox = 'fill-box'; el.style.transformOrigin = o.origin || 'center'; return el.animate(kf, o); };
    switch (b.dataset.icon) {
      case 'menu': b.classList.toggle('open'); break;
      case 'heart': {
        const on = b.classList.toggle('on');
        if (on) fb($('.hrt', s), [{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 250, easing: 'cubic-bezier(.34,1.56,.64,1)' });
        break;
      }
      case 'check': $('.chk', s).animate([{ strokeDashoffset: 14 }, { strokeDashoffset: 0 }], { duration: 400, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }); break;
      case 'bell': fb($('.bel', s), [0, 14, -12, 8, -5, 2, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600, easing: 'ease-out', origin: 'top center' }); break;
      case 'load': {
        const running = spinners.get(b);
        if (running) { running.cancel(); spinners.delete(b); }
        else spinners.set(b, fb($('.spn', s), [{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 900, iterations: Infinity, origin: '0px 8px' }));
        break;
      }
      case 'down': fb($('.arw', s), [{ transform: 'translateY(-6px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .6 }, { transform: 'translateY(1px)' }, { transform: 'none' }], { duration: 500, easing: 'ease-out' }); break;
    }
  });
}


function initKI() {
  const out = $('#pr-out');
  const build = () => {
    const rules = $$('#pr-rules input:checked').map((i) => i.value);
    out.value = `Logo design as a ${$('#pr-type').value} for ${$('#pr-brand').value.trim()}. Motif: ${$('#pr-motif').value.trim()}. Style: ${$('#pr-style').value}.` + (rules.length ? ` ${rules.join(', ')}.` : '') + ' Centred, lots of white space.';
  };
  $('#p-ki').addEventListener('input', build);
  $('#p-ki').addEventListener('change', build);
  $('#pr-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(out.value); toast('Prompt copied'); }
    catch (e) { out.focus(); out.select(); toast('Prompt selected, please copy manually'); }
  });
  build();
}

/* ================================================================
   Quiz
   ================================================================ */
const QUIZ = [
  ['Which type of logo consists exclusively of type?', ['Pictorial mark', 'Wordmark', 'Emblem', 'Abstract mark'], 1, 'The wordmark works solely through typeface, tracking and typographic details.'],
  ['What does Peirce call a “symbol”?', ['A sign that resembles what it means', 'A sign that leaves a trace', 'A sign whose meaning is based on convention', 'Every logo'], 2, 'Symbols have to be learned, such as the € sign or the “i” for information.'],
  ['Who designed the pictograms for the 1972 Olympic Games in Munich?', ['Otl Aicher', 'Paul Rand', 'Adrian Frutiger', 'Peter Behrens'], 0, 'Aicher’s team developed the pictograms on a grid of orthogonals and diagonals.'],
  ['Which principle applies to Isotype?', ['Larger quantities through larger signs', 'Larger quantities through more identical signs', 'Quantities through colour intensity', 'Quantities only as numbers'], 1, 'Otto Neurath: signs of the same size are repeated. That way the comparison stays honest.'],
  ['Why do you draw a circle slightly larger than a square of the same height?', ['So that it prints better', 'Because otherwise it looks optically smaller', 'Because of the ISO 7010 standard', 'To save space'], 1, 'The circle has less area and therefore looks smaller. The overshoot compensates for this.'],
  ['What is the clear space of a logo?', ['The legally protected part of the logo', 'A free area around the logo that stays clear of other elements', 'The area behind the logo', 'The area for the claim'], 1, 'The clear space is usually defined relative to a logo element, e.g. the height of the pictorial mark.'],
  ['What does a “responsive logo” describe?', ['An animated logo', 'A logo with several levels of complexity for different sizes', 'A logo that reacts to a click', 'A logo as a pixel graphic'], 1, 'From the full version with claim to the pictorial mark alone for the favicon.'],
  ['What colour are mandatory signs according to ISO 7010?', ['Red', 'Yellow', 'Green', 'Blue'], 3, 'Blue = mandatory, red = prohibition, yellow = warning, green = safe condition.'],
  ['Which format is best suited for a logo on the web?', ['JPG', 'GIF', 'SVG', 'TIFF'], 2, 'SVG is a vector format: losslessly scalable, small and adjustable via CSS.'],
  ['A logo shows an arrow in the space between two letters. Which Gestalt law is at work here?', ['Proximity', 'Figure and ground', 'Continuity', 'Similarity'], 1, 'The negative space becomes a figure of its own; a well-known example is the FedEx logo.'],
  ['How does a professional logo design process begin?', ['With the choice of typeface', 'With the briefing', 'With the final artwork', 'With the style guide'], 1, 'Without understanding sender, target group and competitors, there are no criteria for any design.'],
  ['How should an animated logo respond to the system setting “Reduce motion”?', ['Not at all, the animation is part of the brand', 'Play more slowly', 'Show the static logo', 'Only play the sound'], 2, 'Via prefers-reduced-motion the page recognises the wish and shows the resting final frame. That is why the static logo must work on its own.'],
  ['What is the most sensible way to use AI in logo design?', ['Use the first result directly as a logo', 'As a tool for ideas and mood boards; the final artwork is done by hand', 'Only for the type in the logo', 'Not at all, AI is forbidden'], 1, 'AI quickly delivers inspiration. Construction, vector, trademark search and justification remain the designers’ task.'],
  ['What distinguishes an emblem from a combination mark?', ['The emblem is always round', 'In the emblem, type and image are firmly joined in an enclosing shape', 'The emblem has no type', 'There is no difference'], 1, 'In the combination mark, pictorial mark and lettering can be separated; in the emblem they cannot.']
];
function initQuiz() {
  const root = $('#quiz');
  let i = 0, score = 0, answers = [];
  const render = () => {
    if (i >= QUIZ.length) {
      const pct = Math.round((score / QUIZ.length) * 100);
      const best = store.get('quiz-best', 0);
      if (score > best) store.set('quiz-best', score);
      root.innerHTML = `<div class="quiz-result"><div class="label">Your result</div><div class="big">${score}<small> / ${QUIZ.length}</small></div><p style="margin:12px auto;max-width:46ch">${pct >= 80 ? 'Very good. You have mastered the basics of logo and pictogram design.' : pct >= 50 ? 'A solid basis. Take another look at the explanations for the wrong answers.' : 'Read chapters 02 to 10 again and then try once more.'}</p><div class="dots" style="justify-content:center">${answers.map((r) => `<span class="${r ? 'ok' : 'bad'}"></span>`).join('')}</div><p class="small muted">Best result so far: ${Math.max(best, score)} / ${QUIZ.length}</p><button class="btn btn-dark" type="button" id="quiz-restart">Repeat quiz</button></div>`;
      $('#quiz-restart').addEventListener('click', () => { i = 0; score = 0; answers = []; render(); });
      return;
    }
    const [q, opts, a, ex] = QUIZ[i];
    root.innerHTML = `<div class="pq-count">Question ${i + 1} of ${QUIZ.length}</div><div class="quiz-q">${esc(q)}</div><div class="options">${shuffle(opts.map((_, k) => k)).map((k, n) => `<button type="button" class="opt" data-k="${k}"><span class="k">${'ABCD'[n]}</span>${esc(opts[k])}</button>`).join('')}</div><div id="quiz-fb"></div><div class="dots">${QUIZ.map((_, k) => `<span class="${k < answers.length ? (answers[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('')}</div>`;
    for (const b of $$('.opt', root)) b.addEventListener('click', () => {
      const k = +b.dataset.k, right = k === a;
      if (right) score++;
      answers.push(right);
      for (const x of $$('.opt', root)) { x.disabled = true; if (+x.dataset.k === a) x.classList.add('right'); }
      if (!right) b.classList.add('wrong');
      $('#quiz-fb').innerHTML = `<div class="feedback ${right ? 'ok' : 'bad'}"><p><strong>${right ? 'Correct.' : 'Unfortunately wrong.'}</strong></p><p>${esc(ex)}</p></div><button class="btn btn-dark" type="button" id="quiz-next" style="margin-top:14px">${i + 1 < QUIZ.length ? 'Next question' : 'Show result'}</button>`;
      $('#quiz-next').addEventListener('click', () => { i++; render(); });
      $('#quiz-next').focus();
    });
  };
  render();
}

/* ================================================================
   Literature
   ================================================================ */
const LIT = [
  ['1936', 'International Picture Language', 'Otto Neurath', 'London: Kegan Paul', 'Fundamental account of the Isotype picture statistics and its rules.'],
  ['1954', 'Art and Visual Perception', 'Rudolf Arnheim', 'University of California Press', 'Psychology of perception for designers, the basis for understanding the Gestalt laws.'],
  ['1972', 'Symbol Sourcebook', 'Henry Dreyfuss', 'New York: McGraw-Hill', 'Comprehensive reference work of international graphic symbols.'],
  ['1977', 'Zeichensysteme der visuellen Kommunikation', 'Otl Aicher, Martin Krampen', 'Stuttgart: Koch', 'Standard work on pictograms and wayfinding systems, with background on Munich 1972 (in German).'],
  ['1978', 'Signs and Symbols: Their Design and Meaning', 'Adrian Frutiger', 'German original “Der Mensch und seine Zeichen” · English edition London: Studio Editions, 1989', 'From dot to script: how signs come about and how they work.'],
  ['1983', 'Phänomen und Logik der Zeichen', 'Charles S. Peirce', 'ed. Helmut Pape · Frankfurt am Main: Suhrkamp', 'Peirce’s theory of signs with the distinction of icon, index and symbol (German edition; English originals in the Collected Papers).'],
  ['1985', 'A Designer’s Art', 'Paul Rand', 'New Haven: Yale University Press', 'Essays and works of one of the most influential logo designers.'],
  ['2007', 'Logo', 'Michael Evamy', 'London: Laurence King', 'More than 1,300 logos, ordered by shapes and motifs. Ideal for research.'],
  ['2008', 'Graphic Design: The New Basics', 'Ellen Lupton, Jennifer Cole Phillips', 'New York: Princeton Architectural Press', 'Basic design concepts such as point, line, plane, figure and ground.'],
  ['2009', 'Logo Design Love', 'David Airey', 'Berkeley: New Riders', 'Practical guide through the design process with many case studies.'],
  ['2017', 'Designing Brand Identity', 'Alina Wheeler', '5th ed. · Hoboken: Wiley', 'Comprehensive handbook on brand identity, process and style guides.'],
  ['Spec', 'ISO 7010 · ISO 7001 · ISO 9186', 'ISO', 'current edition', 'Safety signs, public information symbols and test methods for the comprehensibility of graphical symbols.']
];
function initLit() {
  $('#lit').innerHTML = LIT.map(([y, t, by, pub, d]) => `<div class="lit-item"><span class="yr">${y}</span><div><h3>${esc(t)}</h3><div class="by">${esc(by)} · ${esc(pub)}</div><p>${esc(d)}</p></div></div>`).join('');
}

/* ================================================================
   Index of terms
   ================================================================ */
const GL = [
  ['Abstract mark', 'Types of logo', 'Logo made of a geometric or free form without a figurative model. The meaning is entirely ascribed.', 'logoarten'],
  ['Abstraction', 'Basics', 'Simplifying a motif to a few features. The higher the degree of abstraction, the lower the resemblance to the model.', 'ue-abstraktion'],
  ['Cut-out', 'Shape', 'Deliberately empty area in a shape that is read as a figure of its own (negative shape).', 'gestaltung'],
  ['Pictorial mark', 'Types of logo', 'Logo made of a figurative pictorial sign without type.', 'logoarten'],
  ['Briefing', 'Process', 'Written description of the task with goals, target group, values and constraints. The first step in the design process.', 'prozess'],
  ['Lettermark', 'Types of logo', 'Logo made of initials or a single letter.', 'logoarten'],
  ['Claim', 'Application', 'Short slogan placed alongside the logo. It is interchangeable, the logo stays.', 'logoarten'],
  ['CMYK', 'Colour', 'Colour model of four-colour printing with cyan, magenta, yellow and black (key).', 'anwendung'],
  ['Corporate design', 'Basics', 'Visual identity of an organisation: logo, colours, typefaces, imagery and grid.', 'grundlagen'],
  ['Corporate identity', 'Basics', 'Self-image of an organisation, shown in its behaviour, communication and appearance.', 'grundlagen'],
  ['Easing', 'Animation', 'Course of the speed of a movement, e.g. gentle deceleration (ease-out) instead of uniform motion.', 'animation'],
  ['Emblem', 'Types of logo', 'Logo in which type and image are firmly joined in an enclosing shape, such as a seal or coat of arms.', 'logoarten'],
  ['Favicon', 'Application', 'Small symbol in the browser tab, usually 16 × 16 or 32 × 32 pixels.', 'ue-labor'],
  ['Figure and ground', 'Shape', 'Gestalt law: perception separates a figure from the background. Ambiguous relationships create double images.', 'gestaltung'],
  ['Gestalt laws', 'Shape', 'Rules from the psychology of perception by which we organise elements into groups and shapes, e.g. Prägnanz, proximity, similarity.', 'gestaltung'],
  ['Golden ratio', 'Shape', 'Ratio of division of about 1 : 1.618. A possible but not mandatory system of proportion.', 'gestaltung'],
  ['Icon (interface)', 'Sign', 'Pictogram in digital interfaces that stands for a function or content.', 'grundlagen'],
  ['Icon (Peirce)', 'Sign', 'Type of sign according to Peirce that is based on resemblance to what it means.', 'grundlagen'],
  ['Index', 'Sign', 'Type of sign according to Peirce that stands in a relationship of consequence or cause to what it means, such as smoke for fire.', 'grundlagen'],
  ['Isotype', 'Sign', 'International System of Typographic Picture Education. Picture statistics by Otto Neurath, Marie Reidemeister and Gerd Arntz.', 'piktogramme'],
  ['AI image generator', 'AI', 'Software that creates images from a text description (prompt). Delivers pixel images, not constructed vectors.', 'ki'],
  ['Kerning', 'Typography', 'Adjusting the space between two specific letters, e.g. in “AV” or “To”.', 'gestaltung'],
  ['Keyline', 'Shape', 'Auxiliary shape in the construction grid that defines the size and position of the basic shapes.', 'piktogramme'],
  ['Construction grid', 'Shape', 'Grid on which pictograms or pictorial marks are built so that dimensions and angles remain systematic.', 'piktogramme'],
  ['Tracking', 'Typography', 'Uniform spacing of all letters of a word.', 'ue-labor'],
  ['Lottie', 'Animation', 'Vector-based animation format (JSON), usually exported from After Effects, for web and apps.', 'animation'],
  ['Logo', 'Basics', 'Graphic identifier of a sender. Short for logotype.', 'grundlagen'],
  ['Logotype', 'Typography', 'Lettering as an identifier. Origin of the term “logo”.', 'logoarten'],
  ['Trademark', 'Basics', 'Legally protected identifier that distinguishes goods and services (in Germany: MarkenG).', 'grundlagen'],
  ['Minimum size', 'Application', 'Smallest permitted display size of a logo so that it remains recognisable.', 'anwendung'],
  ['Monogram', 'Types of logo', 'Combination of two or more letters, usually initials, into one sign.', 'logoarten'],
  ['Micro-interaction', 'Animation', 'Short animation as feedback to an action, such as a heart that fills when tapped.', 'animation'],
  ['Mood board', 'Process', 'Collage of images, colours and typefaces to agree on a visual direction.', 'prozess'],
  ['Morphing', 'Animation', 'Smooth transformation of one shape into another, e.g. a menu icon into a close cross.', 'animation'],
  ['Optical compensation', 'Shape', 'Correcting geometric dimensions so that shapes look optically the same size or aligned.', 'gestaltung'],
  ['Overshoot', 'Shape', 'Round and pointed shapes extend slightly beyond baseline and top line so that they do not look smaller.', 'gestaltung'],
  ['Pantone', 'Colour', 'Colour system for spot colours with fixed recipes.', 'anwendung'],
  ['Pictogram', 'Sign', 'Simplified pictorial representation that conveys information independently of language.', 'piktogramme'],
  ['Prägnanz', 'Shape', 'Gestalt law: simple, regular and closed shapes are perceived preferentially.', 'gestaltung'],
  ['Prompt', 'AI', 'Text instruction to an AI tool. Good prompts name content, style and constraints.', 'ki'],
  ['Reduced motion', 'Animation', 'System setting “Reduce motion”. Websites recognise it via CSS (prefers-reduced-motion) and do without animation.', 'animation'],
  ['Reduction', 'Shape', 'Leaving out all elements that are not needed for recognition and effect.', 'gestaltung'],
  ['Final artwork', 'Process', 'Precise, final elaboration of a design as a production-ready vector file.', 'prozess'],
  ['Responsive logo', 'Application', 'Logo with several variants of decreasing complexity for different sizes.', 'anwendung'],
  ['RGB / HEX', 'Colour', 'Colour model for screens of red, green and blue. HEX is the hexadecimal notation, e.g. #FF4F0F.', 'anwendung'],
  ['Clear space', 'Application', 'Free area around the logo into which no other elements may intrude.', 'anwendung'],
  ['Scribble', 'Process', 'Quick, rough hand sketch for ideation.', 'prozess'],
  ['Semiotics', 'Sign', 'The study of signs, their meaning and their use.', 'grundlagen'],
  ['Signet', 'Basics', 'Graphic sign of a sender, especially the pictorial mark. Historically the printer’s mark.', 'grundlagen'],
  ['Style guide', 'Application', 'Set of rules for using logo, colours and typefaces. Also logo manual or brand guidelines.', 'prozess'],
  ['SVG', 'Application', 'Scalable Vector Graphics: open vector format for web and apps.', 'anwendung'],
  ['Symbol', 'Sign', 'Type of sign according to Peirce whose meaning is based on convention and has to be learned.', 'grundlagen'],
  ['Vector graphic', 'Application', 'Graphic made of mathematically described paths, losslessly scalable.', 'anwendung'],
  ['Combination mark', 'Types of logo', 'Combination of pictorial mark and lettering, which can also be used separately.', 'logoarten'],
  ['Wordmark', 'Types of logo', 'Logo that consists exclusively of type.', 'logoarten'],
  ['Sign system', 'Sign', 'Family of matched signs with common design rules, e.g. a wayfinding system.', 'piktogramme']
];
function initGlossar() {
  const cats = ['All', ...[...new Set(GL.map((g) => g[1]))].sort((a, b) => a.localeCompare(b, 'en'))];
  let cat = 'All', q = '';
  $('#gl-cats').innerHTML = cats.map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  const norm = (s) => s.toLowerCase();
  const render = () => {
    const list = GL.filter((g) => (cat === 'All' || g[1] === cat) && (!q || norm(g[0] + ' ' + g[2]).includes(norm(q)))).sort((a, b) => a[0].localeCompare(b[0], 'en'));
    const letters = [...new Set(list.map((g) => g[0][0].toUpperCase()))];
    $('#gl-az').innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((L) => letters.includes(L) ? `<a href="#" data-jump="${L}">${L}</a>` : `<span>${L}</span>`).join('');
    if (!list.length) { $('#gl-list').innerHTML = `<p class="gl-empty">No term found. Check the spelling or choose “All”.</p>`; return; }
    let html = '', last = '';
    for (const [t, c, d, p] of list) {
      const L = t[0].toUpperCase();
      if (L !== last) { html += `<div class="gl-letter" id="gl-${L}">${L}</div>`; last = L; }
      html += `<div class="gl-item"><div><h3>${esc(t)}</h3><span class="cat">${esc(c)}</span></div><div><p>${esc(d)}</p><p class="see">→ <a href="#${p}">${esc(pageById(p).t)}</a></p></div></div>`;
    }
    $('#gl-list').innerHTML = html;
  };
  $('#gl-cats').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; for (const x of $$('#gl-cats .chip')) x.setAttribute('aria-pressed', String(x === b)); render(); });
  $('#gl-search').addEventListener('input', (e) => { q = e.target.value.trim(); render(); });
  $('#gl-az').addEventListener('click', (e) => { const a = e.target.closest('[data-jump]'); if (!a) return; e.preventDefault(); const t = $('#gl-' + a.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  render();
}

/* ================================================================
   Start
   ================================================================ */
function boot() {
  renderNav();
  renderTiles();
  renderPagers();
  fillLogoSlots();
  initDemos();
  initAbstraktion();
  initDeuten();
  initBaukasten();
  initSort();
  initLabor();
  initCheck();
  initAnimation();
  initKI();
  initQuiz();
  initLit();
  initGlossar();
  updateProgress();
  // Attach column headings as labels to every cell so tables stay readable as cards on phones
  for (const t of $$('.table-wrap table')) {
    const heads = $$('thead th', t).map((th) => th.textContent.trim());
    for (const tr of $$('tbody tr', t)) [...tr.children].forEach((td, i) => { if (heads[i]) td.dataset.label = heads[i]; });
  }

  $('#menu-btn').addEventListener('click', () => {
    const open = $('#app').classList.toggle('nav-open');
    $('#menu-btn').setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if ($('#app').classList.contains('nav-open') && !e.target.closest('#sidebar') && !e.target.closest('#menu-btn')) $('#app').classList.remove('nav-open');
  });
  window.addEventListener('hashchange', route);
  route();
}
boot();
})();
