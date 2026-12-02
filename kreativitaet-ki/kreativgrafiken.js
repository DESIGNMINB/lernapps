/* Kreativität & KI · interaktive Kapitelgrafiken (DE und EN)
   formsGraphic:  Kapitel „Kann KI kreativ sein?“ – Bodens drei Formen der Kreativität zum Ausprobieren
   expertiseLab:  Kapitel „Gestaltungserfahrung und kreative Leistung“ – einen KI-Entwurf mit und ohne Hilfen bewerten
   Alle Beispiele sind didaktisch konstruiert. */
const en = document.documentElement.lang === 'en';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ================================================================
   Drei Formen der Kreativität
   ================================================================ */
const F = en ? {
  title: 'Three forms of creativity', intro: 'Margaret Boden distinguishes three ways new ideas arise. Choose a form, operate the diagram and answer the check question.',
  tabs: ['Combinational', 'Exploratory', 'Transformational'],
  def: 'Definition', example: 'Campus example', ai: 'What AI contributes', limit: 'Limit', check: 'Check question',
  novelty: 'New for whom?', p: 'P-creative: new for the person who has the idea', h: 'H-creative: new in the history of a discipline',
  pText: 'Linking directions and library loans can be new for a student (P-creative) even if other universities have done it long ago.',
  hText: 'H-creativity requires that nobody has had the idea before. For AI outputs this is hard to check, because models learn from existing work.',
  right: 'Correct.', wrong: 'Not quite.',
  forms: [
    { def: 'Familiar elements are connected in a new way. The rules of each element stay the same.', ex: 'The campus app links directions and library loans: on the way to the room it shows the pick-up locker for the book you ordered.', ai: 'Very strong: models connect concepts from many domains quickly and in large numbers.', limit: 'Many combinations are arbitrary. Choosing the meaningful ones requires knowledge of the context.',
      ctl: 'Connect concepts', items: ['Directions', 'Library loans', 'Timetable', 'Weather data'],
      q: 'Which idea is combinational?', o: [['A cafeteria menu designed like a departure board', 1, 'An established pattern from another domain is combined with familiar content.'], ['Twelve variants of the map in the same grid', 0, 'That is exploring within a rule system.'], ['Navigation without a map, via vibration only', 0, 'That changes a basic assumption: transformational.']] },
    { def: 'Possibilities within an existing system of rules are explored systematically, for example all variants permitted by a design system.', ex: 'A team tries out every combination of navigation bar and rail allowed by Material Design for tablets.', ai: 'Strong: generating many variants within fixed constraints is a core strength of generative models.', limit: 'However many variants there are, they stay inside the frame. Quantity does not change the rules.',
      ctl: 'Number of variants', q: 'What does exploratory creativity NOT do?', o: [['Change the rules of the system', 1, 'Exactly. Exploring stays within the rules; changing them would be transformational.'], ['Try out many variants', 0, 'That is typical of exploring.'], ['Use the possibilities of a design system', 0, 'That is typical of exploring.']] },
    { def: 'A rule of the problem or solution space is changed or dropped. This makes ideas possible that were previously unthinkable within the system.', ex: 'Instead of improving the map, the app drops it and guides people by vibration and short voice prompts.', ai: 'Possible, when people ask the model to question a specific assumption.', limit: 'Deciding which rule is worth breaking needs judgement about values, context and consequences. That stays with people.',
      ctl: 'Drop the rule “orientation via a map”', q: 'Which question is most likely to lead to transformational ideas?', o: [['“What if nobody needs to look at the screen?”', 1, 'It questions a basic assumption of the current solution.'], ['“Which colour is best for the map?”', 0, 'This varies the design within the existing solution.'], ['“Give me ten more map variants.”', 0, 'This explores within the given frame.']] }
  ]
} : {
  title: 'Drei Formen der Kreativität', intro: 'Margaret Boden unterscheidet drei Wege, auf denen neue Ideen entstehen. Wählen Sie eine Form, bedienen Sie die Grafik und beantworten Sie die Prüffrage.',
  tabs: ['Kombinatorisch', 'Explorativ', 'Transformational'],
  def: 'Definition', example: 'Campus-Beispiel', ai: 'Was KI beiträgt', limit: 'Grenze', check: 'Prüffrage',
  novelty: 'Neu für wen?', p: 'P-kreativ: neu für die Person, die die Idee hat', h: 'H-kreativ: neu in der Geschichte einer Disziplin',
  pText: 'Wegbeschreibung und Bibliotheksausleihe zu verbinden, kann für eine Studentin neu sein (P-kreativ), auch wenn andere Hochschulen das längst tun.',
  hText: 'H-Kreativität setzt voraus, dass noch niemand die Idee hatte. Bei KI-Ergebnissen ist das schwer zu prüfen, weil Modelle aus bestehenden Werken lernen.',
  right: 'Richtig.', wrong: 'Nicht ganz.',
  forms: [
    { def: 'Bekannte Elemente werden auf neue Weise verbunden. Die Regeln der einzelnen Elemente bleiben erhalten.', ex: 'Die Campus-App verbindet Wegbeschreibung und Bibliotheksausleihe: Auf dem Weg zum Raum zeigt sie den Ausgabeautomaten für das bestellte Buch.', ai: 'Sehr stark: Modelle verknüpfen Begriffe aus vielen Domänen schnell und in großer Zahl.', limit: 'Viele Kombinationen sind beliebig. Die sinnvollen auszuwählen, verlangt Kenntnis des Kontexts.',
      ctl: 'Begriffe verbinden', items: ['Wegbeschreibung', 'Bibliotheksausleihe', 'Stundenplan', 'Wetterdaten'],
      q: 'Welche Idee ist kombinatorisch?', o: [['Ein Mensa-Speiseplan im Stil einer Abfahrtstafel', 1, 'Ein bewährtes Muster aus einer fremden Domäne wird mit bekanntem Inhalt verbunden.'], ['Zwölf Varianten der Karte im selben Raster', 0, 'Das ist Erkunden innerhalb eines Regelsystems.'], ['Navigation ohne Karte, nur per Vibration', 0, 'Hier ändert sich eine Grundannahme: transformational.']] },
    { def: 'Möglichkeiten innerhalb eines bestehenden Regelsystems werden systematisch ausgelotet, etwa alle Varianten, die ein Designsystem zulässt.', ex: 'Ein Team probiert alle Kombinationen aus Navigation Bar und Rail, die Material Design für Tablets erlaubt.', ai: 'Stark: viele Varianten innerhalb fester Vorgaben zu erzeugen, ist eine Kernstärke generativer Modelle.', limit: 'Wie viele Varianten es auch sind, sie bleiben im Rahmen. Menge verändert die Regeln nicht.',
      ctl: 'Zahl der Varianten', q: 'Was tut explorative Kreativität NICHT?', o: [['Die Regeln des Systems verändern', 1, 'Genau. Erkunden bleibt in den Regeln, sie zu ändern wäre transformational.'], ['Viele Varianten ausprobieren', 0, 'Das ist typisch für das Erkunden.'], ['Die Möglichkeiten eines Designsystems nutzen', 0, 'Das ist typisch für das Erkunden.']] },
    { def: 'Eine Regel des Problem- oder Lösungsraums wird verändert oder aufgegeben. Dadurch werden Ideen möglich, die im System vorher undenkbar waren.', ex: 'Statt die Karte zu verbessern, verzichtet die App auf sie und führt per Vibration und kurzen Sprachansagen.', ai: 'Möglich, wenn Menschen das Modell gezielt bitten, eine bestimmte Annahme infrage zu stellen.', limit: 'Welche Regel es wert ist, gebrochen zu werden, verlangt ein Urteil über Werte, Kontext und Folgen. Das bleibt beim Menschen.',
      ctl: 'Regel „Orientierung über eine Karte“ aufheben', q: 'Welche Frage führt am ehesten zu transformationalen Ideen?', o: [['„Was wäre, wenn niemand auf den Bildschirm schauen muss?“', 1, 'Sie stellt eine Grundannahme der bisherigen Lösung infrage.'], ['„Welche Farbe ist für die Karte am besten?“', 0, 'Das variiert die Gestaltung innerhalb der bestehenden Lösung.'], ['„Gib mir zehn weitere Kartenvarianten.“', 0, 'Das erkundet innerhalb des gegebenen Rahmens.']] }
  ]
};

export function formsGraphic() {
  return `<section class="kk-forms" data-forms>
    <h2>${F.title}</h2><p>${F.intro}</p>
    <div class="kk-space-seg" role="group" aria-label="${F.title}">${F.tabs.map((t, i) => `<button type="button" data-f="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>
    <div class="kk-forms-grid"><div class="kk-forms-vis"><svg viewBox="0 0 320 220" role="img" data-svg></svg><div data-ctl></div></div><div data-text aria-live="polite"></div></div>
    <div class="kk-forms-q" data-q></div>
    <details class="kk-space-cmp"><summary>${F.novelty}</summary><ul><li><strong>${F.p}.</strong> ${F.pText}</li><li><strong>${F.h}.</strong> ${F.hText}</li></ul></details>
  </section>`;
}

export function wireForms(root) {
  const box = root.querySelector('[data-forms]');
  if (!box) return;
  let f = 0, links = [], n = 6, broken = false;
  const svg = box.querySelector('[data-svg]'), ctl = box.querySelector('[data-ctl]');
  const node = (x, y, t, cls = '') => `<g class="kk-fn ${cls}"><rect x="${x - 72}" y="${y - 16}" width="144" height="32" rx="16"/><text x="${x}" y="${y + 4}" text-anchor="middle">${esc(t)}</text></g>`;
  const drawSvg = () => {
    const d = F.forms[f];
    if (f === 0) {
      const P = [[80, 45], [240, 45], [80, 175], [240, 175]];
      let s = links.map(([a, b]) => `<path class="kk-flink" d="M${P[a][0]} ${P[a][1]} L160 110 L${P[b][0]} ${P[b][1]}"/>`).join('');
      if (links.length) s += `<circle class="kk-fnew" cx="160" cy="110" r="22"/><text class="kk-fnewt" x="160" y="114" text-anchor="middle">${en ? 'new' : 'neu'}</text>`;
      s += d.items.map((t, i) => node(P[i][0], P[i][1], t, links.some((l) => l.includes(i)) ? 'on' : '')).join('');
      svg.innerHTML = s;
      svg.setAttribute('aria-label', links.length ? (en ? 'Connected: ' : 'Verbunden: ') + links.map(([a, b]) => `${d.items[a]} + ${d.items[b]}`).join(', ') : d.items.join(', '));
    } else if (f === 1) {
      let s = `<rect class="kk-frame" x="30" y="20" width="260" height="180" rx="10"/><text class="kk-flabel" x="40" y="38">${en ? 'Rules of the design system' : 'Regeln des Designsystems'}</text>`;
      for (let i = 0; i < 24; i++) { const x = 47.5 + (i % 8) * 29, y = 62 + Math.floor(i / 8) * 44; s += `<rect class="kk-cell${i < n ? ' on' : ''}" x="${x}" y="${y}" width="22" height="32" rx="4"/>`; }
      svg.innerHTML = s;
      svg.setAttribute('aria-label', (en ? `${n} of 24 variants explored, all inside the frame of rules` : `${n} von 24 Varianten erkundet, alle innerhalb des Regelrahmens`));
    } else {
      let s = broken
        ? `<path class="kk-frame broken" d="M30 30 H200 M30 30 V200 H200"/><text class="kk-flabel" x="40" y="48" style="text-decoration:line-through">${en ? 'Orientation via a map' : 'Orientierung über eine Karte'}</text>
           <rect class="kk-cell on" x="60" y="80" width="24" height="32" rx="4"/><rect class="kk-cell on" x="100" y="80" width="24" height="32" rx="4"/><rect class="kk-cell on" x="140" y="80" width="24" height="32" rx="4"/>
           <g class="kk-fnewspace"><rect x="215" y="55" width="90" height="120" rx="14"/><text x="260" y="98" text-anchor="middle">${en ? 'new space' : 'neuer Raum'}</text><text x="260" y="118" text-anchor="middle">${en ? 'vibration,' : 'Vibration,'}</text><text x="260" y="134" text-anchor="middle">${en ? 'voice, sound' : 'Sprache, Klang'}</text></g>`
        : `<rect class="kk-frame" x="30" y="30" width="230" height="170" rx="10"/><text class="kk-flabel" x="40" y="48">${en ? 'Rule: orientation via a map' : 'Regel: Orientierung über eine Karte'}</text>
           <rect class="kk-cell on" x="60" y="80" width="24" height="32" rx="4"/><rect class="kk-cell on" x="100" y="80" width="24" height="32" rx="4"/><rect class="kk-cell on" x="140" y="80" width="24" height="32" rx="4"/>`;
      svg.innerHTML = s;
      svg.setAttribute('aria-label', broken ? (en ? 'The rule is dropped. A new space of solutions opens outside the old frame.' : 'Die Regel ist aufgehoben. Außerhalb des alten Rahmens öffnet sich ein neuer Lösungsraum.') : (en ? 'All solutions lie within the rule “orientation via a map”.' : 'Alle Lösungen liegen innerhalb der Regel „Orientierung über eine Karte“.'));
    }
  };
  const drawCtl = () => {
    const d = F.forms[f];
    if (f === 0) ctl.innerHTML = `<p class="kk-ctl-l">${d.ctl}</p><div class="kk-choices">${[[0, 1], [0, 2], [1, 3], [2, 3]].map(([a, b]) => `<button type="button" class="kk-choice" data-link="${a}-${b}" aria-pressed="${links.some((l) => l[0] === a && l[1] === b)}">${d.items[a]} + ${d.items[b]}</button>`).join('')}</div>`;
    else if (f === 1) ctl.innerHTML = `<label class="kk-ctl-l" for="kk-forms-n">${d.ctl}: <output>${n}</output></label><input id="kk-forms-n" type="range" min="1" max="24" value="${n}" data-n>`;
    else ctl.innerHTML = `<label class="kk-ctl-l"><input type="checkbox" data-break ${broken ? 'checked' : ''}> ${d.ctl}</label>`;
  };
  const drawText = () => {
    const d = F.forms[f];
    box.querySelector('[data-text]').innerHTML = `<dl class="kk-forms-dl"><dt>${F.def}</dt><dd>${d.def}</dd><dt>${F.example}</dt><dd>${d.ex}</dd><dt>${F.ai}</dt><dd>${d.ai}</dd><dt>${F.limit}</dt><dd>${d.limit}</dd></dl>`;
    box.querySelector('[data-q]').innerHTML = `<p><strong>${F.check}:</strong> ${d.q}</p><div class="kk-options">${d.o.map(([t], i) => `<button type="button" class="kk-opt" data-o="${i}"><span class="k" aria-hidden="true">${'ABC'[i]}</span><span>${t}</span></button>`).join('')}</div><div data-qfb aria-live="polite"></div>`;
  };
  const all = () => { drawSvg(); drawCtl(); drawText(); };
  box.addEventListener('click', (e) => {
    const t = e.target.closest('[data-f]');
    if (t) { f = +t.dataset.f; box.querySelectorAll('[data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === t))); all(); return; }
    const l = e.target.closest('[data-link]');
    if (l) { const [a, b] = l.dataset.link.split('-').map(Number); const k = links.findIndex((x) => x[0] === a && x[1] === b); if (k >= 0) links.splice(k, 1); else links.push([a, b]); drawSvg(); l.setAttribute('aria-pressed', String(k < 0)); return; }
    const o = e.target.closest('[data-o]');
    if (o) {
      const d = F.forms[f], i = +o.dataset.o, ok = d.o[i][1] === 1;
      box.querySelectorAll('[data-o]').forEach((x) => { x.disabled = true; if (d.o[+x.dataset.o][1]) x.classList.add('right'); });
      if (!ok) o.classList.add('wrong');
      box.querySelector('[data-qfb]').innerHTML = `<div class="kk-feedback ${ok ? 'ok' : 'bad'}"><p><strong>${ok ? F.right : F.wrong}</strong> ${d.o[i][2]}</p></div>`;
    }
  });
  box.addEventListener('input', (e) => { if (e.target.matches('[data-n]')) { n = +e.target.value; e.target.previousElementSibling.querySelector('output').textContent = n; drawSvg(); } });
  box.addEventListener('change', (e) => { if (e.target.matches('[data-break]')) { broken = e.target.checked; drawSvg(); } });
  all();
}

/* ================================================================
   Expertise-Simulator: einen plausiblen KI-Entwurf bewerten
   ================================================================ */
const X = en ? {
  title: 'Expertise simulator: reviewing a plausible AI design', sim: 'Simulation · constructed for teaching',
  intro: 'An AI tool has produced a convincing-sounding concept for a campus wayfinding app. Rate each feature: does it suit the brief (unfamiliar person, five minutes, on the move, one hand, poor reception) or is it problematic? Then switch on the aids and compare.',
  brief: 'AI draft “Campus Navigator”', aids: 'Aids', crit: 'Show criteria list', critic: 'AI as critical counterpart',
  critTitle: 'Criteria from the brief', criticTitle: 'Counter-questions from the AI (constructed)',
  ok: 'Suits the brief', bad: 'Problematic', check: 'Check rating', reset: 'Reset',
  result: (n, m) => `${n} of ${m} features rated appropriately.`, found: (n, m) => `You identified ${n} of ${m} weaknesses.`,
  disclaimer: 'The simulator does not predict performance. It shows which aids make criteria explicit.',
  levels: 'How the aids work at different levels of experience',
  levelText: [['Little design experience', 'An explicit criteria list helps most: it makes visible what experienced people check automatically. Without it, the polished presentation of a draft easily covers weaknesses.'], ['Professional design experience', 'Experienced people recognise many weaknesses without a list. Counter-questions help them to check assumptions behind familiar patterns, for example the habit of starting with a map.']],
  crits: ['Time pressure and one-handed use on the move', 'Accessibility: never colour alone, no distracting motion', 'Low entry barrier for first-time users and guests', 'No false incentives such as rushing', 'Works with poor reception and short loading times'],
  questions: ['What happens if the person has no reception in the stairwell?', 'Who cannot tell red from green?', 'Does a first-time user have an account at all?', 'What behaviour does a points system reward under time pressure?'],
  items: [
    ['Interactive 3D campus map with building models', 1, 'Looks impressive, but loads slowly and is hard to operate while walking with one hand.'],
    ['Push notification when a room changes', 0, 'Reaches people early and fits the brief.'],
    ['Routes coloured red or green by occupancy', 1, 'Information conveyed only by colour excludes people with colour vision deficiency (WCAG 1.4.1).'],
    ['Login with university account before first use', 1, 'A barrier under time pressure, and guests or new students may not have an account yet.'],
    ['Step-by-step list as an alternative to the map', 0, 'Works one-handed, with screen readers and without a map overview.'],
    ['Points for finding rooms quickly', 1, 'A false incentive: it rewards rushing instead of arriving safely.'],
    ['Building plans available offline', 0, 'Works in stairwells and basements without reception.'],
    ['Animated avatar that walks the route ahead', 1, 'Distracting motion, extra loading time and a barrier for people sensitive to motion.']
  ]
} : {
  title: 'Expertise-Simulator: einen plausiblen KI-Entwurf prüfen', sim: 'Simulation · didaktisch konstruiert',
  intro: 'Ein KI-Werkzeug hat ein überzeugend klingendes Konzept für eine Campus-Navigations-App erzeugt. Bewerten Sie jedes Merkmal: Passt es zur Aufgabe (ortsunkundige Person, fünf Minuten, unterwegs, eine Hand, schlechter Empfang), oder ist es problematisch? Schalten Sie danach die Hilfen zu und vergleichen Sie.',
  brief: 'KI-Entwurf „Campus-Navigator“', aids: 'Hilfen', crit: 'Kriterienliste anzeigen', critic: 'KI als kritisches Gegenüber',
  critTitle: 'Kriterien aus der Aufgabe', criticTitle: 'Gegenfragen der KI (konstruiert)',
  ok: 'Passt zur Aufgabe', bad: 'Problematisch', check: 'Bewertung prüfen', reset: 'Zurücksetzen',
  result: (n, m) => `${n} von ${m} Merkmalen treffend bewertet.`, found: (n, m) => `Sie haben ${n} von ${m} Schwächen erkannt.`,
  disclaimer: 'Der Simulator sagt keine Leistung voraus. Er zeigt, welche Hilfen Kriterien sichtbar machen.',
  levels: 'Wie die Hilfen je nach Erfahrung wirken',
  levelText: [['Wenig Gestaltungserfahrung', 'Eine explizite Kriterienliste hilft am meisten: Sie macht sichtbar, was Erfahrene automatisch prüfen. Ohne sie überdeckt die glatte Präsentation eines Entwurfs leicht seine Schwächen.'], ['Professionelle Gestaltungserfahrung', 'Erfahrene erkennen viele Schwächen ohne Liste. Gegenfragen helfen ihnen, Annahmen hinter vertrauten Mustern zu prüfen, etwa die Gewohnheit, mit einer Karte zu beginnen.']],
  crits: ['Zeitdruck und Einhandbedienung im Gehen', 'Barrierefreiheit: nie nur Farbe, keine ablenkende Bewegung', 'Niedrige Einstiegshürde für Erstnutzende und Gäste', 'Keine falschen Anreize wie Hetze', 'Funktioniert bei schlechtem Empfang und mit kurzen Ladezeiten'],
  questions: ['Was passiert, wenn die Person im Treppenhaus keinen Empfang hat?', 'Wer kann Rot und Grün nicht unterscheiden?', 'Hat eine Erstnutzerin überhaupt schon ein Konto?', 'Welches Verhalten belohnt ein Punktesystem unter Zeitdruck?'],
  items: [
    ['Interaktive 3D-Campuskarte mit Gebäudemodellen', 1, 'Wirkt beeindruckend, lädt aber langsam und ist im Gehen mit einer Hand schwer bedienbar.'],
    ['Push-Mitteilung bei Raumänderung', 0, 'Erreicht Menschen frühzeitig und passt zur Aufgabe.'],
    ['Routen rot oder grün je nach Auslastung', 1, 'Information nur über Farbe schließt Menschen mit Farbsehschwäche aus (WCAG 1.4.1).'],
    ['Anmeldung mit Hochschulkonto vor der ersten Nutzung', 1, 'Eine Hürde unter Zeitdruck, und Gäste oder Neue haben oft noch kein Konto.'],
    ['Schrittliste als Alternative zur Karte', 0, 'Funktioniert einhändig, mit Screenreader und ohne Kartenüberblick.'],
    ['Punkte für schnell gefundene Räume', 1, 'Ein falscher Anreiz: belohnt Hetze statt sicheres Ankommen.'],
    ['Gebäudepläne offline verfügbar', 0, 'Funktioniert im Treppenhaus und im Keller ohne Empfang.'],
    ['Animierter Avatar, der den Weg vorläuft', 1, 'Ablenkende Bewegung, zusätzliche Ladezeit und eine Hürde für bewegungsempfindliche Menschen.']
  ]
};

export function expertiseLab() {
  return `<section class="kk-expert" data-expert>
    <h2>${X.title}</h2><span class="kk-sim">${X.sim}</span><p>${X.intro}</p>
    <fieldset class="kk-expert-aids"><legend>${X.aids}</legend><label><input type="checkbox" data-aid="crit"> ${X.crit}</label><label><input type="checkbox" data-aid="critic"> ${X.critic}</label></fieldset>
    <div class="kk-expert-help" data-help aria-live="polite"></div>
    <h3>${X.brief}</h3>
    <ol class="kk-items">${X.items.map(([t], i) => `<li class="kk-item" data-i="${i}"><p>${t}</p><div class="kk-choices" role="group" aria-label="${esc(t)}"><button type="button" class="kk-choice" data-k="0" aria-pressed="false">${X.ok}</button><button type="button" class="kk-choice" data-k="1" aria-pressed="false">${X.bad}</button></div><p class="kk-fb" aria-live="polite"></p></li>`).join('')}</ol>
    <div class="kk-row"><button type="button" class="btn btn-primary" data-check>${X.check}</button><button type="button" class="btn" data-reset>${X.reset}</button></div>
    <div data-res role="status"></div>
    <details class="kk-space-cmp"><summary>${X.levels}</summary><dl class="kk-forms-dl">${X.levelText.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></details>
    <p class="kk-fb">${X.disclaimer}</p>
  </section>`;
}

export function wireExpertise(root) {
  const box = root.querySelector('[data-expert]');
  if (!box) return;
  const sel = {};
  const help = () => {
    const c = box.querySelector('[data-aid="crit"]').checked, q = box.querySelector('[data-aid="critic"]').checked;
    box.querySelector('[data-help]').innerHTML = (c ? `<div class="kk-note"><strong>${X.critTitle}</strong><ul>${X.crits.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : '') + (q ? `<div class="kk-note"><strong>${X.criticTitle}</strong><ul>${X.questions.map((x) => `<li>${x}</li>`).join('')}</ul></div>` : '');
  };
  box.addEventListener('change', (e) => { if (e.target.matches('[data-aid]')) help(); });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('.kk-choice');
    if (b) { const li = b.closest('.kk-item'); sel[+li.dataset.i] = +b.dataset.k; li.querySelectorAll('.kk-choice').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); return; }
    if (e.target.closest('[data-reset]')) { for (const k in sel) delete sel[k]; box.querySelectorAll('.kk-item').forEach((li) => { li.classList.remove('is-right', 'is-wrong'); li.querySelector('.kk-fb').textContent = ''; li.querySelectorAll('.kk-choice').forEach((x) => x.setAttribute('aria-pressed', 'false')); }); box.querySelector('[data-res]').innerHTML = ''; return; }
    if (!e.target.closest('[data-check]')) return;
    let n = 0, found = 0;
    const weak = X.items.filter((x) => x[1] === 1).length;
    X.items.forEach(([, a, ex], i) => {
      const li = box.querySelector(`.kk-item[data-i="${i}"]`), fb = li.querySelector('.kk-fb');
      if (sel[i] === undefined) { li.classList.remove('is-right', 'is-wrong'); fb.textContent = ''; return; }
      const ok = sel[i] === a; if (ok) n++; if (ok && a === 1) found++;
      li.classList.toggle('is-right', ok); li.classList.toggle('is-wrong', !ok);
      fb.innerHTML = `<strong>${a ? X.bad : X.ok}.</strong> ${ex}`;
    });
    box.querySelector('[data-res]').innerHTML = `<div class="kk-feedback ${n === X.items.length ? 'ok' : 'info'}"><p><strong>${X.result(n, X.items.length)}</strong> ${X.found(found, weak)}</p></div>`;
  });
  help();
}
