const phases = ['Task', 'Diverge', 'Converge', 'Reopen'];
const criteria = ['Quick to understand', 'Screen-free'];
const ideas = [
  { title: 'Campus map', detail: 'Location and route on a map', fit: [false, false], test: 'At the landing, the next floor is unclear.', options: ['Show floor changes as a separate step', 'Mark stairs and lifts with room codes', 'Place a cue before the first staircase'] },
  { title: 'Floor markings', detail: 'A marked trail leads to the next turn', fit: [true, true], test: 'The trail ends at the landing and the participant stops.', options: ['Continue the trail along the handrail', 'Show the same symbol at both ends', 'Announce the next destination before the stairs'] },
  { title: 'Voice guidance', detail: 'Short prompts describe the next action', fit: [false, true], test: 'The prompt is drowned out in the noisy stairwell.', options: ['Play the cue before the stairwell', 'Offer a replay button', 'Signal the turn through touch'] },
  { title: 'Personal assistance', detail: 'An information point provides directions', fit: [false, true], test: 'The information point gives directions but is unavailable during the afternoon room change.', options: ['Post a reachable contact at the landing', 'Offer a pocket-sized directions card', 'Set up a second point near the destination'] },
  { title: 'Timetable alert', detail: 'The new room appears next to the event', fit: [true, false], test: 'The participant sees the new room but cannot identify its floor.', options: ['Add the floor and wing to the room code', 'Name a distinctive landmark', 'Offer a route using the lift'] }
];
const hints = [
  'Someone unfamiliar with campus has five minutes to find a replacement room.',
  'Open the solution space. The five ideas use different principles. Select up to two to compare.',
  'Switch criteria to highlight suitable designs. Select up to two for an initial test.',
  'A simulated test reveals a specific obstacle. Choose a design to refine.'
];

export function thinkingGraphic() {
  return `<section class="kk-thinking" aria-labelledby="thinking-title">
    <h2 id="thinking-title">From opening up to narrowing down</h2>
    <div class="kk-thinking-phases" role="group" aria-label="Design phase">
      ${phases.map((name, i) => `<button type="button" class="btn" data-phase="${i}" aria-pressed="${i === 0}"><span>${i + 1}</span> ${name}</button>`).join('')}
    </div>
    <svg viewBox="0 0 640 174" aria-hidden="true"></svg>
    <p class="kk-thinking-hint" aria-live="polite"></p>
    <fieldset class="kk-thinking-criteria" hidden>
      <legend>Selection criterion</legend>
      ${criteria.map((criterion, i) => `<label><input type="radio" name="thinking-criterion" value="${i}" ${i ? '' : 'checked'}> ${criterion}</label>`).join('')}
    </fieldset>
    <div class="kk-thinking-ideas" hidden>
      ${ideas.map(({title, detail}, i) => `<label><input type="checkbox" value="${i}">
        <span><strong>${i + 1} · ${title}</strong><small>${detail}</small><small data-fit></small></span></label>`).join('')}
    </div>
    <p data-selection aria-live="polite" hidden></p>
    <div class="kk-thinking-test" hidden>
      <label>Tested design <select>${ideas.map(({title}, i) => `<option value="${i}">${title}</option>`).join('')}</select></label>
      <p data-observation></p><h3>New approaches after testing</h3><ul data-alternatives></ul>
    </div>
    <button class="btn btn-primary" type="button" data-next>Open up ideas</button>
  </section>`;
}

function diagram(phase, selected, matches, tested) {
  const x = [42, 212, 402, 580];
  const y = [32, 60, 88, 116, 144];
  const center = 88;
  const branch = (from, to, start, end, active) =>
    `<path class="${active ? 'is-active' : ''}" d="M${from} ${start} C${(from + to) / 2} ${start} ${(from + to) / 2} ${end} ${to} ${end}"/>`;
  const dot = (cx, cy, label, active) =>
    `<g class="${active ? 'is-active' : ''}"><circle cx="${cx}" cy="${cy}" r="11"/><text x="${cx}" y="${cy + 4}" text-anchor="middle">${label}</text></g>`;
  const shortlisted = selected.length ? selected : matches;
  const shortlistY = i => center + (i - (shortlisted.length - 1) / 2) * 28;
  return `<rect x="1" y="1" width="638" height="172" rx="14"/>
    ${y.map((end, i) => branch(x[0], x[1], center, end, phase > 0) +
      (phase > 1 && shortlisted.includes(i) ? branch(x[1], x[2], end, shortlistY(shortlisted.indexOf(i)), true) : '')).join('')}
    ${phase === 3 ? [53, 88, 123].map((end, i) => {
      const row = shortlisted.indexOf(tested);
      const start = row < 0 ? y[tested] : shortlistY(row);
      return branch(row < 0 ? x[1] : x[2], x[3], start, end, true) + dot(x[3], end, 'ABC'[i], true);
    }).join('') : ''}
    ${dot(x[0], center, '•', true)}
    ${y.map((end, i) => dot(x[1], end, i + 1, phase === 1 || (phase > 1 && shortlisted.includes(i)))).join('')}
    ${phase > 1 ? shortlisted.map((id, i) => dot(x[2], shortlistY(i), id + 1, true)).join('') : ''}`;
}

export function wireThinkingGraphic(container) {
  const panel = container.querySelector('.kk-thinking');
  if (!panel) return;
  const stages = [...panel.querySelectorAll('[data-phase]')];
  const boxes = [...panel.querySelectorAll('input[type="checkbox"]')];
  const test = panel.querySelector('.kk-thinking-test');
  const testedIdea = test.querySelector('select');
  const next = panel.querySelector('[data-next]');
  const selection = panel.querySelector('[data-selection]');
  let phase = 0;

  function update() {
    const criterion = Number(panel.querySelector('input[type="radio"]:checked').value);
    const selected = boxes.filter(box => box.checked).map(box => Number(box.value));
    const matches = ideas.flatMap(({fit}, i) => fit[criterion] ? [i] : []).slice(0, 2);
    const tested = Number(testedIdea.value);

    stages.forEach((stage, i) => stage.setAttribute('aria-pressed', String(i === phase)));
    panel.querySelector('.kk-thinking-hint').textContent = hints[phase];
    panel.querySelector('.kk-thinking-criteria').hidden = phase !== 2;
    panel.querySelector('.kk-thinking-ideas').hidden = phase !== 1 && phase !== 2;
    selection.hidden = phase !== 1 && phase !== 2;
    selection.textContent = `${selected.length} of 2 designs selected. ${phase === 2 && !selected.length ? 'The diagram shows examples matching your criterion.' : ''}`.trim();
    boxes.forEach((box, i) => {
      box.disabled = selected.length === 2 && !box.checked;
      box.closest('label').querySelector('[data-fit]').textContent = phase === 2
        ? (ideas[i].fit[criterion] ? 'Fits the criterion' : 'Fits the criterion less well') : '';
    });
    test.hidden = phase !== 3;
    test.querySelector('[data-observation]').textContent = ideas[tested].test;
    test.querySelector('[data-alternatives]').innerHTML = ideas[tested].options.map(option => `<li>${option}</li>`).join('');
    panel.querySelector('svg').innerHTML = diagram(phase, selected, matches, tested);
    next.textContent = ['Open up ideas', 'Narrow the ideas', 'See the test result', 'Back to the task'][phase];
  }

  function goTo(index) {
    if (index === 3 && phase !== 3) {
      const firstChoice = boxes.find(box => box.checked);
      const criterion = Number(panel.querySelector('input[type="radio"]:checked').value);
      testedIdea.value = firstChoice?.value ?? String(ideas.findIndex(({fit}) => fit[criterion]));
    }
    phase = index;
    update();
  }

  stages.forEach((stage, i) => { stage.onclick = () => goTo(i); });
  next.onclick = () => goTo((phase + 1) % phases.length);
  panel.addEventListener('change', update);
  update();
}
