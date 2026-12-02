import { thinkingGraphic, wireThinkingGraphic } from './denkprozess.js';
import { formsGraphic, wireForms, expertiseLab, wireExpertise } from './kreativgrafiken.js?v=3';
import { solutionSpace, wireSolutionSpace } from './loesungsraum.js?v=6';

const types = [
  ['Kombinieren', 'Kalender und Wegführung verbinden. Die beiden Funktionen behalten ihre Regeln.', [[22, 38], [22, 72], [70, 55]], 'M22 38 70 55 22 72'],
  ['Erkunden', 'Innerhalb desselben Leitsystems die Positionen taktiler Hinweise erproben.', [[25, 55], [47, 35], [47, 75], [75, 55]], 'M25 55 47 35 75 55 47 75Z'],
  ['Transformieren', 'Der Stundenplan vergibt Räume anhand erreichbarer Wege. Damit ändert sich die Regel der Raumwahl.', [[22, 55], [53, 55], [84, 36], [84, 74]], 'M22 55H53L84 36M53 55 84 74']
];

const variants = [
  ['Visuell', 'Eine andere Kartenfarbe verändert die Darstellung.'],
  ['Funktional', 'Offline-Hinweise ergänzen das bestehende Bedienprinzip.'],
  ['Interaktion', 'Eine Sprachführung ersetzt den Blick auf die Karte.'],
  ['Problemdefinition', 'Die Planung reduziert unnötige Raumwechsel.'],
  ['Lösungsprinzip', 'Ein Farbleitsystem verlagert die Orientierung ins Gebäude.']
];

const activities = {
  modelle: ['Drei Formen der Kreativität', 'Wechseln Sie die Kreativitätsform und vergleichen Sie die Regeln der Beispiele.', types],
  potenzial: ['Lösungsraum erkunden', 'Alle Pfade beginnen mit derselben Campus-Aufgabe. Welche ändern die Lösung und welche die Aufgabe?', variants],
  expertise: ['Expertise-Simulator', 'Wählen Sie die Ausgangslage und die KI-Rolle. Die Szenarien dienen der Diskussion und geben keine Leistungsprognose ab.', [
    ['Wenig Gestaltungserfahrung', 'Explizite Kriterien erleichtern die Auswahl.'],
    ['Professionelle Gestaltungserfahrung', 'Ein Gegenbeispiel macht Annahmen hinter vertrauten Mustern sichtbar.']
  ]]
};

const select = (options, label, name = 'example') => `<label>${label} <select name="${name}">
  ${options.map(([title], i) => `<option value="${i}">${title}</option>`).join('')}
  </select></label>`;
const point = (x, y, extra = '') => `<circle cx="${x}" cy="${y}" r="3" ${extra}/>`;
const points = (list) => list.map(([x, y]) => point(x, y)).join('');

export function graphic(id) {
  if (id === 'denken') return thinkingGraphic();
  if (id === 'potenzial') return solutionSpace();
  if (id === 'modelle') return formsGraphic();
  if (id === 'expertise') return expertiseLab();
  const activity = activities[id];
  if (!activity) return '';
  const [title, intro, options] = activity;
  return `<figure class="kk-graphic" data-graphic="${id}">
    <figcaption><h2>${title}</h2><p>${intro}</p></figcaption>
    <div class="kk-graphic-controls">${select(options, 'Szenario')}${id === 'expertise' ? select([['Ideenimpuls'], ['Kritisches Gegenüber']], 'KI-Rolle', 'role') : ''}</div>
    <svg viewBox="0 0 110 110" aria-hidden="true"></svg>
    <p data-result aria-live="polite"></p>
  </figure>`;
}

const diagrams = {
  modelle: (i) => [`<path d="${types[i][3]}"/>` + points(types[i][2])],
  potenzial: (i) => {
    const ends = [18, 36, 55, 74, 92];
    return [ends.map(y => `<path class="${y === ends[i] ? 'kk-selected' : ''}" d="M13 55Q50 55 89 ${y}"/>`).join('') + point(89, ends[i])];
  },
  expertise: (i, form) => [
    '<path d="M20 55H89"/>' + points([[20, 55], [54, 55], [89, 55]]),
    form.role.value === '0' ? ' Bitten Sie um Prinzipien aus unterschiedlichen Bereichen und skizzieren Sie eines selbst.'
      : (i === 0 ? ' Bitten Sie um Prüffragen zu einem eigenen Entwurf und testen Sie eine davon.'
        : ' Formulieren Sie eine fachliche Annahme und bitten Sie um einen Entwurf, der sie gezielt herausfordert.')
  ]
};

export function wireGraphic(container) {
  wireThinkingGraphic(container);
  wireSolutionSpace(container);
  wireForms(container);
  wireExpertise(container);
  const figure = container.querySelector('[data-graphic]');
  if (!figure) return;
  const id = figure.dataset.graphic;
  const form = Object.fromEntries([...figure.querySelectorAll('[name]')].map(control => [control.name, control]));
  const output = figure.querySelector('[data-result]');
  const draw = () => {
    const i = Number(form.example.value);
    const [, explanation] = activities[id][2][i];
    const [svg, note = ''] = diagrams[id](i, form);
    figure.querySelector('svg').innerHTML = svg;
    output.textContent = explanation + note;
  };
  figure.addEventListener('input', draw);
  draw();
}
