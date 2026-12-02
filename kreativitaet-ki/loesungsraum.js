/* Kreativität & KI · Kapitel „KI als Kreativitätsverstärker“: Lösungsraum erkunden (DE und EN)
   Drei Wege zur Ideenfindung im Vergleich. Jede Idee liegt in einer von drei Zonen:
   0 = Gestaltung variieren, 1 = andere Lösung, 2 = Problem neu fassen.
   Die Ideenlisten sind didaktisch konstruiert, keine Ausgaben eines Modells. */
const en = document.documentElement.lang === 'en';
const T = en ? {
  title: 'Explore the solution space',
  intro: 'Brief: a person unfamiliar with the campus needs to reach a replacement room within five minutes. Compare three ways of generating ideas. Each idea lands in one of three zones: does it only vary the design, offer a different solution or reframe the problem?',
  sim: 'Simulation · constructed for teaching',
  conds: ['AI, narrow prompt', 'AI, open prompt', 'Own methods'],
  prompt: 'Prompt or method',
  zones: ['Vary the design', 'Different solution', 'Reframe the problem'],
  zoneShort: ['Design', 'Solution', 'Problem'],
  center: 'Task',
  ideas: 'Ideas (select one)',
  spread: 'Spread across zones',
  of: (n, m) => `${n} of ${m}`,
  why: 'Why this zone?',
  pick: 'Select an idea to see its explanation.',
  reflect: 'Reflection',
  questions: ['Which condition produced the most ideas in the inner zone, and why?', 'Which instruction in the open prompt widened the space?', 'Which of your own methods would you combine with AI, and in which order?'],
  compare: 'Comparison of all three conditions',
  svgLabel: (c, a, b, d) => `Solution space for “${c}”: ${a} ideas vary the design, ${b} offer a different solution, ${d} reframe the problem.`
} : {
  title: 'Lösungsraum erkunden',
  intro: 'Aufgabe: Eine ortsunkundige Person soll bei einem kurzfristigen Raumwechsel in fünf Minuten den Ersatzraum erreichen. Vergleichen Sie drei Wege der Ideenfindung. Jede Idee landet in einer von drei Zonen: Variiert sie nur die Gestaltung, bietet sie eine andere Lösung, oder fasst sie das Problem neu?',
  sim: 'Simulation · didaktisch konstruiert',
  conds: ['KI, enger Prompt', 'KI, offener Prompt', 'Eigene Methoden'],
  prompt: 'Prompt oder Methode',
  zones: ['Gestaltung variieren', 'Andere Lösung', 'Problem neu fassen'],
  zoneShort: ['Gestaltung', 'Lösung', 'Problem'],
  center: 'Aufgabe',
  ideas: 'Ideen (zum Auswählen)',
  spread: 'Verteilung auf die Zonen',
  of: (n, m) => `${n} von ${m}`,
  why: 'Warum diese Zone?',
  pick: 'Wählen Sie eine Idee, um die Erklärung zu sehen.',
  reflect: 'Reflexion',
  questions: ['In welcher Bedingung landen die meisten Ideen in der inneren Zone, und warum?', 'Welche Anweisung im offenen Prompt hat den Raum erweitert?', 'Welche eigene Methode würden Sie mit KI kombinieren, und in welcher Reihenfolge?'],
  compare: 'Vergleich aller drei Bedingungen',
  svgLabel: (c, a, b, d) => `Lösungsraum für „${c}“: ${a} Ideen variieren die Gestaltung, ${b} bieten eine andere Lösung, ${d} fassen das Problem neu.`
};

const C = en ? [
  { p: '“Suggest how we can improve our campus map.”', ideas: [
    ['Higher-contrast map colours', 0, 'The map stays the map. Only its appearance changes.'],
    ['Larger room numbers', 0, 'Better legibility, same principle of orientation.'],
    ['Animated direction arrow', 0, 'A visual detail within the existing solution.'],
    ['Dark mode for the map', 0, 'A display variant of the same map.'],
    ['Auto-zoom to the target building', 0, 'A convenience feature of the map, not a different way of finding the room.'],
    ['Map available offline', 1, 'Solves a different part of the problem (no signal) and goes slightly beyond pure styling.']
  ], note: 'The prompt already names the solution (“the map”). The ideas stay close to it: this is how fixation on a given principle shows in practice.' },
  { p: '“Suggest one analogue, one spatial and one digital principle so that a person unfamiliar with the campus reaches a replacement room within five minutes. Also question the task itself.”', ideas: [
    ['Step-by-step voice guidance', 1, 'A different interaction principle: no need to look at a map.'],
    ['Colour-coded floor guidance', 1, 'A spatial solution inside the building.'],
    ['Paper plan on the door of the old room', 1, 'An analogue solution exactly where people search.'],
    ['QR codes at junctions', 1, 'Digital help at the decision points instead of an overview map.'],
    ['Plan replacement rooms in the same building', 2, 'Questions the task: avoid long moves instead of guiding them.'],
    ['Higher-contrast map colours', 0, 'Even open prompts produce some styling variants.']
  ], note: 'Asking for different kinds of principles and for questioning the task widens the space considerably. The prompt describes the problem, not a solution.' },
  { p: 'Analogy transfer, change of perspective, counter-design and reframing (methods from module 01)', ideas: [
    ['Analogy airport: signpost walking times like gates', 1, 'Analogy transfer from another domain: a different guidance principle.'],
    ['Perspective wheelchair user: accessible route by default', 1, 'Change of perspective leads to a different, more inclusive solution.'],
    ['Counter-design: no app, the lecturer collects the group', 2, 'Deliberately drops the central element (the app) and reframes the problem socially.'],
    ['Announce room changes earlier', 2, 'Shifts the problem: more time instead of faster wayfinding.'],
    ['Buddy system: students on site guide newcomers', 2, 'A social solution that changes the task.'],
    ['Larger room numbers', 0, 'Own ideas also include styling variants. That is fine as long as they are not the only ones.']
  ], note: 'Methods that deliberately break assumptions reach the outer zone most often. They are slower, but they shift the problem itself.' }
] : [
  { p: '„Mach Vorschläge, wie unsere Campus-Karte besser wird.“', ideas: [
    ['Kontrastreichere Kartenfarben', 0, 'Die Karte bleibt die Karte. Nur ihr Aussehen ändert sich.'],
    ['Größere Raumnummern', 0, 'Bessere Lesbarkeit, gleiches Prinzip der Orientierung.'],
    ['Animierter Richtungspfeil', 0, 'Ein visuelles Detail innerhalb der bestehenden Lösung.'],
    ['Dunkelmodus für die Karte', 0, 'Eine Darstellungsvariante derselben Karte.'],
    ['Automatischer Zoom aufs Zielgebäude', 0, 'Eine Komfortfunktion der Karte, kein anderer Weg zum Raum.'],
    ['Karte auch offline verfügbar', 1, 'Löst einen anderen Teil des Problems (kein Empfang) und geht etwas über reine Gestaltung hinaus.']
  ], note: 'Der Prompt nennt die Lösung schon („die Karte“). Die Ideen bleiben nah daran: So zeigt sich Fixierung auf ein vorgegebenes Prinzip in der Praxis.' },
  { p: '„Nenne je ein analoges, ein räumliches und ein digitales Lösungsprinzip, damit eine ortsunkundige Person in fünf Minuten einen Ersatzraum erreicht. Stelle auch die Aufgabe selbst infrage.“', ideas: [
    ['Sprachführung Schritt für Schritt', 1, 'Ein anderes Interaktionsprinzip: kein Blick auf eine Karte nötig.'],
    ['Farbleitsystem am Boden', 1, 'Eine räumliche Lösung im Gebäude.'],
    ['Papierplan an der Tür des alten Raums', 1, 'Eine analoge Lösung genau dort, wo gesucht wird.'],
    ['QR-Codes an Abzweigungen', 1, 'Digitale Hilfe an den Entscheidungspunkten statt einer Übersichtskarte.'],
    ['Ersatzräume im selben Gebäude planen', 2, 'Stellt die Aufgabe infrage: weite Wechsel vermeiden statt sie zu führen.'],
    ['Kontrastreichere Kartenfarben', 0, 'Auch offene Prompts liefern einzelne Gestaltungsvarianten.']
  ], note: 'Die Bitte um verschiedene Arten von Prinzipien und um das Hinterfragen der Aufgabe erweitert den Raum deutlich. Der Prompt beschreibt das Problem, nicht eine Lösung.' },
  { p: 'Analogietransfer, Perspektivwechsel, Gegenentwurf und Umdeutung (Methoden aus Modul 01)', ideas: [
    ['Analogie Flughafen: Gehzeiten wie an Gates ausschildern', 1, 'Analogietransfer aus einer fremden Domäne: ein anderes Leitprinzip.'],
    ['Perspektive Rollstuhl: barrierefreie Route als Standard', 1, 'Der Perspektivwechsel führt zu einer anderen, inklusiveren Lösung.'],
    ['Gegenentwurf: keine App, die Lehrperson holt die Gruppe ab', 2, 'Verzichtet bewusst auf das zentrale Element (die App) und fasst das Problem sozial neu.'],
    ['Raumwechsel früher ankündigen', 2, 'Verschiebt das Problem: mehr Zeit statt schnellerer Wegfindung.'],
    ['Buddy-System: Studierende vor Ort führen Neue', 2, 'Eine soziale Lösung, die die Aufgabe verändert.'],
    ['Größere Raumnummern', 0, 'Auch eigene Ideen enthalten Gestaltungsvarianten. Das ist in Ordnung, solange es nicht die einzigen sind.']
  ], note: 'Methoden, die bewusst Annahmen brechen, erreichen am häufigsten die äußere Zone. Sie brauchen mehr Zeit, verschieben aber das Problem selbst.' }
];

/* Ringgrenzen (Außenradius je Zone), Punktradius je Zone in der Mitte des Rings, Radius der gebogenen Beschriftung.
   Punkte liegen zwischen -35° und 215°, der obere Bereich bleibt für die Beschriftungen frei. */
const CX = 160, CY = 160;
const RING = [64, 104, 150];
const RD = [42, 84, 126];
const RL = [55, 95, 140];
const pos = (zone, k, n) => {
  const span = 250, a = (-35 + (span / n) * (k + 0.5) + zone * 9) * Math.PI / 180;
  return [CX + RD[zone] * Math.cos(a), CY + RD[zone] * Math.sin(a)];
};
const arc = (r) => `M ${CX - r * Math.cos(Math.PI / 5)} ${CY - r * Math.sin(Math.PI / 5)} A ${r} ${r} 0 0 1 ${CX + r * Math.cos(Math.PI / 5)} ${CY - r * Math.sin(Math.PI / 5)}`;

export function solutionSpace() {
  return `<section class="kk-space" data-space>
    <h2>${T.title}</h2><p>${T.intro}</p><span class="kk-sim">${T.sim}</span>
    <div class="kk-space-seg" role="group" aria-label="${T.prompt}">${T.conds.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-c="${i}">${c}</button>`).join('')}</div>
    <p class="kk-space-prompt"><strong>${T.prompt}:</strong> <span data-prompt></span></p>
    <div class="kk-space-grid">
      <figure class="kk-space-fig"><svg viewBox="0 0 320 320" role="img" data-svg></svg></figure>
      <div>
        <h3>${T.ideas}</h3><ol class="kk-space-list" data-list></ol>
        <div class="kk-space-why" data-why aria-live="polite"><p>${T.pick}</p></div>
      </div>
    </div>
    <h3>${T.spread}</h3><div class="kk-space-bars" data-bars></div>
    <p class="kk-space-note" data-note></p>
    <details class="kk-space-cmp"><summary>${T.compare}</summary><div class="kk-table"><table><thead><tr><th></th>${T.zoneShort.map((z) => `<th>${z}</th>`).join('')}</tr></thead><tbody>${C.map((c, i) => `<tr><td>${T.conds[i]}</td>${[0, 1, 2].map((z) => `<td>${c.ideas.filter((d) => d[1] === z).length}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>
    <div class="kk-note"><strong>${T.reflect}</strong><ul>${T.questions.map((q) => `<li>${q}</li>`).join('')}</ul></div>
  </section>`;
}

export function wireSolutionSpace(root) {
  const box = root.querySelector('[data-space]');
  if (!box) return;
  let c = 0, sel = -1;
  const draw = () => {
    const cond = C[c], ideas = cond.ideas, by = [0, 1, 2].map((z) => ideas.filter((d) => d[1] === z));
    box.querySelector('[data-prompt]').textContent = cond.p;
    const counts = by.map((l) => l.length);
    const svg = box.querySelector('[data-svg]');
    svg.setAttribute('aria-label', T.svgLabel(T.conds[c], ...counts));
    let dots = '';
    ideas.forEach((d, i) => {
      const k = by[d[1]].indexOf(d), [x, y] = pos(d[1], k, Math.max(by[d[1]].length, 3));
      dots += `<g class="kk-dot z${d[1]}${i === sel ? ' on' : ''}" data-i="${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === sel ? 13 : 11}"/><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle">${i + 1}</text></g>`;
    });
    svg.innerHTML = `<defs>${RL.map((r, z) => `<path id="kk-arc-${z}" d="${arc(r)}"/>`).join('')}</defs>
      ${[2, 1, 0].map((z) => `<circle class="kk-zone z${z}" cx="${CX}" cy="${CY}" r="${RING[z]}"/>`).join('')}
      ${[0, 1, 2].map((z) => `<text class="kk-zlabel"><textPath href="#kk-arc-${z}" startOffset="50%" text-anchor="middle">${T.zones[z]}</textPath></text>`).join('')}
      <circle class="kk-core" cx="${CX}" cy="${CY}" r="19"/><text class="kk-ctext" x="${CX}" y="${CY + 3.5}" text-anchor="middle">${T.center}</text>${dots}`;
    box.querySelector('[data-list]').innerHTML = ideas.map((d, i) => `<li><button type="button" class="kk-idea z${d[1]}" data-i="${i}" aria-pressed="${i === sel}"><span class="n">${i + 1}</span><span>${d[0]}<small>${T.zones[d[1]]}</small></span></button></li>`).join('');
    box.querySelector('[data-bars]').innerHTML = by.map((l, z) => `<div class="kk-bar"><span>${T.zones[z]}</span><span class="kk-bar-track"><span class="z${z}" style="width:${(l.length / ideas.length) * 100}%"></span></span><b>${T.of(l.length, ideas.length)}</b></div>`).join('');
    box.querySelector('[data-note]').textContent = cond.note;
    box.querySelector('[data-why]').innerHTML = sel >= 0 ? `<p><strong>${sel + 1}. ${ideas[sel][0]}</strong> · ${T.zones[ideas[sel][1]]}</p><p><strong>${T.why}</strong> ${ideas[sel][2]}</p>` : `<p>${T.pick}</p>`;
  };
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]');
    if (b) { c = +b.dataset.c; sel = -1; box.querySelectorAll('[data-c]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); draw(); return; }
    const it = e.target.closest('[data-i]');
    if (it) { sel = +it.dataset.i; draw(); const nb = box.querySelector(`.kk-idea[data-i="${sel}"]`); if (nb && e.target.closest('.kk-idea')) nb.focus(); }
  });
  draw();
}
