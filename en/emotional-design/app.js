import { chapters, ebenen, mikro, meldungen, sensoren, chat, galerie } from './kapitel.js?v=2';
import { terms, quiz, literature } from './wissen.js?v=2';
import { momente, checkliste } from './uebungen.js?v=1';
import { zustaende, toene, texte, band, regeln } from './labor.js?v=1';
import { bilder } from './bilder.js?v=2';
import { diagramme } from './diagramme.js?v=2';
import { makeDocx } from './docx.js?v=1';

/* Module number in one place (overview, title, exports) */
const MODUL = '14';
const NAME = 'Emotional Design & Affective Computing';
const KURZ = 'ED';

const $ = (s) => document.querySelector(s);
const content = $('#fu-content');
const sidebar = $('#sidebar');
const menu = $('.menu-btn');
const storageKey = 'emotional-design:v1-en';
const MEDIA = '../../emotional-design/img/';
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n) => (n >= 0 ? '+' : '−') + Math.abs(n).toFixed(1);

/* Timers and animations of the current page, clean up when changing page */
let cleanups = [];
const later = (fn, ms) => { const id = setTimeout(fn, ms); cleanups.push(() => clearTimeout(id)); return id; };
function cleanup() { cleanups.forEach((f) => f()); cleanups = []; }

/* Pages in the order of the seven parts */
const ch = (id) => chapters.find((c) => c.id === id);
const pages = [
  { id: 'home', title: 'Overview', icon: 'grid' },
  { ...ch('emotionen'), teil: 1, art: 'kapitel' },
  { id: 'u-circumplex', teil: 1, art: 'uebung', period: 'Part 1 · Exercise', title: 'Moments in the Circumplex', subtitle: 'Place eight interface moments by valence and arousal, by dragging or with the arrow keys', icon: 'target' },
  { ...ch('joy'), teil: 2, art: 'kapitel' },
  { ...ch('handwerk'), teil: 3, art: 'kapitel' },
  { ...ch('affective'), teil: 4, art: 'kapitel' },
  { id: 'u-labor', teil: 5, art: 'uebung', period: 'Part 5 · Lab', title: 'Lab: the Adaptive Mixing Desk', subtitle: 'Simulate the users’ state and adjust the tone, colour temperature and kinetics of a checkout in real time', icon: 'lab' },
  { ...ch('ethik'), teil: 6, art: 'kapitel' },
  { id: 'u-check', teil: 7, art: 'uebung', period: 'Part 7 · Reflection', title: 'Is This Feature Manipulative?', subtitle: 'Check a feature with ten questions, record insights and export them as a Word document or Markdown', icon: 'check' },
  { id: 'quiz', teil: 7, art: 'quiz', period: 'Part 7 · Quiz', title: 'Emotional Design Quiz', subtitle: `${quiz.length} questions on models, design levels, emotion recognition and ethics`, icon: 'quiz' },
  { id: 'glossar', art: 'wissen', title: 'Glossary', subtitle: `${terms.length} terms from action unit to valence`, icon: 'book', chip: 'A–Z' },
  { id: 'literatur', art: 'wissen', title: 'Literature and Image Credits', subtitle: 'Basic texts, studies, legal sources and credits', icon: 'book', chip: 'L' }
];
const teilPages = pages.filter((p) => p.teil);
const wissenPages = pages.filter((p) => p.art === 'wissen');
const tiles = { emotionen: { fig: 'circ' }, joy: { tile: 'objekte' }, handwerk: { tile: 'mikro' }, affective: { tile: 'sensoren' }, 'u-labor': { tile: 'mischpult' }, ethik: { tile: 'hoersaal' }, literatur: { tile: 'hero' } };
const chipOf = (p) => p.chip || (p.art === 'uebung' ? `${p.teil}·Ex` : p.art === 'quiz' ? `${p.teil}·?` : `0${p.teil}`);

const icons = {
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  book: 'M12 6v14M12 6C9 4 6 4 3 5v13c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 1Z',
  chapter: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7m-7 4h5',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
  tool: 'M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9a4 4 0 0 0-2-2Z',
  sensor: 'M3 12h4l2-6 4 12 2-6h6',
  target: 'M12 3v18M3 12h18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z',
  shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4',
  lab: 'M4 21V14M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  check: 'M4 12l5 5L20 6',
  quiz: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01'
};
const icon = (n) => `<svg class="icon-svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n] || icons.chapter}"/></svg>`;

let stored = {};
try { stored = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
const done = stored.done || {};
const drafts = stored.drafts || {};
const pos = stored.pos || {};
const labor = stored.labor || { zustand: 80, ton: 85, temperatur: 70, kinetik: 85, beruehrt: [] };
const antworten = stored.antworten || {};
function save() { try { localStorage.setItem(storageKey, JSON.stringify({ done, drafts, pos, labor, antworten })); } catch {} }
function markDone(id) { if (!done[id]) { done[id] = true; save(); sidebar.querySelector(`[href="#${id}"]`)?.classList.add('story-done'); } }
function wireDrafts(root = content) { root.querySelectorAll('[data-draft]').forEach((f) => { f.value = drafts[f.dataset.draft] || ''; f.addEventListener('input', () => { drafts[f.dataset.draft] = f.value; save(); }); }); }
const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
const announce = (t) => { const r = $('#ed-live'); if (r) { r.textContent = ''; later(() => { r.textContent = t; }, 30); } };

/* ---------- Navigation ---------- */
const navItem = (page, label) => `<a class="nav-item" href="#${page.id}"><span class="nav-icon">${icon(page.icon || 'chapter')}</span>${label || page.title}</a>`;
const navLabel = (p) => p.art === 'uebung' ? `Ex. · ${p.title}` : p.art === 'quiz' ? `Quiz` : p.title;
$('#fu-nav').innerHTML = [
  navItem(pages[0]),
  ...[1, 2, 3, 4, 5, 6, 7].flatMap((n) => [`<div class="nav-section-label">Part ${n}</div>`, ...teilPages.filter((p) => p.teil === n).map((p) => navItem(p, navLabel(p)))]),
  '<div class="nav-section-label">Knowledge</div>',
  ...wissenPages.map((p) => navItem(p))
].join('');

/* ---------- Images and diagrams ---------- */
function figure(key) {
  const b = bilder[key];
  if (!b) return '';
  return `<figure class="dg-fig"><img src="${MEDIA}${b.file}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy">
    <span class="ki-badge" aria-hidden="true">AI-generated</span>
    <figcaption>${esc(b.caption)} <span class="dg-credit">AI-generated with Magnific, mood image without a real model</span></figcaption></figure>`;
}
function diagram(key) {
  const d = diagramme[key];
  if (!d) return '';
  return `<figure class="dg-fig sc-diagram">${d.svg.replace('role="img">', `role="img" aria-label="${esc(d.alt)}">`)}<figcaption>${esc(d.caption)} <span class="dg-credit">Schematic drawing</span></figcaption></figure>`;
}
const circTile = `<svg viewBox="0 0 320 200"><circle cx="160" cy="100" r="70" class="sc-d-soft"/><line x1="70" y1="100" x2="250" y2="100" class="sc-d-line"/><line x1="160" y1="15" x2="160" y2="185" class="sc-d-line"/>${[[0.8, 0.6], [-0.7, 0.7], [0.6, -0.6], [-0.5, -0.5], [0.2, 0.9]].map(([v, a]) => `<circle cx="${160 + v * 70}" cy="${100 - a * 70}" r="7" class="sc-d-accent"/>`).join('')}</svg>`;
function tileArt(page) {
  const t = tiles[page.id] || {};
  const b = t.tile && bilder[t.tile];
  const badge = done[page.id] ? '<span class="tag-done">Done</span>' : '';
  const art = b ? `<img src="${MEDIA}${b.file}" alt="" width="${b.w}" height="${b.h}" loading="lazy"><span class="ki-badge" aria-hidden="true">AI-generated</span>`
    : t.fig === 'circ' ? `<span class="sc-tile-fig" aria-hidden="true">${circTile}</span>`
    : `<span class="dg-tile-icon" aria-hidden="true">${icon(page.icon || 'chapter')}</span>`;
  return `<div class="art${b ? '' : ' art-plain'}">${art}${badge}<span class="chip-num" aria-hidden="true">${chipOf(page)}</span></div>`;
}
const goLabel = (p) => ({ kapitel: 'Read chapter', uebung: p.id === 'u-labor' ? 'Open lab' : 'Start exercise', quiz: 'Start quiz', wissen: 'Open' })[p.art];
const tile = (page) => `<li><a class="ptile" href="#${page.id}">${tileArt(page)}
  <div class="tile-body"><h3>${page.title}</h3><p>${page.period ? `${page.period} · ` : ''}${page.lead ? page.lead.split('. ')[0] + '.' : page.subtitle}</p><span class="go">${goLabel(page)}</span></div></a></li>`;

/* ---------- Overview ---------- */
function overview() {
  const count = teilPages.filter(({ id }) => done[id]).length;
  return `<div class="home">
    <section class="home-hero">
      <div>
        <div class="mod-chip" aria-hidden="true">${KURZ}</div>
        <p class="hero-eyebrow">Learning module ${MODUL} · Master’s specialisation in media informatics</p>
        <h1>${NAME}</h1>
        <p class="hero-lead">How people feel, how interfaces evoke feelings and how machines try to recognise them: from Ekman and Russell via Norman’s three levels and microinteractions to emotion recognition, bias and the limits drawn by the AI Act. In the lab you adapt an interface to the users’ state.</p>
        <div class="hero-actions"><div class="hero-cta">
          <a class="btn btn-primary" href="#emotionen">Start module <span aria-hidden="true">→</span></a>
          <a class="btn" href="#u-labor">Straight to the lab</a>
        </div>
          <a class="btn btn-download" href="downloads/emotional-design-summary.pdf" download aria-label="Summary as PDF, 2 pages, 196 KB">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>
            Summary as PDF
          </a>
        </div>
        <p class="hero-meta"><span><b>7</b> parts</span><span><b>${chapters.length}</b> chapters</span><span><b>1</b> lab</span><span><b>2</b> exercises</span><span><b>${quiz.length}</b> quiz questions</span><span>approx. <b>4 hrs</b></span></p>
      </div>
      <figure class="hero-media">
        <img src="${MEDIA}hero.webp" alt="${esc(bilder.hero.alt)}" width="1200" height="896" fetchpriority="high">
        <figcaption class="ki-badge">AI-generated</figcaption>
      </figure>
    </section>
    <div class="progress-band">
      <label class="label" for="home-progress">Your progress</label>
      <progress id="home-progress" max="${teilPages.length}" value="${count}"></progress>
      <b>${count} / ${teilPages.length} stations</b>
    </div>
    <div class="home-section-label"><h2>Seven parts</h2><span>Chapters, exercises, lab and quiz</span></div>
    <ul class="tiles">${teilPages.map(tile).join('')}</ul>
    <div class="home-section-label"><h2>Knowledge</h2><span>Look up</span></div>
    <ul class="tiles">${wissenPages.map(tile).join('')}</ul>
    <p class="footer-note">Learning module ${MODUL} · Learning apps Design &amp; UX · Karlsruhe University of Applied Sciences, Faculty IWI · Photos AI-generated (Magnific), schematic drawings own illustration · Sensor dashboard fully simulated: no camera, no microphone, no data collection · Legal notes are a learning aid, not legal advice</p>
  </div>`;
}

const section = (title, body, panel = false, cls = '') => `<section class="story-section${panel ? ' story-panel' : ''}${cls ? ' ' + cls : ''}"><h2>${title}</h2>${body}</section>`;
function table(t) {
  return `<div class="sc-table-wrap" tabindex="0" role="region" aria-label="Table"><table class="sc-table"><thead><tr>${t.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

/* ---------- Demo: three levels after Norman ---------- */
function demoEbenen() {
  return `<div class="ed-levels">
    <div class="ed-switches" role="group" aria-label="Switch on design levels">${ebenen.map((e) => `<button type="button" class="ed-switch" role="switch" aria-checked="false" data-level="${e.id}"><span class="ed-switch-track" aria-hidden="true"><span></span></span>${e.name} <small>${e.en}</small></button>`).join('')}</div>
    <div class="ed-dash" id="ed-dash" aria-label="Example dashboard of a learning app" role="region">
      <div class="ed-dash-hero"><span class="ed-dash-illu" aria-hidden="true"></span><div><p class="ed-dash-hi">Learning</p><p class="ed-dash-sub">3 tasks open</p></div></div>
      <div class="ed-dash-streak" hidden><span>Learned <b>12 days in a row</b>. You are on track for your goal “exam in July”.</span><span class="ed-badge" aria-hidden="true">★</span></div>
      <ul class="ed-dash-tasks">
        <li><span class="ed-task-name">Read chapter 3</span><button type="button" class="ed-task-btn" data-task="0"><span class="ed-ico" aria-hidden="true">○</span><span class="ed-lbl">Mark as done</span></button></li>
        <li><span class="ed-task-name">Typography quiz</span><button type="button" class="ed-task-btn" data-task="1"><span class="ed-ico" aria-hidden="true">○</span><span class="ed-lbl">Mark as done</span></button></li>
        <li><span class="ed-task-name">Grid exercise</span><button type="button" class="ed-task-btn" data-task="2"><span class="ed-ico" aria-hidden="true">○</span><span class="ed-lbl">Mark as done</span></button></li>
      </ul>
      <p class="ed-dash-toast" role="status"></p>
    </div>
    <ul class="ed-level-notes" aria-live="polite">${ebenen.map((e) => `<li data-note="${e.id}"><b>${e.name}:</b> <span>${e.aus}</span></li>`).join('')}</ul>
  </div>`;
}
function wireEbenen() {
  const dash = $('#ed-dash'); if (!dash) return;
  const st = { visceral: false, behavioral: false, reflective: false }, erledigt = [false, false, false];
  const render = () => {
    Object.entries(st).forEach(([k, v]) => dash.classList.toggle(`on-${k}`, v));
    dash.querySelector('.ed-dash-streak').hidden = !st.reflective;
    dash.querySelector('.ed-dash-hi').textContent = st.reflective ? 'Good to have you back' : 'Learning';
    dash.querySelector('.ed-dash-sub').textContent = `${erledigt.filter((x) => !x).length} tasks open`;
    dash.querySelectorAll('.ed-task-btn').forEach((b, i) => {
      b.querySelector('.ed-ico').textContent = erledigt[i] && st.behavioral ? '✓' : '○';
      b.classList.toggle('is-done', erledigt[i] && st.behavioral);
      b.querySelector('.ed-lbl').textContent = erledigt[i] && st.behavioral ? 'Done' : 'Mark as done';
      b.setAttribute('aria-label', st.behavioral ? (erledigt[i] ? `${b.previousElementSibling.textContent}: done, undo` : `Mark ${b.previousElementSibling.textContent} as done`) : 'Action');
    });
    ebenen.forEach((e) => { content.querySelector(`[data-note="${e.id}"] span`).textContent = st[e.id] ? e.an : e.aus; });
  };
  content.querySelectorAll('.ed-switch').forEach((b) => b.onclick = () => { st[b.dataset.level] = !st[b.dataset.level]; b.setAttribute('aria-checked', String(st[b.dataset.level])); render(); });
  dash.querySelectorAll('.ed-task-btn').forEach((b) => b.onclick = () => {
    if (!st.behavioral) return; /* without the behavioural level: no visible effect */
    const i = Number(b.dataset.task); erledigt[i] = !erledigt[i]; render();
    dash.querySelector('.ed-dash-toast').textContent = erledigt[i] ? `“${b.previousElementSibling.textContent}” done. Undo: click again.` : 'Undone.';
  });
  render();
}

/* ---------- Demo: Microinteractions ---------- */
const TEILE = ['Trigger', 'Rules', 'Feedback', 'Loops and modes'];
function demoMikro() {
  const widget = {
    copy: '<button type="button" class="btn ed-copy" id="mi-copy"><span class="ed-copy-ico" aria-hidden="true">⧉</span><span class="ed-copy-txt">Copy link</span></button>',
    fav: '<button type="button" class="ed-fav" id="mi-fav" aria-pressed="false" aria-label="Save as favourite"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button><span class="ed-fav-n" id="mi-fav-n">41</span>',
    pw: '<label for="mi-pw" class="dg-sr">Example password</label><input type="text" id="mi-pw" class="ed-pw" autocomplete="off" spellcheck="false" placeholder="Type an example"><div class="ed-meter" aria-hidden="true"><span id="mi-bar"></span></div><p class="ed-pw-txt" id="mi-pw-txt" aria-live="polite">Still empty. Type an example, not a real password.</p>'
  };
  return `<ul class="ed-mikro">${mikro.map((m) => `<li class="ed-mi"><h3>${m.titel}</h3><div class="ed-mi-stage">${widget[m.id]}</div>
    <dl>${m.teile.map((x, i) => `<dt>${TEILE[i]}</dt><dd>${x}</dd>`).join('')}</dl></li>`).join('')}</ul>`;
}
function wireMikro() {
  const copy = $('#mi-copy'); if (!copy) return;
  copy.onclick = () => {
    copy.classList.add('is-ok'); copy.querySelector('.ed-copy-ico').textContent = '✓'; copy.querySelector('.ed-copy-txt').textContent = 'Copied';
    later(() => { copy.classList.remove('is-ok'); copy.querySelector('.ed-copy-ico').textContent = '⧉'; copy.querySelector('.ed-copy-txt').textContent = 'Copy link'; }, 2000);
  };
  const fav = $('#mi-fav'), n = $('#mi-fav-n');
  fav.onclick = () => {
    const on = fav.getAttribute('aria-pressed') !== 'true';
    fav.setAttribute('aria-pressed', String(on)); fav.setAttribute('aria-label', on ? 'Remove favourite' : 'Save as favourite');
    n.textContent = on ? '42' : '41';
    if (on && !reduced()) fav.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  };
  const pw = $('#mi-pw'), bar = $('#mi-bar'), txt = $('#mi-pw-txt');
  pw.oninput = () => {
    const v = pw.value, kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(v)).length;
    const s = !v ? 0 : Math.min(4, Math.floor(v.length / 4) + (kinds >= 3 ? 1 : 0));
    const fehlt = [v.length < 12 ? 'at least 12 characters' : '', kinds < 3 ? 'digits or special characters' : ''].filter(Boolean);
    bar.style.width = `${s * 25}%`; bar.dataset.s = String(s);
    txt.textContent = !v ? 'Still empty. Type an example, not a real password.' : `${['Very weak', 'Weak', 'Medium', 'Good', 'Strong'][s]}.${fehlt.length ? ` Would still help: ${fehlt.join(' and ')}.` : ' Great.'}`;
  };
}

/* ---------- Demo: before and after ---------- */
function demoVorher() {
  return `<div class="fu-ab-actions"><button type="button" class="btn" id="vn-all">Flip all</button></div>
    <ul class="ed-vn">${meldungen.map(([s, a, b, w], i) => `<li><button type="button" class="ed-vn-card" aria-pressed="false" data-i="${i}">
      <span class="ed-vn-side ed-vn-a"><small>Before · ${s}</small><b>${a}</b><i>Flip for the revised version</i></span>
      <span class="ed-vn-side ed-vn-b"><small>After · ${s}</small><b>${b}</b><i>${w}</i></span></button></li>`).join('')}</ul>`;
}
function wireVorher() {
  const list = content.querySelector('.ed-vn'); if (!list) return;
  list.onclick = (e) => { const b = e.target.closest('.ed-vn-card'); if (b) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); };
  $('#vn-all').onclick = () => { const all = [...list.querySelectorAll('.ed-vn-card')]; const to = all.some((b) => b.getAttribute('aria-pressed') !== 'true'); all.forEach((b) => b.setAttribute('aria-pressed', String(to))); };
}

/* ---------- Demo: simulated sensor dashboard ---------- */
const DAUER = 36, FEHLER = 20;
function signal(id, s, stoer) {
  /* deterministic curves 0–1, without randomness */
  const nach = Math.max(0, s - FEHLER), vor = s >= FEHLER;
  const welle = (f, a) => a * Math.sin(s * f) + a * 0.5 * Math.sin(s * f * 2.3 + 1);
  if (id === 'cam') return clamp(0.18 + (s > 13 ? 0.12 : 0) + (vor ? 0.5 * Math.exp(-nach / 9) + 0.12 : 0) - (s > 31 ? 0.25 : 0) + welle(1.1, 0.04));
  if (id === 'text') { const msg = [...chat].reverse().find(([t]) => t <= s); const m = msg ? msg[0] : -1; return clamp(m === 16 ? 0.55 : m === 21 ? 0.35 : m === 26 ? 0.45 : m === 32 ? 0.1 : 0.15); }
  if (id === 'hr') return clamp(0.2 + (vor ? 0.45 * Math.exp(-nach / 12) : 0) + (stoer && s > 5 && s < 18 ? 0.45 * Math.sin(((s - 5) / 13) * Math.PI) : 0) + welle(0.9, 0.03));
  return 0;
}
const clamp = (v) => Math.max(0, Math.min(1, v));
function fusion(aktiv, s, stoer) {
  const act = sensoren.filter((x) => aktiv.includes(x.id));
  if (!act.length) return null;
  const g = act.reduce((a, x) => a + x.gewicht, 0);
  const wert = act.reduce((a, x) => a + x.gewicht * signal(x.id, s, stoer), 0) / g;
  const werte = act.map((x) => signal(x.id, s, stoer));
  const streuung = act.length > 1 ? Math.max(...werte) - Math.min(...werte) : 0.5;
  return { wert, unsicher: Math.min(0.5, 0.12 + streuung * 0.5 + (3 - act.length) * 0.08) };
}
function demoSensoren() {
  return `<div class="ed-sim">
    <p class="ed-sim-flag" role="note"><b>Simulation.</b> No camera, no microphone, no data collection. All values are precalculated curves of a fictional person.</p>
    <div class="ed-sim-grid">
      <fieldset class="ed-sim-sensors"><legend>Sensors</legend>
        ${sensoren.map((x) => `<label class="ed-sens ed-c-${x.farbe}"><input type="checkbox" data-sensor="${x.id}" checked> <span><b>${x.name}</b><small>${x.info}</small></span></label>`).join('')}
        <label class="ed-sens ed-stoer"><input type="checkbox" id="sim-stoer"> <span><b>Confounder: climbed the stairs</b><small>In seconds 5 to 18 the person arrives at the computer out of breath. The pulse rises without them being frustrated.</small></span></label>
      </fieldset>
      <div class="ed-sim-chart">
        <svg viewBox="0 0 560 260" id="sim-svg" role="img" aria-labelledby="sim-desc"></svg>
        <p class="dg-sr" id="sim-desc">Line chart of the simulated signals over ${DAUER} seconds. The values at the selected point in time are in the table below.</p>
        <div class="ed-sim-time"><label for="sim-t">Point in time: <output id="sim-t-out">0</output> s</label><input type="range" id="sim-t" min="0" max="${DAUER}" step="1" value="0">
          <button type="button" class="btn" id="sim-play" aria-pressed="false">Play</button></div>
      </div>
    </div>
    <div class="ed-sim-out">
      <div class="ed-sim-index"><p class="ed-sim-label">Frustration index <span class="fu-badge-plain">fictional model, not a measurement</span></p><p class="ed-sim-val" id="sim-val">–</p><div class="ed-sim-bar" aria-hidden="true"><span id="sim-band"></span><span id="sim-mark"></span></div></div>
      <div class="ed-sim-chat"><p class="ed-sim-label">Chat messages (prepared)</p><ul id="sim-chat"></ul></div>
    </div>
    <div class="sc-table-wrap" tabindex="0" role="region" aria-label="Values at the selected point in time"><table class="sc-table"><thead><tr><th scope="col">Channel</th><th scope="col">Value (0 to 1)</th><th scope="col">What the value does not know</th></tr></thead><tbody id="sim-table"></tbody></table></div>
    <p class="story-result" id="sim-event" role="status"></p>
  </div>`;
}
const GRENZE = { cam: 'Whether lowered brows mean anger, concentration or short-sightedness.', text: 'Whether “Great. Just great.” is meant ironically. Simple models count “great” as positive, which is why the value stays too low from second 21.', hr: 'Whether the pulse comes from anger, stairs, coffee or anticipation.' };
function wireSensoren() {
  const svg = $('#sim-svg'); if (!svg) return;
  const slider = $('#sim-t'), play = $('#sim-play'), stoer = $('#sim-stoer');
  const aktiv = () => [...content.querySelectorAll('[data-sensor]')].filter((c) => c.checked).map((c) => c.dataset.sensor);
  const X = (s) => 50 + (s / DAUER) * 490, Y = (v) => 220 - v * 190;
  const line = (fn) => Array.from({ length: DAUER * 4 + 1 }, (_, i) => { const s = i / 4; return `${X(s).toFixed(1)},${Y(fn(s)).toFixed(1)}`; }).join(' ');
  let letztesEreignis = '';
  const draw = () => {
    const s = Number(slider.value), a = aktiv(), st = stoer.checked;
    $('#sim-t-out').textContent = String(s);
    const band = Array.from({ length: DAUER * 2 + 1 }, (_, i) => i / 2).map((t) => [t, fusion(a, t, st)]).filter(([, f]) => f);
    svg.innerHTML = `<line class="sc-d-line" x1="50" y1="220" x2="545" y2="220"/><line class="sc-d-line" x1="50" y1="25" x2="50" y2="220"/>
      <text class="sc-d-small" x="44" y="34" text-anchor="end">1</text><text class="sc-d-small" x="44" y="224" text-anchor="end">0</text>
      <text class="sc-d-small" x="50" y="246">0 s</text><text class="sc-d-small" x="545" y="246" text-anchor="end">${DAUER} s</text>
      <line class="ed-sim-err" x1="${X(FEHLER)}" y1="25" x2="${X(FEHLER)}" y2="220"/><text class="sc-d-small" x="${X(FEHLER) + 6}" y="16">Payment declined</text>
      ${band.length ? `<polygon class="ed-sim-unc" points="${band.map(([t, f]) => `${X(t)},${Y(Math.min(1, f.wert + f.unsicher))}`).join(' ')} ${[...band].reverse().map(([t, f]) => `${X(t)},${Y(Math.max(0, f.wert - f.unsicher))}`).join(' ')}"/>` : ''}
      ${sensoren.filter((x) => a.includes(x.id)).map((x) => `<polyline class="ed-sim-line ed-c-${x.farbe}" points="${line((t) => signal(x.id, t, st))}"/>`).join('')}
      ${band.length ? `<polyline class="ed-sim-fused" points="${line((t) => fusion(a, t, st).wert)}"/>` : ''}
      <line class="ed-sim-now" x1="${X(s)}" y1="25" x2="${X(s)}" y2="220"/>`;
    const f = fusion(a, s, st);
    $('#sim-val').textContent = f ? `${Math.round(f.wert * 100)} of 100, uncertainty ± ${Math.round(f.unsicher * 100)}` : 'no sensor active';
    $('#sim-band').style.cssText = f ? `left:${Math.max(0, f.wert - f.unsicher) * 100}%;width:${(Math.min(1, f.wert + f.unsicher) - Math.max(0, f.wert - f.unsicher)) * 100}%` : 'width:0';
    $('#sim-mark').style.left = f ? `${f.wert * 100}%` : '-10px';
    $('#sim-chat').innerHTML = chat.filter(([t]) => t <= s).map(([t, m]) => `<li><small>${t} s</small> ${m}</li>`).join('') || '<li class="story-note">No message yet.</li>';
    $('#sim-table').innerHTML = sensoren.map((x) => `<tr><th scope="row">${x.kurz}</th><td>${a.includes(x.id) ? signal(x.id, s, st).toFixed(2) : 'off'}</td><td>${GRENZE[x.id]}</td></tr>`).join('')
      + `<tr><th scope="row">Index</th><td>${f ? `${f.wert.toFixed(2)} ± ${f.unsicher.toFixed(2)}` : '–'}</td><td>How the person really feels. The index is a weighted estimate.</td></tr>`;
    const ev = s >= FEHLER && s < FEHLER + 3 ? 'Second 20: the payment is declined.' : st && s >= 6 && s <= 12 && a.includes('hr') ? 'Caution: the pulse rises because of the stairs; the index shows frustration that does not exist.' : '';
    if (ev !== letztesEreignis) { $('#sim-event').textContent = ev; letztesEreignis = ev; }
  };
  let timer = null;
  const stop = () => { clearInterval(timer); timer = null; play.textContent = 'Play'; play.setAttribute('aria-pressed', 'false'); };
  cleanups.push(() => clearInterval(timer));
  play.onclick = () => {
    if (timer) return stop();
    if (Number(slider.value) >= DAUER) slider.value = '0';
    play.textContent = 'Stop'; play.setAttribute('aria-pressed', 'true');
    timer = setInterval(() => { slider.value = String(Number(slider.value) + 1); draw(); if (Number(slider.value) >= DAUER) stop(); }, reduced() ? 1000 : 450);
  };
  slider.oninput = draw;
  content.querySelectorAll('[data-sensor]').forEach((c) => c.onchange = draw);
  stoer.onchange = draw;
  draw();
}

/* ---------- Demo: case gallery ---------- */
function demoGalerie() {
  return `<ul class="ed-gal">${galerie.map((g, i) => `<li class="ed-gal-card"><h3>${g.titel}</h3><p>${g.szene}</p>
    <button type="button" class="btn" aria-expanded="false" aria-controls="gal-${i}" data-reveal="${i}">Show resolution</button>
    <div class="ed-gal-res" id="gal-${i}" hidden><p class="ed-gal-art">${g.art}</p><p>${g.aufloesung}</p><p class="ed-gal-regel"><b>Rule:</b> ${g.regel}</p></div></li>`).join('')}</ul>`;
}
function wireGalerie() {
  content.querySelectorAll('[data-reveal]').forEach((b) => b.onclick = () => {
    const box = $(`#gal-${b.dataset.reveal}`), open = box.hidden;
    box.hidden = !open; b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Hide resolution' : 'Show resolution';
    if (open && !reduced()) box.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
  });
}

function sectionHtml(s) {
  const imgs = (s.img || []).filter((k) => bilder[k]);
  const demo = { ebenen: demoEbenen, mikro: demoMikro, vorher: demoVorher, sensoren: demoSensoren, galerie: demoGalerie }[s.demo];
  return `<section class="story-section"><h2>${s.h}</h2>
    ${(s.p || []).map((t) => `<p>${t}</p>`).join('')}
    ${s.list ? `<ul>${s.list.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}
    ${s.table ? table(s.table) : ''}
    ${demo ? demo() : ''}
    ${s.fig ? `<div class="dg-figs">${diagram(s.fig)}</div>` : ''}
    ${imgs.length ? `<div class="dg-figs${imgs.length > 1 ? ' two' : ''}">${imgs.map((k) => figure(k)).join('')}</div>` : ''}
  </section>`;
}
const badge = (p) => `<div class="lektion-badge"><span class="lektion-number">${p.art === 'uebung' ? 'Ex' : p.art === 'quiz' ? '?' : '0' + p.teil}</span><span class="lektion-label">${p.period}</span></div>`;
function chapterPage(c) {
  return `${badge(c)}<h1 class="page-title purple">${c.title}</h1><p class="page-intro">${c.lead}</p>
    <p class="dg-sr" id="ed-live" aria-live="polite"></p>
    ${c.sections.map(sectionHtml).join('')}
    ${c.task ? section(c.task.title, `<p>${c.task.text}</p><div class="story-fields">${c.task.fields.map((f, j) => `<label>${f}<textarea data-draft="${c.id}:${j}" rows="3"></textarea></label>`).join('')}<p class="story-note">Your notes are only saved in this browser.</p></div>`, true) : ''}
    ${section('Key points', `<ul>${c.merke.map((m) => `<li>${m}</li>`).join('')}</ul>
      <label class="dg-done"><input type="checkbox" id="chapter-done"> Chapter read</label>`, true, 'dg-merke')}`;
}
function wireChapter(c) {
  wireDrafts(); wireEbenen(); wireMikro(); wireVorher(); wireSensoren(); wireGalerie();
  const box = $('#chapter-done');
  box.checked = Boolean(done[c.id]);
  box.onchange = () => { done[c.id] = box.checked; save(); sidebar.querySelector(`[href="#${c.id}"]`)?.classList.toggle('story-done', box.checked); };
}

/* ---------- Exercise: circumplex ---------- */
const quadrant = (v, a) => `${Math.abs(v) < 0.15 ? 'neutral' : v > 0 ? 'pleasant' : 'unpleasant'}, ${Math.abs(a) < 0.15 ? 'medium activation' : a > 0 ? 'activated' : 'calm'}`;
function circumplexPage() {
  return section('Place the moments', `<p>Drag each card from the stack onto the field. Horizontally lies valence (left unpleasant, right pleasant), vertically arousal (bottom calm, top activated). Basics in <a href="#emotionen">part 1</a>.</p>
    <p class="story-note"><b>With the keyboard:</b> select a card with Tab, Enter places it in the middle of the field, the arrow keys move it (with Shift in larger steps), Delete puts it back on the stack.</p>
    <p class="dg-sr" id="ed-live" aria-live="polite"></p>
    <div class="ed-circ">
      <div class="ed-plane" id="circ-plane">
        <span class="ed-ax ed-ax-x" aria-hidden="true"></span><span class="ed-ax ed-ax-y" aria-hidden="true"></span>
        <span class="ed-q ed-q-tl" aria-hidden="true">Distress</span><span class="ed-q ed-q-tr" aria-hidden="true">Excitement</span><span class="ed-q ed-q-bl" aria-hidden="true">Depression</span><span class="ed-q ed-q-br" aria-hidden="true">Contentment</span>
        <span class="ed-axl ed-axl-r" aria-hidden="true">pleasant →</span><span class="ed-axl ed-axl-l" aria-hidden="true">← unpleasant</span><span class="ed-axl ed-axl-t" aria-hidden="true">activated ↑</span><span class="ed-axl ed-axl-b" aria-hidden="true">calm ↓</span>
      </div>
      <div><h3 class="ed-tray-h">Stack</h3><ul class="ed-tray" id="circ-tray"></ul></div>
    </div>
    <div class="btn-group"><button type="button" class="btn btn-primary" id="circ-check">Check placement</button><button type="button" class="btn" id="circ-reset">Put all back</button></div>
    <p class="story-result" id="circ-result" role="status"></p><ul class="ed-circ-fb" id="circ-fb"></ul>`, true)
    + section('Reflection', '<p>Feelings depend on person and situation. An error 500 in a game is less annoying than when submitting a job application. Where did you differ from the model solution, and why?</p><div class="story-fields"><label>Your reasoning<textarea data-draft="u-circumplex:reflexion" rows="3"></textarea></label></div>');
}
function wireCircumplex() {
  const plane = $('#circ-plane'), tray = $('#circ-tray');
  const card = (m, placed) => `<button type="button" class="ed-mcard${placed ? ' is-placed' : ''}" data-m="${m.id}"${placed ? ` title="${esc(m.text)}"` : ''}>${placed ? m.kurz : m.text}</button>`;
  const place = (el, m) => {
    const p = pos[m.id];
    el.style.left = `${50 + p.v * 46}%`; el.style.top = `${50 - p.a * 46}%`;
    el.classList.toggle('is-right', p.v >= 0);
    el.setAttribute('aria-label', `${m.text}. Valence ${fmt(p.v)}, arousal ${fmt(p.a)}: ${quadrant(p.v, p.a)}`);
  };
  const render = (focusId) => {
    tray.innerHTML = momente.filter((m) => !pos[m.id]).map((m) => `<li>${card(m)}</li>`).join('') || '<li class="story-note">All cards are on the field.</li>';
    plane.querySelectorAll('.ed-mcard').forEach((e) => e.remove());
    momente.filter((m) => pos[m.id]).forEach((m) => { plane.insertAdjacentHTML('beforeend', card(m, true)); place(plane.lastElementChild, m); });
    content.querySelectorAll('.ed-mcard').forEach(wire);
    if (focusId) content.querySelector(`.ed-mcard[data-m="${focusId}"]`)?.focus();
  };
  const clampP = (x) => Math.max(-1, Math.min(1, Math.round(x * 10) / 10));
  function wire(el) {
    const m = momente.find((x) => x.id === el.dataset.m);
    el.onkeydown = (e) => {
      const step = e.shiftKey ? 0.3 : 0.1, k = e.key;
      if ((k === 'Enter' || k === ' ') && !pos[m.id]) { e.preventDefault(); pos[m.id] = { v: 0, a: 0 }; save(); render(m.id); announce(`${m.text} is in the middle. Move it with the arrow keys.`); return; }
      if (pos[m.id] && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)) {
        e.preventDefault();
        const p = pos[m.id];
        if (k === 'ArrowLeft') p.v = clampP(p.v - step); if (k === 'ArrowRight') p.v = clampP(p.v + step);
        if (k === 'ArrowUp') p.a = clampP(p.a + step); if (k === 'ArrowDown') p.a = clampP(p.a - step);
        save(); place(el, m);
      }
      if ((k === 'Delete' || k === 'Backspace') && pos[m.id]) { e.preventDefault(); delete pos[m.id]; save(); render(); tray.querySelector(`[data-m="${m.id}"]`)?.focus(); announce(`${m.text} is back on the stack.`); }
    };
    el.onkeyup = (e) => { if (pos[m.id] && e.key.startsWith('Arrow')) announce(`Valence ${fmt(pos[m.id].v)}, arousal ${fmt(pos[m.id].a)}: ${quadrant(pos[m.id].v, pos[m.id].a)}`); };
    el.onpointerdown = (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const start = { x: e.clientX, y: e.clientY }; let moved = false, ghost = null;
      const move = (ev) => {
        if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 5) return;
        if (!moved) { moved = true; ghost = el.cloneNode(true); ghost.classList.remove('is-placed', 'is-right'); ghost.classList.add('ed-ghost'); ghost.removeAttribute('style'); document.body.appendChild(ghost); el.classList.add('is-drag'); }
        ghost.style.left = `${ev.clientX}px`; ghost.style.top = `${ev.clientY}px`;
        plane.classList.toggle('is-over', inPlane(ev));
      };
      const inPlane = (ev) => { const r = plane.getBoundingClientRect(); return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom; };
      const up = (ev) => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        plane.classList.remove('is-over'); el.classList.remove('is-drag'); ghost?.remove();
        if (!moved) { if (!pos[m.id]) { pos[m.id] = { v: 0, a: 0 }; save(); render(m.id); announce(`${m.text} is in the middle.`); } else el.focus(); return; }
        if (inPlane(ev)) {
          const r = plane.getBoundingClientRect();
          pos[m.id] = { v: clampP(((ev.clientX - r.left) / r.width - 0.5) / 0.46), a: clampP((0.5 - (ev.clientY - r.top) / r.height) / 0.46) };
          save(); render(m.id); announce(`${m.text}: ${quadrant(pos[m.id].v, pos[m.id].a)}.`);
        } else if (pos[m.id]) { delete pos[m.id]; save(); render(m.id); }
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      cleanups.push(() => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); ghost?.remove(); });
    };
  }
  $('#circ-check').onclick = () => {
    const placed = momente.filter((m) => pos[m.id]);
    let passt = 0;
    $('#circ-fb').innerHTML = momente.map((m) => {
      const p = pos[m.id];
      if (!p) return `<li><b>${m.text}:</b> still on the stack.</li>`;
      const d = Math.hypot(p.v - m.v, p.a - m.a), sameV = Math.sign(p.v) === Math.sign(m.v) || Math.abs(p.v) < 0.15, sameA = Math.sign(p.a) === Math.sign(m.a) || Math.abs(p.a) < 0.15;
      const ok = d <= 0.55, knapp = !ok && sameV && sameA; passt += Number(ok);
      return `<li class="${ok ? 'is-ok' : 'is-off'}"><b>${m.text}:</b> ${ok ? 'Fits.' : knapp ? 'Right area, but somewhat further away.' : `The obvious placement would be: ${quadrant(m.v, m.a)}.`} ${m.why}</li>`;
    }).join('');
    $('#circ-result').textContent = `${passt} of ${momente.length} cards close to the model solution, ${placed.length} of ${momente.length} placed. The model solution is an assessment, not the truth.`;
    if (placed.length === momente.length && passt >= 5) markDone('u-circumplex');
  };
  $('#circ-reset').onclick = () => { momente.forEach((m) => delete pos[m.id]); save(); render(); $('#circ-fb').innerHTML = ''; $('#circ-result').textContent = ''; announce('All cards are back on the stack.'); };
  render();
}

/* ---------- Lab: adaptive mixing desk ---------- */
const REGLER = [
  { id: 'ton', name: 'Tone', pole: ['Formal', 'Empathetic', 'Playful'] },
  { id: 'temperatur', name: 'Visual temperature', pole: ['Cool', 'Warm'] },
  { id: 'kinetik', name: 'Kinetics', pole: ['Static', 'Springy'] }
];
const stufe = (r, v) => r.pole.length === 3 ? r.pole[band(v)] : v <= 33 ? r.pole[0] : v <= 66 ? 'Medium' : r.pole[1];
function laborPage() {
  return `<div class="dg-figs">${figure('mischpult')}</div>
    <p>On the left you see a checkout, on the right the mixing desk. The first slider simulates how the person is feeling at the moment. The three sliders below control how the interface responds. If the response does not fit the situation, feedback appears. There are no points, only reasons.</p>
    <p class="dg-sr" id="ed-live" aria-live="polite"></p>
    <div class="ed-lab">
      <div class="ed-canvas-wrap"><div class="ed-canvas" id="lab-canvas" role="region" aria-label="Preview: checkout">
        <p class="ed-cv-step">Step 3 of 3 · Payment</p>
        <h3 id="lab-h"></h3><p id="lab-m"></p>
        <div class="ed-cv-field"><span>Cardholder</span><b>Alex Example</b></div>
        <div class="ed-cv-field"><span>Card number</span><b>•••• •••• •••• 4242</b></div>
        <button type="button" class="ed-cv-btn" id="lab-btn"></button>
      </div>
      <div class="ed-lab-motion"><button type="button" class="btn" id="lab-replay">Play motion</button><p class="story-note" id="lab-motion-note"></p></div></div>
      <div class="ed-panel">
        <fieldset class="fu-ctrl ed-ctrl-in"><legend>Simulated state of the user</legend>
          <label for="lab-zustand" class="fu-scale"><span>Relaxed</span><span>Frustrated</span></label>
          <input type="range" id="lab-zustand" min="0" max="100" value="${labor.zustand}" data-reg="zustand">
          <p class="fu-lv-text" id="lab-zustand-txt"></p></fieldset>
        <p class="ed-panel-h">Design parameters</p>
        ${REGLER.map((r) => `<fieldset class="fu-ctrl"><legend>${r.name}: <output id="lab-${r.id}-out"></output></legend>
          <label for="lab-${r.id}" class="fu-scale">${r.pole.map((p) => `<span>${p}</span>`).join('')}</label>
          <input type="range" id="lab-${r.id}" min="0" max="100" value="${labor[r.id]}" data-reg="${r.id}"></fieldset>`).join('')}
        <button type="button" class="btn" id="lab-preset">Suggest a coherent response</button>
      </div>
    </div>
    <div id="lab-feedback"></div>
    ${section('Important note', '<p>In the lab the person’s state is known because you set it. In reality a system would have to estimate it, for example with emotion recognition. <a href="#affective">Part 4</a> shows how uncertain such estimates are, <a href="#ethik">part 6</a> where they are prohibited. An adaptive interface can also do without measurement: it reacts to what happens, for example a payment error, instead of to the person’s face.</p>', true)}
    ${section('Reflection', '<div class="story-fields"><label>Which setting do you consider right for a frustrated person, and why? How would your system know that the person is frustrated?<textarea data-draft="u-labor:reflexion" rows="4"></textarea></label></div>')}`;
}
function wireLabor() {
  const cv = $('#lab-canvas'), btn = $('#lab-btn');
  const apply = (animate) => {
    const z = band(labor.zustand), t = band(labor.ton), txt = texte[z][t];
    $('#lab-zustand-txt').textContent = `${zustaende[z].name}: ${zustaende[z].lage}`;
    REGLER.forEach((r) => { $(`#lab-${r.id}-out`).textContent = stufe(r, labor[r.id]); $(`#lab-${r.id}`).setAttribute('aria-valuetext', `${labor[r.id]}: ${stufe(r, labor[r.id])}`); });
    $('#lab-zustand').setAttribute('aria-valuetext', `${labor.zustand}: ${zustaende[z].name}`);
    $('#lab-h').textContent = txt.h; $('#lab-m').textContent = txt.m; btn.textContent = txt.b;
    const w = labor.temperatur / 100;
    cv.style.setProperty('--cv-hue', w < 0.5 ? '215' : '25');
    cv.style.setProperty('--cv-sat', `${Math.round(8 + Math.abs(w - 0.5) * 2 * 52)}%`);
    cv.style.setProperty('--cv-radius', `${Math.round(2 + w * 18)}px`);
    cv.classList.toggle('is-error', z === 2);
    const k = labor.kinetik;
    $('#lab-motion-note').textContent = reduced()
      ? `Your system prefers reduced motion, so nothing is animated. Set: ${k <= 33 ? 'no motion, content appears immediately' : k <= 66 ? 'short, even fade-in (tween, about 200 ms)' : 'springy fade-in with overshoot (spring, about 600 ms)'}.`
      : `Kinetics: ${k <= 33 ? 'static, no motion' : k <= 66 ? 'tween, even and short' : 'spring, springy with overshoot'}.`;
    const s = { ...labor };
    const fb = regeln.filter((r) => r.wenn(s));
    $('#lab-feedback').innerHTML = fb.map((r) => `<div class="${r.typ === 'warn' ? 'fu-warn' : r.typ === 'ok' ? 'ed-ok' : 'ed-hint'}" role="note"><h4>${r.typ === 'warn' ? 'Unsuitable: ' : r.typ === 'ok' ? '' : 'Note: '}${r.titel}</h4><p>${r.text}</p></div>`).join('');
    if (animate) play();
  };
  const play = () => {
    if (reduced()) return;
    const k = labor.kinetik;
    if (k <= 33) return;
    const opts = k <= 66 ? { duration: 200, easing: 'ease-out' } : { duration: 620, easing: 'cubic-bezier(.34,1.8,.64,1)' };
    const from = k <= 66 ? { opacity: 0, transform: 'translateY(8px)' } : { opacity: 0, transform: 'translateY(18px) scale(.94)' };
    [$('#lab-h'), $('#lab-m'), btn].forEach((el, i) => el.animate([from, { opacity: 1, transform: 'none' }], { ...opts, delay: i * (k > 66 ? 70 : 30), fill: 'backwards' }));
  };
  let lastAnnounced = '';
  content.querySelectorAll('[data-reg]').forEach((r) => {
    r.oninput = () => {
      labor[r.dataset.reg] = Number(r.value);
      labor.beruehrt = [...new Set([...(labor.beruehrt || []), r.dataset.reg])]; save(); apply(false); check();
    };
    r.onchange = () => {
      apply(true);
      const titel = regeln.filter((x) => x.wenn(labor)).map((x) => x.titel).join(', ');
      if (titel !== lastAnnounced) { announce(titel ? `Feedback: ${titel}.` : 'No feedback.'); lastAnnounced = titel; }
    };
  });
  btn.onclick = () => { if (!reduced() && labor.kinetik > 66) btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)' }); };
  $('#lab-replay').onclick = () => play();
  $('#lab-preset').onclick = () => {
    const z = band(labor.zustand);
    Object.assign(labor, [{ ton: 70, temperatur: 60, kinetik: 55 }, { ton: 50, temperatur: 50, kinetik: 30 }, { ton: 50, temperatur: 55, kinetik: 20 }][z]);
    REGLER.forEach((r) => { $(`#lab-${r.id}`).value = String(labor[r.id]); });
    save(); apply(true); announce('Suggestion applied.');
  };
  const check = () => { if ((labor.beruehrt || []).length >= 4 && (drafts['u-labor:reflexion'] || '').trim().length > 20) markDone('u-labor'); };
  wireDrafts();
  content.querySelector('[data-draft="u-labor:reflexion"]').addEventListener('input', check);
  apply(false);
}

/* ---------- Part 7: checklist and export ---------- */
function checkPage() {
  return section('Your feature', `<p>Choose a feature you are designing or know from an app, such as a streak reminder, a cancellation dialogue or a mood analysis. Answer the ten questions. The summary below lists what you should check.</p>
    <div class="story-fields"><label>Name of the feature<input type="text" data-draft="u-check:feature" placeholder="e.g. learning streak reminder"></label>
    <label>Short description<textarea data-draft="u-check:beschreibung" rows="2"></textarea></label></div>`, true)
    + section('Is this feature manipulative?', `<ol class="ed-check">${checkliste.map((c, i) => `<li><fieldset><legend>${c.q}</legend><div class="ed-check-opts">${['ja', 'nein', 'unklar'].map((o) => `<label><input type="radio" name="ck${i}" value="${o}" ${antworten[i] === o ? 'checked' : ''}> ${{ ja: 'Yes', nein: 'No', unklar: 'Unclear' }[o]}</label>`).join('')}</div></fieldset></li>`).join('')}</ol>`, true)
    + section('Your insights', `<div class="story-fields">${['What have you learned about feelings in the interface?', 'Where do you draw the line between emotional design and manipulation for yourself?', 'What are you changing about your feature?'].map((f, j) => `<label>${f}<textarea data-draft="u-check:e${j}" rows="3"></textarea></label>`).join('')}</div>`, true)
    + section('Summary', `<p class="story-result" id="ck-sum" role="status"></p>
      <div class="btn-group"><button type="button" class="btn btn-download" id="ck-docx">Word document</button><button type="button" class="btn" id="ck-md">Download Markdown</button></div>
      <p class="ed-md-label">Preview in Markdown</p><pre class="ed-md" id="ck-preview" tabindex="0" aria-label="Markdown preview of the summary"></pre>`, true);
}
function checkData() {
  const g = (k) => (drafts[`u-check:${k}`] || '').trim();
  const flags = checkliste.map((c, i) => ({ ...c, a: antworten[i] })).filter((c) => c.a === c.kritisch || c.a === 'unklar');
  return { feature: g('feature') || 'Untitled feature', beschreibung: g('beschreibung'), flags, beantwortet: Object.keys(antworten).length,
    erkenntnisse: [0, 1, 2].map((j) => g(`e${j}`)) };
}
const E_TITEL = ['What I have learned about feelings in the interface', 'My line between emotional design and manipulation', 'What I am changing about my feature'];
const ANTW = { ja: 'Yes', nein: 'No', unklar: 'Unclear' };
function markdown(d) {
  return `# Is this feature manipulative? ${d.feature}\n\nLearning module ${MODUL} · ${NAME} · ${new Date().toLocaleDateString('en-GB')}\n\n${d.beschreibung ? d.beschreibung + '\n\n' : ''}## Checklist\n\n${checkliste.map((c, i) => `${i + 1}. ${c.q} **${antworten[i] ? ANTW[antworten[i]] : 'Open'}**`).join('\n')}\n\n## To check\n\n${d.flags.length ? d.flags.map((f) => `- ${f.a === 'unklar' ? '(unclear) ' : ''}${f.hinweis}`).join('\n') : '- No issues according to your answers.'}\n\n## Insights\n\n${E_TITEL.map((t, j) => `### ${t}\n\n${d.erkenntnisse[j] || '–'}`).join('\n\n')}\n\n_Learning aid, not legal advice._\n`;
}
function wireCheck() {
  wireDrafts();
  const sum = () => {
    const d = checkData();
    $('#ck-sum').textContent = `${d.beantwortet} of ${checkliste.length} questions answered. ${d.flags.length ? `${d.flags.length} ${d.flags.length === 1 ? 'point' : 'points'} to check.` : 'No issues so far.'}`;
    $('#ck-preview').textContent = markdown(d);
    if (d.beantwortet === checkliste.length && d.erkenntnisse.filter(Boolean).length >= 2) markDone('u-check');
  };
  content.querySelectorAll('.ed-check input').forEach((r) => r.onchange = () => { antworten[Number(r.name.slice(2))] = r.value; save(); sum(); });
  content.firstElementChild.addEventListener('input', sum);
  $('#ck-md').onclick = () => download(new Blob([markdown(checkData())], { type: 'text/markdown;charset=utf-8' }), 'emotional-design-checklist.md');
  $('#ck-docx').onclick = () => {
    const d = checkData();
    const blocks = [
      { eyebrow: true, text: `LEARNING MODULE ${MODUL} · ${NAME.toUpperCase()} · CHECKLIST` },
      { h: 1, text: `Is this feature manipulative? ${d.feature}` },
      { meta: true, text: `Created on ${new Date().toLocaleDateString('en-GB')}` },
      ...(d.beschreibung ? [{ text: d.beschreibung }] : []),
      { h: 2, text: 'Checklist' },
      ...checkliste.map((c, i) => ({ n: i + 1, text: `${c.q} Answer: ${antworten[i] ? ANTW[antworten[i]] : 'open'}` })),
      { h: 2, text: 'To check' },
      ...(d.flags.length ? d.flags.map((f) => ({ text: `${f.a === 'unklar' ? '(unclear) ' : ''}${f.hinweis}` })) : [{ text: 'No issues according to your answers.' }]),
      { h: 2, text: 'Insights' },
      ...E_TITEL.flatMap((t, j) => [{ h: 2, text: t }, { text: d.erkenntnisse[j] }]),
      { meta: true, text: 'Learning aid, not legal advice.' }
    ];
    download(makeDocx(`Checklist ${d.feature}`, blocks), 'emotional-design-checklist.docx');
  };
  sum();
}

function exercisePage(p) {
  const head = `${badge(p)}<h1 class="page-title purple">${p.title}</h1><p class="page-intro">${p.subtitle}.</p>`;
  if (p.id === 'u-circumplex') return head + circumplexPage();
  if (p.id === 'u-labor') return head + laborPage();
  if (p.id === 'u-check') return head + checkPage();
  return head;
}
function wireExercise(p) {
  if (p.id === 'u-circumplex') { wireDrafts(); wireCircumplex(); }
  if (p.id === 'u-labor') wireLabor();
  if (p.id === 'u-check') wireCheck();
}

/* ---------- Knowledge ---------- */
function wissenPage(p) {
  const head = `<h1 class="page-title purple">${p.title}</h1>`;
  if (p.id === 'glossar') return head + section('Terms to look up', `<dl>${[...terms].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>`, true);
  if (p.id === 'literatur') return head + section('Literature and sources', `<ul class="dg-lit">${literature.map(([a, t, v, y, n, u]) => `<li><b>${a}:</b> ${u ? `<a href="${u}"><cite>${t}</cite></a>` : `<cite>${t}</cite>`}. ${v}, ${y}. <span class="story-note">${n}</span></li>`).join('')}</ul>`, true)
    + section('Image credits', `<p>All photos are AI-generated mood images (Magnific) without a real model and are labelled as such. Deliberately, there are no images of real people with “recognised” feelings. Schematic drawings, dashboard and diagrams are own illustrations.</p>
      <ul class="dg-lit">${Object.values(bilder).map((b) => `<li>${esc(b.caption)}: AI-generated</li>`).join('')}</ul>`)
    + section('Further modules', '<p>You deepen questionnaires such as the UEQ in <a href="../ux-evaluation/#messen">UX &amp; Evaluation</a>, motion and transitions in <a href="../ux-animation/">UX &amp; Animation</a>, dark patterns and speculative futures in <a href="../../futuring/" hreflang="de">Futuring &amp; Critical Design</a> (in German).</p>');
  return head;
}

/* ---------- Quiz ---------- */
function quizPageHtml(p) {
  return `${badge(p)}<h1 class="page-title purple">${p.title}</h1><p class="page-intro">Choose one answer per question. After evaluating you will see an explanation for each question.</p>
    <form id="quiz-form">${quiz.map(([q, a], i) => `<fieldset class="story-question"><legend>${i + 1}. ${q}</legend>${a.map((t, k) => `<label><input type="radio" required name="q${i}" value="${k}"> ${t}</label>`).join('')}<p class="story-result" data-fb="q${i}"></p></fieldset>`).join('')}
      <button class="btn btn-primary">Evaluate quiz</button><p class="story-result" id="quiz-result" role="status" tabindex="-1"></p></form>`;
}
function wireQuiz() {
  $('#quiz-form').onsubmit = (ev) => {
    ev.preventDefault();
    const v = new FormData(ev.target);
    let score = 0;
    quiz.forEach(([, , c, fb], i) => {
      const ok = Number(v.get(`q${i}`)) === c; score += Number(ok);
      content.querySelector(`[data-fb="q${i}"]`).textContent = `${ok ? 'Correct.' : 'Not correct yet.'} ${fb}`;
    });
    const r = $('#quiz-result');
    r.textContent = `${score} of ${quiz.length} answers correct.`;
    r.focus();
    if (score >= Math.ceil(quiz.length * 0.8)) markDone('quiz');
  };
}

/* External links: new window, note for screen readers */
const EXT_ICON = '<svg class="dg-ext-icon" aria-hidden="true" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
function markExternal(root) {
  root.querySelectorAll('a[href^="http"]').forEach((a) => {
    if (a.dataset.ext) return;
    a.dataset.ext = '1'; a.target = '_blank'; a.rel = 'noopener'; a.classList.add('dg-ext');
    a.insertAdjacentHTML('beforeend', `${EXT_ICON}<span class="dg-sr"> (opens in a new window)</span>`);
  });
}

/* ---------- Menu and routing ---------- */
function setMenu(open, returnFocus = false) {
  document.body.classList.toggle('nav-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) sidebar.querySelector('[aria-current="page"]')?.focus();
  if (returnFocus) menu.focus();
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') === 'false');
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && document.body.classList.contains('nav-open')) setMenu(false, true); });
document.addEventListener('click', (ev) => { if (document.body.classList.contains('nav-open') && !sidebar.contains(ev.target) && !menu.contains(ev.target)) setMenu(false); });
window.matchMedia('(min-width: 769px)').addEventListener('change', () => setMenu(false));

function route(focus = false) {
  const hash = location.hash.slice(1);
  if (hash === 'main' && content.firstElementChild) return;
  cleanup();
  const page = pages.find((p) => p.id === hash) || pages[0];
  const idx = pages.indexOf(page), prev = pages[idx - 1], next = pages[idx + 1];
  const pager = (item, dir) => item ? `<a class="pager-${dir}" href="#${item.id}"><small>${dir === 'prev' ? '← Back' : 'Next →'}</small><b>${item.title}</b></a>` : '<span></span>';
  let body;
  if (page.art === 'kapitel') body = chapterPage(page);
  else if (page.art === 'uebung') body = exercisePage(page);
  else if (page.art === 'quiz') body = quizPageHtml(page);
  else body = wissenPage(page);
  content.innerHTML = page.id === 'home' ? overview() : `<article class="content-card">
    <div class="content-head"><a class="sidebar-header" href="#home"><span class="sidebar-logo">${KURZ}</span><span class="sidebar-brand">
      <span class="sidebar-brand-name">${NAME}</span><span class="sidebar-brand-subtitle">${MODUL} · Learning module · Master</span></span></a></div>
    ${body}
    <nav class="pager" aria-label="Page navigation">${pager(prev, 'prev')}${pager(next, 'next')}</nav></article>`;
  markExternal(content);
  sidebar.querySelectorAll('.nav-item').forEach((link) => {
    const id = link.hash.slice(1), active = id === page.id;
    link.classList.toggle('active', active);
    link.classList.toggle('story-done', Boolean(done[id]));
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
  document.title = page.id === 'home' ? `${NAME} · Learning Module ${MODUL}` : `${page.title} · ${NAME}`;
  setMenu(false);
  if (page.art === 'kapitel') wireChapter(page);
  if (page.art === 'uebung') wireExercise(page);
  if (page.art === 'quiz') wireQuiz();
  if (focus) {
    const h = content.querySelector('h1');
    h.tabIndex = -1; h.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
}
window.addEventListener('hashchange', () => route(true));
route();
