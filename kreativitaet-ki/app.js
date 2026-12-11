import { pdfLink, heroActions, heroCounts, overviewPanels, relatedModules, labProgress } from './ueberblick.js?v=2';
import { chatExample, wireChatExample } from './chat-beispiele.js?v=2';
import { builder, journal, wireReflection } from './reflexion.js';
import { assessment, wireAssessment } from './auswertung.js?v=2';
import { graphic, wireGraphic } from './grafiken.js?v=12';
import { depth } from './vertiefung.js?v=6';
import { terms } from './glossar.js?v=4';
import { chapters } from './kapitel.js?v=3';
import { studies } from './wissen.js?v=20261211a';
import { choiceLab, writeLab, quizView } from './labore.js?v=2';
import { choiceLabs, writeLabs, ideaStats, quiz, quizTopics } from './labdaten.js?v=20261211a';

const labs = [
  ['matrix', 'Kreativitätsmatrix'], ['ideen', 'Divergieren und verdichten'],
  ['typen', 'Kreativitätsformen erkennen'], ['konvention', 'Konventionen brechen'], ['raum', 'Lösungsräume vergleichen'],
  ['experiment', 'Experiment zur Design Fixation'], ['claim', 'Research Claim Checker'],
  ['vergleich', 'Entwurfsqualität vergleichen'], ['abschluss', 'Abschlussexperiment']
];
const tools = [['studien', 'Studienbibliothek und Research Dashboard'], ['strategie', 'Creative Strategy Builder'],
  ['tagebuch', 'Kreativitätstagebuch'], ['zukunft', 'Future Designer Canvas'], ['methoden', 'Methodenkoffer'], ['glossar', 'Glossar'],
  ['quiz', 'Wissenstest'], ['druck', 'Zusammenfassung']];
const groups = [['Kapitel', chapters], ['Kreativitätslabore', labs], ['Wissen und Werkzeuge', tools]];
const main = document.querySelector('#kk-content');
const nav = document.querySelector('#kk-nav');
const menu = document.querySelector('.menu-btn');
const key = 'kreativitaet-ki:v1';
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
nav.innerHTML = '<a class="nav-item" href="#home">Übersicht</a>' + groups.map(([title, items]) =>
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
  matrix: `${chatExample('matrix')}${field('matrix-idee', 'Eigene Idee und Begründung der Bewertung')}`,
  ideen: `<p>Für die Lernstrecke gilt in beiden Runden dieselbe Campus-Aufgabe und dieselbe Dauer von acht Minuten. Notieren Sie eine Idee pro Zeile und gruppieren Sie nach Lösungsprinzip. Vergleichen Sie beide Anzahlen und wählen Sie je einen Ansatz aus.</p>
    ${field('divergent', 'Runde ohne KI: Ideen und Kategorien')}${field('divergent-ai', 'Runde mit KI: Ideen und Kategorien')}
    ${field('konvergent', 'Ausgewählte Ansätze und Begründung')}${button('Vergleich exportieren', 'export')}`,
  typen: '<div id="kk-lab"></div>',
  raum: '<div id="kk-lab"></div>',
  konvention: `<p>Margaret Boden nennt die Regeln eines Feldes Begriffsräume. In diesem Labor machen Sie einen solchen Raum sichtbar und verändern ihn gezielt. Die Aufgabe: ein Hinweis auf einen kurzfristigen Raumwechsel am Campus.</p>
    <ol><li><b>Kartieren.</b> Sammeln Sie fünf Regeln, die für solche Hinweise fast immer gelten, zum Beispiel „Der Hinweis hängt an der Tür des alten Raums“ oder „Er besteht aus Text“.</li>
    <li><b>Brechen.</b> Wählen Sie eine Regel und heben Sie sie bewusst auf. Skizzieren Sie, wie ein Entwurf ohne diese Regel aussieht.</li>
    <li><b>Bewerten.</b> Prüfen Sie den Entwurf mit Bodens drei Merkmalen: Was ist neu, was überrascht, und wofür ist er wertvoll? Notieren Sie auch, was durch den Bruch verloren geht.</li></ol>
    ${field('konv-regeln', 'Fünf Regeln der Gattung, eine pro Zeile')}${field('konv-bruch', 'Die gebrochene Regel und Ihr Entwurf')}${field('konv-wert', 'Bewertung: neu, überraschend, wertvoll und was verloren geht')}
    <p class="kk-note">Variante mit KI: Lassen Sie sich zuerst zehn typische Hinweise generieren. Ihre Gemeinsamkeiten zeigen den Begriffsraum, den das Modell gelernt hat. Brechen Sie dann eine dieser Regeln selbst.</p>${button('Notizen exportieren', 'export')}`,
  experiment: `<p>Zwei vergleichbare Aufgaben, je fünf Minuten. Bearbeiten Sie zuerst eine Aufgabe ohne Vorlage und sehen Sie die Vorlage erst für die zweite an. In Gruppen lässt sich die Reihenfolge wechseln.</p>
    ${field('ohne', 'A · Wege zur Bibliothek finden. Eine Idee pro Zeile.')}
    <details><summary>Vorlage für B ansehen</summary><p>Eine Karte zeigt den kürzesten Weg zur Mensa und markiert die nächsten Abzweigungen.</p></details>
    ${field('mit', 'B · Wege zur Mensa finden. Eine Idee pro Zeile.')}
    ${button('Ideen zählen', 'zaehlen')}${feedback}
    ${field('vergleich-ab', 'Kategorien, Originalität und Nähe zur Vorlage vergleichen')}`,
  claim: '<div id="kk-lab"></div>',
  vergleich: `<div id="kk-lab"></div>${field('qualitaet', 'Ihre Entscheidung: Welcher Entwurf wird weiterentwickelt, und was testen Sie als Nächstes?')}`,
  abschluss: `<p>Wählen Sie für die Einzelarbeit zwei der unten beschriebenen Bedingungen. Im Kurs können Sie alle vier auf Gruppen verteilen.</p>
    ${field('plan', 'Aufgabe und Messkriterien')}${field('ergebnisse', 'Befunde aus den gewählten Bedingungen')}${field('transfer', 'Grenzen und nächste Entscheidung')}${assessment()}`,
  strategie: `${builder()}<p>Wählen Sie für jede Phase eine Methode und planen Sie einen eigenen Prüfpunkt.</p>
    ${field('workflow', 'Methodenfolge, etwa eigene Skizzen → Analogien → Gegenentwurf → Nutzungstest')}
    ${field('ziel', 'Gestaltungsziel')}${field('rolle', 'Rolle der KI und Ihre Entscheidungshoheit')}${field('pruefung', 'Kriterien und Plan zur Überprüfung')}${button('Strategie exportieren', 'export')}`,
  zukunft: `<p>Entwerfen Sie Ihre künftige Rolle in einem Gestaltungsteam. Konkretisieren Sie, welche Entscheidungen Sie verantworten und welche Fähigkeiten Sie trainieren.</p>
    ${field('canvas-rolle', 'Meine Rolle und Verantwortung')}${field('canvas-faehigkeiten', 'Fähigkeiten, die ich gezielt weiterentwickle')}
    ${field('canvas-experiment', 'Ein nächster Versuch und ein beobachtbares Erfolgskriterium')}${button('Canvas exportieren', 'export')}`,
  tagebuch: `${journal()}<details><summary>Freie Notiz</summary>${field('journal', 'Datum, Aufgabe, eigener Beitrag, KI-Beitrag und Rückblick')}</details>`
};

const filters = [['method', 'Methode'], ['effect', 'Ergebnisrichtung'], ['relevance', 'UX-Relevanz']];
const research = () => `<div class="kk-filters">${filters.map(([id, label]) =>
  `<label>${label} <select data-filter="${id}"><option value="">Alle</option>${[...new Set(studies.map(s => s[id]))].map(v => `<option>${v}</option>`).join('')}</select></label>`).join('')}</div>
  <p id="study-count" aria-live="polite"></p><div id="study-chart"></div><div id="study-list"></div>`;
const studyFields = [['question', 'Forschungsfrage'], ['background', 'Hintergrund'], ['method', 'Methode'],
  ['sample', 'Stichprobe'], ['experience', 'Erfahrung'], ['tool', 'KI-System'], ['task', 'Aufgabe'],
  ['dimension', 'Messung'], ['result', 'Ergebnis'], ['limit', 'Grenzen'], ['transfer', 'Übertragung auf UX']];
const quizBody = () => '<div id="kk-quiz" class="kk-quiz"></div>';
const summary = () => `<p>Ergebnisqualität, Lernprozess und kollektive Vielfalt brauchen jeweils eigene Kriterien.</p>
  ${chapters.map(([, title, lead]) => `<h2>${title}</h2><p>${lead}</p>`).join('')}${pdfLink()} ${button('Drucken', 'print')}`;
const methods = `<p><a class="btn" href="#strategie">Creative Strategy Builder öffnen</a></p><ol><li><b>Perspektivwechsel.</b> Formulieren Sie die Aufgabe aus Sicht einer Person mit Zeitdruck und einer Person ohne Ortskenntnis.</li>
  <li><b>Analogietransfer.</b> Übertragen Sie ein Prinzip aus einer anderen Domäne, etwa die Linienführung eines Verkehrsnetzes.</li>
  <li><b>Gegenentwurf.</b> Entwickeln Sie eine Variante, die bewusst auf das zentrale Element des ersten Entwurfs verzichtet.</li>
  <li><b>Entwurfsvergleich.</b> Prüfen Sie zwei Ansätze mit derselben realistischen Aufgabe und vorab festgelegten Kriterien.</li></ol>`;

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
    result.textContent = `A: ${count('ohne')} Ideen. B: ${count('mit')} Ideen. Reihenfolge, Übungseffekte und Aufgabenunterschiede können das Ergebnis beeinflussen.`;
  };
  if (id === 'studien') {
    const fields = [...main.querySelectorAll('[data-filter]')];
    const update = () => {
      const matches = studies.filter(s => fields.every(f => !f.value || String(s[f.dataset.filter]) === f.value));
      main.querySelector('#study-count').textContent = `${matches.length} von ${studies.length} Studien`;
      main.querySelector('#study-chart').innerHTML = `<h2>Ergebnisrichtung der angezeigten Studien</h2>
        <p>Die Balken zählen Studien. Die Messgrößen unterscheiden sich je nach Untersuchung.</p>
        <div class="kk-assessment-scores">${['Positiv', 'Gemischt', 'Negativ'].map(effect => {
          const count = matches.filter(s => s.effect === effect).length;
          return `<span>${effect} · ${count}</span><meter min="0" max="${studies.length}" value="${count}" aria-label="${effect}"></meter>`;
        }).join('')}</div>`;
      main.querySelector('#study-list').innerHTML = matches.map(s =>
        `<details><summary>${s.title} · ${s.year}</summary><p>${s.authors} · ${s.venue}</p>
          <dl>${studyFields.map(([key, title]) => `<dt><strong>${title}</strong></dt><dd>${s[key]}</dd>`).join('')}</dl>
          <p><a href="${s.url}">Originalpublikation</a></p></details>`).join('');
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
      <img src="img/${slug}.webp" alt="" width="768" height="480" loading="lazy" decoding="async">
      <span class="ki-badge">KI-generiert</span>
      ${state[`done-${slug}`] ? '<span class="tag-done">Gelesen</span>' : ''}
      <span class="chip-num" aria-hidden="true">${number}</span>
    </div>` : ''}
    <div class="tile-body"><h3>${title}</h3>
      ${chapter ? `<p>${depth[slug].goal}</p>` : ''}
      <span class="go">${chapter ? 'Kapitel lesen' : 'Öffnen'}</span>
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
      <p class="hero-eyebrow">Lernmodul 02 · Grundlagen der Mediengestaltung</p><h1>Kreativität &amp; KI</h1>
      <p class="hero-lead">Zwischen Inspiration, Ko-Kreation und kreativer Eigenständigkeit</p>
      ${heroActions()}
      ${heroCounts(chapters.length, labs.length, quiz.length)}</div>
      <figure class="hero-media">
        <img src="img/hero.webp" alt="Drei Studierende vergleichen am Arbeitstisch Entwürfe für die Orientierung am Campus." width="1152" height="720" fetchpriority="high">
        <figcaption class="ki-badge">KI-generiert</figcaption>
      </figure></section>
      ${overviewPanels(chapters.length, labs.length, completed, labsDone,
        ['kreativitaet','denken','modelle','fixierung','forschung','kokreation','transfer'].map(id => depth[id].goal))}
      <section class="story-section story-panel kk-overview-panel kk-scope"><h2>Abgrenzung zu Modul 01</h2><p>Kreativitätsbegriff, Prozessmodelle, divergentes und konvergentes Denken sowie einzelne Kreativitätsmethoden behandelt <a href="../kreativmethoden/">Modul 01 · Kreativitäts- und Designmethoden</a>. Dieses Modul baut darauf auf und fragt: Was verändert KI an kreativer Arbeit? Wann erweitert sie den Lösungsraum, wann verengt sie ihn, wie belastbar sind die Forschungsbefunde, und wie bleiben Sie gestalterisch eigenständig?</p></section>
      ${groups.map(([title, items]) => `<div class="home-section-label"><h2>${title}</h2>
        ${items === chapters ? '<span>Lesen und ausprobieren</span>' : ''}</div>
        <ul class="tiles">${items.map(overviewTile).join('')}</ul>`).join('')}</div>`;
  } else {
    const [, title, lead, task, lab] = entry;
    const bodies = { studien: research, quiz: quizBody, druck: summary, methoden: () => methods, glossar: glossary };
    let body = bodies[id]?.() || labBody[id] || '';
    if (lead) {
      const { goal, sections, check, sources = [] } = depth[id];
      const base = { kreativitaet: ['../kreativmethoden/#kreativitaet', 'Kreativität verstehen'], denken: ['../kreativmethoden/#prozess', 'Prozessmodelle'] }[id];
      body = `<p class="page-intro">${lead}</p>${base ? `<p class="kk-note">Die Grundlagen stehen in <a href="${base[0]}">Modul 01 · ${base[1]}</a>. Dieses Kapitel fasst sie nur kurz zusammen und richtet den Blick auf die Rolle von KI.</p>` : ''}<p><strong>Lernziel</strong> · ${goal}</p>
        ${sections.map(([heading, ...paragraphs]) => `<section><h2>${heading}</h2>${paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}</section>`).join('')}
        ${chatExample(id) || graphic(id)}${id === 'forschung' ? '<p><a href="#studien">Befunde im Research Dashboard vergleichen</a></p>' : ''}
        ${id === 'transfer' ? '<p><a href="#zukunft">Future Designer Canvas bearbeiten</a></p><p>Das Abschlussexperiment überträgt dieses Vorgehen auf konzentriertes Lernen.</p>' : ''}<h2>Transfer in die Praxis</h2><p>${task}</p>
        <h2>Selbstcheck</h2><details><summary>${check[0]}</summary><p>${check[1]}</p></details>
        ${sources.length ? `<h2>Quellen</h2><ul>${sources.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul>` : ''}
        ${(() => { const L = entries.find(([slug]) => slug === lab); return L ? `<p class="kk-lablink"><a class="btn btn-primary" href="#${L[0]}">Zum Labor: ${L[1]} <span aria-hidden="true">→</span></a></p>` : ''; })()}
        <p class="kk-done"><label><input type="checkbox" id="done" ${state[`done-${id}`] ? 'checked' : ''}> Kapitel gelesen</label></p>
`;
    }
    if (labs.some(([slug]) => slug === id)) body += labProgress(state[`done-${id}`]);
    // Blättern wie in den anderen Lern-Apps: Reihenfolge der Seitennavigation (Kapitel, Labore, Werkzeuge)
    const pos = entries.indexOf(entry);
    const prev = pos > 0 ? entries[pos - 1] : ['home', 'Übersicht'];
    const after = entries[pos + 1];
    const pagerLink = (item, dir) => item ? `<a class="pager-${dir}" href="#${item[0]}"><small>${dir === 'prev' ? '← Zurück' : 'Weiter →'}</small><b>${item[1]}</b></a>` : '<span></span>';
    const ci = chapters.indexOf(entry), li = labs.indexOf(entry);
    const badge = ci >= 0 ? `<div class="lektion-badge"><span class="lektion-number">${String(ci + 1).padStart(2, '0')}</span><span class="lektion-label">Kapitel</span></div>`
      : li >= 0 ? `<div class="lektion-badge"><span class="lektion-number">L${li + 1}</span><span class="lektion-label">Labor</span></div>` : '';
    const head = `<div class="content-head"><a class="sidebar-header" href="#home"><span class="sidebar-logo">KK</span><span class="sidebar-brand"><span class="sidebar-brand-name">Kreativität &amp; KI</span><span class="sidebar-brand-subtitle">02 · Lernmodul · Grundlagen</span></span></a></div>`;
    main.innerHTML = `<article class="content-card">${head}${badge}<h1 class="page-title purple">${title}</h1>${body}${relatedModules(id)}<nav class="pager" aria-label="Seiten blättern">${pagerLink(prev, 'prev')}${pagerLink(after, 'next')}</nav></article>`;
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
  const sorted = [...terms].sort(([a], [b]) => a.localeCompare(b, 'de'));
  return `<dl>${sorted.map(([name, definition]) => `<dt><strong>${name}</strong></dt><dd>${definition}</dd>`).join('')}</dl>`;
}

window.addEventListener('hashchange', () => {
  route();
  document.querySelector('#main').focus({ preventScroll: true });
});
route();
