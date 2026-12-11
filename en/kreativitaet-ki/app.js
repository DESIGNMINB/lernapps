import { pdfLink, heroActions, heroCounts, overviewPanels, relatedModules, labProgress } from '../../kreativitaet-ki/ueberblick.js?v=2';
import { chatExample, wireChatExample } from './chat-beispiele.js?v=2';
import { builder, journal, wireReflection } from './reflexion.js';
import { assessment, wireAssessment } from './auswertung.js?v=2';
import { graphic, wireGraphic } from './grafiken.js?v=12';
import { depth } from './vertiefung.js?v=6';
import { terms } from './glossar.js?v=4';
import { chapters } from './kapitel.js?v=3';
import { studies } from './wissen.js?v=20261211a';
import { choiceLab, writeLab, quizView } from '../../kreativitaet-ki/labore.js?v=2';
import { choiceLabs, writeLabs, ideaStats, quiz, quizTopics } from './labdaten.js?v=20261211a';

const labs = [
  ['matrix', 'Creativity matrix'], ['ideen', 'Diverge and converge'],
  ['typen', 'Identify forms of creativity'], ['konvention', 'Breaking conventions'], ['raum', 'Compare solution spaces'],
  ['experiment', 'Design fixation experiment'], ['claim', 'Research Claim Checker'],
  ['vergleich', 'Compare design quality'], ['abschluss', 'Final experiment']
];
const tools = [['studien', 'Study library and research dashboard'], ['strategie', 'Creative Strategy Builder'],
  ['tagebuch', 'Creative reflection journal'], ['zukunft', 'Future Designer Canvas'], ['methoden', 'Toolkit'], ['glossar', 'Glossary'],
  ['quiz', 'Knowledge quiz'], ['druck', 'Summary']];
const groups = [['Chapters', chapters], ['Creativity labs', labs], ['Knowledge and tools', tools]];
const main = document.querySelector('#kk-content');
const nav = document.querySelector('#kk-nav');
const menu = document.querySelector('.menu-btn');
const key = 'kreativitaet-ki:v1-en';
let state = {};
try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} };
const entries = groups.flatMap(([, items]) => items);
const link = ([id, title]) => `<a href="#${id}">${title}</a>`;
const menuState = (open) => {
  document.body.classList.toggle('nav-open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.onclick = () => menuState(menu.getAttribute('aria-expanded') === 'false');
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menuState(false);
    menu.focus();
  }
});
nav.innerHTML = '<a class="nav-item" href="#home">Overview</a>' + groups.map(([title, items]) =>
  `<div class="nav-section-label">${title}</div>${items.map(([id, name]) =>
    `<a class="nav-item" href="#${id}">${name}</a>`).join('')}`).join('');

const field = (id, label) => `<p><label for="${id}">${label}</label><br><textarea id="${id}" data-note rows="4" style="width:100%;font:inherit"></textarea></p>`;
const range = (id, label, min = 0, max = 10) => `<p><label for="${id}">${label}</label>
  <input id="${id}" class="kk-original-range" type="range" min="${min}" max="${max}"> <output for="${id}"></output></p>`;
const button = (label, id) => `<button class="btn" type="button" id="${id}">${label}</button>`;
const choices = (name, options) => options.map((option, i) =>
  `<label><input type="radio" name="${name}" value="${i}"> ${option}</label><br>`).join('');
const feedback = '<p id="feedback" aria-live="polite"></p>';
const labBody = {
  matrix: `${chatExample('matrix')}${field('matrix-idee', 'Your idea and the reasoning behind its rating')}`,
  ideen: `<p>For the learning path, use the same campus brief and eight-minute limit for both rounds. Record one idea per line and group by solution principle. Compare both counts before choosing an approach from each round.</p>
    ${field('divergent', 'Round without AI: ideas and categories')}${field('divergent-ai', 'Round with AI: ideas and categories')}
    ${field('konvergent', 'Selected approaches and rationale')}${button('Export comparison', 'export')}`,
  typen: '<div id="kk-lab"></div>',
  raum: '<div id="kk-lab"></div>',
  konvention: `<p>Margaret Boden calls the rules of a field conceptual spaces. In this lab you make such a space visible and change it on purpose. The brief: a notice about a short-notice room change on campus.</p>
    <ol><li><b>Map.</b> Collect five rules that almost always apply to such notices, for example “The notice hangs on the door of the old room” or “It consists of text”.</li>
    <li><b>Break.</b> Choose one rule and drop it on purpose. Sketch what a design without this rule looks like.</li>
    <li><b>Evaluate.</b> Check the design against Boden’s three criteria: what is new, what surprises and what is it valuable for? Also note what is lost by breaking the rule.</li></ol>
    ${field('konv-regeln', 'Five rules of the genre, one per line')}${field('konv-bruch', 'The broken rule and your design')}${field('konv-wert', 'Evaluation: new, surprising, valuable and what is lost')}
    <p class="kk-note">Variant with AI: first have ten typical notices generated. What they have in common shows the conceptual space the model has learned. Then break one of these rules yourself.</p>${button('Export notes', 'export')}`,
  experiment: `<p>Spend five minutes on each task. Work on the first without a reference and open the sample only for the second. Groups can alternate the order.</p>
    ${field('ohne', 'A · Find routes to the library. One idea per line.')}
    <details><summary>View the sample for B</summary><p>A map shows the shortest route to the canteen and marks the upcoming turns.</p></details>
    ${field('mit', 'B · Find routes to the canteen. One idea per line.')}
    ${button('Count ideas', 'zaehlen')}${feedback}
    ${field('vergleich-ab', 'Compare categories, originality and similarity to the sample')}`,
  claim: '<div id="kk-lab"></div>',
  vergleich: `<div id="kk-lab"></div>${field('qualitaet', 'Your decision: which design will you develop further, and what will you test next?')}`,
  abschluss: `<p>Choose two conditions for individual work. In class, assign all four across groups.</p>
    ${field('plan', 'Task and measures')}${field('ergebnisse', 'Findings from the selected conditions')}${field('transfer', 'Limitations and next decision')}${assessment()}`,
  strategie: `${builder()}<p>Choose a method for each phase and plan your own checkpoint.</p>
    ${field('workflow', 'Sequence, for example own sketches → analogies → counterproposal → usability test')}
    ${field('ziel', 'Design goal')}${field('rolle', 'AI’s role and decisions you retain')}${field('pruefung', 'Criteria and evaluation plan')}${button('Export strategy', 'export')}`,
  zukunft: `<p>Design your future role in a design team. Specify the decisions you own and the skills you will practise.</p>
    ${field('canvas-rolle', 'My role and responsibilities')}${field('canvas-faehigkeiten', 'Skills I will develop deliberately')}
    ${field('canvas-experiment', 'A next experiment and an observable success criterion')}${button('Export canvas', 'export')}`,
  tagebuch: `${journal()}<details><summary>Free-form note</summary>${field('journal', 'Date, task, my contribution, AI contribution and reflection')}</details>`
};

const filters = [['method', 'Method'], ['effect', 'Direction of findings'], ['relevance', 'UX relevance']];
const research = () => `<div class="kk-filters">${filters.map(([id, label]) =>
  `<label>${label} <select data-filter="${id}"><option value="">All</option>${[...new Set(studies.map(s => s[id]))].map(v => `<option>${v}</option>`).join('')}</select></label>`).join('')}</div>
  <p id="study-count" aria-live="polite"></p><div id="study-chart"></div><div id="study-list"></div>`;
const studyFields = [['question', 'Research question'], ['background', 'Background'], ['method', 'Method'],
  ['sample', 'Sample'], ['experience', 'Experience'], ['tool', 'AI system'], ['task', 'Task'],
  ['dimension', 'Measure'], ['result', 'Finding'], ['limit', 'Limitations'], ['transfer', 'Application to UX']];
const quizBody = () => '<div id="kk-quiz" class="kk-quiz"></div>';
const summary = () => `<p>Output quality, learning and collective diversity each require separate criteria.</p>
  ${chapters.map(([, title, lead]) => `<h2>${title}</h2><p>${lead}</p>`).join('')}${pdfLink()} ${button('Print', 'print')}`;
const methods = `<p><a class="btn" href="#strategie">Open the Creative Strategy Builder</a></p><ol><li><b>Change perspective.</b> Frame the task from the perspective of someone in a hurry and someone unfamiliar with the place.</li>
  <li><b>Transfer an analogy.</b> Apply a principle from another field, such as route planning in public transport.</li>
  <li><b>Counterproposal.</b> Develop an alternative that deliberately leaves out the first design’s central element.</li>
  <li><b>Compare designs.</b> Test two approaches on the same realistic task using criteria decided in advance.</li></ol>`;

function downloadMarkdown(text, filename) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
  const anchor = Object.assign(document.createElement('a'), { href: url, download: filename });
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function wire(id) {
  main.querySelectorAll('[data-note]').forEach(input => {
    input.value = state[input.id] || '';
    input.oninput = () => { state[input.id] = input.value; save(); };
  });
  const result = main.querySelector('#feedback');
  const updateRanges = () => {
    main.querySelectorAll('.kk-original-range').forEach(input => {
      input.nextElementSibling.value = input.value;
    });
  };
  main.querySelectorAll('.kk-original-range').forEach(input => { input.oninput = updateRanges; });
  updateRanges();
  if (id === 'experiment') main.querySelector('#zaehlen').onclick = () => {
    const count = (name) => (state[name] || '').split('\n').filter(line => line.trim()).length;
    result.textContent = `A: ${count('ohne')} ideas. B: ${count('mit')} ideas. Order, practice and task differences may affect the result.`;
  };
  if (id === 'studien') {
    const fields = [...main.querySelectorAll('[data-filter]')];
    const update = () => {
      const matches = studies.filter(s => fields.every(f => !f.value || String(s[f.dataset.filter]) === f.value));
      main.querySelector('#study-count').textContent = `${matches.length} of ${studies.length} studies`;
      main.querySelector('#study-chart').innerHTML = `<h2>Direction of findings in the displayed studies</h2>
        <p>The bars count studies. Measures vary across studies.</p>
        <div class="kk-assessment-scores">${['Positive', 'Mixed', 'Negative'].map(effect => {
          const count = matches.filter(s => s.effect === effect).length;
          return `<span>${effect} · ${count}</span><meter min="0" max="${studies.length}" value="${count}" aria-label="${effect}"></meter>`;
        }).join('')}</div>`;
      main.querySelector('#study-list').innerHTML = matches.map(s =>
        `<details><summary>${s.title} · ${s.year}</summary><p>${s.authors} · ${s.venue}</p>
          <dl>${studyFields.map(([key, title]) => `<dt><strong>${title}</strong></dt><dd>${s[key]}</dd>`).join('')}</dl>
          <p><a href="${s.url}">Original publication</a></p></details>`).join('');
    };
    fields.forEach(f => { f.onchange = update; });
    update();
  }
  const passed = () => { state[`done-${id}`] = true; save(); const d = main.querySelector('#done'); if (d) d.checked = true; };
  if (choiceLabs[id]) choiceLab(main.querySelector('#kk-lab'), choiceLabs[id], { state, save, onPass: passed, id });
  if (writeLabs[id]) {
    const box = document.createElement('div');
    const doneRow = main.querySelector('#done')?.closest('p');
    if (doneRow) doneRow.before(box); else main.querySelector('.content-card').append(box);
    writeLab(box, writeLabs[id], { state, onPass: passed, extra: id === 'ideen' ? ideaStats : null });
  }
  if (id === 'quiz') quizView(main.querySelector('#kk-quiz'), quiz, quizTopics, { state, save, chapterTitle: (c) => chapters.find(([slug]) => slug === c)[1] });
  const exporter = main.querySelector('#export');
  if (exporter) exporter.onclick = () => {
    const notes = [...main.querySelectorAll('[data-note]')].map(input =>
      `## ${input.labels[0].textContent}\n\n${input.value}`).join('\n\n');
    downloadMarkdown(notes, `${id}.md`);
  };
  if (id === 'druck') main.querySelector('#print').onclick = () => window.print();
}

function overviewTile([slug, title, lead], index) {
  const chapter = Boolean(lead);
  const number = String(index + 1).padStart(2, '0');
  return `<li><a class="ptile" href="#${slug}">
    ${chapter ? `<div class="art">
      <img src="../../kreativitaet-ki/img/${slug}.webp" alt="" width="768" height="480" loading="lazy" decoding="async">
      <span class="ki-badge">AI-generated</span>
      ${state[`done-${slug}`] ? '<span class="tag-done">Read</span>' : ''}
      <span class="chip-num" aria-hidden="true">${number}</span>
    </div>` : ''}
    <div class="tile-body"><h3>${title}</h3>
      ${chapter ? `<p>${depth[slug].goal}</p>` : ''}
      <span class="go">${chapter ? 'Read chapter' : 'Open'}</span>
    </div>
  </a></li>`;
}

function route() {
  const id = location.hash.slice(1);
  if (id === 'main' && main.firstElementChild) return;
  const entry = entries.find(([slug]) => slug === id);
  main.onchange = null;
  menuState(false);
  nav.querySelectorAll('a').forEach(a => {
    if (a.hash === '#' + (entry ? id : 'home')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (!entry) {
    const completed = chapters.filter(([slug]) => state[`done-${slug}`]).length;
    const labsDone = labs.filter(([slug]) => state[`done-${slug}`]).length;
    main.innerHTML = `<div class="home"><section class="home-hero"><div>
      <div class="mod-chip" aria-hidden="true">KK</div>
      <p class="hero-eyebrow">Learning module 02 · Media design fundamentals</p><h1>Creativity &amp; AI</h1>
      <p class="hero-lead">Inspiration, co-creation and creative independence</p>
      ${heroActions()}
      ${heroCounts(chapters.length, labs.length, quiz.length)}</div>
      <figure class="hero-media">
        <img src="../../kreativitaet-ki/img/hero.webp" alt="Three students compare campus wayfinding designs at a worktable." width="1152" height="720" fetchpriority="high">
        <figcaption class="ki-badge">AI-generated</figcaption>
      </figure></section>
      ${overviewPanels(chapters.length, labs.length, completed, labsDone,
        ['kreativitaet','denken','modelle','fixierung','forschung','kokreation','transfer'].map(id => depth[id].goal))}
      <section class="story-section story-panel kk-overview-panel kk-scope"><h2>How this module relates to module 01</h2><p>The concept of creativity, process models, divergent and convergent thinking and individual creativity methods are covered in <a href="../kreativmethoden/">Module 01 · Creativity and Design Methods</a>. This module builds on it and asks: what does AI change about creative work? When does it widen the solution space and when does it narrow it, how robust is the research, and how do you stay creatively independent?</p></section>
      ${groups.map(([title, items]) => `<div class="home-section-label"><h2>${title}</h2>
        ${items === chapters ? '<span>Read and try</span>' : ''}</div>
        <ul class="tiles">${items.map(overviewTile).join('')}</ul>`).join('')}</div>`;
  } else {
    const [, title, lead, task, lab] = entry;
    const bodies = { studien: research, quiz: quizBody, druck: summary, methoden: () => methods, glossar: glossary };
    let body = bodies[id]?.() || labBody[id] || '';
    if (lead) {
      const { goal, sections, check, sources = [] } = depth[id];
      const base = { kreativitaet: ['../kreativmethoden/#kreativitaet', 'Understanding creativity'], denken: ['../kreativmethoden/#prozess', 'Process models'] }[id];
      body = `<p class="page-intro">${lead}</p>${base ? `<p class="kk-note">The fundamentals are covered in <a href="${base[0]}">Module 01 · ${base[1]}</a>. This chapter only summarises them briefly and focuses on the role of AI.</p>` : ''}<p><strong>Learning objective</strong> · ${goal}</p>
        ${sections.map(([heading, ...paragraphs]) => `<section><h2>${heading}</h2>${paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}</section>`).join('')}
        ${chatExample(id) || graphic(id)}${id === 'forschung' ? '<p><a href="#studien">Compare findings in the Research Dashboard</a></p>' : ''}
        ${id === 'transfer' ? '<p><a href="#zukunft">Open the Future Designer Canvas</a></p><p>The final experiment applies this approach to focused learning.</p>' : ''}<h2>Apply it in practice</h2><p>${task}</p>
        <h2>Self-check</h2><details><summary>${check[0]}</summary><p>${check[1]}</p></details>
        ${sources.length ? `<h2>Sources</h2><ul>${sources.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul>` : ''}
        ${(() => { const L = entries.find(([slug]) => slug === lab); return L ? `<p class="kk-lablink"><a class="btn btn-primary" href="#${L[0]}">Go to the lab: ${L[1]} <span aria-hidden="true">→</span></a></p>` : ''; })()}
        <p class="kk-done"><label><input type="checkbox" id="done" ${state[`done-${id}`] ? 'checked' : ''}> Chapter read</label></p>
`;
    }
    if (labs.some(([slug]) => slug === id)) body += labProgress(state[`done-${id}`]);
    // Blättern wie in den anderen Lern-Apps: Reihenfolge der Seitennavigation (Kapitel, Labore, Werkzeuge)
    const pos = entries.indexOf(entry);
    const prev = pos > 0 ? entries[pos - 1] : ['home', 'Overview'];
    const after = entries[pos + 1];
    const pagerLink = (item, dir) => item ? `<a class="pager-${dir}" href="#${item[0]}"><small>${dir === 'prev' ? '← Back' : 'Next →'}</small><b>${item[1]}</b></a>` : '<span></span>';
    const ci = chapters.indexOf(entry), li = labs.indexOf(entry);
    const badge = ci >= 0 ? `<div class="lektion-badge"><span class="lektion-number">${String(ci + 1).padStart(2, '0')}</span><span class="lektion-label">Chapter</span></div>`
      : li >= 0 ? `<div class="lektion-badge"><span class="lektion-number">L${li + 1}</span><span class="lektion-label">Lab</span></div>` : '';
    const head = `<div class="content-head"><a class="sidebar-header" href="#home"><span class="sidebar-logo">KK</span><span class="sidebar-brand"><span class="sidebar-brand-name">Creativity &amp; AI</span><span class="sidebar-brand-subtitle">02 · Learning module · Fundamentals</span></span></a></div>`;
    main.innerHTML = `<article class="content-card">${head}${badge}<h1 class="page-title purple">${title}</h1>${body}${relatedModules(id)}<nav class="pager" aria-label="Browse pages">${pagerLink(prev, 'prev')}${pagerLink(after, 'next')}</nav></article>`;
    wire(id);
    wireGraphic(main);
    wireChatExample(main, state, save);
    wireReflection(main, state, save, downloadMarkdown);
    wireAssessment(main, state, save);
    const done = main.querySelector('#done');
    if (done) done.onchange = () => { state[`done-${id}`] = done.checked; save(); };
  }
  window.scrollTo(0, 0);
}

function glossary() {
  const sorted = [...terms].sort(([a], [b]) => a.localeCompare(b, 'en'));
  return `<dl>${sorted.map(([name, definition]) => `<dt><strong>${name}</strong></dt><dd>${definition}</dd>`).join('')}</dl>`;
}

window.addEventListener('hashchange', () => {
  route();
  document.querySelector('#main').focus({ preventScroll: true });
});
route();
