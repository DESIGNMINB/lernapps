import { lessons, quizQuestions, terms } from './content.js?v=6';
import { modelle, spineFields, uxTransfer } from './vertiefung.js?v=3';
import { spineSort, heroJourney, archetypes, conflictLevels, conflictSteps, showTell, shotSizes, storyboard, jenkins, keynote, lisa, spineExamples, needs, needsMatch } from './uebungen.js?v=2';

const $ = (selector) => document.querySelector(selector);
const content = $('#story-content');
const sidebar = $('#sidebar');
const menu = $('.menu-btn');
const storageKey = 'storytelling:v1-en';
const MEDIA = '../../storytelling/img/';
const number = (index) => String(index + 1).padStart(2, '0');
const questions = quizQuestions;
const sortedTerms = [...terms].sort(([a], [b]) => a.localeCompare(b, 'en'));
const termRange = `${sortedTerms[0][0]} to ${sortedTerms.at(-1)[0]}`;
const referencePages = [
  { id: 'glossar', title: 'Glossary', subtitle: `${terms.length} terms from ${termRange}`, icon: 'list', chip: 'A–Z' },
  { id: 'modelle', title: 'Narrative Models Compared', subtitle: 'Freytag, hero’s journey, Story Spine, transmedia as well as Golden Circle and StoryBrand in the UX context', icon: 'arc', chip: 'M', photo: 'struktur' },
  { id: 'baukasten', title: 'Story Builder', subtitle: 'Draft your own UX case study and export it as Markdown', icon: 'edit', chip: 'B', photo: 'transfer' },
  { id: 'werkzeuge', title: 'Templates and Literature', subtitle: 'Worksheets and sources', icon: 'book', chip: 'V' }
];
const pages = [
  { id: 'home', title: 'Overview', icon: 'grid' },
  { id: 'einleitung', title: 'Introduction', icon: 'book' },
  ...lessons,
  ...referencePages,
  { id: 'quiz', title: 'Storytelling Quiz', subtitle: 'Apply and check your knowledge', icon: 'quiz' }
];
const icons = {
  grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  book: 'M12 6v14M12 6C9 4 6 4 3 5v13c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 1Z',
  chain: 'M10 8l2-2a4 4 0 0 1 6 6l-2 2m-2 2-2 2a4 4 0 0 1-6-6l2-2m1 5 6-6',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
  arc: 'M3 20V4m0 16h18M5 17l5-4 5-8 5 10',
  pulse: 'M2 12h5l3-8 4 16 3-8h5',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  film: 'M3 5h18v14H3zm4 0v14m10-14v14M3 12h4m10 0h4',
  network: 'M12 8v5m-6 3v-3h12v3M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6z',
  edit: 'M4 20h4L20 8l-4-4L4 16zm9-13 4 4',
  list: 'M3 4h18v16H3zm5 4h8m-8 4h8m-8 4h5',
  quiz: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01'
};

let stored = {};
try { stored = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
const drafts = stored.drafts || {};
const done = stored.done || {};
const answers = stored.answers || {};
const legacyIds = ['grundlagen', 'figur', 'struktur', 'spannung', 'perspektive', 'bild'];
legacyIds.forEach((id, index) => {
  const key = index + 1;
  if (drafts[key] && drafts[id] === undefined) drafts[id] = drafts[key];
  if (done[key] && done[id] === undefined) done[id] = true;
});

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify({ drafts, done, answers })); }
  catch { $('#save-note').textContent = 'The browser could not save your input. Download your draft before you leave the page.'; }
}

function icon(name) {
  return `<svg class="icon-svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}

function navItem(page, index) {
  const label = index === undefined ? page.title : `${number(index)}. ${page.title}`;
  const id = page.id === 'home' ? 'intro' : page.id;
  return `<a class="nav-item" data-id="${id}" href="#${page.id}"><span class="nav-icon">${icon(page.icon)}</span>${label}</a>`;
}
$('#story-nav').innerHTML = [
  ...pages.slice(0, 2).map((page) => navItem(page)),
  '<div class="nav-section-label">Lab exercises</div>',
  ...lessons.map(navItem),
  '<div class="nav-section-label">Reference</div>',
  ...referencePages.map((page) => navItem(page)),
  '<div class="nav-section-label">Knowledge test</div>',
  navItem(pages.at(-1))
].join('');

function tile(page, chip, label) {
  const badge = done[page.id] ? '<span class="tag-done">Done</span>' : '';
  return `<li><a class="ptile" href="#${page.id}">
    <div class="art"><img src="${MEDIA}fotos/${page.photo || page.id}.jpg" alt="" width="800" height="500" loading="lazy">${badge}<span class="chip-num" aria-hidden="true">${chip}</span></div>
    <div class="tile-body"><h3>${page.title}</h3><p>${page.subtitle}</p><span class="go">${label}</span></div>
  </a></li>`;
}

function overview() {
  const completed = lessons.filter(({ id }) => done[id]).length;
  return `<div class="home">
    <section class="home-hero">
      <div>
        <div class="mod-chip" aria-hidden="true">ST</div>
        <p class="hero-eyebrow">Learning module 12 · Dramaturgy, image &amp; media</p>
        <h1>Storytelling</h1>
        <p class="hero-lead">How does a sequence of events become a story? Develop characters and conflicts, control suspense and perspective and design a storyboard. In the transmedia lab you tell the same world from several directions.</p>
        <div class="hero-actions"><div class="hero-cta">
          <a class="btn btn-primary" href="#grundlagen">Start module <span aria-hidden="true">→</span></a>
          <a class="btn" href="#einleitung">Go to introduction</a>
        </div>
          <a class="btn btn-download" href="downloads/storytelling-summary.pdf" download>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>
            Summary as PDF (3 pages, 218 KB)
          </a>
        </div>
        <p class="hero-meta"><span><b>8</b> lab exercises</span><span><b>${referencePages.length}</b> references</span><span><b>${questions.length}</b> quiz questions</span><span>approx. <b>3 hrs</b></span></p>
      </div>
      <figure class="hero-media">
        <img src="${MEDIA}fotos/hero.jpg" alt="Students discuss a storyboard and a bridge model in the model-making workshop" width="1200" height="900" fetchpriority="high">
        <figcaption class="ki-badge">AI-generated</figcaption>
      </figure>
    </section>
    <div class="progress-band">
      <label class="label" for="home-progress">Your progress</label>
      <progress id="home-progress" max="${lessons.length}" value="${completed}"></progress>
      <b>${completed} / ${lessons.length} lessons</b>
    </div>
    <div class="home-section-label"><h2>Lab exercises</h2><span>Lessons 01–08</span></div>
    <ul class="tiles">${lessons.map((lesson, index) => tile(lesson, number(index), 'Start exercise')).join('')}</ul>
    <div class="home-section-label"><h2>Reference</h2><span>Look up</span></div>
    <ul class="tiles">${referencePages.map((page) => tile(page, page.chip, 'Open')).join('')}</ul>
    <div class="home-section-label"><h2>Knowledge test</h2><span>Quiz</span></div>
    <ul class="tiles">${tile(pages.at(-1), '?', 'Start quiz')}</ul>
    <p class="footer-note">Learning module 12 · Learning apps Design &amp; UX · Karlsruhe University of Applied Sciences, Faculty IWI · Photos AI-generated</p>
  </div>`;
}

function section(title, body, panel = false) {
  return `<section class="story-section${panel ? ' story-panel' : ''}"><h2>${title}</h2>${body}</section>`;
}

function question([prompt, options], name) {
  return `<fieldset class="story-question"><legend>${prompt}</legend>${options.map((option, index) =>
    `<label><input type="radio" required name="${name}" value="${index}"> ${option}</label>`).join('')}
    <p class="story-result" data-feedback-for="${name}"></p>
  </fieldset>`;
}

const beats = ['Mira prepares the model for the presentation.', 'Rain softens the piers.', 'Mira tries to glue the piers.', 'The joint tears during the load test.', 'Mira asks her team for help.', 'The team presents the joint repair.'];
const frames = ['Initial situation', 'Trigger', 'Attempt', 'Setback', 'Decision', 'Consequence'];
const mediaFields = ['Medium and contribution', 'New part of the storyworld', 'Context for the entry point', 'Transition to another contribution'];

function practice(id) {
  if (id === 'struktur') return `<div class="story-panel">
    <h3>Ordering scenes</h3><p>Put the moments from Mira’s story into a sequence in which every decision becomes comprehensible.</p>
    <ol class="story-order" id="beat-order"></ol><button type="button" class="btn" id="order-check">Check order</button>
    <p class="story-result" id="order-result" role="status"></p></div>`;
  if (id === 'spannung') return `<div class="story-panel story-curve">
    <h3>Suspense curve</h3>
    <p>For each station of Mira’s story, set how much suspense the audience should experience there. The feedback describes what the course tells. There is no single correct curve.</p>
    <div class="story-controls" id="curve-presets" role="group" aria-label="Load pattern">
      ${Object.entries(curvePresets).map(([key, [label]]) => `<button type="button" class="btn" data-preset="${key}">${label}</button>`).join('')}
    </div>
    <div class="story-curve-grid">
      <div class="story-curve-sliders">${curveStations.map(([name, scene], i) => `<div class="story-curve-row">
        <label for="curve-${i}"><span>${i + 1}. ${name}</span><span class="story-curve-val" id="curve-${i}-v" aria-hidden="true"></span></label>
        <input id="curve-${i}" type="range" min="0" max="10" step="1" value="${curvePresets.klassisch[1][i]}" aria-describedby="curve-${i}-s">
        <span class="story-note" id="curve-${i}-s">${scene}</span></div>`).join('')}</div>
      <div class="story-curve-chart">
        <svg viewBox="0 0 600 300" role="img" aria-labelledby="curve-desc"><title id="curve-desc">Suspense curve over six stations</title>
          <g class="story-curve-grid-lines">${[0, 5, 10].map((v) => `<line x1="40" x2="580" y1="${curveY(v)}" y2="${curveY(v)}"/>`).join('')}</g>
          <path class="story-curve-ref" id="curve-ref" d="" hidden/>
          <path class="story-curve-line" id="curve-line" d=""/>
          <g id="curve-dots"></g>
          ${curveStations.map((_, i) => `<text class="story-curve-num" x="${curveX(i)}" y="294" text-anchor="middle">${i + 1}</text>`).join('')}
        </svg>
        <p class="story-curve-axis"><span>↑ Suspense</span><span>Narrative course: stations 1–6 →</span></p>
        <div class="story-controls"><button type="button" class="btn" id="curve-keep">Remember curve A</button><button type="button" class="btn" id="curve-clear" hidden>Remove comparison</button></div>
        <p class="story-note" id="curve-legend" hidden>Pale dashed: curve A. Bold: current curve B.</p>
        <div class="story-curve-feedback" id="curve-feedback" aria-live="polite"></div>
      </div>
    </div>
  </div>`;
  if (id === 'bild') return `<figure class="story-panel"><img src="${MEDIA}hero.svg" width="640" height="400" alt="Six panels: Mira with model, rain, breaking point, glance at the phone, teamwork and presentation">
    <figcaption>Example sequence: long shot, detail, detail, close-up, two-shot and long shot. The framing leads from the place to the cause, to the decision and finally to its consequence.</figcaption></figure>`;
  if (id === 'transmedia') return `<div class="story-panel">
    <h3>Three entry points into the same storyworld</h3>
    <div class="story-controls" id="media-options">
      <button class="btn" type="button" data-medium="film">Short film</button>
      <button class="btn" type="button" data-medium="audio">Audio note</button>
      <button class="btn" type="button" data-medium="web">Web lab</button>
    </div><p id="media-preview" role="status"></p>
  </div>`;
  return '';
}

function extraPractice(id) {
  if (id === 'grundlagen') return `<div class="story-panel story-extra">
    <h3>Sorting the Story Spine</h3><p>Put the seven sentences into the order of the Story Spine. Pay particular attention to the two “Because of that” sentences: each must follow from the sentence before.</p>
    <ol class="story-order" id="spine-order"></ol><button type="button" class="btn" id="spine-check">Check order</button>
    <p class="story-result" id="spine-result" role="status"></p></div>`;
  if (id === 'figur') return `${matchHtml('hero')}${matchHtml('arch')}
    <div class="story-panel story-extra"><h3>The four basic needs at a glance</h3>
    <p>Based on the Riemann-Thomann model, as a rule of thumb. Opposite corners form areas of tension: closeness and distance, permanence and change.</p>
    <ul class="story-needs">${needs.map(({ key, name, pole, desc, question }) => `<li class="story-need story-need-${key}">
      <span class="story-need-pole">${pole}</span><b>${name}</b><span>${desc}</span><span class="story-need-q">${question}</span></li>`).join('')}</ul></div>
    ${matchHtml('needs')}
    <div class="story-panel story-extra"><h3>Setting levels of conflict</h3>
    <p>Set how strongly the three levels are pronounced in your story. The feedback describes what the combination means for the story. There is no correct setting.</p>
    <div class="story-conflict">${conflictLevels.map(([key, name, examples]) => `<div class="story-conflict-row">
      <label for="cf-${key}">${name} <output id="cf-${key}-o" for="cf-${key}"></output></label>
      <input id="cf-${key}" type="range" min="0" max="3" step="1" value="${key === 'innen' ? 2 : 1}">
      <span class="story-note">${examples}</span></div>`).join('')}</div>
    <p class="story-conflict-text" id="cf-text" aria-live="polite"></p></div>`;
  if (id === 'perspektive') return `<div class="story-panel story-extra"><h3>Show, don’t tell</h3>
    <p>Which version shows the claim as an observable scene?</p>
    <form id="st-form">${showTell.map(([prompt, options], i) => question([prompt, options], `st${i}`)).join('')}
    <button class="btn" type="submit">Check selection</button><p class="story-result" id="st-result" role="status"></p></form></div>`;
  if (id === 'bild') return `<div class="story-panel story-extra"><h3>Storyboard: express pick-up in the cafeteria</h3>
    <p>Lukas has an exam in 15 minutes and wants to eat beforehand. For each of the four panels, choose the shot size that best fulfils its narrative task.</p>
    <ul class="story-shot-legend">${shotSizes.map(([, name, desc]) => `<li><b>${name}</b> ${desc}</li>`).join('')}</ul>
    <ol class="story-sb">${storyboard.map(({ title, scene, img, alt }, i) => `<li class="story-sb-panel">
      <p class="story-sb-head"><span>Panel ${i + 1}</span> ${title}</p><p>${scene}</p>
      <fieldset><legend>Shot size for panel ${i + 1}</legend>${shotSizes.map(([key, name]) => `<label><input type="radio" name="sb${i}" value="${key}"> ${name}</label>`).join('')}</fieldset>
      <p class="story-sb-note" id="sb${i}-note"></p>
      <figure class="story-sb-img" id="sb${i}-img" hidden><img src="${MEDIA}fotos/${img}.webp" alt="${alt}" width="800" height="598" loading="lazy"><span class="ki-badge" aria-hidden="true">AI-generated</span></figure>
    </li>`).join('')}</ol>
    <button type="button" class="btn" id="sb-check">Check storyboard</button>
    <p class="story-result" id="sb-result" role="status"></p></div>`;
  if (id === 'transmedia') return matchHtml('jenkins');
  return '';
}

function textField(key, label, rows = 3) {
  return `<label>${label}<textarea data-draft="${key}" rows="${rows}"></textarea></label>`;
}

function fields(lesson) {
  const { id } = lesson;
  let structured = '';
  if (id === 'bild') {
    structured = `<div class="two-col">${frames.map((frame, i) => textField(`${id}:${i}`, `${number(i)}. ${frame} · image, action and sound`)).join('')}</div>`;
  }
  if (id === 'transmedia') {
    structured = Array.from({ length: 3 }, (_, i) => `<fieldset class="story-question"><legend>Contribution ${i + 1}</legend>
      <div class="two-col">${mediaFields.map((field, j) => textField(`${id}:${i}:${j}`, field, 2)).join('')}</div>
    </fieldset>`).join('');
  }
  const legacyDraft = drafts[id] && structured ? textField(id, 'Previous draft', 4) : '';
  return `<div class="story-fields">${structured || textField(id, 'Your draft', 5)}${legacyDraft}
    <details><summary>Sample solution and self-check notes</summary><p>${lesson.review}</p></details>
    <label><input type="checkbox" id="complete"> I have completed the exercise and checked my draft.</label>
    <p class="story-note" id="save-note" role="status">Drafts and progress are saved in this browser.</p>
  </div>`;
}

function lessonContent(lesson, index) {
  return `<div class="lektion-badge"><span class="lektion-number">${number(index)}</span><span class="lektion-label">Lab exercise</span></div>
    <h1 class="page-title purple">${lesson.title}</h1><p class="page-intro">${lesson.lead}</p>
    ${section('Learning objectives', `<ul>${lesson.goals.map((goal) => `<li>${goal}</li>`).join('')}</ul>`, true)}
    ${section('Fundamentals', lesson.theory.map(([title, body]) => `<h3>${title}</h3><p>${body}</p>`).join(''))}
    ${section('Case example · Bridge at Ten', `<p>${lesson.case}</p>`, true)}
    ${lesson.id === 'struktur' ? section('Example from a pitch', `<p>${keynote}</p>`, true) : ''}
    ${lesson.id === 'transmedia' ? section('Seven principles according to Henry Jenkins', `<p>In 2009 Henry Jenkins described seven principles of transmedia storytelling. The first three are pairs of terms that mark an area of tension.</p><dl>${jenkins.map(([name, desc]) => `<dt>${name}</dt><dd>${desc}</dd>`).join('')}</dl><p class="story-note">Source: <a href="https://henryjenkins.org/blog/2009/12/the_revenge_of_the_origami_uni.html">Henry Jenkins: The Revenge of the Origami Unicorn</a> (2009).</p>`) : ''}
    ${section('Try it out', `${practice(lesson.id)}${extraPractice(lesson.id)}<form id="mini-check">${question(lesson.check, 'probe')}
      <button class="btn" type="submit">Check answer</button><p class="story-result" id="mini-result" role="status"></p></form>`)}
    ${section('Your task', `<p>${lesson.task}</p>${fields(lesson)}`, true)}
    ${uxTransfer[lesson.id] ? section('Transfer to UX design', `<p>${uxTransfer[lesson.id]}</p>
      <a class="btn" href="#${lesson.id === 'transfer' ? 'baukasten' : 'modelle'}">${lesson.id === 'transfer' ? 'Go to the story builder' : 'Compare narrative models'}</a>`) : ''}`;
}

const introExercises = {
  grundlagen: 'Connect individual events so that a decision follows from what happened before.',
  figur: 'Design a character with a concrete goal. Determine what stands in their way and what they can lose.',
  struktur: 'Arrange scenes from the initial situation to the consequence and justify the turning point.',
  spannung: 'Change the suspense curve and decide when the audience receives a clue.',
  perspektive: 'Tell the same moment from two perspectives and make feelings visible through actions.',
  bild: 'Sketch six shots and plan what information image and sound each convey.',
  transmedia: 'Distribute three independent contributions across several media. Plan understandable entry points and transitions.',
  transfer: 'Condense your story into a logline and derive a revision from an audience test.'
};

const goldenCircle = `<figure class="story-gc">
  <svg viewBox="0 0 240 240" role="img" aria-labelledby="gc-title"><title id="gc-title">Golden Circle: three circles, Why inside, How in the middle, What outside. Communication starts on the inside.</title>
    <circle class="gc-was" cx="120" cy="120" r="116"/><circle class="gc-wie" cx="120" cy="120" r="80"/><circle class="gc-warum" cx="120" cy="120" r="44"/>
    <text class="gc-t gc-t-out" x="120" y="30" text-anchor="middle">What</text><text class="gc-t gc-t-out" x="120" y="66" text-anchor="middle">How</text><text class="gc-t gc-t-in" x="120" y="127" text-anchor="middle">Why</text>
  </svg>
  <figcaption><dl>
    <dt>Why</dt><dd>Concern and conviction behind the project</dd>
    <dt>How</dt><dd>The approach that sets the project apart</dd>
    <dt>What</dt><dd>The concrete product or service</dd>
  </dl><p>You speak from the inside out.</p></figcaption>
</figure>`;

const references = {
  einleitung: `
    <span class="intro-eyebrow">Introduction</span>
    <h1 class="main-heading">Why design stories?</h1>
    <p class="intro-lead">At ten o’clock Mira is due to present her bridge model. Shortly before, a pier breaks. Does she repair the bridge alone or ask her team for help? As soon as the audience understands what is at stake for Mira, her decision gains weight. In this module you design such moments for text, image and several media.</p>
    <hr class="intro-rule">
    <figure class="intro-media">
      <img src="${MEDIA}fotos/hero.jpg" alt="Students compare a drawn storyboard with their damaged bridge model in the workshop" width="1200" height="900">
      <figcaption>“Bridge at Ten” accompanies you through the module. Using the same case, you test how order, perspective and choice of media change the story. Image AI-generated.</figcaption>
    </figure>

    <section class="section-card story-lisa">
      <h2>Feature list or story?</h2>
      <p>The same smartwatch feature, described twice. Switch between the versions.</p>
      <div class="story-controls" id="lisa-toggle" role="group" aria-label="Choose version">
        <button type="button" class="btn" data-lisa="features" aria-pressed="true">Feature list</button>
        <button type="button" class="btn" data-lisa="story" aria-pressed="false">Story</button>
      </div>
      <div class="story-lisa-out" id="lisa-out" aria-live="polite"></div>
      <p class="story-note">${lisa.note}</p>
    </section>

    <h2 class="intro-h2">What to expect in this module</h2>
    <div class="intro-grid g3">
      <div class="intro-card">
        <h3>Character and conflict</h3>
        <p class="intro-sub">Who acts, and why?</p>
        <p>A concrete goal gives the story a direction. An obstacle forces the character to choose. The consequences show why this choice matters.</p>
        <p class="intro-q">Key question: “What is at stake for the character?”</p>
      </div>
      <div class="intro-card">
        <h3>Dramaturgy and perspective</h3>
        <p class="intro-sub">What does the audience learn, and when?</p>
        <p>Anyone who sees the crack in the pier before Mira expects the break. Anyone who only notices it with her is surprised. Order, point of view and rhythm change the effect.</p>
        <p class="intro-q">Key question: “Which question keeps the audience with the story?”</p>
      </div>
      <div class="intro-card">
        <h3>Image and media</h3>
        <p class="intro-sub">How does the storyworld become tangible?</p>
        <p>In the storyboard you plan what image and sound tell. Transmedially, a film can show Mira’s decision while an audio note makes her teammate’s view audible for the first time.</p>
        <p class="intro-q">Key question: “What else can the audience discover in this medium?”</p>
      </div>
    </div>

    <section class="section-card">
      <h2>Lab exercises</h2>
      <ol class="exercise-list" role="list">
        ${lessons.map((lesson, index) => `<li class="exercise-item">
          <span class="exercise-number" aria-hidden="true">${number(index)}</span>
          <div><a class="exercise-label" href="#${lesson.id}">${lesson.title}</a><span class="exercise-desc"> · ${introExercises[lesson.id]}</span></div>
        </li>`).join('')}
      </ol>
    </section>

    <section class="section-card">
      <h2>Reference section</h2>
      <ul class="exercise-list" role="list">
        <li class="exercise-item"><span class="exercise-number" aria-hidden="true">REF</span><div><a class="exercise-label" href="#glossar">Glossary</a><span class="exercise-desc"> · Look up ${terms.length} technical terms from ${termRange}, each with an example from UX design.</span></div></li>
        <li class="exercise-item"><span class="exercise-number" aria-hidden="true">REF</span><div><a class="exercise-label" href="#modelle">Narrative models compared</a><span class="exercise-desc"> · Compare ${modelle.length} models using a UX case, including two pitch models from marketing.</span></div></li>
        <li class="exercise-item"><span class="exercise-number" aria-hidden="true">REF</span><div><a class="exercise-label" href="#baukasten">Story builder</a><span class="exercise-desc"> · Draft your own UX case study in seven steps or start from a fictional example.</span></div></li>
        <li class="exercise-item"><span class="exercise-number" aria-hidden="true">REF</span><div><a class="exercise-label" href="#werkzeuge">Templates and literature</a><span class="exercise-desc"> · Use the worksheet for storyboard and media plan and explore the sources.</span></div></li>
      </ul>
    </section>

    <h2 class="intro-h2">Learning objectives</h2>
    <p class="main-text">After working through the module you can …</p>
    <ul class="intro-list">
      <li>summarise character, goal, conflict and stakes in a logline,</li>
      <li>connect scenes through cause and consequence and justify a turning point,</li>
      <li>design suspense through rhythm, perspective and the order of information,</li>
      <li>develop a storyboard that coordinates image and sound,</li>
      <li>design a transmedia media plan with independent contributions, entry points and transitions,</li>
      <li>test a draft with an audience and revise it in a targeted way.</li>
    </ul>

    <h2 class="intro-h2">How to work with the module</h2>
    <div class="intro-grid g3">
      <div class="intro-card soft"><div class="intro-label">1 · Try it out</div><p>Read the case example, try out the task and check your understanding with the check question. Develop the same story of your own further from lab to lab.</p></div>
      <div class="intro-card soft"><div class="intro-label">2 · Look up</div><p>Use the glossary and templates when you want to clarify a term or work out a scene, a storyboard or a media plan.</p></div>
      <div class="intro-card soft"><div class="intro-label">3 · Check</div><p>Compare your drafts with the self-check notes. The <a href="#quiz">storytelling quiz</a> tests your knowledge with ${questions.length} questions. Your progress is saved in this browser.</p></div>
    </div>
    <div class="intro-note"><span class="intro-badge" aria-hidden="true">i</span><p><strong>Time required:</strong> allow about 3 hours for all eight labs. You can also work on the exercises individually.</p></div>

    <a href="#grundlagen" class="cta-button">Start with lesson 01
      <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>`,
  glossar: `<h1 class="page-title purple">Glossary</h1>${section('Terms to look up', `<dl>${sortedTerms.map(([term, definition, example]) => `<dt>${term}</dt><dd>${definition}${example ? `<span class="story-term-ex"><b>UX example:</b> ${example}</span>` : ''}</dd>`).join('')}</dl>`, true)}`,
  modelle: `<h1 class="page-title purple">Narrative Models Compared</h1>
    <p class="page-intro">After a short-notice room change, Nora is looking for her seminar room. Using the same case, the models show which questions you can ask when telling a story and when designing UX.</p>
    <div class="story-model-grid">${modelle.map((model) => section(model.title, `
      ${model.tag ? `<p class="story-model-tag">${model.tag}</p>` : ''}
      ${model.title === 'Golden Circle' ? goldenCircle : ''}
      <p><strong>${model.question}</strong></p>
      <p class="story-model-steps">${model.steps}</p>
      <p>${model.example}</p>
      <p>${model.limit}</p>
      <p class="story-note"><a href="${model.source[1]}">${model.source[0]}</a></p>`, true)).join('')}</div>
    ${section('Which model suits your draft?', '<p>For a chain of decisions, start with the Story Spine. If several media are to tell their own parts of the story, first sketch the shared storyworld and the contributions. Golden Circle and StoryBrand help to structure a pitch or a landing page. They come from marketing and do not replace a story with character and conflict.</p><a class="btn btn-primary" href="#baukasten">Go to the story builder</a>')}`,
  baukasten: `<h1 class="page-title purple">Story Builder</h1>
    <p class="page-intro">Draft a UX case study with the Story Spine. Describe how a design decision follows from a concrete problem and how the result can be recognised.</p>
    <details class="story-panel"><summary>Fictional example: Nora looks for the seminar room</summary>
      <dl class="story-section">${spineFields.map(({ label, example }) => `<dt><strong>${label}</strong></dt><dd>${example}</dd>`).join('')}</dl>
    </details>
    ${section('Starting from an example', `<p>Load a fictional template into the fields and adapt it to your project. The examples deliberately contain no success figures. In your case study, only enter results that you have observed or measured yourself.</p>
      <div class="btn-group" id="spine-examples">${spineExamples.map(({ id, label }) => `<button type="button" class="btn" data-example="${id}">Load example: ${label}</button>`).join('')}</div>
      <p class="story-note" id="spine-example-status" role="status"></p>`, true)}
    ${section('Your draft', `<div class="story-fields" id="spine-fields">
      <label>Project title <input type="text" data-draft="baukasten:titel"></label>
      ${spineFields.map(({ id, label, prompt }, index) => `<label>${index + 1}. ${label}<span class="story-note story-field-prompt">${prompt}</span>
        <textarea data-draft="baukasten:${id}" rows="3"></textarea></label>`).join('')}
      <button type="button" class="btn btn-primary" id="spine-export" disabled>Download Markdown</button>
      <p class="story-note" id="save-note" role="status">Your draft is saved in this browser.</p>
    </div>`, true)}
    ${section('Check the causal chain', '<p>Read the two consequences aloud with “therefore”. Check whether the design decision responds to the observed problem. In the result, mark what the test shows and what is still open.</p>')}`,
  werkzeuge: `<h1 class="page-title purple">Templates and Literature</h1>
    ${section('Working material', '<p>The printable worksheet leads from the logline through six shots to the media plan. You can also export saved drafts as text.</p><div class="btn-group"><a class="btn btn-download" href="storytelling-worksheet.html">Open worksheet</a><button class="btn" type="button" id="export">Download your drafts</button></div><p id="export-status" role="status"></p>', true)}
    ${section('Further reading', '<ul><li>Aristotle, <cite>Poetics</cite>. Plot, coherence and reversal.</li><li>E. M. Forster, <cite>Aspects of the Novel</cite>. Story and plot.</li><li>Scott McCloud, <cite>Understanding Comics</cite>. Image sequence and transitions.</li><li>Henry Jenkins, <a href="https://henryjenkins.org/blog/2007/03/transmedia_storytelling_101.html"><cite>Transmedia Storytelling 101</cite></a>. Independent contributions, entry points and participation.</li></ul>')}`,
  quiz: `<h1 class="page-title purple">Storytelling Quiz</h1><p class="page-intro">Choose one answer per question. You receive an explanation for each answer and can try again.</p>
    <form id="quiz-form">${questions.map(([prompt, options], i) => question([`${i + 1}. ${prompt}`, options], `q${i}`)).join('')}
      <button class="btn btn-primary">Evaluate quiz</button><p class="story-result" id="quiz-result" role="status" tabindex="-1"></p>
    </form>`
};

function setMenu(open, returnFocus = false) {
  document.body.classList.toggle('nav-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) sidebar.querySelector('[aria-current="page"]').focus();
  if (returnFocus) menu.focus();
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') === 'false');
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.body.classList.contains('nav-open')) setMenu(false, true);
});
document.addEventListener('click', (event) => {
  if (document.body.classList.contains('nav-open') && !sidebar.contains(event.target) && !menu.contains(event.target)) setMenu(false);
});
window.matchMedia('(min-width: 769px)').addEventListener('change', () => setMenu(false));

function wireLesson(lesson) {
  const { id } = lesson;
  content.querySelectorAll('[data-draft]').forEach((field) => {
    field.value = drafts[field.dataset.draft] || '';
    field.oninput = () => {
      drafts[field.dataset.draft] = field.value;
      save();
    };
  });
  $('#complete').checked = Boolean(done[id]);
  $('#complete').onchange = (event) => {
    const fields = [...content.querySelectorAll('[data-draft]')];
    if (event.target.checked && !fields.some((field) => field.value.trim())) {
      event.target.checked = false;
      $('#save-note').textContent = 'First enter your draft and check it against the notes.';
      fields[0].focus();
      return;
    }
    done[id] = event.target.checked;
    $('#save-note').textContent = 'Drafts and progress are saved in this browser.';
    save();
    sidebar.querySelector('[aria-current="page"]').classList.toggle('story-done', done[id]);
  };
  const form = $('#mini-check');
  if (answers[id] !== undefined) form.elements.probe.value = answers[id];
  form.onsubmit = (event) => {
    event.preventDefault();
    const value = Number(form.elements.probe.value);
    const correct = value === lesson.check[2];
    answers[id] = value;
    $('#mini-result').textContent = `${correct ? 'Correct.' : 'Not quite right yet.'} ${lesson.check[3]}`;
    save();
  };
  if (id === 'struktur') wireOrder({ list: $('#beat-order'), check: $('#order-check'), result: $('#order-result'), items: beats, order: [3, 1, 5, 0, 4, 2],
    success: 'Correct. Each step prepares the next decision.', hint: (pos) => `Check from position ${pos} onwards: what has to happen before the next scene becomes plausible?` });
  if (id === 'grundlagen') wireOrder({ list: $('#spine-order'), check: $('#spine-check'), result: $('#spine-result'), items: spineSort.items, order: [...spineSort.start], success: spineSort.success, hint: spineSort.hint, label: 'Sentence' });
  if (id === 'figur') { wireMatch('hero'); wireMatch('arch'); wireMatch('needs'); wireConflict(); }
  if (id === 'transmedia') wireMatch('jenkins');
  if (id === 'perspektive') wireShowTell();
  if (id === 'bild') wireStoryboard();
  if (id === 'spannung') wireCurve();
  if (id === 'transmedia') wireMedia();
}

function wireOrder({ list, check, result, items, order, success, hint, label = 'Scene' }) {
  function render(focusIndex, delta) {
    list.innerHTML = order.map((item, i) => `<li><span>${items[item]}</span>
      <span class="story-order-btns"><button type="button" class="btn" data-index="${i}" data-step="-1" aria-label="Move ${label.toLowerCase()} ${i + 1} up" ${i === 0 ? 'disabled' : ''}>↑</button>
      <button type="button" class="btn" data-index="${i}" data-step="1" aria-label="Move ${label.toLowerCase()} ${i + 1} down" ${i === order.length - 1 ? 'disabled' : ''}>↓</button></span></li>`).join('');
    if (focusIndex !== undefined) {
      const target = list.querySelector(`[data-index="${focusIndex}"][data-step="${delta}"]:enabled`);
      (target || list.querySelector(`[data-index="${focusIndex}"]:enabled`))?.focus();
    }
  }
  list.onclick = (event) => {
    const button = event.target.closest('[data-step]');
    if (!button) return;
    const index = Number(button.dataset.index);
    const delta = Number(button.dataset.step);
    const next = index + delta;
    [order[index], order[next]] = [order[next], order[index]];
    result.textContent = `${label} moved to position ${next + 1}.`;
    render(next, delta);
  };
  check.onclick = () => {
    const mismatch = order.findIndex((item, i) => item !== i);
    result.textContent = mismatch < 0 ? success : hint(mismatch + 1);
  };
  render();
}

/* Matching exercises: each row chooses from the same list (correct = same index) */
const matchSets = {
  hero: { title: 'The hero’s journey in UX', intro: 'Assign the matching situation from the introduction of a planning tool to each station of the hero’s journey.',
    rows: heroJourney.stations.map(([station]) => ({ label: station })), options: heroJourney.stations.map(([, ux]) => ux), done: heroJourney.feedback },
  arch: { title: 'Archetypes in the “KlimaMobil” case', intro: archetypes.intro,
    rows: archetypes.roles.map(([role, , why]) => ({ label: role, hint: why })), options: archetypes.roles.map(([, cast]) => cast),
    done: 'Correctly assigned. The user is the heroine, the product the mentor. Antagonists and hurdles are circumstances here, not people.' },
  needs: { title: 'Four basic needs: the same feature, four stories', intro: needsMatch.intro,
    rows: needsMatch.sentences.map((sentence, i) => ({ label: sentence, hint: `Which question does the sentence answer? For example: “${needs[i].question}”` })),
    options: needs.map(({ name }) => name), done: needsMatch.done },
  jenkins: { title: 'Recognising the principles in UX', intro: 'Which principle shows itself in which example? Assign an example from UX design to each principle.',
    rows: jenkins.map(([name, desc]) => ({ label: name, hint: desc })), options: jenkins.map(([, , ux]) => ux),
    done: 'Correctly assigned. The principles describe areas of tension. A project does not have to serve all seven.' }
};
function matchHtml(key) {
  const { title, intro, rows, options } = matchSets[key];
  const n = options.length;
  const perm = options.map((_, i) => (i * 3 + 2) % n);
  return `<div class="story-panel story-extra"><h3>${title}</h3><p>${intro}</p>
    <div class="story-match">${rows.map(({ label }, i) => `<div class="story-match-row">
      <label for="${key}-${i}">${label}</label>
      <select id="${key}-${i}"><option value="">Please choose …</option>${perm.map((j) => `<option value="${j}">${options[j]}</option>`).join('')}</select>
      <p class="story-match-note" id="${key}-${i}-note"></p></div>`).join('')}</div>
    <button type="button" class="btn" id="${key}-check">Check assignment</button>
    <p class="story-result" id="${key}-sum" role="status"></p></div>`;
}
function wireMatch(key) {
  const { rows, done: doneText } = matchSets[key];
  $(`#${key}-check`).onclick = () => {
    let right = 0, open = 0;
    rows.forEach(({ hint }, i) => {
      const value = $(`#${key}-${i}`).value;
      const note = $(`#${key}-${i}-note`);
      note.className = 'story-match-note';
      if (value === '') { open++; note.textContent = ''; return; }
      const ok = Number(value) === i;
      right += Number(ok);
      note.classList.add(ok ? 'is-ok' : 'is-off');
      note.textContent = ok ? 'Fits.' : `Not yet.${hint ? ' Hint: ' + hint : ''}`;
    });
    $(`#${key}-sum`).textContent = right === rows.length ? doneText
      : `${right} of ${rows.length} correctly assigned.${open ? ` ${open} still open.` : ''} Check the marked rows.`;
  };
}

function conflictText(levels) {
  const active = levels.filter((v) => v > 0).length;
  const strong = levels.filter((v) => v === 3).length;
  const parts = [];
  if (levels[0]) parts.push('The character struggles with themselves, for instance with doubts or fear of making mistakes.');
  if (levels[1]) parts.push('Other people stand in the way or contradict each other.');
  if (levels[2]) parts.push('Structures limit the options, for instance requirements, legacy systems or deadlines.');
  let summary;
  if (!active) summary = 'Without resistance the character does not have to decide anything. The result is a report, not a story.';
  else if (active === 1) summary = 'One level carries the conflict. For a short scene this may be enough. A longer story often gains from a second level that forces a decision.';
  else if (strong >= 2) summary = 'Several levels are strongly pronounced. This creates pressure but can seem overloaded. Check whether the audience still recognises what the core is about.';
  else summary = 'Several levels interlock. Check whether they reinforce each other: does the deadline, for example, increase the pressure in the team?';
  return `${parts.join(' ')} ${summary}`.trim();
}
function wireConflict() {
  const inputs = conflictLevels.map(([key]) => $(`#cf-${key}`));
  const draw = () => {
    inputs.forEach((input) => { $(`#${input.id}-o`).textContent = conflictSteps[input.value]; });
    $('#cf-text').textContent = conflictText(inputs.map((input) => Number(input.value)));
  };
  inputs.forEach((input) => { input.oninput = draw; });
  draw();
}

function wireShowTell() {
  const form = $('#st-form');
  form.onsubmit = (event) => {
    event.preventDefault();
    let right = 0;
    showTell.forEach(([, , correct, feedback], i) => {
      const value = form.elements[`st${i}`].value;
      const ok = Number(value) === correct;
      right += Number(ok);
      form.querySelector(`[data-feedback-for="st${i}"]`).textContent = `${ok ? 'Correct.' : 'Not quite right yet.'} ${feedback}`;
    });
    $('#st-result').textContent = `${right} of ${showTell.length} claims translated into a scene.`;
  };
}

function wireStoryboard() {
  $('#sb-check').onclick = () => {
    let right = 0;
    storyboard.forEach(({ answer, why }, i) => {
      const chosen = content.querySelector(`input[name="sb${i}"]:checked`)?.value;
      const note = $(`#sb${i}-note`);
      const figure = $(`#sb${i}-img`);
      if (!chosen) { note.textContent = 'Choose a shot size.'; return; }
      const ok = chosen === answer;
      right += Number(ok);
      const [, name] = shotSizes.find(([key]) => key === chosen);
      const [, correctName] = shotSizes.find(([key]) => key === answer);
      note.textContent = ok ? `Fits. ${why}` : `The ${name.toLowerCase()} ${shotSizes.find(([key]) => key === chosen)[2]}. For this task the ${correctName.toLowerCase()} fits better. ${why}`;
      figure.hidden = false;
    });
    $('#sb-result').textContent = `${right} of ${storyboard.length} shots fit the narrative task. You can now see an example image under each panel.`;
  };
}

const curveStations = [
  ['Initial situation', 'Mira prepares the model for the presentation.'],
  ['Trigger', 'The rain softens the piers.'],
  ['Rising action', 'The gluing attempt fails; the joint tears during the load test.'],
  ['Climax', 'Mira decides to ask her team for help.'],
  ['Falling action', 'The team repairs the model together under time pressure.'],
  ['Resolution', 'The team presents the joint repair.']
];
const curvePresets = {
  flach: ['Flat curve', [4, 4, 5, 5, 5, 4]],
  frueh: ['Climax too early', [2, 9, 7, 6, 4, 3]],
  klassisch: ['Classic arc', [2, 4, 6, 9, 5, 3]]
};
const curveX = (i) => 60 + i * 100;
const curveY = (v) => 260 - v * 23;
function curvePath(values) {
  const pts = values.map((v, i) => [curveX(i), curveY(v)]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1.map(Math.round)},${c2.map(Math.round)},${p2}`;
  }
  return d;
}
function curveFeedback(v) {
  const [start, trigger, rising, climax, falling, end] = v;
  const max = Math.max(...v);
  const first = v.indexOf(max);
  const notes = [];
  if (max - Math.min(...v) <= 2) notes.push('The curve remains almost flat. Where is something at stake for Mira? A setback or a tight deadline can show that the outcome is open.');
  else {
    if (start >= trigger) notes.push('The initial situation is already as tense as the trigger. A calmer everyday life at the beginning makes the disruption visible in the first place.');
    if (first < 3 && max > climax) notes.push(`The highest point lies at “${curveStations[first][0]}”, before Mira’s decision. What is supposed to become even more important afterwards? If the decision carries less weight than what happened before, the ending seems weaker.`);
    if (rising < trigger) notes.push('After the trigger the suspense drops. A failed attempt should aggravate the situation, otherwise the middle seems like a pause.');
    if (falling > climax) notes.push('After the decision the suspense continues to rise. Then the falling action is actually a new climax. Check which scene contains the central decision.');
    if (end > climax) notes.push('The ending lies higher than the climax. This creates an open ending or a cliffhanger. Is that intended?');
    else if (end >= falling && falling < climax) notes.push('The resolution is tenser than the falling action. The audience hardly gets time to process the consequences of the decision.');
  }
  if (!notes.length) notes.push('The suspense rises until Mira’s decision and falls afterwards. The audience experiences the climax where the most important choice is made. Check in a test with an audience whether the expectation actually arises.');
  return notes;
}
function wireCurve() {
  const inputs = curveStations.map((_, i) => $(`#curve-${i}`));
  let reference = null;
  const values = () => inputs.map((input) => Number(input.value));
  const dots = (v) => v.map((value, i) => `<circle cx="${curveX(i)}" cy="${curveY(value)}" r="7"${i === 3 ? ' class="is-climax"' : ''}/>`).join('');
  function draw() {
    const v = values();
    inputs.forEach((input, i) => {
      $(`#curve-${i}-v`).textContent = `${v[i]}/10`;
      input.setAttribute('aria-valuetext', `${curveStations[i][0]}: ${v[i]} of 10`);
    });
    $('#curve-line').setAttribute('d', curvePath(v));
    $('#curve-dots').innerHTML = dots(v);
    $('#curve-feedback').innerHTML = curveFeedback(v).map((note) => `<p>${note}</p>`).join('');
    const preset = Object.entries(curvePresets).find(([, [, p]]) => p.every((x, i) => x === v[i]))?.[0];
    $('#curve-presets').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === preset)));
  }
  inputs.forEach((input) => { input.addEventListener('input', () => { draw(); setTimeout(draw, 0); }); });
  $('#curve-presets').onclick = (event) => {
    const button = event.target.closest('[data-preset]');
    if (!button) return;
    curvePresets[button.dataset.preset][1].forEach((value, i) => { inputs[i].value = value; });
    draw();
  };
  $('#curve-keep').onclick = () => {
    reference = values();
    const ref = $('#curve-ref');
    ref.setAttribute('d', curvePath(reference));
    ref.removeAttribute('hidden');
    $('#curve-keep').textContent = 'Replace curve A';
    $('#curve-clear').hidden = false;
    $('#curve-legend').hidden = false;
  };
  $('#curve-clear').onclick = () => {
    reference = null;
    $('#curve-ref').setAttribute('hidden', '');
    $('#curve-keep').textContent = 'Remember curve A';
    $('#curve-clear').hidden = true;
    $('#curve-legend').hidden = true;
    $('#curve-keep').focus();
  };
  draw();
}

function wireMedia() {
  const previews = {
    film: 'Short film · Mira shows the repaired design. A photo of the first sketch in the end credits optionally leads to the web lab.',
    audio: 'Audio note · Samir tells why he left the workshop. A short introduction names team, model and deadline. A link leads to the later decision in the film.',
    web: 'Web lab · The audience tries out three load distributions and discovers which sketch inspired the repair. The context is given at the entry point. A link leads to Samir’s note.'
  };
  const options = $('#media-options');
  function select(medium) {
    $('#media-preview').textContent = previews[medium];
    options.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.medium === medium));
    });
  }
  options.onclick = (event) => {
    const button = event.target.closest('[data-medium]');
    if (button) select(button.dataset.medium);
  };
  select('film');
}

function wireQuiz() {
  $('#quiz-form').onsubmit = (event) => {
    event.preventDefault();
    const values = new FormData(event.target);
    let score = 0;
    questions.forEach(([, , correct, feedback], index) => {
      const key = `q${index}`;
      const right = Number(values.get(key)) === correct;
      score += Number(right);
      $(`[data-feedback-for="${key}"]`).textContent = `${right ? 'Correct.' : 'Not quite right yet.'} ${feedback}`;
    });
    const result = $('#quiz-result');
    result.textContent = `${score} of ${questions.length} answers correct.`;
    result.focus();
  };
}

function exportDrafts() {
  const sections = lessons.flatMap(({ id, title }) => {
    const entries = Object.entries(drafts).filter(([key, value]) => (key === id || key.startsWith(id + ':')) && value.trim());
    if (!entries.length) return [];
    return [title + '\n' + entries.sort(([a], [b]) => a.localeCompare(b)).map(([key, value]) => {
      const [, first, second] = key.split(':');
      if (id === 'bild' && first !== undefined) return `${frames[first]}\n${value}`;
      if (id === 'transmedia') return `Contribution ${Number(first) + 1} · ${mediaFields[second]}\n${value}`;
      return value;
    }).join('\n\n')];
  });
  if (!sections.length) {
    $('#export-status').textContent = 'There are no drafts yet.';
    return;
  }
  downloadText(sections.join('\n\n'), 'my-storytelling-draft.txt');
}

function downloadText(text, filename) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function wireSpine() {
  const fields = [...document.querySelectorAll('#spine-fields [data-draft]')];
  const button = $('#spine-export');
  const refresh = () => {
    button.disabled = !fields.some((field) => field.value.trim());
  };
  for (const field of fields) {
    field.value = drafts[field.dataset.draft] || '';
    field.addEventListener('input', () => {
      drafts[field.dataset.draft] = field.value;
      save();
      refresh();
    });
  }
  refresh();
  $('#spine-examples').onclick = (event) => {
    const trigger = event.target.closest('[data-example]');
    if (!trigger) return;
    const example = spineExamples.find(({ id }) => id === trigger.dataset.example);
    if (fields.some((field) => field.value.trim()) && !window.confirm('Your current draft will be replaced by the example. Continue?')) return;
    for (const field of fields) {
      const key = field.dataset.draft.split(':')[1];
      field.value = example.values[key] || '';
      drafts[field.dataset.draft] = field.value;
    }
    save();
    refresh();
    $('#spine-example-status').textContent = `Example loaded: ${example.label}. Replace the fictional details with your own project.`;
  };
  button.onclick = () => {
    const title = drafts['baukasten:titel']?.trim().replace(/\s+/g, ' ') || 'My UX case study';
    const sections = spineFields.map(({ id, label }) => {
      const value = drafts[`baukasten:${id}`]?.trim();
      return value ? `## ${label}\n\n${value}` : '';
    }).filter(Boolean);
    downloadText([`# ${title}`, ...sections].join('\n\n') + '\n', 'my-ux-case-study.md');
  };
}

function wireLisa() {
  const out = $('#lisa-out');
  const show = (mode) => {
    out.innerHTML = mode === 'story' ? `<p class="story-lisa-story">${lisa.story}</p>` : `<ul>${lisa.features.map((f) => `<li>${f}</li>`).join('')}</ul>`;
    $('#lisa-toggle').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lisa === mode)));
  };
  $('#lisa-toggle').onclick = (event) => { const b = event.target.closest('[data-lisa]'); if (b) show(b.dataset.lisa); };
  show('features');
}

function route(focus = false) {
  const hash = location.hash.slice(1);
  if (hash === 'main' && content.firstElementChild) return;
  const legacy = /^ue-([1-6])$/.exec(hash);
  const id = legacy ? legacyIds[Number(legacy[1]) - 1] : hash;
  const page = pages.find((entry) => entry.id === id) || pages[0];
  const index = lessons.indexOf(page);
  const prev = pages[pages.indexOf(page) - 1];
  const next = pages[pages.indexOf(page) + 1];
  const pager = (item, direction) => item
    ? `<a class="pager-${direction}" href="#${item.id}"><small>${direction === 'prev' ? '← Back' : 'Next →'}</small><b>${item.title}</b></a>`
    : '<span></span>';

  content.innerHTML = page.id === 'home' ? overview() : `<article class="content-card">
    <div class="content-head"><a class="sidebar-header" href="#home"><span class="sidebar-logo">ST</span><span class="sidebar-brand">
      <span class="sidebar-brand-name">Storytelling</span><span class="sidebar-brand-subtitle">12 · Learning module</span>
    </span></a></div>
    ${index < 0 ? references[page.id] : lessonContent(page, index)}
    <nav class="pager" aria-label="Browse lessons">${pager(prev, 'prev')}${pager(next, 'next')}</nav></article>`;

  sidebar.querySelectorAll('.nav-item').forEach((link) => {
    const linkId = link.hash.slice(1);
    const active = linkId === page.id;
    link.classList.toggle('active', active);
    link.classList.toggle('story-done', Boolean(done[linkId]));
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = page.id === 'home' ? 'Storytelling · Learning Module 12' : `${page.title} · Storytelling`;
  setMenu(false);
  if (index >= 0) wireLesson(page);
  if (page.id === 'quiz') wireQuiz();
  if (page.id === 'werkzeuge') $('#export').onclick = exportDrafts;
  if (page.id === 'baukasten') wireSpine();
  if (page.id === 'einleitung') wireLisa();
  if (focus) {
    const heading = content.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
window.addEventListener('hashchange', () => route(true));
sidebar.addEventListener('click', (event) => {
  if (event.target.closest('[aria-current="page"]') && document.body.classList.contains('nav-open')) {
    event.preventDefault();
    setMenu(false);
    content.querySelector('h1').setAttribute('tabindex', '-1');
    content.querySelector('h1').focus();
  }
});
route();
