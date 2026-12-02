/* Lernmodul 13 · UX & Vibe Coding – Shell: Navigation, Fortschritt, Speicherung, Glossar, Quiz, Quellen, Export
   Klassisches Skript (kein ES-Modul), damit die App auch per Doppelklick auf index.html (file://) läuft.
   Weitere Dateien: data.js (Inhalte), campusbike.js (Beispiel-App), demos.js (Kapitel), labs.js (Labore), tools.js (Werkzeuge). */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const D = window.VC_DATA;

// Eigener Präfix „vc1:“, damit sich die Lern-Apps auf derselben Domain nicht überschreiben
const PREFIX = 'vc1:';
const store = {
  get(k, d) { try { const v = localStorage.getItem(PREFIX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* Speicher nicht verfügbar */ } },
  del(k) { try { localStorage.removeItem(PREFIX + k); } catch (e) { /* */ } },
  keys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(PREFIX)) out.push(k.slice(PREFIX.length)); } } catch (e) { /* */ } return out; },
  clear() { for (const k of store.keys()) store.del(k); }
};

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function download(name, text, type = 'text/markdown') {
  const blob = text instanceof Blob ? text : new Blob([text], { type: type + ';charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast(`„${name}“ wird heruntergeladen`);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('In die Zwischenablage kopiert'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('In die Zwischenablage kopiert'); } catch (e2) { toast('Kopieren nicht möglich. Bitte Text markieren und kopieren.'); }
    ta.remove();
  }
}
function pressGroup(root, btn) { for (const b of $$('button[aria-pressed]', root)) b.setAttribute('aria-pressed', String(b === btn)); }

/* ================================================================
   Seitenstruktur
   ================================================================ */
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  begriff: 'M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4',
  rolle: 'M8 8a3 3 0 1 0 0-.1zM2 20c0-3 3-5 6-5s6 2 6 5M15 7h7M15 11h5M18 15l2 2 3-4',
  prozess: 'M2 12l5-7 5 7-5 7zM12 12l5-7 5 7-5 7z',
  werkzeuge: 'M14 7l3-3 3 3-3 3zM4 20l8-8M10 4l2 2-6 6-2-2zM15 14l5 5-1 1-5-5',
  technik: 'M8 8l-5 4 5 4M16 8l5 4-5 4M13 5l-2 14',
  spezifikation: 'M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 15h7M9 19h4',
  prompting: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  designsystem: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13.5a3 3 0 1 0 .1 0z',
  interaktion: 'M5 6h6v5H5zM14 13h6v5h-6zM11 8h4a2 2 0 0 1 2 2v3M9 11v3a2 2 0 0 0 2 2h3',
  iteration: 'M20 12a8 8 0 1 1-3-6.2M20 4v5h-5',
  qualitaet: 'M11 4a7 7 0 1 0 .1 0zM16 16l5 5M8 11l2 2 4-4',
  verantwortung: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  'lab-workflow': 'M4 6h5v5H4zM15 6h5v5h-5zM9 8.5h6M12 11v4M9.5 15h5v5h-5z',
  'lab-technik': 'M3 5h18v14H3zM3 9h18M7 13l2 2-2 2M12 17h4',
  'lab-spec': 'M5 3h10l4 4v14H5zM8 10h3M8 14h3M14 10l1 1 2-2M14 14l1 1 2-2',
  'lab-prompt': 'M4 5h16v10H9l-5 4zM8 9h1M12 9h1M16 9h1',
  'lab-tokens': 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8zM7.5 11h.1M10 7h.1M15 7.5h.1',
  'lab-states': 'M6 6a2 2 0 1 0 .1 0zM18 6a2 2 0 1 0 .1 0zM12 18a2 2 0 1 0 .1 0zM8 6h8M7 8l4 8M17 8l-4 8',
  'lab-audit': 'M9 5a4 4 0 1 0 .1 0zM12 12l8 8M5 9h8M15 4l1 1 2-2',
  'lab-projekt': 'M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10',
  quiz: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4',
  builder: 'M4 4h16v4H4zM4 10h10v4H4zM4 16h16v4H4zM17 11l3 3-3 3',
  vorlagen: 'M7 3h10v4H7zM5 7h14v14H5zM9 11h6M9 15h6',
  checklisten: 'M4 6l2 2 3-3M4 12l2 2 3-3M4 18l2 2 3-3M12 7h8M12 13h8M12 19h8',
  quellen: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  daten: 'M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z'
};

const PAGES = [
  { id: 'home', t: 'Übersicht' },
  { id: 'begriff', t: 'Was ist Vibe Coding?', sub: 'Begriffe und Ansätze', group: 'A · Grundlagen', ch: 1 },
  { id: 'rolle', t: 'Die neue Rolle im Design', sub: 'Was Menschen verantworten', ch: 2 },
  { id: 'prozess', t: 'Vibe Coding im UX-Prozess', sub: 'Double Diamond und Fidelity', ch: 3 },
  { id: 'werkzeuge', t: 'Die Werkzeuglandschaft', sub: 'Fünf Kategorien und Tool-Finder', group: 'B · Methodik', ch: 4 },
  { id: 'technik', t: 'Technisches Grundwissen', sub: 'HTML, CSS, JS und Architektur', ch: 5 },
  { id: 'spezifikation', t: 'Vom Konzept zur Spezifikation', sub: 'Workflow, Anforderungen, PRD', ch: 6 },
  { id: 'prompting', t: 'Prompting und Context Engineering', sub: 'Vom Einzelprompt zum Projektkontext', group: 'C · Gestaltung', ch: 7 },
  { id: 'designsystem', t: 'Designsysteme und Kontrolle', sub: 'Tokens als Gestaltungskontext', ch: 8 },
  { id: 'interaktion', t: 'Interaktion und Anwendungslogik', sub: 'Zustände, Ereignisse, Edge Cases', ch: 9 },
  { id: 'iteration', t: 'Iterieren, Debuggen, Versionieren', sub: 'Planen bis Korrigieren', ch: 10 },
  { id: 'qualitaet', t: 'UX-Qualität und Testing', sub: 'Funktion, Usability, Accessibility', group: 'D · Qualität', ch: 11 },
  { id: 'verantwortung', t: 'Grenzen und Verantwortung', sub: 'Prototyp ist nicht Produkt', ch: 12 },
  { id: 'lab-workflow', t: 'Workflow Lab', sub: 'Die passende Methode wählen', group: 'Laborübungen', ex: 1 },
  { id: 'lab-technik', t: 'Technical Lab', sub: 'HTML, CSS und JS untersuchen', ex: 2 },
  { id: 'lab-spec', t: 'Specification Lab', sub: 'Anforderungen schärfen', ex: 3 },
  { id: 'lab-prompt', t: 'Prompt & Context Lab', sub: 'Kontext gezielt aufbauen', ex: 4 },
  { id: 'lab-tokens', t: 'Design System Lab', sub: 'Tokens definieren und exportieren', ex: 5 },
  { id: 'lab-states', t: 'Interaction Lab', sub: 'Zustände und Übergänge', ex: 6 },
  { id: 'lab-audit', t: 'Debugging & UX Audit Lab', sub: 'Fehler finden und beschreiben', ex: 7 },
  { id: 'lab-projekt', t: 'Project Lab', sub: 'UX Implementation Package', ex: 8 },
  { id: 'builder', t: 'Briefing Builder', sub: 'Spezifikation in sechs Schritten', group: 'Wissen & Werkzeuge', tool: 1 },
  { id: 'vorlagen', t: 'Vorlagenbibliothek', sub: '17 kopierbare Vorlagen', tool: 1 },
  { id: 'checklisten', t: 'Checklisten', sub: '13 Listen mit Speicherstand', tool: 1 },
  { id: 'quiz', t: 'Wissenstest', sub: '20 Fragen, sechs Fragetypen', tool: 1 },
  { id: 'glossar', t: 'Glossar', sub: 'Fachbegriffe von A–Z', tool: 1 },
  { id: 'quellen', t: 'Quellen', sub: 'Geprüftes Verzeichnis', tool: 1 },
  { id: 'daten', t: 'Zusammenfassung & Daten', sub: 'Drucken, Export, Zurücksetzen', tool: 1 }
];
const EX_IDS = PAGES.filter((p) => p.ex).map((p) => p.id);
const CH_IDS = PAGES.filter((p) => p.ch).map((p) => p.id);
const pageById = (id) => PAGES.find((p) => p.id === id);
function icon(id) { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[id]}"/></svg>`; }
const DOT = '<span class="done-dot" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg><span class="visually-hidden">erledigt</span></span>';

function renderNav() {
  let html = '';
  for (const p of PAGES) {
    if (p.group) html += `<div class="nav-label">${esc(p.group)}</div>`;
    const num = p.ch ? String(p.ch).padStart(2, '0') + ' ' : p.ex ? 'L' + p.ex + ' ' : '';
    html += `<a href="#${p.id}" data-nav="${p.id}">${icon(p.id)}<span>${num ? `<span class="vc-nav-n">${num}</span>` : ''}${esc(p.t)}</span>${p.ch || p.ex ? DOT : ''}</a>`;
  }
  $('#nav').innerHTML = html;
}

function tileArt(p) {
  return `<img class="bg" src="media/tile-${p.id}.jpg" alt="" loading="lazy" width="800" height="600">`;
}
function renderTiles() {
  const mk = (p, num) => `<a class="ptile" href="#${p.id}" data-tile="${p.id}"><div class="art">${tileArt(p)}${p.ex ? '<span class="tag-ex">Labor</span>' : ''}<span class="tag-done" hidden>Erledigt</span><span class="chip-num" aria-hidden="true">${num}</span></div><div class="tile-body"><h3>${esc(p.t)}</h3><p>${esc(p.sub || '')}</p><span class="go">${p.ex ? 'Labor starten' : p.ch ? 'Kapitel öffnen' : 'Öffnen'}</span></div></a>`;
  const parts = [['A', 1, 3], ['B', 4, 6], ['C', 7, 10], ['D', 11, 12]];
  for (const [k, a, b] of parts) $('#tiles-' + k).innerHTML = PAGES.filter((p) => p.ch >= a && p.ch <= b).map((p) => mk(p, String(p.ch).padStart(2, '0'))).join('');
  $('#tiles-ex').innerHTML = PAGES.filter((p) => p.ex).map((p) => mk(p, 'L' + p.ex)).join('');
  const TK = { builder: 'BB', vorlagen: 'V', checklisten: '✓', quiz: '?', glossar: 'A–Z', quellen: 'Lit', daten: 'PDF' };
  $('#tiles-tools').innerHTML = PAGES.filter((p) => p.tool).map((p) => mk(p, TK[p.id])).join('');
}

function renderPagers() {
  for (const el of $$('[data-pager]')) {
    const id = el.closest('.page').dataset.page;
    const i = PAGES.findIndex((p) => p.id === id);
    const prev = PAGES[i - 1], next = PAGES[i + 1];
    el.innerHTML = (prev ? `<a href="#${prev.id}"><span class="label">← Zurück</span><b>${esc(prev.t)}</b></a>` : '<span></span>') +
      (next ? `<a href="#${next.id}"><span class="label">Weiter →</span><b>${esc(next.t)}</b></a>` : '');
  }
}

const pageHooks = {};
const TITLE = 'UX & Vibe Coding Lernmodul';
function show(id, focus = false) {
  if (!pageById(id)) return false;
  for (const p of $$('.page')) p.classList.toggle('active', p.dataset.page === id);
  for (const a of $$('[data-nav]')) {
    if (a.dataset.nav === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  $('#app').classList.remove('nav-open');
  $('#menu-btn').setAttribute('aria-expanded', 'false');
  closeGl();
  window.scrollTo(0, 0);
  document.title = (id === 'home' ? '' : pageById(id).t + ' · ') + TITLE;
  if (focus) { const h = $(`#p-${id} h1`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  if (pageHooks[id]) pageHooks[id]();
  if (pageById(id).ch) { const v = new Set(store.get('visited', [])); v.add(id); store.set('visited', [...v]); }
  store.set('last', id);
  return true;
}
function route(e) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) { show('home', !!e); return; }
  if (show(id, !!e)) return;
  const t = document.getElementById(id), pg = t && t.closest('.page');
  if (pg) { show(pg.dataset.page); t.setAttribute('tabindex', '-1'); requestAnimationFrame(() => { t.scrollIntoView({ block: 'start' }); t.focus({ preventScroll: true }); }); return; }
  if (!$('.page.active')) show('home');
}

/* ================================================================
   Fortschritt: Kapitel als bearbeitet, Labore als erledigt
   ================================================================ */
const done = new Set(store.get('done', []));
function setDone(id, v) {
  if (v) done.add(id); else done.delete(id);
  store.set('done', [...done]);
  updateProgress();
}
function markDone(id) {
  if (!done.has(id)) { setDone(id, true); toast(pageById(id).ch ? 'Kapitel als bearbeitet gespeichert' : 'Labor als erledigt gespeichert'); }
}
function updateProgress() {
  const nc = CH_IDS.filter((id) => done.has(id)).length, ne = EX_IDS.filter((id) => done.has(id)).length;
  const pct = ((nc + ne) / (CH_IDS.length + EX_IDS.length)) * 100 + '%';
  $('#side-count').textContent = `${nc + ne}/${CH_IDS.length + EX_IDS.length}`;
  $('#side-bar').style.width = pct;
  $('#home-bar').style.width = pct;
  $('#home-count').textContent = `${nc} / ${CH_IDS.length} Kapitel · ${ne} / ${EX_IDS.length} Labore`;
  for (const id of [...CH_IDS, ...EX_IDS]) {
    const dot = $(`[data-nav="${id}"] .done-dot`); if (dot) dot.hidden = !done.has(id);
    const tag = $(`[data-tile="${id}"] .tag-done`); if (tag) tag.hidden = !done.has(id);
  }
  for (const el of $$('.ex-done')) {
    const id = el.dataset.ex, d = done.has(id), isCh = !!pageById(id).ch;
    const txt = isCh ? (d ? '✓ Kapitel als bearbeitet markiert.' : 'Kapitel durchgearbeitet? Markieren Sie es, um Ihren Fortschritt zu speichern.')
      : (d ? '✓ Dieses Labor ist erledigt.' : 'Fertig? Markieren Sie das Labor, um Ihren Fortschritt zu speichern.');
    el.innerHTML = `<span class="state${d ? ' is-done' : ''}">${txt}</span>
      <button class="btn ${d ? '' : 'btn-primary'}" type="button" data-toggle-done="${id}">${d ? 'Als offen markieren' : (isCh ? 'Als bearbeitet markieren' : 'Als erledigt markieren')}</button>`;
  }
  const qr = store.get('quiz-last', null);
  if ($('#home-quiz')) $('#home-quiz').textContent = qr ? `Wissenstest: zuletzt ${qr.score} von ${qr.max} Punkten` : 'Wissenstest: noch nicht bearbeitet';
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-toggle-done]');
  if (!b) return;
  const id = b.dataset.toggleDone;
  setDone(id, !done.has(id));
  toast(done.has(id) ? 'Fortschritt gespeichert' : 'Wieder als offen markiert');
  const nb = $(`[data-toggle-done="${id}"]`); if (nb) nb.focus();
});

/* ================================================================
   Glossar-Verweise im Text: <a class="gl" href="#glossar">Begriff</a>
   öffnen eine kurze Erklärung (Popover), Link zum vollständigen Glossar
   ================================================================ */
const glFind = (term) => { const t = term.toLowerCase(); return D.GL.find((g) => g[0].toLowerCase() === t || (g[4] || []).some((a) => a.toLowerCase() === t)); };
let glPop = null, glBtn = null;
function closeGl() { if (glPop) { glPop.remove(); glPop = null; if (glBtn) glBtn.setAttribute('aria-expanded', 'false'); } }
function initGlLinks() {
  for (const a of $$('a.gl')) {
    const g = glFind(a.dataset.gl || a.textContent.trim());
    if (!g) { console.warn('Glossarbegriff fehlt:', a.textContent); continue; }
    a.dataset.term = g[0];
    a.setAttribute('role', 'button');
    a.setAttribute('aria-expanded', 'false');
    a.setAttribute('aria-label', a.textContent.trim() + ' – Erklärung anzeigen');
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.gl[data-term]');
    if (!a) { if (glPop && !e.target.closest('.gl-pop')) closeGl(); return; }
    e.preventDefault();
    if (glBtn === a && glPop) { closeGl(); return; }
    closeGl();
    const g = glFind(a.dataset.term);
    glBtn = a;
    glPop = document.createElement('div');
    glPop.className = 'gl-pop';
    glPop.setAttribute('role', 'dialog');
    glPop.setAttribute('aria-label', 'Glossar: ' + g[0]);
    glPop.innerHTML = `<b>${esc(g[0])}</b><p>${esc(g[2])}</p><a href="#glossar" data-gl-open="${esc(g[0])}">Im Glossar öffnen</a><button type="button" class="gl-pop-x" aria-label="Erklärung schließen">×</button>`;
    a.after(glPop);
    a.setAttribute('aria-expanded', 'true');
    glPop.querySelector('.gl-pop-x').addEventListener('click', () => { closeGl(); a.focus(); });
    glPop.querySelector('[data-gl-open]').addEventListener('click', () => { sessionStorage.setItem('vc-gl-q', g[0]); });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && glPop) { const b = glBtn; closeGl(); if (b) b.focus(); } });
}

/* ================================================================
   Glossar-Seite
   ================================================================ */
function initGlossar() {
  const cats = ['Alle', ...[...new Set(D.GL.map((g) => g[1]))].sort((a, b) => a.localeCompare(b, 'de'))];
  let cat = 'Alle', q = '';
  $('#gl-cats').innerHTML = cats.map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  const norm = (s) => s.toLowerCase();
  const letterOf = (t) => (/^[0-9]/.test(t) ? '#' : t[0].toUpperCase());
  const render = () => {
    const list = D.GL.filter((g) => (cat === 'Alle' || g[1] === cat) && (!q || norm(g[0] + ' ' + g[2]).includes(norm(q)))).sort((a, b) => a[0].localeCompare(b[0], 'de'));
    const letters = [...new Set(list.map((g) => letterOf(g[0])))];
    $('#gl-count').textContent = `${list.length} ${list.length === 1 ? 'Begriff' : 'Begriffe'}`;
    $('#gl-az').innerHTML = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((L) => letters.includes(L) ? `<a href="#" data-jump="${L === '#' ? 'num' : L}">${L}</a>` : `<span aria-hidden="true">${L}</span>`).join('');
    if (!list.length) { $('#gl-list').innerHTML = '<p class="gl-empty">Kein Begriff gefunden. Prüfen Sie die Schreibweise oder wählen Sie „Alle“.</p>'; return; }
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
  pageHooks.glossar = () => {
    const pre = sessionStorage.getItem('vc-gl-q');
    if (pre) { sessionStorage.removeItem('vc-gl-q'); q = pre; $('#gl-search').value = pre; cat = 'Alle'; pressGroup($('#gl-cats'), $('#gl-cats [data-cat="Alle"]')); render(); }
  };
  render();
}

/* ================================================================
   Wissenstest: sechs Fragetypen, Erklärung je Antwort, Auswertung nach Themen
   Typen: single, multi, match, situation, rate (Anforderung bewerten), prompt (problematischen Prompt finden)
   ================================================================ */
function initQuiz() {
  const root = $('#quiz');
  const Q = D.QUIZ;
  let i = 0, results = [];
  const TYPE = { single: 'Eine Antwort', multi: 'Mehrere Antworten', match: 'Zuordnen', situation: 'Situation', rate: 'Anforderung bewerten', prompt: 'Prompt prüfen' };
  const finish = () => {
    const score = results.reduce((s, r) => s + r.pts, 0), max = Q.length;
    const byTopic = {};
    Q.forEach((q, k) => { const t = q.topic; byTopic[t] = byTopic[t] || { s: 0, n: 0 }; byTopic[t].s += results[k].pts; byTopic[t].n++; });
    store.set('quiz-last', { score: Math.round(score * 10) / 10, max, date: new Date().toISOString().slice(0, 10), topics: byTopic });
    const best = store.get('quiz-best', 0); if (score > best) store.set('quiz-best', Math.round(score * 10) / 10);
    updateProgress();
    const pct = Math.round((score / max) * 100);
    const rows = Object.entries(byTopic).map(([t, v]) => {
      const p = Math.round((v.s / v.n) * 100);
      const ch = D.QUIZ_TOPICS[t];
      return `<tr><td>${esc(t)}</td><td><div class="vc-meter" role="img" aria-label="${p} Prozent"><span style="width:${p}%"></span></div></td><td class="mono">${Math.round(v.s * 10) / 10} / ${v.n}</td><td>${p < 70 && ch ? `<a href="#${ch}">${esc(pageById(ch).t)} wiederholen</a>` : (p < 70 ? 'wiederholen' : 'sicher')}</td></tr>`;
    }).join('');
    root.innerHTML = `<div class="quiz-result"><div class="label">Ihr Ergebnis</div><div class="big" tabindex="-1" id="quiz-res">${Math.round(score * 10) / 10}<small> / ${max}</small></div>
      <p style="margin:12px auto;max-width:52ch">${pct >= 80 ? 'Sehr gut. Sie können KI-gestützte Entwicklung fachlich einordnen und steuern.' : pct >= 55 ? 'Solide Grundlage. Wiederholen Sie die Themen mit weniger als 70 Prozent.' : 'Arbeiten Sie die markierten Kapitel noch einmal durch und versuchen Sie es dann erneut.'}</p></div>
      <h2 class="vc-h3">Auswertung nach Themen</h2>
      <div class="table-wrap"><table class="vc-topic-table"><thead><tr><th>Thema</th><th>Anteil richtig</th><th>Punkte</th><th>Empfehlung</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="small muted">Teilpunkte gibt es bei Mehrfachauswahl und Zuordnungen. Ergebnis, Datum und Themenwerte werden lokal in Ihrem Browser gespeichert.</p>
      <div class="row-btns"><button class="btn btn-primary" type="button" id="quiz-restart">Test wiederholen</button><button class="btn" type="button" id="quiz-wrong">Nur falsch beantwortete Fragen wiederholen</button></div>`;
    $('#quiz-res').focus();
    $('#quiz-restart').addEventListener('click', () => { order = Q.map((_, k) => k); i = 0; results = []; render(true); });
    const wrong = results.map((r, k) => (r.pts < 1 ? k : -1)).filter((k) => k >= 0);
    $('#quiz-wrong').disabled = !wrong.length;
    $('#quiz-wrong').addEventListener('click', () => { retry = wrong; i = 0; render(true); });
  };
  let order = Q.map((_, k) => k), retry = null;
  const render = (focus) => {
    const list = retry || order;
    if (i >= list.length) {
      if (retry) { retry = null; i = Q.length; finish(); return; }
      finish(); return;
    }
    const k = list[i], q = Q[k];
    let body = '';
    if (q.type === 'match') {
      body = `<div class="vc-match">${q.items.map((it, n) => `<label class="vc-match-row"><span>${esc(it[0])}</span><select data-n="${n}"><option value="">Bitte wählen</option>${q.cats.map((c, ci) => `<option value="${ci}">${esc(c)}</option>`).join('')}</select></label>`).join('')}</div>`;
    } else {
      const multi = q.type === 'multi';
      body = `<div class="options" role="group" aria-label="Antwortmöglichkeiten">${shuffle(q.opts.map((_, n) => n)).map((n, pos) => `<button type="button" class="opt" data-k="${n}" ${multi ? 'aria-pressed="false"' : ''}><span class="k">${multi ? '☐' : String.fromCharCode(65 + pos)}</span><span>${esc(q.opts[n][0])}</span></button>`).join('')}</div>`;
    }
    const needsCheck = q.type === 'multi' || q.type === 'match';
    root.innerHTML = `<div class="pq-count">Frage ${i + 1} von ${list.length}${retry ? ' · Wiederholung' : ''} · <span class="vc-qtype">${TYPE[q.type]}</span> · ${esc(q.topic)}</div>
      ${q.ctx ? `<div class="vc-qctx">${q.ctx}</div>` : ''}
      <h2 class="quiz-q" tabindex="-1" id="quiz-q">${esc(q.q)}</h2>${q.type === 'multi' ? '<p class="small muted">Mehrere Antworten können richtig sein.</p>' : ''}
      ${body}
      ${needsCheck ? '<button class="btn btn-primary" type="button" id="quiz-check" style="margin-top:14px">Antwort prüfen</button>' : ''}
      <div id="quiz-fb"></div>`;
    if (focus) $('#quiz-q').focus();
    const reveal = (pts, html) => {
      results[k] = { pts };
      const cls = pts >= 1 ? 'ok' : pts > 0 ? 'info' : 'bad';
      $('#quiz-fb').innerHTML = `<div class="feedback ${cls}" role="status"><p><strong>${pts >= 1 ? 'Richtig.' : pts > 0 ? `Teilweise richtig (${Math.round(pts * 100)} %).` : 'Leider nicht richtig.'}</strong></p>${html}</div><button class="btn btn-dark" type="button" id="quiz-next" style="margin-top:14px">${i + 1 < list.length ? 'Nächste Frage' : 'Zur Auswertung'}</button>`;
      $('#quiz-next').addEventListener('click', () => { i++; render(true); });
      $('#quiz-next').focus();
    };
    const optExpl = () => `<ul class="vc-expl">${q.opts.map((o) => `<li class="${o[1] ? 'is-right' : 'is-wrong'}"><b>${o[1] ? 'Richtig' : 'Falsch'}:</b> ${esc(o[0])} – ${esc(o[2])}</li>`).join('')}</ul>`;
    if (q.type === 'match') {
      $('#quiz-check').addEventListener('click', () => {
        const sels = $$('select', root);
        if (sels.some((s) => s.value === '')) { toast('Bitte ordnen Sie alle Einträge zu.'); return; }
        let ok = 0;
        sels.forEach((s) => { const n = +s.dataset.n, r = +s.value === q.items[n][1]; if (r) ok++; s.disabled = true; s.closest('.vc-match-row').classList.add(r ? 'is-right' : 'is-wrong'); });
        $('#quiz-check').remove();
        reveal(ok / q.items.length, `<ul class="vc-expl">${q.items.map((it) => `<li><b>${esc(it[0])}</b> → ${esc(q.cats[it[1]])}: ${esc(it[2])}</li>`).join('')}</ul>`);
      });
    } else if (q.type === 'multi') {
      for (const b of $$('.opt', root)) b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); b.querySelector('.k').textContent = on ? '☑' : '☐'; });
      $('#quiz-check').addEventListener('click', () => {
        const btns = $$('.opt', root);
        if (!btns.some((b) => b.getAttribute('aria-pressed') === 'true')) { toast('Bitte wählen Sie mindestens eine Antwort.'); return; }
        let ok = 0;
        btns.forEach((b) => { const n = +b.dataset.k, sel = b.getAttribute('aria-pressed') === 'true', r = q.opts[n][1]; if (sel === r) ok++; b.disabled = true; if (r) b.classList.add('right'); else if (sel) b.classList.add('wrong'); });
        $('#quiz-check').remove();
        reveal(ok === btns.length ? 1 : Math.max(0, (ok - (btns.length - ok)) / btns.length), optExpl());
      });
    } else {
      for (const b of $$('.opt', root)) b.addEventListener('click', () => {
        const n = +b.dataset.k, right = !!q.opts[n][1];
        for (const x of $$('.opt', root)) { x.disabled = true; if (q.opts[+x.dataset.k][1]) x.classList.add('right'); }
        if (!right) b.classList.add('wrong');
        reveal(right ? 1 : 0, optExpl());
      });
    }
  };
  render();
}

/* ================================================================
   Quellen
   ================================================================ */
function initQuellen() {
  const groups = [...new Set(D.LIT.map((l) => l.g))];
  $('#lit').innerHTML = groups.map((g) => `<h2 class="vc-h3">${esc(g)}</h2>` + D.LIT.filter((l) => l.g === g).map((l) => `<div class="lit-item" id="q-${l.id}"><span class="yr">${esc(l.y)}</span><div><h3>${esc(l.t)}</h3><div class="by">${esc(l.a)} · ${esc(l.p)}</div>${l.u ? `<p class="small"><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.u.replace(/^https?:\/\//, ''))}</a></p>` : ''}<p>${esc(l.d)}</p></div></div>`).join('')).join('');
}

/* ================================================================
   Zusammenfassung, Druck, Datenverwaltung
   ================================================================ */
function initDaten() {
  const sum = $('#vc-summary');
  sum.innerHTML = CH_IDS.map((id) => {
    const sec = $(`#p-${id}`), box = sec && sec.querySelector('.vc-summary');
    return `<section class="vc-sum-ch"><h2>${String(pageById(id).ch).padStart(2, '0')} · ${esc(pageById(id).t)}</h2>${box ? box.querySelector('ul').outerHTML : ''}</section>`;
  }).join('');
  $('#vc-print').addEventListener('click', () => window.print());
  const renderStore = () => {
    const ks = store.keys();
    const LABEL = { done: 'Bearbeitete Kapitel und erledigte Labore', visited: 'Besuchte Kapitel', last: 'Zuletzt geöffnete Seite', 'quiz-last': 'Letztes Quizergebnis', 'quiz-best': 'Bestes Quizergebnis', checklists: 'Checklisten', builder: 'Briefing Builder (Spezifikation)', 'spec-mini': 'Spec-Builder kompakt (Kapitel 06)', package: 'UX Implementation Package', tokens: 'Design Tokens', 'tokens-lab': 'Design Tokens (Labor)', 'cb-res': 'Campus-Bike-Reservierung (Demo)', labs: 'Laborstände' };
    $('#vc-store').innerHTML = ks.length ? ks.sort().map((k) => `<li><span>${esc(LABEL[k] || k)}</span><button type="button" class="btn btn-sm" data-del="${esc(k)}">Löschen</button></li>`).join('') : '<li class="muted">Keine Daten gespeichert.</li>';
  };
  $('#vc-store').addEventListener('click', (e) => { const b = e.target.closest('[data-del]'); if (!b) return; store.del(b.dataset.del); toast('Eintrag gelöscht. Seite wird neu geladen.'); setTimeout(() => location.reload(), 700); });
  $('#vc-reset-all').addEventListener('click', () => {
    if (!confirm('Alle gespeicherten Daten dieses Moduls löschen? Fortschritt, Quizergebnisse, Checklisten und Spezifikationen gehen verloren. Andere Lern-Apps sind nicht betroffen.')) return;
    store.clear(); toast('Alle Daten dieses Moduls gelöscht'); setTimeout(() => { location.hash = '#home'; location.reload(); }, 700);
  });
  $('#vc-export-json').addEventListener('click', () => {
    const o = {}; for (const k of store.keys()) o[k] = store.get(k, null);
    download('ux-vibe-coding-sicherung.json', JSON.stringify({ modul: 'UX & Vibe Coding', version: 1, datum: new Date().toISOString(), daten: o }, null, 2), 'application/json');
  });
  $('#vc-import-json').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then((t) => {
      try { const o = JSON.parse(t); if (!o.daten) throw new Error(); for (const [k, v] of Object.entries(o.daten)) store.set(k, v); toast('Sicherung wiederhergestellt. Seite wird neu geladen.'); setTimeout(() => location.reload(), 800); }
      catch (err) { toast('Die Datei ist keine gültige Sicherung dieses Moduls.'); }
    });
  });
  pageHooks.daten = renderStore;
  renderStore();
}

/* ================================================================
   Start
   ================================================================ */
const inits = [];
window.VC = { $, $$, esc, shuffle, store, toast, download, copy, pressGroup, markDone, pageHooks, pageById, PAGES, inits, isDone: (id) => done.has(id) };

function boot() {
  renderNav();
  renderTiles();
  renderPagers();
  initGlLinks();
  initGlossar();
  initQuiz();
  initQuellen();
  for (const f of inits) { try { f(); } catch (err) { console.error(err); } }
  initDaten();
  updateProgress();
  for (const t of $$('.table-wrap table')) {
    const heads = $$('thead th', t).map((th) => th.textContent.trim());
    for (const tr of $$('tbody tr', t)) [...tr.children].forEach((td, n) => { if (heads[n] && !td.dataset.label) td.dataset.label = heads[n]; });
  }
  for (const b of $$('[data-print]')) b.addEventListener('click', () => window.print());
  const closeNav = () => { $('#app').classList.remove('nav-open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); $('#menu-btn').setAttribute('aria-label', 'Navigation öffnen'); };
  $('#menu-btn').addEventListener('click', () => {
    const open = $('#app').classList.toggle('nav-open');
    $('#menu-btn').setAttribute('aria-expanded', String(open));
    $('#menu-btn').setAttribute('aria-label', open ? 'Navigation schließen' : 'Navigation öffnen');
  });
  document.addEventListener('click', (e) => { if ($('#app').classList.contains('nav-open') && !e.target.closest('#sidebar') && !e.target.closest('#menu-btn')) closeNav(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#app').classList.contains('nav-open')) { closeNav(); $('#menu-btn').focus(); } });
  const last = store.get('last', null);
  if (last && last !== 'home' && pageById(last) && $('#vc-resume')) { $('#vc-resume').hidden = false; $('#vc-resume').href = '#' + last; $('#vc-resume b').textContent = pageById(last).t; }
  window.addEventListener('hashchange', route);
  route();
}
window.addEventListener('DOMContentLoaded', boot);
})();
