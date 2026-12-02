const en = document.documentElement.lang === 'en';
const copy = en ? {
  toolkit: 'Open the toolkit', start: 'Start the module', pdf: 'Download PDF summary',
  progress: 'Your progress', chapters: 'chapters', labs: 'labs', questions: 'quiz questions',
  objectives: 'Learning objectives', after: 'After completing this module, you will be able to:',
  how: 'How to use this module', steps: [
    ['Read', 'Use the chapter examples to compare AI roles, design fixation and idea diversity.'],
    ['Practise', 'Work through the labs and record your decisions in the reflection journal.'],
    ['Check', 'Try the quiz. Your chapter and lab progress stays in this browser.']
  ],
  path: 'Learning path across three modules', lead: 'Use the same brief throughout: help a new student reach an unfamiliar replacement room in five minutes.',
  links: [
    ['../kreativmethoden/#u-sprint', 'Idea Sprint · Creativity and Design Methods', 'Work without AI for eight minutes. Keep your sketches and group them by solution principle.'],
    ['#ideen', 'Diverge and converge · Creativity & AI', 'Repeat with AI using the same brief and time limit. Compare the number of ideas and categories separately. Select one approach from each round.'],
    ['../ux-evaluation/#ue-testplan', 'Create a test plan · UX & Evaluation', 'Prototype both approaches at a similar level of detail. Use the same task and record wrong turns, requests for help and whether the destination was reached.']
  ],
  cross: {
    kreativitaet: [['../kreativmethoden/#kreativitaet','Creativity and Design Methods · Creativity fundamentals']],
    denken: [['../kreativmethoden/#prozess','Creativity and Design Methods · Process models']],
    kokreation: [['../ux-ki/#prompting','UX & AI · Prompting as briefing']],
    vielfalt: [['../navigation/#muster','Navigation · Interaction patterns'],['../designsysteme/#komponenten','Design Systems · Components and patterns']],
    innovation: [['../futuring/#kegel','Futuring · Futures Cone']],
    transfer: [['../ux-evaluation/#ue-testplan','UX & Evaluation · Create a test plan']]
  },
  more: 'Explore further', complete: 'Mark this lab as complete'
} : {
  toolkit: 'Zum Methodenkoffer', start: 'Modul starten', pdf: 'Zusammenfassung als PDF',
  progress: 'Ihr Fortschritt', chapters: 'Kapitel', labs: 'Übungen', questions: 'Testfragen',
  objectives: 'Lernziele', after: 'Nach Bearbeitung des Moduls können Sie …',
  how: 'So arbeiten Sie mit dem Modul', steps: [
    ['Lesen', 'Nutzen Sie die Kapitelbeispiele, um KI-Rollen, Design Fixation und Ideenvielfalt zu vergleichen.'],
    ['Üben', 'Bearbeiten Sie die Labore und halten Sie Ihre Entscheidungen im Kreativitätstagebuch fest.'],
    ['Prüfen', 'Überprüfen Sie Ihr Wissen im Quiz. Ihr Fortschritt bei Kapiteln und Übungen bleibt in diesem Browser gespeichert.']
  ],
  path: 'Lernstrecke über drei Module', lead: 'Arbeiten Sie durchgehend mit derselben Aufgabe: Eine ortsunkundige Person soll in fünf Minuten einen Ersatzraum am Campus erreichen.',
  links: [
    ['../kreativmethoden/#u-sprint', 'Ideen-Sprint · Kreativitäts- und Designmethoden', 'Entwerfen Sie acht Minuten ohne KI. Bewahren Sie Ihre Skizzen auf und gruppieren Sie die Ideen nach Lösungsprinzip.'],
    ['#ideen', 'Divergieren und verdichten · Kreativität & KI', 'Wiederholen Sie den Sprint mit KI bei gleicher Aufgabe und Dauer. Vergleichen Sie Ideenanzahl und Kategorien getrennt. Wählen Sie aus jeder Runde einen Ansatz.'],
    ['../ux-evaluation/#ue-testplan', 'Testplan erstellen · UX & Evaluation', 'Arbeiten Sie beide Prototypen ähnlich weit aus. Verwenden Sie dieselbe Testaufgabe und erfassen Sie Fehlabbiegungen, Rückfragen und ob die Person den Raum erreicht.']
  ],
  cross: {
    kreativitaet: [['../kreativmethoden/#kreativitaet','Kreativitäts- und Designmethoden · Kreativität verstehen']],
    denken: [['../kreativmethoden/#prozess','Kreativitäts- und Designmethoden · Prozessmodelle']],
    kokreation: [['../ux-ki/#prompting','UX & KI · Prompting als Briefing']],
    vielfalt: [['../navigation/#muster','Navigation · Navigationsmuster'],['../designsysteme/#komponenten','Designsysteme · Komponenten und Patterns']],
    innovation: [['../futuring/#kegel','Futuring · Futures Cone']],
    transfer: [['../ux-evaluation/#ue-testplan','UX & Evaluation · Testplan erstellen'],['../vibe-coding/#spezifikation','UX & Vibe Coding · Vom Konzept zur Spezifikation']]
  },
  more: 'Weiterführende Lernmodule', complete: 'Übung als erledigt markieren'
};

export const pdfLink = () => `<a class="btn btn-download" href="downloads/${en ? 'kreativitaet-ki-summary' : 'kreativitaet-ki-zusammenfassung'}.pdf" download>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg> ${copy.pdf}</a>`;
export const heroActions = () => `<div class="hero-actions"><div class="hero-cta">
  <a class="btn btn-primary" href="#kreativitaet">${copy.start} <span aria-hidden="true">→</span></a>
  <a class="btn" href="#methoden">${copy.toolkit}</a></div>${pdfLink()}</div>`;
export const heroCounts = (chapterCount, labCount, questionCount) => `<p class="hero-meta"><span><b>${chapterCount}</b> ${copy.chapters}</span><span><b>${labCount}</b> ${copy.labs}</span><span><b>${questionCount}</b> ${copy.questions}</span></p>`;

const link = ([href, label]) => `<a href="${href}">${label}</a>`;
const section = (title, body, id = '') => `<section class="story-section story-panel kk-overview-panel"${id ? ` id="${id}"` : ''}><h2>${title}</h2>${body}</section>`;
export const learningPath = () => section(copy.path, `<p>${copy.lead}</p><ol>${copy.links.map(item => `<li><strong>${link(item)}</strong><br>${item[2]}</li>`).join('')}</ol>`, 'lernpfad');
export function overviewPanels(chapters, labs, chapterDone, labDone, objectives) {
  return `<div class="progress-band">
    <label class="label" for="kk-progress">${copy.progress}</label>
    <progress id="kk-progress" max="${chapters + labs}" value="${chapterDone + labDone}"></progress>
    <b>${chapterDone} / ${chapters} ${copy.chapters} · ${labDone} / ${labs} ${copy.labs}</b>
  </div>
  ${section(copy.objectives, `<p>${copy.after}</p><ul>${objectives.map(goal => `<li>${goal}</li>`).join('')}</ul>`)}
  ${section(copy.how, `<ol>${copy.steps.map(([verb, description]) => `<li><strong>${verb}.</strong> ${description}</li>`).join('')}</ol>`)}
  ${learningPath()}`;
}
export const relatedModules = (id) => copy.cross[id]
  ? `<aside class="story-section story-panel kk-overview-panel"><h2>${copy.more}</h2><ul>${copy.cross[id].map(item => `<li>${link(item)}</li>`).join('')}</ul></aside>` : '';
export const labProgress = (done) => `<p class="kk-done"><label><input id="done" type="checkbox" ${done ? 'checked' : ''}> ${copy.complete}</label></p>`;
