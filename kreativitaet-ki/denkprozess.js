const phases = ['Aufgabe', 'Divergieren', 'Konvergieren', 'Erneut öffnen'];
const criteria = ['Schnell erfassbar', 'Ohne Bildschirm'];
const ideas = [
  { title: 'Campus-Karte', detail: 'Position und Route auf einem Übersichtsplan', fit: [false, false], test: 'Am Treppenabsatz ist unklar, auf welcher Etage die Route weitergeht.', options: ['Etagenwechsel als eigenen Schritt zeigen', 'Treppen und Aufzüge mit Raumcodes markieren', 'Einen Hinweis vor der ersten Treppe platzieren'] },
  { title: 'Bodenmarkierungen', detail: 'Eine markierte Spur führt bis zur nächsten Abzweigung', fit: [true, true], test: 'Am Treppenabsatz endet die Spur. Die Testperson bleibt stehen.', options: ['Die Spur am Handlauf weiterführen', 'Oben und unten dasselbe Symbol zeigen', 'Vor der Treppe das nächste Ziel ankündigen'] },
  { title: 'Sprachführung', detail: 'Kurze Hinweise sagen die nächste Handlung an', fit: [false, true], test: 'Der Hinweis geht im lauten Treppenhaus unter.', options: ['Den Hinweis vor dem Treppenhaus abspielen', 'Die Wiederholung per Tastendruck anbieten', 'Den Richtungswechsel fühlbar signalisieren'] },
  { title: 'Persönliche Hilfe', detail: 'Eine Anlaufstelle gibt vor Ort Auskunft', fit: [false, true], test: 'Die Anlaufstelle erklärt den Weg, fehlt aber beim Raumwechsel am Nachmittag.', options: ['Einen erreichbaren Kontakt am Treppenabsatz angeben', 'Eine kurze Wegbeschreibung zum Mitnehmen anbieten', 'Eine zweite Anlaufstelle am Zielgebäude einrichten'] },
  { title: 'Hinweis am Stundenplan', detail: 'Die Raumänderung erscheint neben der Veranstaltung', fit: [true, false], test: 'Die Testperson sieht den Ersatzraum, kann ihn aber keinem Stockwerk zuordnen.', options: ['Etage und Gebäudeteil zum Raumcode ergänzen', 'Einen markanten Orientierungspunkt nennen', 'Den Aufzug als alternative Route ausweisen'] }
];
const hints = [
  'Eine ortsunkundige Person hat fünf Minuten, um einen Ersatzraum am Campus zu finden.',
  'Öffnen Sie den Lösungsraum. Die fünf Vorschläge nutzen unterschiedliche Prinzipien. Wählen Sie bis zu zwei für den Vergleich aus.',
  'Wechseln Sie das Kriterium. Passende Entwürfe sind markiert. Wählen Sie bis zu zwei für einen ersten Test.',
  'Ein simulierter Test zeigt eine konkrete Hürde. Wählen Sie, welchen Entwurf Sie weiterentwickeln.'
];

export function thinkingGraphic() {
  return `<section class="kk-thinking" aria-labelledby="thinking-title">
    <h2 id="thinking-title">Vom Öffnen zum Verdichten</h2>
    <div class="kk-thinking-phases" role="group" aria-label="Entwurfsphase">
      ${phases.map((name, i) => `<button type="button" class="btn" data-phase="${i}" aria-pressed="${i === 0}"><span>${i + 1}</span> ${name}</button>`).join('')}
    </div>
    <svg viewBox="0 0 640 174" aria-hidden="true"></svg>
    <p class="kk-thinking-hint" aria-live="polite"></p>
    <fieldset class="kk-thinking-criteria" hidden>
      <legend>Auswahlkriterium</legend>
      ${criteria.map((criterion, i) => `<label><input type="radio" name="thinking-criterion" value="${i}" ${i ? '' : 'checked'}> ${criterion}</label>`).join('')}
    </fieldset>
    <div class="kk-thinking-ideas" hidden>
      ${ideas.map(({title, detail}, i) => `<label><input type="checkbox" value="${i}">
        <span><strong>${i + 1} · ${title}</strong><small>${detail}</small><small data-fit></small></span></label>`).join('')}
    </div>
    <p data-selection aria-live="polite" hidden></p>
    <div class="kk-thinking-test" hidden>
      <label>Getesteter Entwurf <select>${ideas.map(({title}, i) => `<option value="${i}">${title}</option>`).join('')}</select></label>
      <p data-observation></p><h3>Neue Ansätze nach dem Test</h3><ul data-alternatives></ul>
    </div>
    <button class="btn btn-primary" type="button" data-next>Ideen öffnen</button>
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
    selection.textContent = `${selected.length} von 2 Entwürfen ausgewählt. ${phase === 2 && !selected.length ? 'Die Grafik zeigt passende Beispiele zum gewählten Kriterium.' : ''}`.trim();
    boxes.forEach((box, i) => {
      box.disabled = selected.length === 2 && !box.checked;
      box.closest('label').querySelector('[data-fit]').textContent = phase === 2
        ? (ideas[i].fit[criterion] ? 'Passt zum Kriterium' : 'Passt weniger gut zum Kriterium') : '';
    });
    test.hidden = phase !== 3;
    test.querySelector('[data-observation]').textContent = ideas[tested].test;
    test.querySelector('[data-alternatives]').innerHTML = ideas[tested].options.map(option => `<li>${option}</li>`).join('');
    panel.querySelector('svg').innerHTML = diagram(phase, selected, matches, tested);
    next.textContent = ['Ideen öffnen', 'Ideen verdichten', 'Testergebnis ansehen', 'Zurück zur Aufgabe'][phase];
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
