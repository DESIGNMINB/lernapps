import { chapters } from './kapitel.js?v=20261211a';
import { terms, quiz, plugins, pluginKategorien, quellen } from './wissen.js?v=20261211a';
import { musterOptionen, musterFaelle, storyboard, werkzeugOptionen, werkzeugFaelle, promptKriterien, promptBausteine, a11yFaelle, projektFelder, projektSchritte } from './uebungen.js?v=2';
import { bilder } from './bilder.js?v=4';
import { diagramme } from './diagramme.js?v=1';
import { makeDocx } from './docx.js?v=1';

/* Module number in one place (overview, title, exports) */
const MODUL = '08';
const NAME = 'Scrollytelling with Figma';

const $ = (s) => document.querySelector(s);
const content = $('#sc-content');
const sidebar = $('#sidebar');
const menu = $('.menu-btn');
const storageKey = 'scrollytelling:v1-en';
const MEDIA = '../../scrollytelling/img/';
const nr = (i) => String(i + 1).padStart(2, '0');
const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const exercises = [
  { id: 'u-muster', tile: 'scroll-muster', title: 'Recognising Scroll Patterns', subtitle: 'Assign eight descriptions to the matching pattern', icon: 'scroll' },
  { id: 'u-parallax', tile: 'parallax-labor', title: 'Parallax Playground', subtitle: 'Set the speeds of four layers and create depth', icon: 'layers' },
  { id: 'u-storyboard', tile: 'wasser-storyboard', title: 'Sorting the Storyboard', subtitle: 'Put six steps of a water story into a dramatic arc', icon: 'board' },
  { id: 'u-werkzeug', tile: 'werkzeug-aufgabe', title: 'Choosing the Tool', subtitle: 'Six projects: Figma Design, Sites or Make?', icon: 'tools' },
  { id: 'u-prompt', tile: 'prompt-werkstatt', title: 'Prompt Workshop', subtitle: 'Write a prompt for Figma Make and check it against nine criteria', icon: 'spark' },
  { id: 'u-a11y', tile: 'tastatur-test', title: 'Accessible or Not?', subtitle: 'Assess eight implementations', icon: 'access' },
  { id: 'u-projekt', tile: 'mini-projekt-plan', title: 'Mini Project: Your Page', subtitle: 'Plan your own scroll storyboard and export it as a Word document', icon: 'check' }
];
const wissenPages = [
  { id: 'plugins', tile: 'figma-plugins', title: 'Helpful Plugins', subtitle: `${plugins.length} free or free-to-use extensions`, icon: 'plug', chip: 'P' },
  { id: 'glossar', tile: 'glossar-nachschlagen', title: 'Glossary', subtitle: `${terms.length} terms from anchor link to viewport`, icon: 'book', chip: 'A–Z' },
  { id: 'quellen', tile: 'quellen-recherche', title: 'Sources and Links', subtitle: 'Figma help, accessibility, examples and image credits', icon: 'link', chip: 'Q' }
];
const quizPage = { id: 'quiz', tile: 'quiz-karten', title: 'Scrollytelling Quiz', subtitle: `${quiz.length} questions across all chapters`, icon: 'quiz' };
const pages = [{ id: 'home', title: 'Overview', icon: 'grid' }, ...chapters, ...exercises, ...wissenPages, quizPage];
/* Tile images of the chapters without their own photo */
const chapterTiles = { werkzeuge: { tile: 'werkzeugvergleich' }, design: { tile: 'figma-design-prototyp' }, sites: { tile: 'figma-sites-responsive' }, parallax: { tile: 'ebenen-diorama' }, barrierefrei: { tile: 'bewegung-reduzieren' }, testen: { tile: 'usability-test' } };

const icons = {
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  book: 'M12 6v14M12 6C9 4 6 4 3 5v13c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 1Z',
  chapter: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7m-7 4h5',
  scroll: 'M7 3h10v18H7zM12 7v6m-2-2 2 2 2-2',
  board: 'M3 5h18v10H3zM7 15v4m10-4v4M8 9h3m2 0h3',
  tools: 'M4 20l7-7m2-2 7-7M14 4l6 6M4 14l6 6',
  frame: 'M7 3v18M17 3v18M3 7h18M3 17h18',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  layers: 'M12 3 2 8l10 5 10-5zM2 13l10 5 10-5',
  access: 'M12 4a2 2 0 1 0 0 .01M5 8h14m-7 0v6m-4 7 4-7 4 7',
  check: 'M4 12l5 5L20 6',
  plug: 'M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0zm6 9v4',
  link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1m2 4a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
  quiz: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01'
};
const icon = (n) => `<svg class="icon-svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n] || icons.chapter}"/></svg>`;

let stored = {};
try { stored = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
const done = stored.done || {};
const drafts = stored.drafts || {};
function save() { try { localStorage.setItem(storageKey, JSON.stringify({ done, drafts })); } catch {} }
function markDone(id) { if (!done[id]) { done[id] = true; save(); sidebar.querySelector(`[href="#${id}"]`)?.classList.add('story-done'); } }
function wireDrafts() {
  content.querySelectorAll('[data-draft]').forEach((f) => { f.value = drafts[f.dataset.draft] || ''; f.addEventListener('input', () => { drafts[f.dataset.draft] = f.value; save(); }); });
}
const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };

/* ---------- Navigation ---------- */
const navItem = (page, label) => `<a class="nav-item" href="#${page.id}"><span class="nav-icon">${icon(page.icon || 'chapter')}</span>${label || page.title}</a>`;
$('#sc-nav').innerHTML = [
  navItem(pages[0]),
  '<div class="nav-section-label">Chapters</div>',
  ...chapters.map((c, i) => navItem(c, `${nr(i)}. ${c.title}`)),
  '<div class="nav-section-label">Exercises</div>',
  ...exercises.map((e, i) => navItem(e, `Ex. ${i + 1}. ${e.title}`)),
  '<div class="nav-section-label">Knowledge</div>',
  ...wissenPages.map((p) => navItem(p)),
  '<div class="nav-section-label">Quiz</div>',
  navItem(quizPage)
].join('');

/* ---------- Images and diagrams ---------- */
function figure(key) {
  const b = bilder[key];
  if (!b) return '';
  return `<figure class="dg-fig"><img src="${MEDIA}${b.file}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" loading="lazy">
    <span class="ki-badge" aria-hidden="true">AI-generated</span>
    <figcaption>${esc(b.caption)} <span class="dg-credit">AI-generated with ${esc(b.generator || 'Magnific')}, mood image without a real model</span></figcaption></figure>`;
}
function diagram(key) {
  const d = diagramme[key];
  if (!d) return '';
  return `<figure class="dg-fig sc-diagram">${d.svg.replace('role="img">', `role="img" aria-label="${esc(d.alt)}">`)}<figcaption>${esc(d.caption)} <span class="dg-credit">Schematic drawing</span></figcaption></figure>`;
}
function tileArt(page, chip) {
  const t = { ...page, ...(chapterTiles[page.id] || {}) };
  const key = t.tile || t.img?.[0] || t.sections?.find((s) => s.img)?.img[0];
  const b = key && bilder[key];
  const fig = !b && t.tileFig && diagramme[t.tileFig];
  const badge = done[page.id] ? '<span class="tag-done">Done</span>' : '';
  const art = b ? `<img src="${MEDIA}${b.file}" alt="" width="${b.w}" height="${b.h}" loading="lazy"><span class="ki-badge" aria-hidden="true">AI-generated</span>`
    : fig ? `<span class="sc-tile-fig" aria-hidden="true">${fig.svg.replace(' role="img"', '')}</span>`
    : `<span class="dg-tile-icon" aria-hidden="true">${icon(page.icon || 'chapter')}</span>`;
  return `<div class="art${b ? '' : ' art-plain'}">${art}${badge}<span class="chip-num" aria-hidden="true">${chip}</span></div>`;
}
const tile = (page, chip, label) => `<li><a class="ptile" href="#${page.id}">${tileArt(page, chip)}
  <div class="tile-body"><h3>${page.title}</h3><p>${page.period ? `${page.period} · ` : ''}${page.lead ? page.lead.split('. ')[0] + '.' : page.subtitle}</p><span class="go">${label}</span></div></a></li>`;

/* ---------- Overview ---------- */
function overview() {
  const count = chapters.filter(({ id }) => done[id]).length;
  return `<div class="home">
    <section class="home-hero">
      <div>
        <div class="mod-chip" aria-hidden="true">SC</div>
        <p class="hero-eyebrow">Learning module ${MODUL} · Excursus</p>
        <h1>${NAME}</h1>
        <p class="hero-lead">How do you design a web page that tells a story as you scroll? This excursus leads from the scroll storyboard via three routes in Figma, namely a prototype in Figma Design, a website with Figma Sites and a prototype by prompt with Figma Make, to parallax, accessibility and testing.</p>
        <div class="hero-actions"><div class="hero-cta">
          <a class="btn btn-primary" href="#einstieg">Start excursus <span aria-hidden="true">→</span></a>
          <a class="btn" href="#plugins">Helpful plugins</a>
        </div>
          <a class="btn btn-download" href="downloads/scrollytelling-summary.pdf" download aria-label="Summary as PDF, 2 pages, 201 KB">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>
            Summary as PDF
          </a>
        </div>
        <p class="hero-meta"><span><b>${chapters.length}</b> chapters</span><span><b>${exercises.length}</b> exercises</span><span><b>${plugins.length}</b> plugins</span><span><b>${quiz.length}</b> quiz questions</span><span>approx. <b>3 hrs</b></span></p>
      </div>
      <figure class="hero-media">
        <img src="${MEDIA}hero.webp" alt="${esc(bilder.hero.alt)}" width="1200" height="896" fetchpriority="high">
        <figcaption class="ki-badge">AI-generated</figcaption>
      </figure>
    </section>
    <div class="progress-band">
      <label class="label" for="home-progress">Your progress</label>
      <progress id="home-progress" max="${chapters.length}" value="${count}"></progress>
      <b>${count} / ${chapters.length} chapters</b>
    </div>
    <div class="home-section-label"><h2>Chapters</h2><span>01–${nr(chapters.length - 1)}</span></div>
    <ul class="tiles">${chapters.map((c, i) => tile(c, nr(i), 'Read chapter')).join('')}</ul>
    <div class="home-section-label"><h2>Exercises</h2><span>with feedback</span></div>
    <ul class="tiles">${exercises.map((e, i) => tile(e, `Ex${i + 1}`, 'Start exercise')).join('')}</ul>
    <div class="home-section-label"><h2>Knowledge</h2><span>Look up</span></div>
    <ul class="tiles">${wissenPages.map((p) => tile(p, p.chip, 'Open')).join('')}</ul>
    <div class="home-section-label"><h2>Quiz</h2><span>Check your knowledge</span></div>
    <ul class="tiles">${tile(quizPage, '?', 'Start quiz')}</ul>
    <p class="footer-note">Learning module ${MODUL} · Learning apps Design &amp; UX · Karlsruhe University of Applied Sciences, Faculty IWI · Photos AI-generated (Magnific and OpenAI Imagegen), schematic drawings own illustration · Information on Figma as of November 2026; functions change frequently</p>
  </div>`;
}

const section = (title, body, panel = false, cls = '') => `<section class="story-section${panel ? ' story-panel' : ''}${cls ? ' ' + cls : ''}"><h2>${title}</h2>${body}</section>`;

/* ---------- Chapters ---------- */
function table(t) {
  return `<div class="sc-table-wrap" tabindex="0" role="region" aria-label="Table"><table class="sc-table"><thead><tr>${t.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function demoSticky() {
  return `<div class="sc-site">
    <div class="sc-site-bar"><span class="sc-site-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sc-site-url">journey-of-water.example</span>
      <div class="sc-site-ctl" role="group" aria-label="View"><button type="button" class="sc-site-btn" data-w="full" aria-pressed="true">Desktop</button><button type="button" class="sc-site-btn" data-w="mobile" aria-pressed="false">Smartphone</button><a class="sc-site-btn" href="demo/wasser.html" target="_blank" rel="noopener">Open in new window ↗</a></div></div>
    <div class="sc-site-stage"><iframe src="demo/wasser.html" title="Example scrollytelling page: The Journey of Water" loading="lazy"></iframe></div>
    <p class="sc-site-hint">Scroll inside the window. The page is a stand-alone website and can also be opened in a new tab.</p>
  </div>`;
}
function wireDemo() {
  const site = content.querySelector('.sc-site');
  if (!site) return;
  site.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => {
    site.classList.toggle('is-mobile', b.dataset.w === 'mobile');
    site.querySelectorAll('[data-w]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
}
function diorama() {
  return `<figure class="sc-dio">
    <div class="sc-dio-stage" role="img" aria-label="Paper diorama made of five layers: sky, sun with clouds, mountains, trees and grass in the foreground"><div class="sc-dio-l d-himmel" data-f="0.04" style="background-image:url('../../scrollytelling/img/dio-himmel.webp')"><span class="sc-dio-name">bg-sky</span></div><div class="sc-dio-l d-sonne" data-f="0.15" style="background-image:url('../../scrollytelling/img/dio-sonne.webp')"><span class="sc-dio-name">bg-sun</span></div><div class="sc-dio-l d-berge" data-f="0.32" style="background-image:url('../../scrollytelling/img/dio-berge.webp')"><span class="sc-dio-name">mg-mountains</span></div><div class="sc-dio-l d-baeume" data-f="0.62" style="background-image:url('../../scrollytelling/img/dio-baeume.webp')"><span class="sc-dio-name">mg-trees</span></div><div class="sc-dio-l d-gras" data-f="1.0" style="background-image:url('../../scrollytelling/img/dio-gras.webp')"><span class="sc-dio-name">fg-grass</span></div><span class="ki-badge" aria-hidden="true">AI-generated</span></div>
    <div class="sc-dio-ctl"><label class="sc-dio-range">Move the camera sideways <input type="range" min="-100" max="100" step="1" value="0" data-dio-x></label>
      <label class="sc-dio-check"><input type="checkbox" data-dio-names> Show layer names</label>
      <label class="sc-dio-check"><input type="checkbox" data-dio-over> Without overhang</label></div>
    <ul class="sc-dio-legend"><li><b>bg-sky</b> Speed 4 %</li><li><b>bg-sun</b> Speed 15 %</li><li><b>mg-mountains</b> Speed 32 %</li><li><b>mg-trees</b> Speed 62 %</li><li><b>fg-grass</b> Speed 100 %</li></ul>
    <figcaption>Drag the slider: the further forward a layer is, the faster it moves. This creates depth. With “Without overhang” you can see why each layer must be wider than the visible section. <small>Layers AI-generated with Magnific</small></figcaption>
  </figure>`;
}
function wireDiorama() {
  for (const fig of content.querySelectorAll('.sc-dio')) {
    const stage = fig.querySelector('.sc-dio-stage'), x = fig.querySelector('[data-dio-x]');
    const move = () => {
      const w = stage.clientWidth, v = +x.value / 100;
      fig.querySelectorAll('.sc-dio-l').forEach((l) => { l.style.transform = `translateX(${-v * w * 0.11 * +l.dataset.f}px)`; });
    };
    x.addEventListener('input', move);
    addEventListener('resize', move);
    fig.querySelector('[data-dio-names]').addEventListener('change', (e) => fig.classList.toggle('show-names', e.target.checked));
    fig.querySelector('[data-dio-over]').addEventListener('change', (e) => { fig.classList.toggle('no-overhang', e.target.checked); move(); });
    move();
  }
}
function sectionHtml(s) {
  const dio = (s.img || []).includes('ebenen-diorama');
  const imgs = (s.img || []).filter((k) => bilder[k] && k !== 'ebenen-diorama');
  return `<section class="story-section"><h2>${s.h}</h2>
    ${(s.p || []).map((t) => `<p>${t}</p>`).join('')}
    ${s.list ? `<ul>${s.list.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}
    ${s.table ? table(s.table) : ''}
    ${s.code ? `<div class="sc-code"><div class="sc-code-head"><span>Example prompt</span><button type="button" class="btn" data-copy>Copy</button></div><pre tabindex="0"><code>${esc(s.code)}</code></pre></div>${s.note ? `<p class="story-note dg-note">${s.note}</p>` : ''}` : ''}
    ${s.demo === 'sticky' ? demoSticky() : ''}
    ${s.fig ? `<div class="dg-figs">${diagram(s.fig)}</div>` : ''}
    ${dio ? diorama() : ''}
    ${imgs.length ? `<div class="dg-figs${imgs.length > 1 ? ' two' : ''}">${imgs.map((k) => figure(k)).join('')}</div>` : ''}
  </section>`;
}
function chapterPage(c, i) {
  return `<div class="lektion-badge"><span class="lektion-number">${nr(i)}</span><span class="lektion-label">Chapter · ${c.period}</span></div>
    <h1 class="page-title purple">${c.title}</h1><p class="page-intro">${c.lead}</p>
    ${c.sections.map(sectionHtml).join('')}
    ${c.task ? section(c.task.title, `<p>${c.task.text}</p><div class="story-fields">${c.task.fields.map((f, j) => `<label>${f}<textarea data-draft="${c.id}:${j}" rows="3"></textarea></label>`).join('')}<p class="story-note">Your notes are only saved in this browser.</p></div>`, true) : ''}
    ${section('Key points', `<ul>${c.merke.map((m) => `<li>${m}</li>`).join('')}</ul>
      <label class="dg-done"><input type="checkbox" id="chapter-done"> Chapter read</label>`, true, 'dg-merke')}`;
}
function wireChapter(c) {
  wireDrafts();
  wireDemo();
  wireDiorama();
  const box = $('#chapter-done');
  box.checked = Boolean(done[c.id]);
  box.onchange = () => { done[c.id] = box.checked; save(); sidebar.querySelector(`[href="#${c.id}"]`)?.classList.toggle('story-done', box.checked); };
}
function wireCopy() {
  content.querySelectorAll('[data-copy]').forEach((b) => b.onclick = async () => {
    const text = b.closest('.sc-code').querySelector('code').textContent;
    try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { b.textContent = 'Please copy manually'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 2000);
  });
}

/* ---------- Exercises ---------- */
const opts = (list, first = 'Please choose …') => `<option value="">${first}</option>${list.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}`;
function feedbackRow(note, ok, text) { note.className = `story-match-note ${ok ? 'is-ok' : 'is-off'}`; note.textContent = text; }

const LAYERS = [['himmel', 'Background: sky'], ['berge', 'Middle ground: mountains'], ['baeume', 'Foreground: trees'], ['text', 'Text card']];
function parallaxHtml() {
  return `<div class="sc-pp-wrap">
    <div class="sc-pp" id="pp" tabindex="0" role="region" aria-label="Preview for scrolling. Scroll with the arrow keys or the mouse wheel.">
      <div class="sc-pp-stage" aria-hidden="true">
        <div class="sc-pp-layer l-himmel"><svg viewBox="0 0 400 900" preserveAspectRatio="xMidYMin slice"><rect width="400" height="900" class="pp-sky"/><circle cx="300" cy="80" r="34" class="pp-sun"/></svg></div>
        <div class="sc-pp-layer l-berge"><svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMin slice"><path d="M0 220 90 90 160 170 240 60 330 160 400 110V700H0z" class="pp-mount"/></svg></div>
        <div class="sc-pp-layer l-baeume"><svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMin slice"><path d="M0 120c40-20 60 10 100-5s70-25 110 0 60 15 100-5 60-10 90 5V600H0z" class="pp-hill"/>${[30, 80, 150, 230, 300, 360].map((x, i) => `<path d="M${x} ${110 - (i % 2) * 14}l18 52h-36z" class="pp-tree"/>`).join('')}</svg></div>
        <div class="sc-pp-layer l-text"><div class="pp-card"><b>The Path of Water</b><span>Scroll in this window.</span></div></div>
      </div>
      <div class="sc-pp-track"></div>
    </div>
    <div class="sc-pp-controls">
      ${LAYERS.map(([k, l]) => `<label for="pp-${k}">${l} <output id="pp-${k}-out">1.0</output><input type="range" id="pp-${k}" min="0" max="1.5" step="0.1" value="1"></label>`).join('')}
      <label class="sc-pp-motion"><input type="checkbox" id="pp-motion"> Show motion in the preview</label>
      <p class="story-note" id="pp-motion-note"></p>
    </div>
  </div>`;
}
function wireParallax() {
  const pp = $('#pp'), stage = pp.querySelector('.sc-pp-stage');
  const motion = $('#pp-motion');
  motion.checked = !reduced();
  $('#pp-motion-note').textContent = reduced() ? 'Your system is set to “reduce motion”. The preview therefore only moves when you tick the box.' : '';
  const val = (k) => Number($(`#pp-${k}`).value);
  const draw = () => {
    const s = motion.checked ? pp.scrollTop : 0;
    LAYERS.forEach(([k]) => { stage.querySelector(`.l-${k}`).style.transform = `translateY(${(-s * val(k)).toFixed(1)}px)`; });
  };
  LAYERS.forEach(([k]) => $(`#pp-${k}`).addEventListener('input', () => { $(`#pp-${k}-out`).textContent = val(k).toFixed(1); draw(); }));
  pp.addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
  motion.onchange = draw;
  $('#pp-check').onclick = () => {
    const [h, b, t, x] = LAYERS.map(([k]) => val(k));
    const r = $('#pp-result');
    if (x !== 1) r.textContent = 'The text card should scroll normally (factor 1.0). Moving text is hard to read.';
    else if (!(h < b && b < t)) r.textContent = 'No depth yet: the further back a layer is, the smaller its factor must be. Sky < mountains < trees.';
    else if (t - h > 1.1) r.textContent = 'There is depth, but the differences are very large. This quickly looks restless. Try smaller gaps.';
    else { r.textContent = `Well done: sky ${h.toFixed(1)}, mountains ${b.toFixed(1)}, trees ${t.toFixed(1)}. The layers separate clearly, the text stays calm.`; markDone('u-parallax'); }
  };
  draw();
}

function promptCheck(text) {
  const t = ' ' + text.toLowerCase() + ' ';
  return promptKriterien.map(([name, keys, tip]) => [name, keys.some((k) => t.includes(k)), tip]);
}

function exercisePage(e, i) {
  const head = `<div class="lektion-badge"><span class="lektion-number">Ex${i + 1}</span><span class="lektion-label">Exercise</span></div>
    <h1 class="page-title purple">${e.title}</h1><p class="page-intro">${e.subtitle}.</p>`;
  if (e.id === 'u-muster') return head + section('Which pattern is it?', `<p>Read the description and choose the pattern that fits most clearly. You will find the basic patterns in <a href="#einstieg">chapter 01</a>.</p>
    ${musterFaelle.map(([t], j) => `<div class="dg-quote"><p>${t}</p><label for="mu-${j}">Pattern</label><select id="mu-${j}">${opts(musterOptionen)}</select><p class="story-match-note" id="mu-${j}-note"></p></div>`).join('')}
    <button type="button" class="btn btn-primary" id="mu-check">Check assignment</button><p class="story-result" id="mu-result" role="status"></p>`, true);
  if (e.id === 'u-parallax') return head + section('Create depth', `<p>All four layers are set to factor 1.0: they scroll at the same speed, the image looks flat. Change the factors and scroll in the preview. Goal: the sky appears furthest away, the trees closest, and the text card stays easy to read.</p>
    ${parallaxHtml()}
    <button type="button" class="btn btn-primary" id="pp-check">Check setting</button><p class="story-result" id="pp-result" role="status"></p>
    <p class="story-note">In Figma Sites you set exactly this speed per layer in the “Scroll parallax” interaction.</p>`, true);
  if (e.id === 'u-storyboard') return head + section('Sort the steps', `<p>Put the six steps of the story “The Path of Water” in an order with a clear dramatic arc. Use the arrow buttons next to each entry.</p>
    <ol class="story-order" id="sb-list"></ol><button type="button" class="btn btn-primary" id="sb-check">Check order</button><p class="story-result" id="sb-result" role="status"></p>`, true);
  if (e.id === 'u-werkzeug') return head + section('Six projects', `<p>Which route fits best? Often several are conceivable; the feedback explains the obvious choice. You will find the comparison in <a href="#werkzeuge">chapter 03</a>.</p>
    ${werkzeugFaelle.map(([t], j) => `<div class="dg-quote"><p>${t}</p><label for="wz-${j}">Tool</label><select id="wz-${j}">${opts(werkzeugOptionen)}</select><p class="story-match-note" id="wz-${j}-note"></p></div>`).join('')}
    <button type="button" class="btn btn-primary" id="wz-check">Check assessment</button><p class="story-result" id="wz-result" role="status"></p>`, true);
  if (e.id === 'u-prompt') return head + section('Your prompt for Figma Make', `<p>Write a prompt for a scrollytelling page in English, or insert building blocks and adapt them. The check looks for typical terms. It does not replace your own judgement, but shows what you have thought of.</p>
    <div class="sc-bausteine" role="group" aria-label="Insert building blocks">${promptBausteine.map(([n], j) => `<button type="button" class="btn" data-baustein="${j}">+ ${n}</button>`).join('')}</div>
    <div class="story-fields"><label for="pr-text">Prompt</label><textarea id="pr-text" data-draft="u-prompt:text" rows="10"></textarea></div>
    <div class="btn-group"><button type="button" class="btn btn-primary" id="pr-check">Check prompt</button><button type="button" class="btn" id="pr-copy">Copy</button></div>
    <p class="story-result" id="pr-result" role="status"></p><ul class="sc-checklist" id="pr-list"></ul>`, true);
  if (e.id === 'u-a11y') return head + section('Eight implementations', `<p>Is the described implementation unproblematic or a problem for accessibility? You will find the background in <a href="#barrierefrei">chapter 08</a>.</p>
    <form id="ay-form">${a11yFaelle.map(([t], j) => `<fieldset class="story-question"><legend>${t}</legend><label><input type="radio" name="ay${j}" value="1"> unproblematic</label><label><input type="radio" name="ay${j}" value="0"> problematic</label><p class="story-result" id="ay${j}-fb"></p></fieldset>`).join('')}
    <button class="btn btn-primary">Check answers</button><p class="story-result" id="ay-result" role="status"></p></form>`, true);
  if (e.id === 'u-projekt') return head + section('Plan your own page', `<p>Record your concept. For each step note text, image and pattern. At the end export everything as a Word document or Markdown, for example for submission or as the basis for a prompt in Figma Make.</p>
    <div class="story-fields">${projektFelder.map(([k, l]) => `<label>${l}<textarea data-draft="u-projekt:${k}" rows="2"></textarea></label>`).join('')}</div>
    <h3>Scroll-Storyboard</h3>
    ${Array.from({ length: projektSchritte }, (_, j) => `<fieldset class="sc-step-field"><legend>Step ${j + 1}</legend>
      <div class="story-fields"><label>Text (short version)<textarea data-draft="u-projekt:s${j}:text" rows="2"></textarea></label>
      <label>Image or graphic<input type="text" data-draft="u-projekt:s${j}:bild"></label>
      <label for="pj-m-${j}">Pattern</label><select id="pj-m-${j}" data-draft="u-projekt:s${j}:muster">${opts([...musterOptionen, ['ruhe', 'Resting point without motion']])}</select></div></fieldset>`).join('')}
    <p class="story-result" id="pj-sum" role="status"></p>
    <div class="btn-group"><button type="button" class="btn btn-download" id="pj-docx">Word document</button><button type="button" class="btn" id="pj-md">Markdown</button></div>`, true);
  return head;
}

function wireOrder() {
  const list = $('#sb-list'), order = [...storyboard.start], items = storyboard.items;
  const render = (focusIndex, delta) => {
    list.innerHTML = order.map((item, i) => `<li><span><b>${items[item][0]}</b> · ${items[item][1]}</span>
      <span class="story-order-btns"><button type="button" class="btn" data-index="${i}" data-step="-1" aria-label="Move entry ${i + 1} up" ${i === 0 ? 'disabled' : ''}>↑</button>
      <button type="button" class="btn" data-index="${i}" data-step="1" aria-label="Move entry ${i + 1} down" ${i === order.length - 1 ? 'disabled' : ''}>↓</button></span></li>`).join('');
    if (focusIndex !== undefined) (list.querySelector(`[data-index="${focusIndex}"][data-step="${delta}"]:enabled`) || list.querySelector(`[data-index="${focusIndex}"]:enabled`))?.focus();
  };
  list.onclick = (ev) => {
    const b = ev.target.closest('[data-step]'); if (!b) return;
    const i = Number(b.dataset.index), d = Number(b.dataset.step);
    [order[i], order[i + d]] = [order[i + d], order[i]];
    $('#sb-result').textContent = `Entry moved to position ${i + d + 1}.`;
    render(i + d, d);
  };
  $('#sb-check').onclick = () => {
    const miss = order.findIndex((it, i) => it !== i);
    $('#sb-result').textContent = miss < 0 ? storyboard.success : storyboard.hint(miss + 1);
    if (miss < 0) markDone('u-storyboard');
  };
  render();
}
function wireSelectCheck(prefix, cases, okText, doneId) {
  $(`#${prefix}-check`).onclick = () => {
    let right = 0;
    cases.forEach(([, best, why], j) => {
      const v = $(`#${prefix}-${j}`).value, note = $(`#${prefix}-${j}-note`);
      if (!v) { note.className = 'story-match-note'; note.textContent = 'Please choose an answer.'; return; }
      const ok = v === best; right += Number(ok);
      feedbackRow(note, ok, `${ok ? 'Correct.' : 'Not yet.'} ${why}`);
    });
    $(`#${prefix}-result`).textContent = `${right} of ${cases.length} correct.${right === cases.length ? ' ' + okText : ''}`;
    if (right === cases.length) markDone(doneId);
  };
}
function projektData() {
  const g = (k) => (drafts[`u-projekt:${k}`] || '').trim();
  const musterName = (k) => [...musterOptionen, ['ruhe', 'Resting point without motion']].find(([x]) => x === k)?.[1] || '–';
  return { felder: projektFelder.map(([k, l]) => [l, g(k)]), schritte: Array.from({ length: projektSchritte }, (_, j) => ({ text: g(`s${j}:text`), bild: g(`s${j}:bild`), muster: musterName(g(`s${j}:muster`)) })), titel: g('thema') || 'My scrollytelling page' };
}
function wireProjekt() {
  const sum = () => {
    const d = projektData();
    const n = d.felder.filter(([, v]) => v).length + d.schritte.filter((s) => s.text).length;
    const max = projektFelder.length + projektSchritte;
    $('#pj-sum').textContent = `${n} of ${max} items filled in.`;
    if (n === max) markDone('u-projekt');
  };
  const art = content.firstElementChild; art.addEventListener('input', sum); art.addEventListener('change', sum);
  $('#pj-docx').onclick = () => {
    const d = projektData();
    const blocks = [
      { eyebrow: true, text: `LEARNING MODULE ${MODUL} · ${NAME.toUpperCase()} · MINI PROJECT` },
      { h: 1, text: d.titel },
      { meta: true, text: `Created on ${new Date().toLocaleDateString('en-GB')}` },
      ...d.felder.flatMap(([l, v]) => [{ h: 2, text: l }, { text: v || '–' }]),
      { h: 2, text: 'Scroll storyboard' },
      ...d.schritte.flatMap((s, j) => [{ h: 2, text: `Step ${j + 1}` }, { text: `Text: ${s.text || '–'}` }, { text: `Image or graphic: ${s.bild || '–'}` }, { text: `Pattern: ${s.muster}` }])
    ];
    download(makeDocx(d.titel, blocks), 'scrollytelling-concept.docx');
  };
  $('#pj-md').onclick = () => {
    const d = projektData();
    const md = `# ${d.titel}\n\nLearning module ${MODUL} · ${NAME} · ${new Date().toLocaleDateString('en-GB')}\n\n` + d.felder.map(([l, v]) => `## ${l}\n\n${v || '–'}\n`).join('\n')
      + '\n## Scroll storyboard\n\n| Step | Text | Image or graphic | Pattern |\n|---|---|---|---|\n' + d.schritte.map((s, j) => `| ${j + 1} | ${s.text.replace(/\|/g, '/') || '–'} | ${s.bild.replace(/\|/g, '/') || '–'} | ${s.muster} |`).join('\n') + '\n';
    download(new Blob([md], { type: 'text/markdown;charset=utf-8' }), 'scrollytelling-concept.md');
  };
  sum();
}
function wireExercise(e) {
  wireDrafts();
  if (e.id === 'u-muster') wireSelectCheck('mu', musterFaelle, 'You recognise all basic patterns.', e.id);
  if (e.id === 'u-werkzeug') wireSelectCheck('wz', werkzeugFaelle, 'You choose the right tool for the purpose.', e.id);
  if (e.id === 'u-parallax') wireParallax();
  if (e.id === 'u-storyboard') wireOrder();
  if (e.id === 'u-prompt') {
    const ta = $('#pr-text');
    content.querySelectorAll('[data-baustein]').forEach((b) => b.onclick = () => {
      ta.value = (ta.value.trim() ? ta.value.trim() + '\n\n' : '') + promptBausteine[b.dataset.baustein][1];
      drafts['u-prompt:text'] = ta.value; save(); ta.focus();
    });
    $('#pr-check').onclick = () => {
      if (!ta.value.trim()) { $('#pr-result').textContent = 'Write a prompt first.'; $('#pr-list').innerHTML = ''; return; }
      const res = promptCheck(ta.value), n = res.filter(([, ok]) => ok).length;
      $('#pr-list').innerHTML = res.map(([name, ok, tip]) => `<li class="${ok ? 'is-ok' : 'is-off'}"><span aria-hidden="true">${ok ? '✓' : '○'}</span> <b>${name}</b>${ok ? '' : `<br><span class="story-note">${tip}</span>`}<span class="dg-sr">${ok ? ' (met)' : ' (missing)'}</span></li>`).join('');
      $('#pr-result').textContent = `${n} of ${res.length} criteria recognised.${n === res.length ? ' Very complete. Still check the result in Make yourself.' : ''}`;
      if (n >= res.length - 1) markDone(e.id);
    };
    $('#pr-copy').onclick = async () => { try { await navigator.clipboard.writeText(ta.value); $('#pr-result').textContent = 'Prompt copied.'; } catch { $('#pr-result').textContent = 'Copying not possible. Select the text and copy it manually.'; } };
  }
  if (e.id === 'u-a11y') $('#ay-form').onsubmit = (ev) => {
    ev.preventDefault();
    let right = 0;
    a11yFaelle.forEach(([, good, why], j) => {
      const v = ev.target.elements[`ay${j}`].value, fb = $(`#ay${j}-fb`);
      if (v === '') { fb.textContent = 'Please choose an answer.'; return; }
      const ok = (v === '1') === good; right += Number(ok);
      fb.textContent = `${ok ? 'Correct.' : 'Not correct yet.'} ${why}`;
    });
    $('#ay-result').textContent = `${right} of ${a11yFaelle.length} assessed correctly.`;
    if (right === a11yFaelle.length) markDone(e.id);
  };
  if (e.id === 'u-projekt') wireProjekt();
}

/* ---------- Knowledge ---------- */
const kosten = { frei: 'free', freemium: 'free to use, with paid option' };
function wissenPage(p) {
  const head = `<h1 class="page-title purple">${p.title}</h1>`;
  if (p.id === 'plugins') return head + `<p class="page-intro">Plugins add functions to Figma developed by other companies and individuals. You do not strictly need any of them for scrollytelling, but these ${plugins.length} plugins save time with planning, image material, motion, accessibility and on the way to the web page. All are free or free to use in a basic version.</p>
    <div class="story-controls dg-filter" id="pf" role="group" aria-label="Filter plugins">
      <button type="button" class="btn" data-f="" aria-pressed="true">All</button>
      ${pluginKategorien.map(([k, l]) => `<button type="button" class="btn" data-f="${k}" aria-pressed="false">${l}</button>`).join('')}
      <button type="button" class="btn" data-f="frei" aria-pressed="false">Completely free only</button>
    </div>
    <p class="story-note" id="pf-count" role="status"></p>
    <ul class="dg-people" id="pf-list"></ul>`
    + section('How to install a plugin', `<ol>
      <li>Open a Figma file and choose <b>Actions</b> in the toolbar and there the <b>Plugins &amp; widgets</b> tab, or search directly in the <a href="https://www.figma.com/community/plugins">Figma Community</a>.</li>
      <li>Search for the name, open the detail page and check who offers the plugin, and pay attention to price, last update and privacy information.</li>
      <li>Start the plugin with <b>Run</b>. You can pin frequently used plugins.</li>
    </ol>`, true)
    + section('Caution with plugins', `<ul>
      <li>Plugins do not come from Figma, but from other companies and individuals. Prices and functions change, some plugins are discontinued.</li>
      <li>Some plugins transfer your designs to their own servers, for example for code generation. Do not use them for confidential projects without clarifying this first.</li>
      <li>Images and icons from plugins have their own licences. Check whether and how you need to credit the creators.</li>
      <li>Figma can now do a lot itself, such as removing image backgrounds or generating images. Check the built-in functions first.</li>
    </ul>`);
  if (p.id === 'glossar') return head + section('Terms to look up', `<dl>${[...terms].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl>`, true);
  if (p.id === 'quellen') return head + `<p class="page-intro">Information on Figma checked in November 2026 against the Figma help. Figma changes functions and names frequently. If in doubt, the current help applies.</p>`
    + section('Sources and further reading', `<ul class="dg-lit">${quellen.map(([t, u, n]) => `<li><a href="${u}">${t}</a> <span class="story-note">${n}</span></li>`).join('')}</ul>`, true)
    + section('Image credits', `<p>All photos in this module are AI-generated mood images (Magnific and OpenAI Imagegen) without a real model and are labelled as such. Software interfaces shown are illustrative examples, not faithful screenshots or evidence of specific Figma functions. The schematic drawings are own illustrations.</p>
      <ul class="dg-lit">${Object.values(bilder).map((b) => `<li>${esc(b.caption)}: AI-generated with ${esc(b.generator || 'Magnific')}</li>`).join('')}</ul>`)
    + section('Further modules', '<p>You deepen the dramaturgy of stories in the <a href="../storytelling/">Storytelling</a> module, motion and easing in <a href="../ux-animation/">UX &amp; Animation</a>, grids for long pages in <a href="../layout-raster/">Layout and Grid</a>.</p>');
  return head;
}
function wirePlugins() {
  let f = '';
  const draw = () => {
    const list = plugins.filter((x) => !f || x[1] === f || (f === 'frei' && x[2] === 'frei'));
    $('#pf-list').innerHTML = list.map(([n, k, c, t, h]) => `<li class="dg-person"><h3>${n}</h3>
      <p class="dg-life">${pluginKategorien.find(([x]) => x === k)[1]} · <span class="dg-tag">${kosten[c]}</span></p><p>${t}</p>${h ? `<p class="story-note">${h}</p>` : ''}
      <a href="https://www.figma.com/community/search?resource_type=plugins&amp;query=${encodeURIComponent(n.split(' (')[0])}">Search in the Figma Community</a></li>`).join('');
    markExternal($('#pf-list'));
    $('#pf-count').textContent = `${list.length} ${list.length === 1 ? 'plugin' : 'plugins'} shown.`;
    $('#pf').querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
  };
  $('#pf').onclick = (ev) => { const b = ev.target.closest('[data-f]'); if (b) { f = b.dataset.f; draw(); } };
  draw();
}

/* ---------- Quiz ---------- */
function quizPageHtml() {
  return `<h1 class="page-title purple">${quizPage.title}</h1><p class="page-intro">Choose one answer per question. After evaluating you will see an explanation for each question.</p>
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
    <div class="content-head"><a class="sidebar-header" href="#home"><span class="sidebar-logo">SC</span><span class="sidebar-brand">
      <span class="sidebar-brand-name">${NAME}</span><span class="sidebar-brand-subtitle">${MODUL} · Learning module · Excursus</span></span></a></div>
    ${body}
    <nav class="pager" aria-label="Page navigation">${pager(prev, 'prev')}${pager(next, 'next')}</nav></article>`;
  markExternal(content);
  wireCopy();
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
  if (page.id === 'plugins') wirePlugins();
  if (page === quizPage) wireQuiz();
  if (focus) {
    const h = content.querySelector('h1');
    h.tabIndex = -1; h.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
}
window.addEventListener('hashchange', () => route(true));
route();
