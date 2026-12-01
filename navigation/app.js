(() => {
'use strict';

/* ================================================================
   Hilfsfunktionen
   ================================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = (n, d = 2) => n.toFixed(d).replace('.', ',');

// Eigener Präfix, damit sich die Lern-Apps auf derselben Domain nicht in die Quere kommen
const store = {
  get(k, d) { try { const v = localStorage.getItem('nv1:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('nv1:' + k, JSON.stringify(v)); } catch (e) { /* Speicher nicht verfügbar */ } }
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
   Navigation und Seitenstruktur
   ================================================================ */
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  struktur: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  muster: 'M3 5h18M3 12h18M3 19h18',
  responsive: 'M2 4h14v10H2zM6 18h6M9 14v4M17 8h5v12h-5zM19 17h1',
  screens: 'M4 3h7v18H4zM14 3h6v8h-6zM14 14h6v7h-6zM6 7h3M6 10h3',
  plattformen: 'M3 5h12v9H3zM1 17h16M18 7h4v12h-4zM20 16h0',
  'ue-muster': 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 17h6M17 14v6',
  literatur: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4'
};

const PAGES = [
  { id: 'home', t: 'Übersicht' },
  { id: 'struktur', t: 'Struktur zuerst', sub: 'Informationsarchitektur', group: 'Strukturieren & Gestalten' },
  { id: 'muster', t: 'Navigationsmuster', sub: 'Neun Muster im Überblick' },
  { id: 'responsive', t: 'Responsive Navigation', sub: 'Vom Monitor bis zum Smartphone' },
  { id: 'screens', t: 'Screen-Patterns', sub: 'Liste, Formular, Leerzustand' },
  { id: 'plattformen', t: 'Web und App', sub: 'Was sich unterscheidet' },
  { id: 'ue-muster', t: 'Navigationsmuster wählen', sub: 'Das passende Muster je Situation', group: 'Übung', ex: 1 },
  { id: 'literatur', t: 'Literatur', sub: 'Weiterführende Quellen', group: 'Wissen' },
  { id: 'glossar', t: 'Stichwortverzeichnis', sub: 'Begriffe von A–Z' }
];
const EX_IDS = PAGES.filter((p) => p.ex).map((p) => p.id);
const pageById = (id) => PAGES.find((p) => p.id === id);

function icon(id) { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[id]}"/></svg>`; }

function renderNav() {
  let html = '';
  for (const p of PAGES) {
    if (p.group) html += `<div class="nav-label">${esc(p.group)}</div>`;
    html += `<a href="#${p.id}" data-nav="${p.id}">${icon(p.id)}<span>${esc(p.t)}</span>${p.ex ? '<span class="done-dot" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg><span class="visually-hidden">erledigt</span></span>' : ''}</a>`;
  }
  $('#nav').innerHTML = html;
}

function renderTiles() {
  const mk = (p, num) => `<a class="ptile" href="#${p.id}" data-tile="${p.id}"><div class="art"><img class="bg" src="media/tile-${p.id}.jpg" alt="" loading="lazy">${p.ex ? '<span class="tag-ex">Übung</span><span class="tag-done" hidden>Erledigt</span>' : ''}<span class="chip-num" aria-hidden="true">${num}</span></div><div class="tile-body"><h3>${esc(p.t)}</h3><p>${esc(p.sub)}</p><span class="go">${p.ex ? 'Übung starten' : 'Kapitel öffnen'}</span></div></a>`;
  $('#tiles-theory').innerHTML = PAGES.slice(1, 6).map((p, i) => mk(p, String(i + 1).padStart(2, '0'))).join('');
  $('#tiles-ex').innerHTML = PAGES.filter((p) => p.ex).map((p) => mk(p, 'Ü' + p.ex)).join('');
  $('#tiles-know').innerHTML = [['literatur', 'Lit'], ['glossar', 'A–Z']].map(([id, n]) => mk(pageById(id), n)).join('');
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
function show(id, focus = false) {
  if (!pageById(id)) return false;
  for (const p of $$('.page')) p.classList.toggle('active', p.dataset.page === id);
  for (const a of $$('[data-nav]')) {
    if (a.dataset.nav === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  $('#app').classList.remove('nav-open');
  $('#menu-btn').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  document.title = (id === 'home' ? '' : pageById(id).t + ' · ') + 'Navigation & Interface-Patterns Lernmodul';
  // Beim Seitenwechsel den Fokus auf die neue Überschrift setzen (WCAG 2.4.3)
  if (focus) { const h = $(`#p-${id} h1`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  if (pageHooks[id]) pageHooks[id]();
  store.set('last', id);
  return true;
}
function route(e) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) { show('home', !!e); return; }
  if (show(id, !!e)) return;
  // Sprungziel innerhalb eines Kapitels, z. B. #peer-test
  const t = document.getElementById(id), pg = t && t.closest('.page');
  if (pg) { show(pg.dataset.page); t.setAttribute('tabindex', '-1'); requestAnimationFrame(() => { t.scrollIntoView({ block: 'start' }); t.focus({ preventScroll: true }); }); return; }
  if (!$('.page.active')) show('home');
}

/* ================================================================
   Fortschritt
   ================================================================ */
const done = new Set(store.get('done', []));
function setDone(id, v) {
  if (v) done.add(id); else done.delete(id);
  store.set('done', [...done]);
  updateProgress();
}
function markDone(id) {
  if (!done.has(id)) { setDone(id, true); toast('Übung als erledigt gespeichert'); }
}
function updateProgress() {
  const n = EX_IDS.filter((id) => done.has(id)).length;
  const pct = (n / EX_IDS.length) * 100 + '%';
  $('#side-count').textContent = `${n}/${EX_IDS.length}`;
  $('#side-bar').style.width = pct;
  $('#home-bar').style.width = pct;
  $('#home-count').textContent = `${n} / ${EX_IDS.length} ${EX_IDS.length === 1 ? 'Übung' : 'Übungen'}`;
  for (const id of EX_IDS) {
    const dot = $(`[data-nav="${id}"] .done-dot`); if (dot) dot.hidden = !done.has(id);
    const tag = $(`[data-tile="${id}"] .tag-done`); if (tag) tag.hidden = !done.has(id);
  }
  for (const el of $$('.ex-done')) {
    const id = el.dataset.ex, d = done.has(id);
    el.innerHTML = `<span class="state${d ? ' is-done' : ''}">${d ? '✓ Diese Übung ist erledigt.' : 'Fertig? Markieren Sie die Übung, um Ihren Fortschritt zu speichern.'}</span>
      <button class="btn ${d ? '' : 'btn-primary'}" type="button" data-toggle-done="${id}">${d ? 'Als offen markieren' : 'Als erledigt markieren'}</button>`;
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-toggle-done]');
  if (!b) return;
  const id = b.dataset.toggleDone;
  setDone(id, !done.has(id));
  toast(done.has(id) ? 'Übung als erledigt gespeichert' : 'Übung wieder offen');
  const nb = $(`[data-toggle-done="${id}"]`); if (nb) nb.focus();
});

/* Umschalter mit aria-pressed (Gruppe aus Buttons) */
function pressGroup(root, btn) {
  for (const b of $$('button', root)) b.setAttribute('aria-pressed', String(b === btn));
}

/* ================================================================
   Kapitel 03: Responsive Navigation (Demo)
   ================================================================ */
const NV_ITEMS = ['Start', 'Stundenplan', 'Mensa', 'Bibliothek', 'Räume', 'Termine', 'Profil'];
const NV_MOB = ['Start', 'Stundenplan', 'Mensa', 'Räume', 'Mehr'];
const NV_TXT = {
  wide: 'Breiter Bildschirm: Alle sieben Bereiche passen in die Top-Navigation.',
  mid: (n) => `Priority+: ${n} Bereiche bleiben sichtbar, ${7 - n} wandern unter „Mehr“. Die Reihenfolge folgt der Nutzungshäufigkeit.`,
  tabs: 'Smartphone mit Tab-Leiste: Die vier wichtigsten Bereiche sind immer sichtbar und im Daumenbereich, der Rest liegt unter „Mehr“.',
  drawer: 'Smartphone mit Seitenmenü: aufgeräumt, aber kein Bereich ist sichtbar. Untersuchungen der Nielsen Norman Group zeigen, dass versteckte Navigation seltener genutzt wird. Für Hauptbereiche ist die Tab-Leiste meist besser.',
  more: 'Mehr ▾'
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
  pageHooks.responsive = render;
  render();
}

/* ================================================================
   Übung 1: Navigationsmuster wählen
   ================================================================ */
const NM_PATTERNS = [
  ['tabbar', 'Tab-Leiste'], ['drawer', 'Seitenmenü'], ['topnav', 'Top-Navigation'], ['mega', 'Mega-Menü'],
  ['breadcrumb', 'Breadcrumbs'], ['tabs', 'Registerkarten'], ['stack', 'Hierarchische Navigation'], ['search', 'Suche'],
  ['pages', 'Seitenzahlen'], ['infinite', 'Endlos-Scrollen']
];
const NM_CASES = [
  ['Eine Fitness-App hat vier Hauptbereiche: Training, Pläne, Fortschritt und Profil. Nutzende wechseln während des Trainings oft zwischen ihnen.', ['tabbar'], 'Wenige, gleichrangige Bereiche mit häufigem Wechsel: Die Tab-Leiste hält sie sichtbar und im Daumenbereich.'],
  ['Die Website einer Hochschule hat neun Fakultäten mit jeweils vielen Studiengängen und Einrichtungen. Sie wird vor allem am Desktop genutzt.', ['mega'], 'Viele Unterbereiche lassen sich im Mega-Menü gruppiert auf einen Blick zeigen. Eine einfache Top-Navigation wäre zu flach.'],
  ['In einem Online-Shop liegt ein Sneaker vier Ebenen tief: Damen › Schuhe › Sneaker › Modell. Viele kommen direkt über eine Suchmaschine auf die Produktseite.', ['breadcrumb'], 'Breadcrumbs zeigen, wo man ist, und führen eine Ebene zurück, auch wenn man direkt auf der Seite gelandet ist.'],
  ['Eine Banking-App braucht Zugang zu Impressum, Datenschutz, Hilfe, Sprache und Abmelden. Diese Punkte werden selten genutzt.', ['drawer'], 'Selten genutzte, sekundäre Ziele dürfen hinter einem Menü liegen. Die Hauptbereiche bleiben in der Tab-Leiste.'],
  ['Die Detailseite eines Rezepts zeigt Zutaten, Zubereitung und Bewertungen. Es sind Ansichten desselben Rezepts.', ['tabs'], 'Registerkarten wechseln zwischen Ansichten desselben Inhalts, ohne den Bereich zu verlassen.'],
  ['Eine E-Mail-App führt von den Ordnern zur Liste der Nachrichten und von dort zur einzelnen Nachricht.', ['stack'], 'Von der Übersicht ins Detail und wieder zurück: Das ist hierarchische Navigation mit sichtbarem Zurück-Weg.'],
  ['Eine Notiz-App enthält Hunderte Einträge. Meist wissen die Nutzenden genau, welche Notiz sie suchen.', ['search'], 'Bei großen Beständen und klarem Ziel ist die Suche der schnellste Weg. Ordner allein würden zu langem Blättern führen.'],
  ['Die Trefferliste eines Shops: Nutzende vergleichen Produkte, öffnen einzelne und wollen danach an dieselbe Stelle zurück.', ['pages'], 'Seitenzahlen (oder „Mehr laden“) machen die Position wiederauffindbar. Endlos-Scrollen eignet sich eher für Feeds zum Stöbern.']
];
const NM_TXT = {
  choose: 'Muster wählen …', label: (i) => `Muster für Situation ${i}`, none: 'Noch kein Muster gewählt.', better: (p) => `✗ Besser: ${p}. `,
  sum: (ok, n) => `${ok} von ${n} passend gewählt.`, pass: 'Bestanden. Markieren Sie die Übung unten als erledigt.',
  fail: 'Lesen Sie die Begründungen und passen Sie Ihre Auswahl an. Die Tabelle in Kapitel 02 hilft.'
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
   Literatur
   ================================================================ */
const LIT = [
  ['2009', 'Card Sorting: Designing Usable Categories', 'Donna Spencer', 'Brooklyn: Rosenfeld Media', 'Praxisbuch zu offenem und geschlossenem Card Sorting, von der Planung bis zur Auswertung.'],
  ['2014', 'Don’t Make Me Think, Revisited', 'Steve Krug', '3. Aufl., Berkeley: New Riders', 'Klassiker zu Navigation im Web, mit dem „Kofferraumtest“ für jede Seite: Wo bin ich, was gibt es hier?'],
  ['2015', 'Information Architecture for the Web and Beyond', 'Louis Rosenfeld, Peter Morville, Jorge Arango', '4. Aufl., Sebastopol: O’Reilly', 'Standardwerk zu Organisation, Benennung, Navigation und Suche.'],
  ['2016', 'Hamburger Menus and Hidden Navigation Hurt UX Metrics', 'Kara Pernice, Raluca Budiu', 'Nielsen Norman Group, nngroup.com', 'Studie, nach der versteckte Navigation seltener genutzt wird als sichtbare.'],
  ['2020', 'Designing Interfaces', 'Jenifer Tidwell, Charles Brewer, Aynne Valencia', '3. Aufl., Sebastopol: O’Reilly', 'Sammlung bewährter Interface-Patterns für Navigation, Listen, Formulare und mobile Oberflächen.'],
  ['Norm', 'Web Content Accessibility Guidelines (WCAG) 2.2', 'W3C', 'w3.org/TR/WCAG22 · 2023', 'Unter anderem 2.4.5 Mehrere Wege, 3.2.3 Konsistente Navigation und 2.4.8 Position.'],
  ['Online', 'Human Interface Guidelines: Tab bars, Sidebars', 'Apple', 'developer.apple.com/design', 'Wann Tab-Leiste, wann Seitenleiste, wie viele Einträge.'],
  ['Online', 'Material Design 3: Navigation bar, Navigation drawer', 'Google', 'm3.material.io', 'Navigationskomponenten für Android und das Web, mit Empfehlungen für verschiedene Bildschirmgrößen.']
];

/* ================================================================
   Stichwortverzeichnis
   ================================================================ */
const GL = [
  ['Breadcrumbs', 'Muster', 'Pfadanzeige auf Websites (Start › Studium › Prüfungen), die zeigt, wo man sich in einer tiefen Hierarchie befindet.', 'muster'],
  ['Breakpoint', 'Responsive', 'Bildschirmbreite, ab der sich Layout oder Navigationsmuster ändern. Sollte sich am Inhalt orientieren, nicht an Geräten.', 'responsive'],
  ['Card Sorting', 'Struktur', 'Methode, bei der Nutzende Inhalte in Gruppen sortieren und benennen. Grundlage für eine Informationsarchitektur in ihrer Sprache.', 'struktur'],
  ['Deep Link', 'Web und App', 'Verweis, der direkt eine bestimmte Ansicht in einer App öffnet, etwa aus einer Mitteilung oder Mail.', 'plattformen'],
  ['Endlos-Scrollen', 'Muster', 'Lange Listen laden beim Scrollen automatisch nach. Geeignet für Feeds zum Stöbern, ungünstig zum Vergleichen und Wiederfinden.', 'muster'],
  ['Globale Navigation', 'Struktur', 'Navigation zu den Hauptbereichen, die überall gleich bleibt.', 'struktur'],
  ['Hierarchische Navigation', 'Muster', 'Navigation von der Übersicht ins Detail und zurück (Stack, Push), etwa Ordner › Liste › Nachricht.', 'muster'],
  ['Informationsarchitektur', 'Struktur', 'Struktur, Benennung und Zusammenhang der Inhalte eines Produkts. Die Navigation macht sie sichtbar.', 'struktur'],
  ['Kontextuelle Navigation', 'Struktur', 'Verweise im Inhalt selbst, etwa „Ähnliche Rezepte“.', 'struktur'],
  ['Leerzustand', 'Screens', 'Ansicht ohne Inhalte, etwa eine leere Liste. Sie erklärt den Grund und bietet den nächsten Schritt an.', 'screens'],
  ['Master-Detail', 'Screens', 'Liste und Detailansicht nebeneinander auf großen Bildschirmen, nacheinander auf kleinen.', 'screens'],
  ['Mega-Menü', 'Muster', 'Großes, gruppiertes Aufklappmenü für Websites mit vielen Unterbereichen.', 'muster'],
  ['Onboarding', 'Screens', 'Einführung für neue Nutzende. Kurz, überspringbar und am besten im Kontext statt als Folienstrecke.', 'screens'],
  ['Priority+', 'Responsive', 'Responsives Muster: So viele Navigationspunkte wie Platz haben bleiben sichtbar, der Rest wandert unter „Mehr“.', 'responsive'],
  ['Registerkarten', 'Muster', 'Wechseln zwischen Ansichten desselben Inhalts (Tabs, Segmented Control), nicht zwischen Bereichen.', 'muster'],
  ['Seitenmenü', 'Muster', 'Ausklappbares Menü am Rand (Navigation Drawer), meist hinter dem Menü-Symbol. Geeignet für viele oder selten genutzte Bereiche.', 'muster'],
  ['Skeleton', 'Screens', 'Platzhalter in der Form des Inhalts, der beim Laden statt einer leeren Fläche erscheint.', 'screens'],
  ['Tab-Leiste', 'Muster', 'Leiste am unteren Rand einer App mit 3–5 gleichrangigen Hauptbereichen (iOS Tab Bar, Android Navigation Bar).', 'muster'],
  ['Tree Testing', 'Struktur', 'Test der Informationsarchitektur ohne Gestaltung: Nutzende suchen Inhalte in einer reinen Baumstruktur.', 'struktur'],
  ['Utility-Navigation', 'Struktur', 'Navigation zu Hilfsfunktionen wie Konto, Sprache oder Hilfe, meist klein am Rand.', 'struktur']
];

function initLit() {
  $('#lit').innerHTML = LIT.map(([y, t, by, pub, d]) => `<div class="lit-item"><span class="yr">${y}</span><div><h3>${esc(t)}</h3><div class="by">${esc(by)} · ${esc(pub)}</div><p>${esc(d)}</p></div></div>`).join('');
}


function initGlossar() {
  const cats = ['Alle', ...[...new Set(GL.map((g) => g[1]))].sort((a, b) => a.localeCompare(b, 'de'))];
  let cat = 'Alle', q = '';
  $('#gl-cats').innerHTML = cats.map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  const norm = (s) => s.toLowerCase();
  const letterOf = (t) => (/^[0-9]/.test(t) ? '#' : t[0].toUpperCase());
  const render = () => {
    const list = GL.filter((g) => (cat === 'Alle' || g[1] === cat) && (!q || norm(g[0] + ' ' + g[2]).includes(norm(q)))).sort((a, b) => a[0].localeCompare(b[0], 'de'));
    const letters = [...new Set(list.map((g) => letterOf(g[0])))];
    $('#gl-count').textContent = `${list.length} ${list.length === 1 ? 'Begriff' : 'Begriffe'}`;
    $('#gl-az').innerHTML = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((L) => letters.includes(L) ? `<a href="#" data-jump="${L === '#' ? 'num' : L}">${L}</a>` : `<span aria-hidden="true">${L}</span>`).join('');
    if (!list.length) { $('#gl-list').innerHTML = `<p class="gl-empty">Kein Begriff gefunden. Prüfen Sie die Schreibweise oder wählen Sie „Alle“.</p>`; return; }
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
  initNavMuster();
  initLit();
  initGlossar();
  updateProgress();
  // Spaltenköpfe als Label an jede Zelle hängen, damit Tabellen auf dem Handy als Karten lesbar bleiben
  for (const t of $$('.table-wrap table')) {
    const heads = $$('thead th', t).map((th) => th.textContent.trim());
    for (const tr of $$('tbody tr', t)) [...tr.children].forEach((td, i) => { if (heads[i]) td.dataset.label = heads[i]; });
  }
  const closeNav = () => { $('#app').classList.remove('nav-open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); $('#menu-btn').setAttribute('aria-label', 'Navigation öffnen'); };
  $('#menu-btn').addEventListener('click', () => {
    const open = $('#app').classList.toggle('nav-open');
    $('#menu-btn').setAttribute('aria-expanded', String(open));
    $('#menu-btn').setAttribute('aria-label', open ? 'Navigation schließen' : 'Navigation öffnen');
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
