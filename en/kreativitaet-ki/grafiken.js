import { thinkingGraphic, wireThinkingGraphic } from './denkprozess.js';
import { formsGraphic, wireForms, expertiseLab, wireExpertise } from '../../kreativitaet-ki/kreativgrafiken.js?v=2';
import { solutionSpace, wireSolutionSpace } from '../../kreativitaet-ki/loesungsraum.js?v=6';

const types = [
  ['Combine', 'Combine a calendar and directions without changing how either works.', [[22, 38], [22, 72], [70, 55]], 'M22 38 70 55 22 72'],
  ['Explore', 'Try different places for tactile cues within an existing wayfinding system.', [[25, 55], [47, 35], [47, 75], [75, 55]], 'M25 55 47 35 75 55 47 75Z'],
  ['Transform', 'Assign rooms based on reachable routes, changing how room allocation works.', [[22, 55], [53, 55], [84, 36], [84, 74]], 'M22 55H53L84 36M53 55 84 74']
];

const variants = [
  ['Visual', 'A new map colour changes the presentation.'],
  ['Functional', 'Offline instructions add to an existing interaction principle.'],
  ['Interaction', 'Spoken directions replace looking at the map.'],
  ['Problem definition', 'Scheduling reduces unnecessary room changes.'],
  ['Solution principle', 'Colour-coded signs move navigation into the building.']
];

const activities = {
  modelle: ['Three forms of creativity', 'Switch between forms and compare the rules of each example.', types],
  potenzial: ['Explore the solution space', 'All paths start from the same campus task. Which change the solution and which change the problem?', variants],
  expertise: ['Expertise simulator', 'Choose an experience level and an AI role. These scenarios are discussion prompts, not predictions.', [
    ['Limited design experience', 'Explicit criteria make selection easier.'],
    ['Professional design experience', 'A counterexample exposes assumptions behind familiar patterns.']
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
    <div class="kk-graphic-controls">${select(options, 'Scenario')}${id === 'expertise' ? select([['Idea starter'], ['Critical counterpart']], 'AI role', 'role') : ''}</div>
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
    form.role.value === '0' ? ' Ask for principles from different fields and sketch one yourself.'
      : (i === 0 ? ' Ask for questions about your design and test one.'
        : ' State a design assumption and ask for an approach that challenges it.')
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
