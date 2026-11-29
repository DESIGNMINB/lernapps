import { chapters, ideenReihe, stufen, denkGruppen, denkIdeen, denkKriterien, denkAuswahl, ddPhasen, ddModelle, briefingText, briefingUrteile, briefingCheck, weiteStufen, reizwoerter, kopfstand, disneyRollen, huete, kastenParameter, scamper, entwurfsStufen, matrixIdeen, matrixFelder, nwKriterien, nwIdeen, workshopAblauf, kiPhasen } from './kapitel.js?v=10';
import { terms, quiz, QUIZ_GEPLANT, literature } from './wissen.js?v=11';
import { methoden, phasenNamen, aufgabenNamen } from './methoden.js?v=2';
import { diagramme } from './diagramme.js?v=1';
import { prozessPhasenOpt, prozessTaetigkeiten, scamperFragen, fehlerOpt, fehlerFaelle, typNamen, bausteine } from './uebungen.js?v=1';
import { makeDocx } from './docx.js?v=1';
import { bilder, seitenBild } from './bilder.js?v=1';

/* Module number in one place (overview, title, exports) */
const MODUL = '01';
const NAME = 'Creativity and Design Methods';
const KUERZEL = 'KM';

const $ = (s) => document.querySelector(s);
const content = $('#km-content');
const sidebar = $('#sidebar');
const menu = $('.menu-btn');
/* Own key: all learning apps share the same origin. English version stores separately so that German texts do not appear */
const storageKey = 'kreativmethoden:v1-en';
const MEDIA = '../../kreativmethoden/img/';
const nr = (i) => String(i + 1).padStart(2, '0');
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const exercises = [
  { id: 'u-prozess', title: 'Sorting the Process', subtitle: 'Assign twelve activities to the four phases of the Double Diamond', icon: 'diamond', meta: 'approx. 10 minutes · 12 activities · pass from 10', kapitel: ['prozess', '03'] },
  { id: 'u-sprint', title: 'Idea Sprint', subtitle: 'Crazy 8s with timer: eight ideas in eight minutes, with a random word at half-time', icon: 'timer', meta: 'approx. 15 minutes · 8 panels · timer', kapitel: ['visuell', '08'] },
  { id: 'u-kasten', title: 'Morphological Box', subtitle: 'Enter parameters and options, combine them and record the best combinations', icon: 'table', meta: 'approx. 20 minutes · your own box · export', kapitel: ['systematisch', '07'] },
  { id: 'u-scamper', title: 'SCAMPER Workshop', subtitle: 'Systematically vary your own design with seven guiding questions', icon: 'spark', meta: 'approx. 20 minutes · 7 guiding questions · export', kapitel: ['systematisch', '07'] },
  { id: 'u-bewerten', title: 'Evaluating Ideas', subtitle: 'Set up your own weighted scoring and recognise evaluation errors', icon: 'scale', meta: 'approx. 20 minutes · 2 parts · pass from 4 of 5', kapitel: ['bewerten', '09'] },
  { id: 'u-workshop', title: 'Planning a Workshop', subtitle: 'Build a method chain for 60 to 90 minutes, check it against rules and export it as an agenda', icon: 'people', meta: 'approx. 20 minutes · 7 rules · export', kapitel: ['team', '10'] }
];
const wissenPages = [
  { id: 'methodenkoffer', title: 'Method Kit', subtitle: `${methoden.length} methods as profiles, filterable by phase, task, time and team size`, icon: 'case', chip: 'M' },
  { id: 'glossar', title: 'Glossary', subtitle: `${terms.length} terms to look up`, icon: 'book', chip: 'A–Z' },
  { id: 'literatur', title: 'Literature and Sources', subtitle: 'Basic texts and studies', icon: 'book', chip: 'L' }
];
const quizPage = { id: 'quiz', title: 'Quiz', subtitle: `${QUIZ_GEPLANT} questions across all chapters`, icon: 'quiz' };
const pages = [{ id: 'home', title: 'Overview', icon: 'grid' }, ...chapters, ...exercises, ...wissenPages, quizPage];
const isStub = (p) => (chapters.includes(p) && !p.sections) || p.stub || (p === quizPage && !quiz.length);

const icons = {
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  book: 'M12 6v14M12 6C9 4 6 4 3 5v13c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 1Z',
  chapter: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7m-7 4h5',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8',
  brain: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1Zm6 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1',
  diamond: 'M2 12l5-6 5 6-5 6zM12 12l5-6 5 6-5 6z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  cloud: 'M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-1 9z',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  table: 'M3 4h18v16H3zM3 10h18M3 15h18M9 4v16M15 4v16',
  pen: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
  scale: 'M12 4v16M7 20h10M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zm14 0-3 6a3 3 0 0 0 6 0z',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9a6 6 0 0 1 12 0M17 11a3 3 0 1 0-1-5.8M21 20a6 6 0 0 0-4-5.7',
  timer: 'M12 8v5l3 2M9 2h6M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
  case: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18',
  quiz: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01'
};
const icon = (n) => `<svg class="icon-svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n] || icons.chapter}"/></svg>`;

let stored = {};
try { stored = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
const done = stored.done || {};
const drafts = stored.drafts || {};
const demo = stored.demo || { reihe: 3 };
const ex = stored.ex || {};
function save() { try { localStorage.setItem(storageKey, JSON.stringify({ done, drafts, demo, ex })); } catch {} }
function markDone(id, on = true) { if (Boolean(done[id]) === on) return; done[id] = on; save(); sidebar.querySelector(`[href="#${id}"]`)?.classList.toggle('story-done', on); }
const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
let sprintTimer = null;
function wireDrafts() { content.querySelectorAll('[data-draft]').forEach((f) => { f.value = drafts[f.dataset.draft] || ''; f.addEventListener('input', () => { drafts[f.dataset.draft] = f.value; save(); }); }); }

/* ---------- Navigation ---------- */
const navItem = (page, label) => `<a class="nav-item" href="#${page.id}"><span class="nav-icon">${icon(page.icon || 'chapter')}</span>${label || page.title}</a>`;
$('#km-nav').innerHTML = [
  navItem(pages[0]),
  '<div class="nav-section-label">Chapters</div>',
  ...chapters.map((c, i) => navItem(c, `${nr(i)}. ${c.title}`)),
  '<div class="nav-section-label">Exercises</div>',
  ...exercises.map((e, i) => navItem(e, `Ex. ${i + 1}. ${e.title}`)),
  '<div class="nav-section-label">Knowledge</div>',
  ...wissenPages.map((p) => navItem(p)),
  navItem(quizPage)
].join('');

/* ---------- Tile and start page ---------- */
function figure(key) {
  const b = bilder[key];
  if (!b) return '';
  return `<figure class="dg-fig"><img src="${MEDIA}${b.file}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy">
    <span class="ki-badge" aria-hidden="true">AI-generated</span>
    <figcaption>${esc(b.caption)} <span class="dg-credit">AI-generated with Magnific, mood image without a real model</span></figcaption></figure>`;
}
function tileArt(page, chip) {
  const badge = done[page.id] ? '<span class="tag-done">Done</span>' : isStub(page) ? '<span class="tag-done km-tag-soon">In preparation</span>' : '';
  const b = bilder[seitenBild[page.id]];
  const art = b ? `<img src="${MEDIA}${b.file}" alt="" width="${b.w}" height="${b.h}" loading="lazy"><span class="ki-badge" aria-hidden="true">AI-generated</span>`
    : `<span class="dg-tile-icon" aria-hidden="true">${icon(page.icon || 'chapter')}</span>`;
  return `<div class="art${b ? '' : ' art-plain'}">${art}${badge}<span class="chip-num" aria-hidden="true">${chip}</span></div>`;
}
const tile = (page, chip, label) => `<li><a class="ptile" href="#${page.id}">${tileArt(page, chip)}
  <div class="tile-body"><h3>${page.title}</h3><p>${page.period ? `${page.period} · ` : ''}${page.lead ? page.lead.split('. ')[0].replace(/\.$/, '') + '.' : page.subtitle}</p><span class="go">${label}</span></div></a></li>`;

const lernziele = [
  'explain creativity as the interplay of originality and effectiveness',
  'distinguish divergent and convergent thinking and use them purposefully',
  'compare the Double Diamond, design thinking and the design sprint',
  'analyse a briefing and phrase it as a “How might we …?” question',
  'apply intuitive and systematic methods for generating ideas',
  'develop ideas as sketches in variants',
  'evaluate ideas by criteria and justify your selection',
  'plan a creative workshop with a suitable method chain and include AI thoughtfully'
];

function overview() {
  const count = chapters.filter(({ id }) => done[id]).length;
  return `<div class="home">
    <section class="home-hero">
      <div>
        <div class="mod-chip" aria-hidden="true">${KUERZEL}</div>
        <p class="hero-eyebrow">Learning module ${MODUL} · Basics of media design</p>
        <h1>Creativity and Design Methods</h1>
        <p class="hero-lead">From the briefing to a well-founded idea: how creative processes work, which methods help you find many and better ideas, how to design by sketching, evaluate ideas and plan a creative workshop.</p>
        <div class="hero-actions"><div class="hero-cta">
          <a class="btn btn-primary" href="#einfuehrung">Start module <span aria-hidden="true">→</span></a>
          <a class="btn" href="#methodenkoffer">Go to the method kit</a>
        </div>
          <a class="btn btn-download" href="downloads/kreativmethoden-summary.pdf" download aria-label="Summary as PDF, 2 pages, 208 KB">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>
            Summary as PDF
          </a>
        </div>
        <p class="hero-meta"><span><b>${chapters.length}</b> chapters</span><span><b>${exercises.length}</b> exercises</span><span><b>${QUIZ_GEPLANT}</b> quiz questions</span><span>approx. <b>5 hrs</b></span></p>
      </div>
      <figure class="hero-media">
        <img src="${MEDIA}hero.webp" alt="${esc(bilder.hero.alt)}" width="${bilder.hero.w}" height="${bilder.hero.h}" fetchpriority="high">
        <figcaption class="ki-badge">AI-generated</figcaption>
      </figure>
    </section>
    <div class="progress-band">
      <label class="label" for="home-progress">Your progress</label>
      <progress id="home-progress" max="${chapters.length}" value="${count}"></progress>
      <b>${count} / ${chapters.length} chapters · ${exercises.filter(({ id }) => done[id]).length} / ${exercises.length} exercises</b>
    </div>
    <section class="story-section story-panel km-intro">
      <h2>Learning objectives</h2>
      <p>After working through the module you will be able to …</p>
      <ul>${lernziele.map((l) => `<li>${l}</li>`).join('')}</ul>
    </section>
    <section class="story-section story-panel km-intro">
      <h2>How to work with the module</h2>
      <ol class="km-steps">
        <li><b>Read.</b> Each chapter explains a phase or a group of methods and contains a demo to try out.</li>
        <li><b>Practise.</b> Six exercises let you apply the methods yourself. You can export results and add them to your portfolio.</li>
        <li><b>Check.</b> The quiz tests the most important terms. Your progress is saved in this browser.</li>
      </ol>
    </section>
    <div class="home-section-label"><h2>Chapters</h2><span>Read and try out</span></div>
    <ul class="tiles">${chapters.map((c, i) => tile(c, nr(i), 'Read chapter')).join('')}</ul>
    <div class="home-section-label"><h2>Exercises</h2><span>Apply methods</span></div>
    <ul class="tiles">${exercises.map((e, i) => tile(e, `Ex${i + 1}`, 'Start exercise')).join('')}</ul>
    <div class="home-section-label"><h2>Knowledge</h2><span>Look up and check</span></div>
    <ul class="tiles">${[...wissenPages.map((p) => tile(p, p.chip, 'Open')), tile(quizPage, '?', 'Start quiz')].join('')}</ul>
    <p class="footer-note">Learning module ${MODUL} · Learning apps Design &amp; UX · Karlsruhe University of Applied Sciences, Faculty IWI · Photos AI-generated (Magnific), schematic drawings own illustration · Example ideas for illustration, not study data</p>
  </div>`;
}

const section = (title, body, panel = false, cls = '') => `<section class="story-section${panel ? ' story-panel' : ''}${cls ? ' ' + cls : ''}"><h2>${title}</h2>${body}</section>`;
function table(t) {
  return `<div class="sc-table-wrap" tabindex="0" role="region" aria-label="Table"><table class="sc-table"><thead><tr>${t.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

/* ---------- Demo chapter 01: series of ideas ---------- */
function demoReihe() {
  return `<div class="km-reihe">
    <div class="km-reihe-controls">
      <div class="km-toggle" role="group" aria-label="Quick selection">
        <button type="button" class="btn" data-n="1" aria-pressed="false">Only the first idea</button>
        <button type="button" class="btn" data-n="3" aria-pressed="false">The first three</button>
        <button type="button" class="btn" data-n="${ideenReihe.length}" aria-pressed="false">All ${ideenReihe.length}</button>
      </div>
      <label for="reihe-n">Ideas collected: <output id="reihe-out">3</output></label>
      <input type="range" id="reihe-n" min="1" max="${ideenReihe.length}" step="1" value="3">
    </div>
    <svg class="km-reihe-chart" id="reihe-chart" viewBox="0 0 640 150" role="img" aria-label="Bar chart of the series of ideas"></svg>
    <ol class="km-ideen" id="reihe-list"></ol>
    <p class="story-result" id="reihe-sum" role="status"></p>
    <p class="story-note">The ideas are examples for illustration. Their order follows the pattern described by studies on divergent thinking: later ideas are on average more original.</p>
  </div>`;
}
function wireReihe() {
  const range = $('#reihe-n'); if (!range) return;
  const draw = (n) => {
    demo.reihe = n; save();
    range.value = n; $('#reihe-out').textContent = n;
    content.querySelectorAll('.km-toggle [data-n]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === n)));
    const bw = 640 / ideenReihe.length;
    $('#reihe-chart').innerHTML = ideenReihe.map(([, s], i) => {
      const h = 34 + s * 40, on = i < n;
      return `<rect class="${on ? ['sc-d-soft km-bar-0', 'sc-d-mid', 'sc-d-accent'][s] : 'km-bar-off'}" x="${i * bw + 4}" y="${120 - h}" width="${bw - 8}" height="${h}" rx="4"/>`
        + `<text class="sc-d-small" x="${i * bw + bw / 2}" y="140" text-anchor="middle">${i + 1}</text>`;
    }).join('');
    $('#reihe-chart').setAttribute('aria-label', `Bar chart: ${n} of ${ideenReihe.length} ideas collected. Taller bars stand for more original ideas; they accumulate from idea 10 onwards.`);
    $('#reihe-list').innerHTML = ideenReihe.slice(0, n).map(([t, s]) => `<li class="km-idee km-idee-${s}"><span>${t}</span><small>${stufen[s]}</small></li>`).join('');
    const z = [0, 1, 2].map((s) => ideenReihe.slice(0, n).filter(([, x]) => x === s).length);
    $('#reihe-sum').textContent = `${n === 1 ? '1 idea' : `${n} ideas`}: ${z[0]} obvious, ${z[1]} varied, ${z[2]} surprising.${z[2] ? '' : ' No surprising idea yet.'}`;
  };
  range.oninput = () => draw(Number(range.value));
  content.querySelector('.km-toggle').onclick = (e) => { const b = e.target.closest('[data-n]'); if (b) draw(Number(b.dataset.n)); };
  draw(Math.min(Math.max(Number(demo.reihe) || 3, 1), ideenReihe.length));
}

/* ---------- Demo chapter 02: collect, organise, decide ---------- */
const DENK = [
  ['sammeln', 'Divergent: collect', 'Note everything, evaluate nothing. Twelve ideas in any order, including the weak ones.'],
  ['ordnen', 'Convergent: organise', 'Similar ideas are grouped. Three directions become visible; this is the flexibility of the collection.'],
  ['entscheiden', 'Convergent: decide', 'The strongest idea from each direction is shortlisted. Criteria from the briefing decide, not taste.']
];
function demoDenken() {
  return `<div class="km-denk">
    <div class="km-toggle" role="group" aria-label="Choose step">${DENK.map(([k, l], i) => `<button type="button" class="btn" data-step="${k}" aria-pressed="${i === 0}"><span class="km-step-nr" aria-hidden="true">${i + 1}</span> ${l}</button>`).join('')}</div>
    <p class="km-denk-hint" id="denk-hint" aria-live="polite"></p>
    <div class="km-denk-stage" id="denk-stage"></div>
  </div>`;
}
function wireDenken() {
  const stage = $('#denk-stage'); if (!stage) return;
  const chip = (t, g) => `<li class="km-chip km-chip-${g}">${t}</li>`;
  const show = (k) => {
    content.querySelectorAll('.km-denk [data-step]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.step === k)));
    $('#denk-hint').textContent = DENK.find(([x]) => x === k)[2];
    if (k === 'sammeln') stage.innerHTML = `<ul class="km-chips km-chips-loose">${denkIdeen.map(([t]) => chip(t, 'x')).join('')}</ul>`;
    if (k === 'ordnen') stage.innerHTML = `<div class="km-groups">${denkGruppen.map((g, gi) => `<div class="km-group"><h3>${g}</h3><ul class="km-chips">${denkIdeen.filter(([, x]) => x === gi).map(([t]) => chip(t, gi)).join('')}</ul></div>`).join('')}</div>`;
    if (k === 'entscheiden') {
      const best = denkAuswahl.reduce((a, b) => (b[1].filter(Boolean).length > a[1].filter(Boolean).length ? b : a));
      stage.innerHTML = `<div class="sc-table-wrap" tabindex="0" role="region" aria-label="Shortlist"><table class="sc-table km-auswahl"><thead><tr><th scope="col">Shortlist</th>${denkKriterien.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
        <tbody>${denkAuswahl.map(([n, ok]) => `<tr${n === best[0] ? ' class="is-best"' : ''}><th scope="row">${n}</th>${ok.map((v) => `<td>${v ? '<span aria-hidden="true">✓</span><span class="dg-sr">met</span>' : '<span aria-hidden="true">–</span><span class="dg-sr">not met</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <p class="km-winner"><b>Decision: ${best[0]}.</b> Image idea: ${best[2]}.</p>`;
    }
  };
  content.querySelector('.km-denk .km-toggle').onclick = (e) => { const b = e.target.closest('[data-step]'); if (b) show(b.dataset.step); };
  show('sammeln');
}

/* ---------- Demo chapter 03: Double Diamond ---------- */
const DD_PATHS = ['M20 110 L170 20 L170 200 Z', 'M170 20 L320 110 L170 200 Z', 'M320 110 L470 20 L470 200 Z', 'M470 20 L620 110 L470 200 Z'];
function demoDiamant() {
  return `<div class="km-dd">
    <svg class="km-dd-svg" id="dd-svg" viewBox="0 0 640 240" role="img" aria-label="Double Diamond: two diamonds side by side, divided into the phases Discover, Define, Develop and Deliver. The first diamond is the problem space, the second the solution space."></svg>
    <div class="km-toggle km-dd-phasen" role="group" aria-label="Choose phase">${ddPhasen.map((p) => `<button type="button" class="btn" data-ph="${p.id}" aria-pressed="false">${p.en}</button>`).join('')}</div>
    <div class="km-dd-info" id="dd-info" aria-live="polite"></div>
    <h3 class="km-dd-h">Other models on the Double Diamond</h3>
    <div class="km-toggle km-dd-modelle" role="group" aria-label="Choose model">${ddModelle.map((m) => `<button type="button" class="btn" data-mo="${m.id}" aria-pressed="false">${m.name}</button>`).join('')}</div>
    <div class="km-dd-strip" id="dd-strip"></div>
    <p class="story-note">The mapping is approximate. The models cut their phases differently, and prototypes and tests often occur in several rounds.</p>
  </div>`;
}
function wireDiamant() {
  const svg = $('#dd-svg'); if (!svg) return;
  const st = demo.dd || (demo.dd = { ph: 'discover', mo: 'hpi' });
  const draw = () => {
    save();
    const sel = ddPhasen.findIndex((p) => p.id === st.ph);
    svg.innerHTML = ddPhasen.map((p, i) => `<path class="km-dd-ph ${i === sel ? 'sc-d-accent is-sel' : 'sc-d-soft'}" data-ph="${p.id}" d="${DD_PATHS[i]}"/>`
      + `<text class="sc-d-text${i === sel ? ' sc-d-on' : ''}" x="${[115, 225, 415, 525][i]}" y="108" text-anchor="middle">${p.en}</text>`
      + `<text class="sc-d-small${i === sel ? ' sc-d-on' : ''}" x="${[115, 225, 415, 525][i]}" y="128" text-anchor="middle">${p.modus}</text>`).join('')
      + '<text class="sc-d-small" x="170" y="228" text-anchor="middle">Problem space: design the right thing</text><text class="sc-d-small" x="470" y="228" text-anchor="middle">Solution space: design the thing right</text>';
    const p = ddPhasen[sel];
    $('#dd-info').innerHTML = `<h3>${p.en} <span>· ${p.raum}, ${p.modus}</span></h3><p><b>Guiding question:</b> ${p.frage}</p><p><b>What happens:</b> ${p.tun}</p>
      <p><b>Methods in this module:</b> ${p.methoden.map(([n, k]) => `<a href="#${k}">${n}</a>`).join(', ')}</p>`;
    content.querySelectorAll('.km-dd-phasen [data-ph]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ph === st.ph)));
    const m = ddModelle.find((x) => x.id === st.mo);
    content.querySelectorAll('.km-dd-modelle [data-mo]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mo === st.mo)));
    $('#dd-strip').innerHTML = `<div class="km-dd-grid" role="list" aria-label="Phases of ${m.name}">${ddPhasen.map((x, i) => `<span class="km-dd-col${i === sel ? ' is-sel' : ''}" style="grid-column:${i + 1}" aria-hidden="true">${x.en}</span>`).join('')}
      ${m.phasen.map(([n, a, b], j) => `<span role="listitem" class="km-dd-bar${sel + 1 >= a && sel + 1 <= b ? ' is-sel' : ''}" style="grid-column:${a} / ${b + 1};grid-row:${j + 2}">${n}<span class="dg-sr"> (${a === b ? ddPhasen[a - 1].en : `${ddPhasen[a - 1].en} to ${ddPhasen[b - 1].en}`})</span></span>`).join('')}</div>`;
  };
  const pick = (e) => { const t = e.target.closest('[data-ph]'); if (t) { st.ph = t.dataset.ph; draw(); } };
  svg.onclick = pick;
  content.querySelector('.km-dd-phasen').onclick = pick;
  content.querySelector('.km-dd-modelle').onclick = (e) => { const b = e.target.closest('[data-mo]'); if (b) { st.mo = b.dataset.mo; draw(); } };
  draw();
}

/* ---------- Demos chapter 04: briefing check and breadth of the question ---------- */
function demoCheck() {
  return `<div class="km-check">
    <blockquote class="km-brief"><p class="km-brief-label">Briefing</p><p>${briefingText}</p></blockquote>
    <div class="km-check-rows">${briefingCheck.map(([b], j) => `<div class="km-check-row"><label for="bc-${j}">${b}</label>
      <select id="bc-${j}" data-bc="${j}"><option value="">Please choose …</option>${briefingUrteile.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select>
      <p class="story-match-note" id="bc-${j}-note"></p></div>`).join('')}</div>
    <button type="button" class="btn btn-primary" id="bc-check">Check assessment</button>
    <p class="story-result" id="bc-result" role="status"></p>
  </div>`;
}
function wireCheck() {
  const btn = $('#bc-check'); if (!btn) return;
  content.querySelectorAll('[data-bc]').forEach((s) => { s.value = drafts[`bc:${s.dataset.bc}`] || ''; s.onchange = () => { drafts[`bc:${s.dataset.bc}`] = s.value; save(); }; });
  btn.onclick = () => {
    let right = 0, open = 0;
    briefingCheck.forEach(([, ok, why], j) => {
      const v = $(`#bc-${j}`).value, note = $(`#bc-${j}-note`);
      if (!v) { open++; note.className = 'story-match-note'; note.textContent = 'Not assessed yet.'; return; }
      right += Number(v === ok);
      note.className = `story-match-note ${v === ok ? 'is-ok' : 'is-off'}`;
      note.textContent = `${v === ok ? 'Correct.' : `Rather: ${briefingUrteile.find(([k]) => k === ok)[1]}.`} ${why}`;
    });
    $('#bc-result').textContent = `${right} of ${briefingCheck.length} building blocks assessed correctly.${open ? ` ${open} still open.` : right >= 8 ? ' Very good, this gives you the basis for a re-briefing.' : ' Pay particular attention to the vague information.'}`;
  };
}
function demoWeite() {
  return `<div class="km-weite">
    <div class="km-weite-scale"><span>narrow</span><span>broad</span></div>
    <label for="weite-n" class="dg-sr">Breadth of the question</label>
    <input type="range" id="weite-n" min="0" max="${weiteStufen.length - 1}" step="1" value="2">
    <div class="km-weite-out" id="weite-out" aria-live="polite"></div>
  </div>`;
}
function wireWeite() {
  const r = $('#weite-n'); if (!r) return;
  const draw = () => {
    const [q, urteil, why, bsp, w] = weiteStufen[Number(r.value)];
    r.setAttribute('aria-valuetext', `Level ${Number(r.value) + 1} of ${weiteStufen.length}: ${urteil}`);
    $('#weite-out').innerHTML = `<p class="km-weite-q">${q}</p>
      <p><span class="km-weite-tag km-weite-${urteil === 'suitable' ? 'ok' : 'off'}">${urteil}</span> ${why}</p>
      <div class="km-weite-raum" aria-hidden="true"><span style="width:${Math.round(w * 100)}%"></span></div>
      <p class="story-note">Solution space: ${bsp.join(' · ')}</p>`;
  };
  r.oninput = draw; draw();
}

/* ---------- Demos chapter 05: random word and reverse brainstorming ---------- */
function demoReizwort() {
  return `<div class="km-rw">
    <div class="km-rw-card" id="rw-card" aria-live="polite"></div>
    <div class="btn-group"><button type="button" class="btn btn-primary" id="rw-neu">Draw a new random word</button><button type="button" class="btn" id="rw-bsp" aria-expanded="false" aria-controls="rw-bsp-out">Show example</button></div>
    <p class="km-rw-bsp" id="rw-bsp-out" hidden></p>
    <div class="story-fields"><label>Your idea for this word<textarea data-draft="rw:idee" rows="2"></textarea></label></div>
  </div>`;
}
function wireReizwort() {
  const card = $('#rw-card'); if (!card) return;
  const bsp = $('#rw-bsp-out'), btn = $('#rw-bsp');
  const draw = () => {
    const [w, m, b] = reizwoerter[demo.rw ?? 0];
    card.innerHTML = `<p class="km-rw-label">Random word</p><p class="km-rw-word">${w}</p><ul class="km-chips">${m.map((x) => `<li class="km-chip">${x}</li>`).join('')}</ul>
      <p class="story-note">Which characteristic can be transferred to the lunch break in the canteen?</p>`;
    bsp.textContent = b; bsp.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Show example';
  };
  $('#rw-neu').onclick = () => {
    let n; do { n = Math.floor(Math.random() * reizwoerter.length); } while (n === demo.rw && reizwoerter.length > 1);
    demo.rw = n; save(); draw();
  };
  btn.onclick = () => { const open = bsp.hidden; bsp.hidden = !open; btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Hide example' : 'Show example'; };
  draw();
}
function demoKopfstand() {
  return `<div class="km-ks">
    <ul class="km-ks-list">${kopfstand.map(([neg, pos], i) => `<li><button type="button" class="km-ks-card" data-ks="${i}" aria-pressed="false">
      <span class="km-ks-neg"><small>Upside down</small>${neg}</span><span class="km-ks-pos"><small>Turned around</small>${pos}</span></button></li>`).join('')}</ul>
    <button type="button" class="btn" id="ks-all">Turn all around</button>
  </div>`;
}
function wireKopfstand() {
  const list = content.querySelector('.km-ks-list'); if (!list) return;
  list.onclick = (e) => { const b = e.target.closest('[data-ks]'); if (b) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); };
  $('#ks-all').onclick = () => { const all = [...list.querySelectorAll('[data-ks]')]; const to = all.some((b) => b.getAttribute('aria-pressed') !== 'true'); all.forEach((b) => b.setAttribute('aria-pressed', String(to))); $('#ks-all').textContent = to ? 'Turn all back' : 'Turn all around'; };
}

/* ---------- Demos chapter 06: Disney roles and thinking hats ---------- */
function demoDisney() {
  return `<div class="km-persp">
    <div class="km-toggle" role="group" aria-label="Choose role">${disneyRollen.map((r, i) => `<button type="button" class="btn" data-rolle="${r.id}" aria-pressed="${i === 0}"><span class="km-step-nr" aria-hidden="true">${i + 1}</span> ${r.name}</button>`).join('')}</div>
    <div class="km-persp-out" id="disney-out" aria-live="polite"></div>
  </div>`;
}
function wireDisney() {
  const out = $('#disney-out'); if (!out) return;
  const show = (id) => {
    const r = disneyRollen.find((x) => x.id === id), i = disneyRollen.indexOf(r);
    content.querySelectorAll('[data-rolle]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rolle === id)));
    out.innerHTML = `<p class="km-persp-ort">${r.ort}</p><h3>${r.name}</h3>
      <ul class="km-persp-fragen">${r.fragen.map((f) => `<li>${f}</li>`).join('')}</ul>
      <blockquote class="km-persp-said">${r.aussage}</blockquote>
      ${r.weiter ? `<p class="km-winner">${r.weiter}</p>` : `<button type="button" class="btn" data-rolle-next="${disneyRollen[i + 1].id}">On to the ${{ realist: 'realist', kritiker: 'critic' }[disneyRollen[i + 1].id]} <span aria-hidden="true">→</span></button>`}`;
  };
  content.querySelector('.km-persp .km-toggle').onclick = (e) => { const b = e.target.closest('[data-rolle]'); if (b) show(b.dataset.rolle); };
  out.onclick = (e) => { const b = e.target.closest('[data-rolle-next]'); if (b) show(b.dataset.rolleNext); };
  show('traeumer');
}
function demoHuete() {
  return `<div class="km-persp km-huete">
    <div class="km-hut-row" role="group" aria-label="Choose hat">${huete.map(([id, name]) => `<button type="button" class="km-hut" data-hut="${id}" aria-pressed="false"><span class="km-hut-dot km-hut-${id}" aria-hidden="true"></span>${name}</button>`).join('')}</div>
    <div class="km-persp-out" id="hut-out" aria-live="polite"><p class="story-note">Choose a hat.</p></div>
  </div>`;
}
function wireHuete() {
  const out = $('#hut-out'); if (!out) return;
  content.querySelector('.km-hut-row').onclick = (e) => {
    const b = e.target.closest('[data-hut]'); if (!b) return;
    const [id, name, thema, frage, aussage] = huete.find(([x]) => x === b.dataset.hut);
    content.querySelectorAll('[data-hut]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    out.innerHTML = `<p class="km-persp-ort"><span class="km-hut-dot km-hut-${id}" aria-hidden="true"></span> ${name} hat · ${thema}</p><h3>${frage}</h3><blockquote class="km-persp-said">${aussage}</blockquote>`;
  };
}

/* ---------- Demos chapter 07: morphological box and SCAMPER ---------- */
function demoKasten() {
  return `<div class="km-kasten">
    <div class="sc-table-wrap" tabindex="0" role="region" aria-label="Morphological box"><table class="sc-table km-kasten-table">
      <thead><tr><th scope="col">Parameter</th><th scope="col" colspan="4">Options</th></tr></thead>
      <tbody>${kastenParameter.map(([p, opts], r) => `<tr><th scope="row">${p}</th>${opts.map((o, c) => `<td><label class="km-kasten-cell"><input type="radio" name="kasten-${r}" value="${c}" data-kr="${r}"> <span>${o}</span></label></td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
    <div class="btn-group"><button type="button" class="btn btn-primary" id="kasten-zufall">Combine at random</button><button type="button" class="btn" id="kasten-reset">Obvious combination</button></div>
    <div class="km-kasten-out" id="kasten-out" aria-live="polite"></div>
    <p class="story-note">${kastenParameter.length} parameters with 4 options each give ${(4 ** kastenParameter.length).toLocaleString('en-GB')} combinations.</p>
  </div>`;
}
function wireKasten() {
  const out = $('#kasten-out'); if (!out) return;
  const sel = demo.kasten || (demo.kasten = kastenParameter.map(() => 0));
  const draw = () => {
    save();
    content.querySelectorAll('[data-kr]').forEach((i) => { i.checked = Number(i.value) === sel[Number(i.dataset.kr)]; i.closest('td').classList.toggle('is-sel', i.checked); });
    const ungewohnt = sel.filter((v) => v > 0).length;
    out.innerHTML = `<p class="km-kasten-combo">${kastenParameter.map(([p, o], r) => `<span><small>${p}</small>${o[sel[r]]}</span>`).join('')}</p>
      <p>${ungewohnt === 0 ? 'This is the obvious combination that occurs to many people first. Draw a different line through the box.' : ungewohnt <= 2 ? 'A variant close to the familiar. A good candidate if it clearly fulfils the task.' : 'An unusual combination. Check whether it fits the task: this is often where the most independent designs emerge, but sometimes also unusable ones.'}</p>`;
  };
  content.querySelector('.km-kasten-table').onchange = (e) => { const i = e.target.closest('[data-kr]'); if (i) { sel[Number(i.dataset.kr)] = Number(i.value); draw(); } };
  $('#kasten-zufall').onclick = () => { sel.forEach((_, r) => { sel[r] = Math.floor(Math.random() * 4); }); draw(); };
  $('#kasten-reset').onclick = () => { sel.fill(0); draw(); };
  draw();
}
function demoScamper() {
  return `<div class="km-persp km-scamper">
    <div class="km-scamper-row" role="group" aria-label="Choose letter">${scamper.map(([b, w], i) => `<button type="button" class="km-scamper-btn" data-sc="${i}" aria-pressed="false" aria-label="${b}: ${w}"><b aria-hidden="true">${b}</b><small aria-hidden="true">${w}</small></button>`).join('')}</div>
    <div class="km-persp-out" id="scamper-out" aria-live="polite"><p class="story-note">Choose a letter.</p></div>
  </div>`;
}
function wireScamper() {
  const out = $('#scamper-out'); if (!out) return;
  content.querySelector('.km-scamper-row').onclick = (e) => {
    const b = e.target.closest('[data-sc]'); if (!b) return;
    const [l, w, f, v] = scamper[Number(b.dataset.sc)];
    content.querySelectorAll('[data-sc]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    out.innerHTML = `<p class="km-persp-ort">${l} · ${w}</p><h3>${f}</h3><blockquote class="km-persp-said">${v}</blockquote>`;
  };
}

/* ---------- Demos chapter 08: design stages and thumbnails ---------- */
/* Slightly shaky lines for sketches, deterministic so that the drawing does not change with every render */
const jit = (i, a = 2.5) => (Math.sin(i * 12.9898) * 43758.5453 % 1) * a;
const wline = (x1, y1, x2, y2, i = 1) => `<path class="km-pencil" d="M${x1 + jit(i)} ${y1 + jit(i + 1)} Q${(x1 + x2) / 2 + jit(i + 2, 4)} ${(y1 + y2) / 2 + jit(i + 3, 4)} ${x2 + jit(i + 4)} ${y2 + jit(i + 5)}"/>`;
const wrect = (x, y, w, h, i = 1) => wline(x, y, x + w, y, i) + wline(x + w, y, x + w, y + h, i + 7) + wline(x + w, y + h, x, y + h, i + 13) + wline(x, y + h, x, y, i + 19);
const wcircle = (cx, cy, r, i = 1) => `<ellipse class="km-pencil" cx="${cx + jit(i)}" cy="${cy}" rx="${r + jit(i + 2)}" ry="${r - 2}" transform="rotate(${jit(i + 3, 8)} ${cx} ${cy})"/><ellipse class="km-pencil km-pencil-thin" cx="${cx}" cy="${cy + jit(i + 4)}" rx="${r - 3}" ry="${r + jit(i + 5)}"/>`;
function stufeSvg(n) {
  if (n === 0) {
    const layouts = [
      (x, y) => wrect(x + 8, y + 8, 64, 50, 3) + wline(x + 8, y + 72, x + 60, y + 72, 5) + wline(x + 8, y + 84, x + 48, y + 84, 6),
      (x, y) => wline(x + 8, y + 16, x + 70, y + 16, 7) + wcircle(x + 40, y + 60, 24, 8) + wline(x + 10, y + 100, x + 50, y + 100, 9),
      (x, y) => wcircle(x + 40, y + 40, 26, 10) + wline(x + 10, y + 80, x + 70, y + 80, 11) + wline(x + 10, y + 90, x + 58, y + 90, 12) + wcircle(x + 64, y + 102, 6, 13),
      (x, y) => wrect(x + 6, y + 6, 32, 100, 14) + wline(x + 44, y + 20, x + 74, y + 20, 15) + wline(x + 44, y + 32, x + 70, y + 32, 16),
      (x, y) => wline(x + 10, y + 50, x + 70, y + 50, 17) + wline(x + 10, y + 62, x + 70, y + 62, 18) + wcircle(x + 40, y + 92, 10, 19),
      (x, y) => wrect(x + 6, y + 6, 68, 100, 20) + wline(x + 14, y + 86, x + 66, y + 86, 21)
    ];
    return layouts.map((f, i) => { const x = 15 + (i % 3) * 95, y = 50 + Math.floor(i / 3) * 170; return `<rect class="${i === 2 ? 'sc-d-frame' : 'km-thumb-frame'}" x="${x}" y="${y}" width="80" height="112" rx="3"/>${f(x, y)}`; }).join('')
      + '<text class="sc-d-small" x="150" y="30" text-anchor="middle">six thumbnails, one is developed further</text>';
  }
  if (n === 1) return wrect(30, 20, 240, 380, 30) + wcircle(150, 145, 80, 31) + wcircle(150, 145, 50, 32)
    + wline(60, 270, 240, 266, 33) + wline(60, 271, 236, 268, 34) + wline(60, 300, 200, 298, 35)
    + [330, 344, 358].map((y, i) => wline(60, y, 180 - i * 15, y + 1, 36 + i)).join('') + wcircle(225, 355, 24, 40)
    + '<text class="sc-d-small" x="225" y="360" text-anchor="middle">€</text>';
  if (n === 2) return `<rect class="km-rough-frame" x="30" y="20" width="240" height="380"/><circle class="sc-d-soft" cx="150" cy="145" r="80"/><line class="sc-d-line" x1="93" y1="88" x2="207" y2="202"/><line class="sc-d-line" x1="207" y1="88" x2="93" y2="202"/>
    <text class="km-rough-head" x="60" y="275">VEGGIE</text><text class="km-rough-head" x="60" y="302">TODAY?</text>
    ${[328, 342, 356].map((y, i) => `<rect class="sc-d-soft" x="60" y="${y}" width="${120 - i * 15}" height="7"/>`).join('')}
    <circle class="km-rough-frame" cx="225" cy="355" r="24"/><text class="sc-d-small" x="225" y="360" text-anchor="middle">€3.20</text>`;
  return `<rect class="km-final-bg" x="30" y="20" width="240" height="380" rx="2"/><circle class="km-final-plate" cx="150" cy="145" r="82"/><circle class="km-final-plate-in" cx="150" cy="145" r="62"/>
    <circle class="sc-d-mid" cx="128" cy="130" r="20"/><circle class="sc-d-accent" cx="168" cy="150" r="22"/><circle class="sc-d-mid" cx="140" cy="170" r="12"/><circle class="km-final-dot" cx="165" cy="118" r="7"/>
    <text class="km-final-head" x="60" y="272">Veggie</text><text class="km-final-head" x="60" y="304">today?</text>
    <text class="sc-d-small" x="60" y="334">Try it at counter 2,</text><text class="sc-d-small" x="60" y="352">11:30 to 14:00.</text>
    <circle class="sc-d-accent" cx="225" cy="360" r="28"/><text class="sc-d-text sc-d-on" x="225" y="365" text-anchor="middle">€3.20</text>`;
}
function demoStufen() {
  return `<div class="km-stufen">
    <div class="km-weite-scale"><span>rough</span><span>finished</span></div>
    <label for="stufe-n" class="dg-sr">Design stage</label>
    <input type="range" id="stufe-n" min="0" max="${entwurfsStufen.length - 1}" step="1" value="0">
    <div class="km-stufen-body">
      <svg class="km-stufe-svg" id="stufe-svg" viewBox="0 0 300 420" role="img"></svg>
      <div class="km-stufen-info" id="stufe-info" aria-live="polite"></div>
    </div>
  </div>`;
}
function wireStufen() {
  const r = $('#stufe-n'); if (!r) return;
  const draw = () => {
    const n = Number(r.value), [name, zweck, werkzeug, zeit, wer] = entwurfsStufen[n];
    r.setAttribute('aria-valuetext', `Stage ${n + 1} of ${entwurfsStufen.length}: ${name}`);
    const svg = $('#stufe-svg');
    svg.innerHTML = stufeSvg(n);
    svg.setAttribute('aria-label', `${name} of the canteen poster: a round plate at the top, below it the heading “Veggie today?”, two lines of text and the price in a circle at the bottom right.`);
    $('#stufe-info').innerHTML = `<p class="km-persp-ort">Stage ${n + 1} of ${entwurfsStufen.length}</p><h3>${name}</h3>
      <dl class="km-stufen-dl"><dt>Purpose</dt><dd>${zweck}</dd><dt>Tool</dt><dd>${werkzeug}</dd><dt>Time</dt><dd>${zeit}</dd><dt>Who sees it?</dt><dd>${wer}</dd></dl>`;
  };
  r.oninput = draw; draw();
}
function thumb() {
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const bild = pick([
    '<rect class="sc-d-soft" x="5" y="5" width="50" height="38"/>',
    '<rect class="km-thumb-bleed" x="0" y="0" width="60" height="85"/>',
    '<circle class="sc-d-soft" cx="30" cy="30" r="20"/>',
    '<rect class="sc-d-soft" x="5" y="5" width="24" height="75"/>',
    '<circle class="sc-d-soft" cx="44" cy="62" r="13"/>',
    '<rect class="sc-d-soft" x="5" y="30" width="50" height="26"/>'
  ]);
  const left = bild.includes('width="24"');
  const hx = left ? 33 : 6, hw = left ? 22 : pick([48, 40, 32]);
  const hy = pick(left ? [10, 40, 66] : [8, 52, 66, 74]);
  const big = Math.random() < 0.5;
  const head = `<rect class="km-thumb-head" x="${hx}" y="${hy}" width="${hw}" height="${big ? 7 : 4}"/>` + (big ? `<rect class="km-thumb-head" x="${hx}" y="${hy + 9}" width="${hw * 0.7}" height="7"/>` : '');
  const ty = Math.min(hy + (big ? 20 : 9), 78);
  const text = [0, 1].map((i) => `<rect class="km-thumb-text" x="${hx}" y="${ty + i * 3.5}" width="${hw * (0.8 - i * 0.2)}" height="1.6"/>`).join('');
  const price = `<circle class="sc-d-accent" cx="${pick([48, 12, 50])}" cy="${pick([74, 12, 76])}" r="${pick([5, 7])}"/>`;
  return `<svg viewBox="0 0 60 85" class="km-thumb" aria-hidden="true"><rect class="km-thumb-frame" x="0.5" y="0.5" width="59" height="84"/>${bild}${head}${text}${price}</svg>`;
}
function demoVarianten() {
  return `<div class="km-varianten">
    <ul class="km-thumbs" id="thumbs" aria-label="Eight thumbnail variants of the poster"></ul>
    <div class="btn-group"><button type="button" class="btn btn-primary" id="thumbs-neu">New variants</button></div>
    <p class="story-result" id="thumbs-out" role="status"></p>
  </div>`;
}
function wireVarianten() {
  const ul = $('#thumbs'); if (!ul) return;
  const draw = () => {
    ul.innerHTML = Array.from({ length: 8 }, (_, i) => `<li><button type="button" class="km-thumb-btn" aria-pressed="false" aria-label="Select variant ${i + 1}">${thumb()}<span aria-hidden="true">${i + 1}</span></button></li>`).join('');
    $('#thumbs-out').textContent = 'Select two variants.';
  };
  ul.onclick = (e) => {
    const b = e.target.closest('.km-thumb-btn'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    if (on && ul.querySelectorAll('[aria-pressed="true"]').length >= 2) { $('#thumbs-out').textContent = 'Two already selected. Deselect one first.'; return; }
    b.setAttribute('aria-pressed', String(on));
    const n = ul.querySelectorAll('[aria-pressed="true"]').length;
    $('#thumbs-out').textContent = n === 2 ? 'Two variants selected. What distinguishes them, and which fits the task better? This is the start of the next stage: scribbles.' : `${n} of 2 selected.`;
  };
  $('#thumbs-neu').onclick = draw;
  draw();
}

/* ---------- Demos chapter 09: matrix and weighted scoring ---------- */
const feld = (a, w) => (w >= 3 ? (a <= 3 ? 'gewinn' : 'vorhaben') : (a <= 3 ? 'klein' : 'fresser'));
function demoMatrix() {
  return `<div class="km-matrix">
    <div class="km-matrix-body">
      <svg class="km-matrix-svg" id="matrix-svg" viewBox="0 0 340 335" role="img" aria-label="Effort-impact matrix with four fields and five numbered ideas"></svg>
      <div class="km-matrix-rows">${matrixIdeen.map(([n], i) => `<fieldset class="km-matrix-row"><legend><span class="km-matrix-nr" aria-hidden="true">${i + 1}</span> ${n}</legend>
        <label>Effort <output id="mx-a-${i}"></output><input type="range" min="1" max="5" step="1" data-mx="${i}" data-k="0" aria-label="Effort ${n}"></label>
        <label>Impact <output id="mx-w-${i}"></output><input type="range" min="1" max="5" step="1" data-mx="${i}" data-k="1" aria-label="Impact ${n}"></label>
        <p class="km-matrix-feld" id="mx-f-${i}"></p></fieldset>`).join('')}</div>
    </div>
    <button type="button" class="btn" id="matrix-reset">Initial values</button>
  </div>`;
}
function wireMatrix() {
  const svg = $('#matrix-svg'); if (!svg) return;
  const st = demo.matrix || (demo.matrix = matrixIdeen.map(([, a, w]) => [a, w]));
  const X = (a) => 50 + (a - 0.5) * 56, Y = (w) => 270 - (w - 1) * 50;
  const draw = () => {
    save();
    const q = (x, y, w, h, k, tx, ty) => `<rect class="km-mx-q km-mx-${k}" x="${x}" y="${y}" width="${w}" height="${h}"/><text class="sc-d-small" x="${tx}" y="${ty}" text-anchor="middle">${matrixFelder[k]}</text>`;
    const pos = {};
    svg.innerHTML = q(50, 20, 168, 175, 'gewinn', 134, 40) + q(218, 20, 112, 175, 'vorhaben', 274, 40) + q(50, 195, 168, 115, 'klein', 134, 302) + q(218, 195, 112, 115, 'fresser', 274, 302)
      + '<line class="sc-d-arrow" x1="50" y1="310" x2="334" y2="310"/><line class="sc-d-arrow" x1="50" y1="310" x2="50" y2="14"/>'
      + '<text class="sc-d-small" x="330" y="328" text-anchor="end">Effort →</text><text class="sc-d-small" x="20" y="165" text-anchor="middle" transform="rotate(-90 20 165)">Impact →</text>'
      + st.map(([a, w], i) => { const k = `${a}-${w}`, o = (pos[k] = (pos[k] || 0) + 1) - 1; return `<circle class="sc-d-accent" cx="${X(a) + o * 14}" cy="${Y(w)}" r="11"/><text class="sc-d-text sc-d-on" x="${X(a) + o * 14}" y="${Y(w) + 5}" text-anchor="middle">${i + 1}</text>`; }).join('');
    st.forEach(([a, w], i) => {
      content.querySelector(`[data-mx="${i}"][data-k="0"]`).value = a; content.querySelector(`[data-mx="${i}"][data-k="1"]`).value = w;
      $(`#mx-a-${i}`).textContent = a; $(`#mx-w-${i}`).textContent = w;
      $(`#mx-f-${i}`).textContent = matrixFelder[feld(a, w)];
    });
  };
  content.querySelector('.km-matrix-rows').oninput = (e) => { const r = e.target.closest('[data-mx]'); if (r) { st[Number(r.dataset.mx)][Number(r.dataset.k)] = Number(r.value); draw(); } };
  $('#matrix-reset').onclick = () => { matrixIdeen.forEach(([, a, w], i) => { st[i] = [a, w]; }); draw(); };
  draw();
}
function demoNutzwert() {
  return `<div class="km-nw">
    <div class="km-nw-weights">${nwKriterien.map(([k], i) => `<label>${k}<span><input type="range" min="0" max="10" step="1" data-nw="${i}"><output id="nw-w-${i}"></output></span></label>`).join('')}</div>
    <div class="sc-table-wrap" tabindex="0" role="region" aria-label="Weighted scoring"><table class="sc-table km-nw-table" id="nw-table"></table></div>
    <p class="story-result" id="nw-out" role="status"></p>
    <button type="button" class="btn" id="nw-reset">Initial weights</button>
    <p class="story-note">Rating from 1 (weak) to 5 (strong). For cost, 5 means very cheap. The figures are examples.</p>
  </div>`;
}
function wireNutzwert() {
  const t = $('#nw-table'); if (!t) return;
  const w = demo.nw || (demo.nw = nwKriterien.map(([, g]) => g));
  const draw = () => {
    save();
    const sum = w.reduce((a, b) => a + b, 0) || 1, pct = w.map((x) => Math.round((x / sum) * 100));
    w.forEach((x, i) => { content.querySelector(`[data-nw="${i}"]`).value = x; $(`#nw-w-${i}`).textContent = `${pct[i]}%`; });
    const res = nwIdeen.map(([n, s]) => [n, s, s.reduce((a, v, i) => a + v * w[i], 0) / sum]);
    const best = Math.max(...res.map((r) => r[2]));
    t.innerHTML = `<thead><tr><th scope="col">Idea</th>${nwKriterien.map(([k], i) => `<th scope="col">${k}<br><small>${pct[i]}%</small></th>`).join('')}<th scope="col">Score</th></tr></thead>
      <tbody>${res.map(([n, s, v]) => `<tr${v === best ? ' class="is-best"' : ''}><th scope="row">${n}</th>${s.map((x) => `<td>${x}</td>`).join('')}<td><b>${v.toFixed(2)}</b></td></tr>`).join('')}</tbody>`;
    const winners = res.filter((r) => r[2] === best).map((r) => r[0]);
    $('#nw-out').textContent = winners.length > 1 ? `Tie: ${winners.join(' and ')}.` : `In the lead: ${winners[0]}.`;
  };
  content.querySelector('.km-nw-weights').oninput = (e) => { const r = e.target.closest('[data-nw]'); if (r) { w[Number(r.dataset.nw)] = Number(r.value); draw(); } };
  $('#nw-reset').onclick = () => { nwKriterien.forEach(([, g], i) => { w[i] = g; }); draw(); };
  draw();
}

/* ---------- Demos chapter 10: workshop schedule and humans/AI ---------- */
function demoWorkshop() {
  const total = workshopAblauf.reduce((a, b) => a + b[1], 0);
  let x = 0;
  const pts = [];
  workshopAblauf.forEach(([, m, w]) => { const w0 = (x / total) * 600; x += m; pts.push([w0 + ((m / total) * 600) / 2, 70 - w * 55]); });
  const curve = `M0 ${70 - 0.2 * 55} ${pts.map(([px, py]) => `L${px.toFixed(1)} ${py.toFixed(1)}`).join(' ')} L600 ${70 - 0.05 * 55}`;
  return `<div class="km-ws">
    <svg class="km-ws-curve" viewBox="0 0 600 80" aria-hidden="true" preserveAspectRatio="none"><path class="km-ws-area" d="${curve} L600 80 L0 80 Z"/><path class="km-ws-line" d="${curve}"/></svg>
    <div class="km-ws-bar" role="group" aria-label="Workshop blocks">${workshopAblauf.map(([n, m], i) => `<button type="button" class="km-ws-block" data-ws="${i}" aria-pressed="${i === 2}" style="flex:${m}"><b>${n}</b><small>${m} min.</small></button>`).join('')}</div>
    <p class="km-ws-axis"><span>0 min.</span><span>${total} min.</span></p>
    <div class="km-persp-out" id="ws-out" aria-live="polite"></div>
  </div>`;
}
function wireWorkshop() {
  const out = $('#ws-out'); if (!out) return;
  const show = (i) => {
    const [n, m, , ziel, methode, mod, tipp] = workshopAblauf[i];
    content.querySelectorAll('[data-ws]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.ws) === i)));
    out.innerHTML = `<p class="km-persp-ort">Block ${i + 1} · ${m} minutes</p><h3>${n}</h3>
      <dl class="km-stufen-dl"><dt>Goal</dt><dd>${ziel}</dd><dt>Method</dt><dd>${methode}</dd><dt>Facilitation</dt><dd>${mod}</dd></dl>
      <p class="km-winner">${tipp}</p>`;
  };
  content.querySelector('.km-ws-bar').onclick = (e) => { const b = e.target.closest('[data-ws]'); if (b) show(Number(b.dataset.ws)); };
  show(2);
}
function demoKi() {
  return `<div class="km-persp">
    <div class="km-toggle" role="group" aria-label="Choose phase">${kiPhasen.map(([p], i) => `<button type="button" class="btn" data-ki="${i}" aria-pressed="${i === 2}">${p}</button>`).join('')}</div>
    <div class="km-ki-out" id="ki-out" aria-live="polite"></div>
  </div>`;
}
function wireKi() {
  const out = $('#ki-out'); if (!out) return;
  const show = (i) => {
    const [p, kann, mensch, achtung] = kiPhasen[i];
    content.querySelectorAll('[data-ki]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.ki) === i)));
    out.innerHTML = `<div class="km-ki-col"><h3>AI can</h3><ul>${kann.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div class="km-ki-col km-ki-mensch"><h3>Remains with the human</h3><ul>${mensch.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div class="km-ki-col km-ki-achtung"><h3>Watch out</h3><p>${achtung}</p></div>`;
    out.setAttribute('aria-label', `Phase ${p}`);
  };
  content.querySelector('[data-ki]').parentElement.onclick = (e) => { const b = e.target.closest('[data-ki]'); if (b) show(Number(b.dataset.ki)); };
  show(2);
}

/* ---------- Chapters ---------- */
function diagram(key) {
  const d = diagramme[key];
  if (!d) return '';
  return `<figure class="dg-fig sc-diagram">${d.svg.replace('role="img">', `role="img" aria-label="${esc(d.alt)}">`)}<figcaption>${esc(d.caption)} <span class="dg-credit">Schematic drawing, own illustration</span></figcaption></figure>`;
}
function sectionHtml(s) {
  const d = { reihe: demoReihe, denken: demoDenken, diamant: demoDiamant, check: demoCheck, weite: demoWeite, reizwort: demoReizwort, kopfstand: demoKopfstand, disney: demoDisney, huete: demoHuete, kasten: demoKasten, scamper: demoScamper, stufen: demoStufen, varianten: demoVarianten, matrix: demoMatrix, nutzwert: demoNutzwert, workshop: demoWorkshop, ki: demoKi }[s.demo];
  return `<section class="story-section"><h2>${s.h}</h2>
    ${(s.p || []).map((t) => `<p>${t}</p>`).join('')}
    ${s.list ? `<ul>${s.list.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}
    ${s.fig ? `<div class="dg-figs">${diagram(s.fig)}</div>` : ''}
    ${s.table ? table(s.table) : ''}
    ${d ? d() : ''}
  </section>`;
}
const stubNote = () => section('In preparation', '<p>This part of the module is currently being created. The overview already shows the planned structure.</p><p><a href="#home">To the overview</a></p>', true);
function chapterPage(c, i) {
  const head = `<div class="lektion-badge"><span class="lektion-number">${nr(i)}</span><span class="lektion-label">${c.period}</span></div>
    <h1 class="page-title purple">${c.title}</h1><p class="page-intro">${c.lead}</p>`;
  if (!c.sections) return head + stubNote();
  const img = seitenBild[c.id] ? `<section class="story-section"><div class="dg-figs">${figure(seitenBild[c.id])}</div></section>` : '';
  return head + c.sections.map((s, k) => sectionHtml(s) + (k === 0 ? img : '')).join('')
    + (c.task ? section(c.task.title, `<p>${c.task.text}</p><div class="story-fields">${c.task.fields.map((f, j) => `<label>${f}<textarea data-draft="${c.id}:${j}" rows="${j ? 3 : 6}"></textarea></label>`).join('')}<p class="story-note">Your notes are only saved in this browser.</p></div>`, true) : '')
    + section('Key points', `<ul>${c.merke.map((m) => `<li>${m}</li>`).join('')}</ul>
      <label class="dg-done"><input type="checkbox" id="chapter-done"> Chapter read</label>`, true, 'dg-merke');
}
function wireChapter(c) {
  if (!c.sections) return;
  wireDrafts(); wireReihe(); wireDenken(); wireDiamant(); wireCheck(); wireWeite(); wireReizwort(); wireKopfstand(); wireDisney(); wireHuete(); wireKasten(); wireScamper(); wireStufen(); wireVarianten(); wireMatrix(); wireNutzwert(); wireWorkshop(); wireKi();
  const box = $('#chapter-done');
  box.checked = Boolean(done[c.id]);
  box.onchange = () => { done[c.id] = box.checked; save(); sidebar.querySelector(`[href="#${c.id}"]`)?.classList.toggle('story-done', box.checked); };
}

/* ---------- Exercises, knowledge, quiz ---------- */
/* ---------- Exercises ---------- */
const opts = (list, first = 'Please choose …') => `<option value="">${first}</option>${list.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}`;
const g = (k) => (drafts[k] || '').trim();
const reflexion = (id, frage) => section('Reflection', `<div class="story-fields"><label>${frage}<textarea data-draft="${id}:reflexion" rows="3"></textarea></label><p class="story-note">Your entries are only saved in this browser.</p></div>`, true);
const exportBtns = (id) => `<div class="btn-group"><button type="button" class="btn btn-download" data-export="docx" data-ex="${id}">Word document</button><button type="button" class="btn" data-export="md" data-ex="${id}">Markdown</button></div>`;
const statusLine = (id) => `<p class="story-result km-ex-status" id="${id}-status" role="status"></p>`;
function exportDoc(e, sections) {
  /* sections: [{ h, lines: [text] }] */
  const titel = `${e.title}`;
  return {
    docx: () => download(makeDocx(titel, [
      { eyebrow: true, text: `LEARNING MODULE ${MODUL} · ${NAME.toUpperCase()} · EXERCISE` },
      { h: 1, text: titel }, { meta: true, text: `Created on ${new Date().toLocaleDateString('en-GB')}` },
      ...sections.flatMap((s) => [{ h: 2, text: s.h }, ...(s.lines.length ? s.lines : ['–']).map((t) => ({ text: t }))])
    ]), `${e.id.replace('u-', 'kreativmethoden-')}.docx`),
    md: () => download(new Blob([`# ${titel}\n\nLearning module ${MODUL} · ${NAME} · ${new Date().toLocaleDateString('en-GB')}\n\n${sections.map((s) => `## ${s.h}\n\n${(s.lines.length ? s.lines : ['–']).join('\n\n')}\n`).join('\n')}`], { type: 'text/markdown;charset=utf-8' }), `${e.id.replace('u-', 'kreativmethoden-')}.md`)
  };
}
function wireExport(e, build) {
  content.querySelectorAll(`[data-ex="${e.id}"]`).forEach((b) => { b.onclick = () => exportDoc(e, build())[b.dataset.export](); });
}

function exerciseBody(e) {
  if (e.id === 'u-prozess') return section('Assign', `<p>Which phase of the Double Diamond does each activity belong to? Basics in <a href="#prozess">chapter 03</a>.</p>
    ${prozessTaetigkeiten.map(([t], j) => `<div class="dg-quote km-ex-row"><p>${j + 1}. ${t}</p><label for="up-${j}" class="dg-sr">Phase for activity ${j + 1}</label><select id="up-${j}" data-up="${j}">${opts(prozessPhasenOpt)}</select><p class="story-match-note" id="up-${j}-note"></p></div>`).join('')}
    <button type="button" class="btn btn-primary" id="up-check">Check assignment</button><p class="story-result" id="up-result" role="status"></p>`, true)
    + reflexion(e.id, 'Which activities were you unsure about, and why?');
  if (e.id === 'u-sprint') return section('Eight ideas in eight minutes', `<p>Take the canteen question from <a href="#briefing">chapter 04</a> or your own “How might we …?” question. Start the timer. Every minute the marker jumps to the next panel. Write or sketch on paper and note a key word here. After four minutes a random word appears as a prompt.</p>
    <div class="story-fields"><label>Your question<input type="text" data-draft="u-sprint:frage" placeholder="How might we …?"></label></div>
    <div class="km-sprint-bar"><div class="km-sprint-time" id="sp-time" aria-live="off">8:00</div>
      <div class="km-sprint-progress" aria-hidden="true"><span id="sp-prog"></span></div>
      <div class="btn-group"><button type="button" class="btn btn-primary" id="sp-start">Start</button><button type="button" class="btn" id="sp-reset">Reset timer</button></div></div>
    <p class="km-sprint-wort" id="sp-wort" hidden></p>
    <p class="dg-sr" id="sp-live" aria-live="polite"></p>
    <ol class="km-sprint-grid">${Array.from({ length: 8 }, (_, j) => `<li class="km-sprint-cell" data-cell="${j}"><label><span>Idea ${j + 1}</span><textarea data-draft="u-sprint:${j}" rows="3"></textarea></label></li>`).join('')}</ol>
    ${statusLine(e.id)}`, true)
    + reflexion(e.id, 'At which point did your most original idea come? Did the random word help?');
  if (e.id === 'u-kasten') return section('Your box', `<p>Enter three to five parameters with two to four options each for your project or the canteen task. Then choose one option per row or let chance combine them, and save at least three combinations. Basics in <a href="#systematisch">chapter 07</a>.</p>
    <div class="sc-table-wrap" tabindex="0" role="region" aria-label="Your morphological box"><table class="sc-table km-kasten-table km-ukasten" id="uk-table"></table></div>
    <div class="btn-group"><button type="button" class="btn btn-primary" id="uk-zufall">Combine at random</button><button type="button" class="btn" id="uk-merken">Save combination</button></div>
    <div class="km-kasten-out" id="uk-combo" aria-live="polite"></div>
    <h3 class="km-ex-h">Saved combinations</h3><ol class="km-saved" id="uk-saved"></ol>
    ${statusLine(e.id)}${exportBtns(e.id)}`, true)
    + reflexion(e.id, 'Which combination would you never have found without the box?');
  if (e.id === 'u-scamper') return section('Your initial design', `<p>Describe one of your own designs in one or two sentences, for example from your thumbnails. Then answer at least five of the seven questions with a variant. You will find examples for the canteen poster in <a href="#systematisch">chapter 07</a>.</p>
    <div class="story-fields"><label>Initial design<textarea data-draft="u-scamper:start" rows="3"></textarea></label></div>
    <div class="km-scamper-cards">${scamperFragen.map(([b, w, f]) => `<div class="km-scamper-card"><p class="km-scamper-head"><b aria-hidden="true">${b}</b> ${w}</p><label>${f}<textarea data-draft="u-scamper:${b}" rows="3"></textarea></label></div>`).join('')}</div>
    ${statusLine(e.id)}${exportBtns(e.id)}`, true)
    + reflexion(e.id, 'Which variant would you pursue, and which question was the most fruitful?');
  if (e.id === 'u-bewerten') return section('Part A: your weighted scoring', `<p>Enter three ideas and four criteria from your briefing. First set the weights, then the ratings from 1 to 5. Basics in <a href="#bewerten">chapter 09</a>.</p>
    <div class="sc-table-wrap" tabindex="0" role="region" aria-label="Your weighted scoring"><table class="sc-table km-nw-table km-unw" id="nw-u"></table></div>
    <p class="story-result" id="nwu-out" role="status"></p>`, true)
    + section('Part B: recognising evaluation errors', `<p>Which error lies in each situation?</p>
    ${fehlerFaelle.map(([t], j) => `<div class="dg-quote km-ex-row"><p>${t}</p><label for="uf-${j}" class="dg-sr">Error in situation ${j + 1}</label><select id="uf-${j}" data-uf="${j}">${opts(fehlerOpt)}</select><p class="story-match-note" id="uf-${j}-note"></p></div>`).join('')}
    <button type="button" class="btn btn-primary" id="uf-check">Check assignment</button><p class="story-result" id="uf-result" role="status"></p>${statusLine(e.id)}`, true)
    + reflexion(e.id, 'How would you justify your decision from part A in two sentences?');
  if (e.id === 'u-workshop') return section('Your workshop', `<p>Build a workshop of 60 to 90 minutes from the building blocks. The rules on the right show whether the schedule holds up. Basics in <a href="#team">chapter 10</a>.</p>
    <div class="story-fields km-ws-fields"><label>Title of the workshop<input type="text" data-draft="u-workshop:titel" placeholder="e.g. canteen idea workshop"></label><label>Guiding question<input type="text" data-draft="u-workshop:frage" placeholder="How might we …?"></label></div>
    <div class="km-uws">
      <div><h3 class="km-ex-h">Building blocks</h3><div class="km-uws-pool">${Object.entries(typNamen).map(([t, n]) => `<h4>${n}</h4><ul>${bausteine.filter((b) => b[3] === t).map(([id, name, min, , desc]) => `<li><button type="button" class="km-uws-add" data-add="${id}" title="${esc(desc)}"><span>${name}</span><small>${min} min.</small><span class="km-uws-plus" aria-hidden="true">+</span><span class="dg-sr"> add</span></button></li>`).join('')}</ul>`).join('')}</div></div>
      <div><h3 class="km-ex-h">Your schedule <span id="uws-total"></span></h3><ol class="km-uws-agenda" id="uws-agenda"></ol>
        <h3 class="km-ex-h">Rules</h3><ul class="km-uws-rules" id="uws-rules"></ul></div>
    </div>
    ${statusLine(e.id)}${exportBtns(e.id)}`, true)
    + reflexion(e.id, 'Where could your workshop stall, and how would you react as the facilitator?');
  return stubNote();
}
function exercisePage(e, i) {
  return `<div class="lektion-badge"><span class="lektion-number">Ex${i + 1}</span><span class="lektion-label">Exercise</span></div>
    <h1 class="page-title purple">${e.title}</h1><p class="page-intro">${e.subtitle}.</p>
    <p class="km-ex-meta">${e.meta} · basics in <a href="#${e.kapitel[0]}">chapter ${e.kapitel[1]}</a></p>` + exerciseBody(e);
}
const setStatus = (id, ok, text) => { const s = $(`#${id}-status`); if (s) { s.textContent = text; s.classList.toggle('is-ok', ok); } };

function wireProzess(e) {
  content.querySelectorAll('[data-up]').forEach((s) => { s.value = drafts[`up:${s.dataset.up}`] || ''; s.onchange = () => { drafts[`up:${s.dataset.up}`] = s.value; save(); }; });
  $('#up-check').onclick = () => {
    let right = 0;
    prozessTaetigkeiten.forEach(([, ph, why], j) => {
      const v = $(`#up-${j}`).value, note = $(`#up-${j}-note`);
      if (!v) { note.className = 'story-match-note'; note.textContent = 'Not assigned yet.'; return; }
      right += Number(v === ph);
      note.className = `story-match-note ${v === ph ? 'is-ok' : 'is-off'}`;
      note.textContent = `${v === ph ? 'Correct.' : `Rather ${prozessPhasenOpt.find(([k]) => k === ph)[1]}.`} ${why}`;
    });
    const ok = right >= 10;
    $('#up-result').textContent = `${right} of ${prozessTaetigkeiten.length} correct. ${ok ? 'Passed.' : 'Pass from 10. Read the notes and try again.'}`;
    if (ok) markDone(e.id);
  };
}
function wireSprint(e) {
  const st = ex.sprint || (ex.sprint = { sec: 0, running: false, wort: null });
  const TOTAL = 480;
  const filled = () => Array.from({ length: 8 }, (_, j) => g(`u-sprint:${j}`)).filter(Boolean).length;
  const status = () => { const n = filled(); setStatus(e.id, n >= 6, `${n} of 8 panels filled in.${n >= 6 ? ' Exercise done.' : ' Done from 6 panels.'}`); if (n >= 6) markDone(e.id); };
  const draw = (announce = false) => {
    const left = TOTAL - st.sec, cur = Math.min(Math.floor(st.sec / 60), 7);
    $('#sp-time').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    $('#sp-prog').style.width = `${(st.sec / TOTAL) * 100}%`;
    $('#sp-start').textContent = st.running ? 'Pause' : st.sec ? 'Continue' : 'Start';
    content.querySelectorAll('[data-cell]').forEach((c) => c.classList.toggle('is-now', (st.running || st.sec > 0) && st.sec < TOTAL && Number(c.dataset.cell) === cur));
    const w = $('#sp-wort');
    if (st.sec >= 240 && st.wort) { w.hidden = false; w.innerHTML = `<small>Random word at half-time</small> <b>${st.wort}</b>`; } else w.hidden = true;
    if (announce) $('#sp-live').textContent = st.sec >= TOTAL ? 'Time is up.' : `Panel ${cur + 1}.${st.sec === 240 ? ` Random word: ${st.wort}.` : ''}`;
  };
  const tick = () => {
    st.sec += 1;
    if (st.sec === 240 && !st.wort) st.wort = reizwoerter[Math.floor(Math.random() * reizwoerter.length)][0];
    if (st.sec >= TOTAL) { st.sec = TOTAL; st.running = false; clearInterval(sprintTimer); sprintTimer = null; }
    save(); draw(st.sec % 60 === 0); if (!st.running) status();
  };
  $('#sp-start').onclick = () => {
    if (st.sec >= TOTAL) st.sec = 0;
    st.running = !st.running; save();
    if (st.running) { sprintTimer = setInterval(tick, 1000); content.querySelector(`[data-draft="u-sprint:${Math.min(Math.floor(st.sec / 60), 7)}"]`)?.focus(); } else { clearInterval(sprintTimer); sprintTimer = null; }
    draw();
  };
  $('#sp-reset').onclick = () => { clearInterval(sprintTimer); sprintTimer = null; Object.assign(st, { sec: 0, running: false, wort: null }); save(); draw(); };
  content.querySelector('.km-sprint-grid').addEventListener('input', status);
  st.running = false; draw(); status();
}
function wireKastenU(e) {
  const st = ex.kasten || (ex.kasten = { rows: Array.from({ length: 5 }, () => ['', '', '', '', '']), sel: [0, 0, 0, 0, 0], saved: [] });
  const ph = [['Location', 'Poster', 'Display stand', 'Screen', 'Floor'], ['Image style', 'Photo', 'Illustration', 'Collage', 'Typography'], ['Colour', 'Green', 'Earth tones', 'Complementary', 'Black and white'], ['Form of address', 'Question', 'Call to action', 'Wordplay', 'Number'], ['Parameter 5', '', '', '', '']];
  const t = $('#uk-table');
  t.innerHTML = `<thead><tr><th scope="col">Parameter</th><th scope="col" colspan="4">Options</th></tr></thead><tbody>${st.rows.map((r, i) => `<tr><th scope="row"><input type="text" class="km-uk-in" data-uk="${i}:0" value="${esc(r[0])}" placeholder="${esc(ph[i][0])}" aria-label="Parameter ${i + 1}"></th>${[1, 2, 3, 4].map((c) => `<td><label class="km-kasten-cell"><input type="radio" name="uk-${i}" value="${c}" data-ukr="${i}" aria-label="Choose option ${c}"><input type="text" class="km-uk-in" data-uk="${i}:${c}" value="${esc(r[c])}" placeholder="${esc(ph[i][c])}" aria-label="Parameter ${i + 1}, option ${c}"></label></td>`).join('')}</tr>`).join('')}</tbody>`;
  const valid = () => st.rows.map((r, i) => [r, i]).filter(([r]) => r[0].trim() && r.slice(1).filter((x) => x.trim()).length >= 2);
  const combo = () => valid().map(([r, i]) => { let c = st.sel[i]; if (!c || !r[c]?.trim()) c = [1, 2, 3, 4].find((k) => r[k].trim()); return [r[0].trim(), r[c].trim(), i, c]; });
  const drawCombo = () => {
    const cb = combo();
    content.querySelectorAll('[data-ukr]').forEach((x) => { const i = Number(x.dataset.ukr), on = cb.some(([, , ri, c]) => ri === i && c === Number(x.value)); x.checked = on; x.closest('td').classList.toggle('is-sel', on); });
    $('#uk-combo').innerHTML = cb.length >= 2 ? `<p class="km-kasten-combo">${cb.map(([p, v]) => `<span><small>${esc(p)}</small>${esc(v)}</span>`).join('')}</p>` : '<p>Fill in at least two parameters with two options each.</p>';
    $('#uk-saved').innerHTML = st.saved.length ? st.saved.map((s, j) => `<li><span>${s.map(esc).join(' · ')}</span><button type="button" class="btn km-uk-del" data-del="${j}" aria-label="Remove combination ${j + 1}">Remove</button></li>`).join('') : '<li class="story-note">No combination saved yet.</li>';
    const ok = valid().length >= 3 && st.saved.length >= 3;
    setStatus(e.id, ok, `${valid().length} parameters complete, ${st.saved.length} combinations saved.${ok ? ' Exercise done.' : ' Done from 3 parameters and 3 combinations.'}`);
    if (ok) markDone(e.id);
  };
  t.addEventListener('input', (ev) => { const x = ev.target.closest('[data-uk]'); if (!x) return; const [i, c] = x.dataset.uk.split(':').map(Number); st.rows[i][c] = x.value; save(); drawCombo(); });
  t.addEventListener('change', (ev) => { const x = ev.target.closest('[data-ukr]'); if (x) { st.sel[Number(x.dataset.ukr)] = Number(x.value); save(); drawCombo(); } });
  $('#uk-zufall').onclick = () => { valid().forEach(([r, i]) => { const c = [1, 2, 3, 4].filter((k) => r[k].trim()); st.sel[i] = c[Math.floor(Math.random() * c.length)]; }); save(); drawCombo(); };
  $('#uk-merken').onclick = () => { const cb = combo(); if (cb.length < 2) return; const s = cb.map(([p, v]) => `${p}: ${v}`); if (!st.saved.some((x) => x.join() === s.join())) st.saved.push(s); save(); drawCombo(); };
  $('#uk-saved').onclick = (ev) => { const b = ev.target.closest('[data-del]'); if (b) { st.saved.splice(Number(b.dataset.del), 1); save(); drawCombo(); } };
  drawCombo();
  wireExport(e, () => [
    { h: 'Parameters and options', lines: valid().map(([r]) => `${r[0].trim()}: ${r.slice(1).filter((x) => x.trim()).join(' | ')}`) },
    { h: 'Saved combinations', lines: st.saved.map((s, j) => `${j + 1}. ${s.join(' · ')}`) },
    { h: 'Reflection', lines: [g('u-kasten:reflexion')].filter(Boolean) }
  ]);
}
function wireScamperU(e) {
  const status = () => {
    const n = scamperFragen.filter(([b]) => g(`u-scamper:${b}`)).length, start = Boolean(g('u-scamper:start'));
    const ok = start && n >= 5;
    setStatus(e.id, ok, `${start ? '' : 'Initial design missing. '}${n} of 7 questions answered.${ok ? ' Exercise done.' : ' Done from 5 answers.'}`);
    content.querySelectorAll('.km-scamper-card').forEach((c, j) => c.classList.toggle('is-filled', Boolean(g(`u-scamper:${scamperFragen[j][0]}`))));
    if (ok) markDone(e.id);
  };
  content.firstElementChild.addEventListener('input', status); status();
  wireExport(e, () => [
    { h: 'Initial design', lines: [g('u-scamper:start')].filter(Boolean) },
    { h: 'Variants', lines: scamperFragen.filter(([b]) => g(`u-scamper:${b}`)).map(([b, w]) => `${b} · ${w}: ${g(`u-scamper:${b}`)}`) },
    { h: 'Reflection', lines: [g('u-scamper:reflexion')].filter(Boolean) }
  ]);
}
function wireBewertenU(e) {
  const st = ex.nw || (ex.nw = { ideen: ['', '', ''], krit: [['', 25], ['', 25], ['', 25], ['', 25]], s: [[3, 3, 3, 3], [3, 3, 3, 3], [3, 3, 3, 3]] });
  const t = $('#nw-u');
  const sel = (i, k) => `<select data-nws="${i}:${k}" aria-label="Rating idea ${i + 1}, criterion ${k + 1}">${[1, 2, 3, 4, 5].map((v) => `<option${st.s[i][k] === v ? ' selected' : ''}>${v}</option>`).join('')}</select>`;
  t.innerHTML = `<thead><tr><th scope="col">Idea</th>${st.krit.map(([n, w], k) => `<th scope="col"><input type="text" data-nwk="${k}" value="${esc(n)}" placeholder="Criterion ${k + 1}" aria-label="Criterion ${k + 1}"><label class="km-unw-w"><input type="number" min="0" max="100" step="5" data-nww="${k}" value="${w}" aria-label="Weight criterion ${k + 1} in per cent"> %</label></th>`).join('')}<th scope="col">Score</th></tr></thead>
    <tbody>${st.ideen.map((n, i) => `<tr data-row="${i}"><th scope="row"><input type="text" data-nwi="${i}" value="${esc(n)}" placeholder="Idea ${i + 1}" aria-label="Idea ${i + 1}"></th>${st.krit.map((_, k) => `<td>${sel(i, k)}</td>`).join('')}<td><b data-nwv="${i}"></b></td></tr>`).join('')}</tbody>`;
  const calc = () => {
    const sum = st.krit.reduce((a, [, w]) => a + (Number(w) || 0), 0) || 1;
    const v = st.s.map((row) => row.reduce((a, x, k) => a + x * (Number(st.krit[k][1]) || 0), 0) / sum);
    const best = Math.max(...v);
    v.forEach((x, i) => { t.querySelector(`[data-nwv="${i}"]`).textContent = x.toFixed(2); t.querySelector(`[data-row="${i}"]`).classList.toggle('is-best', x === best); });
    const names = st.ideen.map((n, i) => n.trim() || `Idea ${i + 1}`);
    $('#nwu-out').textContent = `Sum of weights: ${sum}%${sum !== 100 ? ' (converted to 100%)' : ''}. In the lead: ${names.filter((_, i) => v[i] === best).join(' and ')}.`;
    return st.ideen.every((n) => n.trim()) && st.krit.every(([n]) => n.trim());
  };
  let teilB = Boolean(ex.nwB);
  const status = () => { const a = calc(); const ok = a && teilB; setStatus(e.id, ok, `Part A ${a ? 'complete' : 'still incomplete: name all ideas and criteria'}. Part B ${teilB ? 'passed' : 'still open'}.${ok ? ' Exercise done.' : ''}`); if (ok) markDone(e.id); };
  t.addEventListener('input', (ev) => {
    const x = ev.target;
    if (x.dataset.nwi) st.ideen[Number(x.dataset.nwi)] = x.value;
    if (x.dataset.nwk) st.krit[Number(x.dataset.nwk)][0] = x.value;
    if (x.dataset.nww) st.krit[Number(x.dataset.nww)][1] = Math.max(0, Number(x.value) || 0);
    if (x.dataset.nws) { const [i, k] = x.dataset.nws.split(':').map(Number); st.s[i][k] = Number(x.value); }
    save(); status();
  });
  content.querySelectorAll('[data-uf]').forEach((s) => { s.value = drafts[`uf:${s.dataset.uf}`] || ''; s.onchange = () => { drafts[`uf:${s.dataset.uf}`] = s.value; save(); }; });
  $('#uf-check').onclick = () => {
    let right = 0;
    fehlerFaelle.forEach(([, f, why], j) => {
      const v = $(`#uf-${j}`).value, note = $(`#uf-${j}-note`);
      if (!v) { note.className = 'story-match-note'; note.textContent = 'Not assigned yet.'; return; }
      right += Number(v === f);
      note.className = `story-match-note ${v === f ? 'is-ok' : 'is-off'}`;
      note.textContent = `${v === f ? 'Correct.' : `Rather: ${fehlerOpt.find(([k]) => k === f)[1]}.`} ${why}`;
    });
    teilB = right >= 4; if (teilB) { ex.nwB = true; save(); }
    $('#uf-result').textContent = `${right} of ${fehlerFaelle.length} correct. ${teilB ? 'Passed.' : 'Pass from 4.'}`;
    status();
  };
  status();
}
function wireWorkshopU(e) {
  const st = ex.ws || (ex.ws = { items: [] });
  const B = (id) => bausteine.find((b) => b[0] === id);
  const rules = () => {
    const it = st.items.map(B), typ = it.map((b) => b[3]), total = it.reduce((a, b) => a + b[2], 0);
    const firstOffen = typ.indexOf('offen'), lastOffen = typ.lastIndexOf('offen'), firstSchl = typ.indexOf('schliessen');
    return [
      [total >= 60 && total <= 90, `Duration between 60 and 90 minutes (now ${total} min.)`],
      [typ[0] === 'start', 'Starts with an opening'],
      [typ.includes('klaeren') && (firstOffen < 0 || typ.indexOf('klaeren') < firstOffen), 'The task is clarified before ideas are collected'],
      [firstOffen >= 0, 'At least one method for collecting ideas'],
      [firstSchl >= 0, 'At least one method for selecting'],
      [firstOffen >= 0 && firstSchl > lastOffen, 'First open, then close: no collecting ideas after selecting'],
      [typ[typ.length - 1] === 'ende', 'Ends with next steps']
    ];
  };
  const draw = (focusSel) => {
    save();
    let t = 0;
    $('#uws-agenda').innerHTML = st.items.length ? st.items.map((id, j) => { const [, n, m, ty] = B(id), from = t; t += m; return `<li class="km-uws-item km-uws-${ty}"><span class="km-uws-time">${from}–${t}</span><span class="km-uws-name">${n}<small>${typNamen[ty]} · ${m} min.</small></span>
      <span class="km-uws-ctrl"><button type="button" class="btn" data-mv="${j}:-1" aria-label="Move ${n} up" ${j ? '' : 'disabled'}>↑</button><button type="button" class="btn" data-mv="${j}:1" aria-label="Move ${n} down" ${j < st.items.length - 1 ? '' : 'disabled'}>↓</button><button type="button" class="btn" data-rm="${j}" aria-label="Remove ${n}">✕</button></span></li>`; }).join('') : '<li class="story-note">Still empty. Add building blocks on the left.</li>';
    $('#uws-total').textContent = `· ${t} min.`;
    const r = rules();
    $('#uws-rules').innerHTML = r.map(([ok, txt]) => `<li class="${ok ? 'is-ok' : 'is-off'}"><span aria-hidden="true">${ok ? '✓' : '○'}</span> ${txt}<span class="dg-sr">${ok ? ': met' : ': not met'}</span></li>`).join('');
    const n = r.filter(([ok]) => ok).length, ok = n === r.length;
    setStatus(e.id, ok, `${n} of ${r.length} rules met.${ok ? ' Exercise done. Export your agenda.' : ''}`);
    if (ok) markDone(e.id);
    if (focusSel) [...content.querySelectorAll(focusSel)].find((b) => !b.disabled)?.focus();
  };
  content.querySelector('.km-uws-pool').onclick = (ev) => { const b = ev.target.closest('[data-add]'); if (b) { st.items.push(b.dataset.add); draw(); } };
  $('#uws-agenda').onclick = (ev) => {
    const mv = ev.target.closest('[data-mv]'), rm = ev.target.closest('[data-rm]');
    if (mv) { const [j, d] = mv.dataset.mv.split(':').map(Number); [st.items[j], st.items[j + d]] = [st.items[j + d], st.items[j]]; draw(`[data-mv="${j + d}:${d}"], [data-mv="${j + d}:${-d}"]`); }
    if (rm) { st.items.splice(Number(rm.dataset.rm), 1); draw(); }
  };
  draw();
  wireExport(e, () => {
    let t = 0;
    return [
      { h: g('u-workshop:titel') || 'Workshop', lines: [g('u-workshop:frage') ? `Guiding question: ${g('u-workshop:frage')}` : ''].filter(Boolean) },
      { h: 'Schedule', lines: st.items.map((id) => { const [, n, m, ty, d] = B(id), from = t; t += m; return `${from}–${t} min. · ${n} (${typNamen[ty]}): ${d}`; }) },
      { h: 'Reflection', lines: [g('u-workshop:reflexion')].filter(Boolean) }
    ];
  });
}
function wireExercise(e) {
  wireDrafts();
  ({ 'u-prozess': wireProzess, 'u-sprint': wireSprint, 'u-kasten': wireKastenU, 'u-scamper': wireScamperU, 'u-bewerten': wireBewertenU, 'u-workshop': wireWorkshopU })[e.id]?.(e);
}
function wissenPage(p) {
  const head = `<h1 class="page-title purple">${p.title}</h1>`;
  if (p.stub) return head + `<p class="page-intro">${p.subtitle}.</p>` + stubNote();
  if (p.id === 'methodenkoffer') return head + `<p class="page-intro">All ${methoden.length} methods of the module as profiles. Filter by phase, task, time and team size to find the right method for your situation.</p>
    <section class="story-section story-panel km-koffer-filter" aria-label="Filter">
      <label>Search<input type="search" id="mk-q" placeholder="e.g. sketch, team, evaluation"></label>
      <label>Phase<select id="mk-phase"><option value="">All phases</option>${Object.entries(phasenNamen).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
      <label>Task<select id="mk-auf"><option value="">All tasks</option>${Object.entries(aufgabenNamen).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
      <label>Time<select id="mk-zeit"><option value="">Any</option><option value="10">up to 10 minutes</option><option value="20">up to 20 minutes</option><option value="30">up to 30 minutes</option><option value="45">up to 45 minutes</option></select></label>
      <label class="km-koffer-check"><input type="checkbox" id="mk-allein"> Can be done alone</label>
      <button type="button" class="btn" id="mk-reset">Reset filters</button>
    </section>
    <p class="story-result" id="mk-count" role="status"></p>
    <div class="km-koffer" id="mk-list"></div>`;
  if (p.id === 'glossar') return head + section('Terms to look up', `<dl>${[...terms].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>`, true);
  if (p.id === 'literatur') return head + section('Literature and sources', `<ul class="dg-lit">${[...literature].sort((a, b) => a[3] - b[3]).map(([a, t, v, y, n, u]) => `<li><b>${a}:</b> ${u ? `<a href="${u}"><cite>${t}</cite></a>` : `<cite>${t}</cite>`}. ${v}, ${y}. <span class="story-note">${n}</span></li>`).join('')}</ul>`, true)
    + section('Image credits', `<p>All photos are AI-generated mood images (Magnific, November 2026) without a real model and are labelled as such. They do not show real people or works. All schematic drawings and diagrams are own illustrations. The example ideas in the demos are for illustration and do not come from studies.</p>
      <ul class="dg-lit">${Object.values(bilder).map((b) => `<li>${esc(b.caption)}: AI-generated with Magnific</li>`).join('')}</ul>`)
    + section('Further modules', '<p>You deepen the means of design in <a href="../../typografie/" hreflang="de">Typography</a> (in German), <a href="../layout-raster/">Layout and Grid</a> and <a href="../farbgestaltung/">Colour Design</a>. User research and testing are covered in <a href="../../ux-grundlagen/" hreflang="de">UX Basics</a> (in German) and <a href="../ux-evaluation/">UX &amp; Evaluation</a>, dramaturgy and storyboards in <a href="../../storytelling/" hreflang="de">Storytelling</a> (in German), AI in the design process in <a href="../ux-ki/">UX &amp; AI</a> and scenarios for possible futures in <a href="../../futuring/" hreflang="de">Futuring &amp; Critical Design</a> (in German).</p>');
  return head;
}
function wireKoffer() {
  const list = $('#mk-list'); if (!list) return;
  const f = ex.koffer || (ex.koffer = { q: '', phase: '', auf: '', zeit: '', allein: false });
  const ids = { q: '#mk-q', phase: '#mk-phase', auf: '#mk-auf', zeit: '#mk-zeit' };
  Object.entries(ids).forEach(([k, s]) => { $(s).value = f[k]; });
  $('#mk-allein').checked = f.allein;
  const chapterNr = (id) => nr(chapters.findIndex((c) => c.id === id));
  const card = ([id, n, kap, ph, auf, min, pMin, pMax, mat, schritte, tipp, quelle]) => `<details class="km-koffer-card" id="m-${id}">
    <summary><span class="km-koffer-name">${n}</span><span class="km-koffer-chips"><span>${phasenNamen[ph]}</span><span>${aufgabenNamen[auf]}</span><span>${min} min.</span><span>${pMin === pMax ? pMin : `${pMin}–${pMax}`} ${pMax === 1 ? 'person' : 'people'}</span></span></summary>
    <div class="km-koffer-body"><dl class="km-stufen-dl"><dt>Material</dt><dd>${mat}</dd><dt>Procedure</dt><dd><ol>${schritte.map((x) => `<li>${x}</li>`).join('')}</ol></dd><dt>Tip</dt><dd>${tipp}</dd><dt>Origin</dt><dd>${quelle}</dd></dl>
    <p><a href="#${kap}">More in chapter ${chapterNr(kap)}</a></p></div></details>`;
  const draw = () => {
    save();
    const q = f.q.trim().toLowerCase();
    const res = methoden.filter((m) => (!f.phase || m[3] === f.phase) && (!f.auf || m[4] === f.auf) && (!f.zeit || m[5] <= Number(f.zeit)) && (!f.allein || m[6] === 1)
      && (!q || [m[1], m[8], m[10], m[11], ...m[9]].join(' ').toLowerCase().includes(q)));
    list.innerHTML = res.length ? res.map(card).join('') : '<p class="story-note">No method matches all filters. Loosen one filter.</p>';
    $('#mk-count').textContent = `${res.length} of ${methoden.length} methods`;
  };
  Object.entries(ids).forEach(([k, s]) => { $(s).oninput = () => { f[k] = $(s).value; draw(); }; });
  $('#mk-allein').onchange = () => { f.allein = $('#mk-allein').checked; draw(); };
  $('#mk-reset').onclick = () => { Object.assign(f, { q: '', phase: '', auf: '', zeit: '', allein: false }); Object.values(ids).forEach((s) => { $(s).value = ''; }); $('#mk-allein').checked = false; draw(); };
  draw();
}
function quizPageHtml() {
  return `<h1 class="page-title purple">${quizPage.title}</h1><p class="page-intro">${quiz.length} questions across all chapters. After each answer you immediately see whether it is correct, plus a short explanation. You pass the quiz with ${Math.ceil(quiz.length * 0.8)} correct answers.</p>
    <p class="story-result km-quiz-stand" id="qz-stand" role="status"></p>
    <form id="quiz-form" onsubmit="return false">${quiz.map(([q, a], i) => `<fieldset class="story-question km-q" data-q="${i}"><legend>${i + 1}. ${q}</legend>${a.map((t, k) => `<label><input type="radio" name="q${i}" value="${k}"> ${t}</label>`).join('')}<p class="km-q-fb" id="qz-fb-${i}" aria-live="polite"></p></fieldset>`).join('')}</form>
    <div class="btn-group"><button type="button" class="btn" id="qz-reset">Restart quiz</button></div>`;
}
function wireQuiz() {
  const form = $('#quiz-form'); if (!form) return;
  const ans = ex.quiz || (ex.quiz = {});
  const chapterNr = (id) => nr(chapters.findIndex((c) => c.id === id));
  const show = (i) => {
    const [, , c, why, kap] = quiz[i], v = ans[i], fs = form.querySelector(`[data-q="${i}"]`), fb = $(`#qz-fb-${i}`);
    fs.querySelectorAll('input').forEach((x) => { x.checked = Number(x.value) === v; x.disabled = v !== undefined; x.closest('label').classList.toggle('is-right', v !== undefined && Number(x.value) === c); x.closest('label').classList.toggle('is-wrong', v !== undefined && Number(x.value) === v && v !== c); });
    fs.classList.toggle('is-ok', v === c); fs.classList.toggle('is-off', v !== undefined && v !== c);
    fb.innerHTML = v === undefined ? '' : `<b>${v === c ? 'Correct.' : 'Not quite.'}</b> ${why} <a href="#${kap}">Chapter ${chapterNr(kap)}</a>`;
  };
  const stand = () => {
    const n = Object.keys(ans).length, r = quiz.filter(([, , c], i) => ans[i] === c).length, need = Math.ceil(quiz.length * 0.8);
    $('#qz-stand').textContent = n < quiz.length ? `${n} of ${quiz.length} answered, ${r} correct.` : `Finished: ${r} of ${quiz.length} correct. ${r >= need ? 'Passed.' : `Pass from ${need}. Read the explanations and restart the quiz.`}`;
    if (n === quiz.length && r >= need) markDone('quiz');
  };
  form.onchange = (e) => { const x = e.target.closest('input[type=radio]'); if (!x) return; const i = Number(x.name.slice(1)); if (ans[i] !== undefined) return; ans[i] = Number(x.value); save(); show(i); stand(); };
  $('#qz-reset').onclick = () => { Object.keys(ans).forEach((k) => delete ans[k]); save(); quiz.forEach((_, i) => show(i)); stand(); form.querySelector('input')?.focus(); };
  quiz.forEach((_, i) => show(i)); stand();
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
  if (sprintTimer) { clearInterval(sprintTimer); sprintTimer = null; if (ex.sprint) ex.sprint.running = false; save(); }
  const page = pages.find((p) => p.id === hash) || pages[0];
  const ci = chapters.indexOf(page), ei = exercises.indexOf(page);
  const idx = pages.indexOf(page), prev = pages[idx - 1], next = pages[idx + 1];
  const pager = (item, dir) => item ? `<a class="pager-${dir}" href="#${item.id}"><small>${dir === 'prev' ? '← Back' : 'Next →'}</small><b>${item.title}</b></a>` : '<span></span>';
  let body;
  if (ci >= 0) body = chapterPage(page, ci);
  else if (ei >= 0) body = exercisePage(page, ei);
  else if (page === quizPage) body = quizPageHtml();
  else body = wissenPage(page);
  content.innerHTML = page.id === 'home' ? overview() : `<article class="content-card">
    <div class="content-head"><a class="sidebar-header" href="#home"><span class="sidebar-logo">${KUERZEL}</span><span class="sidebar-brand">
      <span class="sidebar-brand-name">${NAME}</span><span class="sidebar-brand-subtitle">${MODUL} · Learning module · Basics</span></span></a></div>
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
  if (ci >= 0) wireChapter(page);
  if (ei >= 0) wireExercise(page);
  if (page.id === 'methodenkoffer') wireKoffer();
  if (page === quizPage) wireQuiz();
  if (focus) {
    const h = content.querySelector('h1');
    h.tabIndex = -1; h.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
}
window.addEventListener('hashchange', () => route(true));
route();
