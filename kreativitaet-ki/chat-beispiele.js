const button = (text, attr) => `<button type="button" class="btn" ${attr}>${text}</button>`;
const select = (label, options, attr) => `<label>${label} <select ${attr}>${options.map((name, i) => `<option value="${i}">${name}</option>`).join('')}</select></label>`;
const panel = (id, title, body) => `<section class="kk-demo" data-demo="${id}"><h2>${title}</h2>${body}</section>`;

const quadrants = [
  ['Originell, aber unpraktisch', 36, 16, 'Prüfen Sie, wie die Idee im Alltag nützlicher werden kann.'],
  ['Kreative Lösung', 232, 16, 'Prüfen Sie beide Stärken mit einer konkreten Nutzungsaufgabe.'],
  ['Geringer Mehrwert', 36, 136, 'Überarbeiten Sie das Problemverständnis oder erproben Sie ein anderes Prinzip.'],
  ['Konventionelle Lösung', 232, 136, 'Prüfen Sie, ob eine vertraute Lösung die Aufgabe bereits gut erfüllt.']
];
const examples = [['Animierter Campus-Avatar', 75, 30], ['Karte mit Raumcodes', 30, 80], ['Vibrierende Wegführung', 80, 60], ['Eigene Idee', 50, 50]];
const matrix = () => panel('kreativitaet', 'Kreativitätsmatrix', `
  ${select('Entwurf', examples.map(item => item[0]), 'data-example')}
  <svg class="kk-matrix" viewBox="0 0 448 306" aria-hidden="true">
    ${quadrants.map(([title,x,y],i) => `<g data-quadrant="${i}"><rect x="${x}" y="${y}" width="196" height="120"/><text x="${x+98}" y="${y+(i<2?25:103)}" text-anchor="middle">${title}</text></g>`).join('')}
    <text x="232" y="289" text-anchor="middle">Nützlichkeit →</text>
    <text x="15" y="136" text-anchor="middle" transform="rotate(-90 15 136)">Originalität →</text>
    <path data-guides/><circle data-point r="9"/>
  </svg>
  ${['Originalität','Nützlichkeit'].map((name,i)=>`<label class="kk-slider">${name}<output for="kk-matrix-${i}"></output><input id="kk-matrix-${i}" aria-label="${name}" type="range" min="0" max="100"></label>`).join('')}
  <p data-result aria-live="polite"></p><small>Didaktisches Bewertungsmodell für den gewählten Nutzungskontext.</small>`);

const scatter = (cluster) => {
  const spread = [[39,44],[49,96],[63,66],[66,25],[74,115],[83,75],[94,48],[99,110],[106,86],[113,35],[123,62],[122,100]];
  return `<svg viewBox="15 7 125 126" aria-hidden="true"><circle class="kk-cloud-outline" cx="78" cy="70" r="61"/>
    ${cluster ? '<circle class="kk-cloud-target" cx="78" cy="70" r="27"/>' : ''}
    ${spread.map(([x,y],i)=>`<circle data-idea="${i}" cx="${cluster ? 78+(x-78)*.42 : x}" cy="${cluster ? 70+(y-70)*.42 : y}" r="3.3"/>`).join('')}
    ${cluster ? '<circle class="kk-cloud-anchor" cx="78" cy="70" r="5"/>' : ''}</svg>`;
};
const fixation = () => panel('fixierung','Breite Exploration und Design Fixation', `
  <div class="kk-demo-grid">${['Breite Exploration','Design Fixation'].map((title,i)=>`<figure class="kk-demo-card"><h3>${title}</h3>${scatter(i)}<figcaption>${i?'Varianten einer Campus-Karte':'Karte, Wegmarken, Sprache und weitere Prinzipien'}</figcaption></figure>`).join('')}</div>
  <label class="kk-slider">Ideen je Lösungsraum <output for="kk-cloud-count"></output><input id="kk-cloud-count" aria-label="Ideen je Lösungsraum" type="range" min="1" max="12" value="12"></label>
  <p data-result aria-live="polite"></p><small>Schematischer Vergleich. Die Positionen stehen für die Ähnlichkeit der Ideen.</small>`);

const roles = [
  ['Werkzeug',86,'Das Team definiert den Entwurf. KI hilft bei klar abgegrenzten Arbeitsschritten.'],
  ['Assistenz',72,'Das Team führt. KI liefert Anregungen und Varianten.'],
  ['Ko-Kreation',50,'Das Team und die KI entwickeln Ansätze in abwechselnden Schritten weiter.'],
  ['Kritisches Gegenüber',65,'KI hinterfragt Annahmen und eröffnet andere Perspektiven.'],
  ['Autonomer Generator',18,'KI produziert weitgehend selbstständig. Das Team prüft und wählt aus.']
];
const phases = ['Aufgabe verstehen','Ideen entwickeln','Prototyp ausarbeiten','Entwurf prüfen'];
const roleDemo = () => panel('kokreation','Rollen von Mensch und KI', `
  <div class="kk-role-list">${roles.map(([title,share,detail])=>`<div><h3>${title}</h3><div class="kk-role-bar" style="--human:${share}%"><span>Mensch</span><span>KI</span></div><p>${detail}</p></div>`).join('')}</div>
  <small>Die Balken illustrieren die Rollenverteilung. Sie zeigen keine Messwerte.</small>
  <div class="kk-demo-grid">${select('Projektphase',phases,'data-phase')}${select('KI-Rolle',roles.map(item=>item[0]),'data-role')}</div>
  <label>Warum passt diese Rolle zur Phase? <textarea rows="3" data-reason></textarea></label>
  <p data-result aria-live="polite"></p>`);

const concepts = [
  ['Konventionelles Dashboard','Vertraute Karten und direkte Aufgabenwahl.',['Offene Aufgaben','Nächste Sitzung','Mein Fortschritt'],[1,0,2]],
  ['Räumliche Wissenslandkarte','Navigation über fachliche Beziehungen.',['Lernziel','Übungsraum','Wissenscheck'],[2,0,1]],
  ['Zeitbasierte Interaktion','Navigation entlang der Lernzeit.',['14:00 · Vorbereiten','14:15 · Üben','14:35 · Rückblick'],[0,1,2]],
  ['Dialogoberfläche','Navigation über Fragen und Antworten.',['Was steht an?','Zeig mir eine Übung','Wie weit bin ich?'],[2,1,0]]
];
const responses = [
  ['Offen: zwei Aufgaben. Beginnen Sie mit dem Vergleich der Entwürfe.','Heute um 14:15 Uhr ist Ihre nächste Übung geplant.','Sie haben eine von drei Aufgaben abgeschlossen.'],
  ['Lernziel: Bewertungsmaßstäbe für Entwürfe unterscheiden.','Übung: Bewerten Sie zwei Entwürfe nach Originalität und Nutzen.','Wissenscheck: Was ändert sich, wenn ein Entwurf besser ausgearbeitet ist?'],
  ['Vorbereiten: Lesen Sie die Aufgabenstellung und legen Sie zwei Kriterien fest.','Üben: Bewerten Sie zwei Entwürfe anhand Ihrer Kriterien.','Rückblick: Begründen Sie, welche Auswahl Sie erneut treffen würden.'],
  ['Als Nächstes vergleichen Sie zwei Entwürfe.','Vergleichen Sie die Entwürfe einmal nach Originalität und einmal nach Nutzen.','Sie haben eine von drei Aufgaben abgeschlossen.']
];
const interfaces = () => panel('vielfalt','Vier Interface-Konzepte für dieselbe Lernaufgabe', `
  <p>Probieren Sie aus, wie Sie in jedem Prototyp dieselbe Übung finden. Bewerten Sie anschließend Aussehen und Bedienprinzip getrennt.</p>
  <div class="kk-demo-grid">${concepts.map(([title,description,items,order],i)=>`<article class="kk-demo-card">
    <h3>${title}</h3><p>${description}</p>
    <div class="kk-prototype kk-prototype-${i}">${order.map(j=>button(items[j],`data-action="${j}" aria-pressed="false"`)).join('')}</div>
    <p data-interface-result aria-live="polite">Wählen Sie einen Eintrag.</p>
    ${['Visuelle Originalität','Funktionale Originalität'].map((label,j)=>`<label class="kk-slider">${label}<output for="kk-rating-${i}-${j}"></output><input id="kk-rating-${i}-${j}" aria-label="${label}" type="range" min="0" max="10"></label>`).join('')}
    </article>`).join('')}</div>`);

const frames = [
  ['Aufmerksamkeit','Was lenkt beim Lernen ab, bevor eine Person überhaupt mit der Aufgabe beginnt?','Anregung: Bereiten Sie vor der Sitzung einen ungestörten Arbeitsbereich vor.'],
  ['Umgebung','Wie beeinflusst der Lernort die Konzentration?','Anregung: Machen Sie ruhige und kommunikative Arbeitsbereiche erkennbar.'],
  ['Zeit','Wann fällt der Wiedereinstieg nach einer Unterbrechung schwer?','Anregung: Halten Sie beim Pausieren den nächsten Handlungsschritt fest.'],
  ['Zusammenarbeit','Wie kann eine Lerngruppe gegenseitige Störungen vermeiden?','Anregung: Vereinbaren Sie sichtbare Phasen für stille Arbeit und Rückfragen.']
];
const reframe = () => panel('innovation','Reframing Lab', `
  <p>Ausgangsaufgabe: Entwickeln Sie eine Anwendung, die konzentriertes Lernen unterstützt.</p>
  ${select('Perspektive',frames.map(row=>row[0]),'data-frame')}<p data-result aria-live="polite"></p>
  <label>Eigene Problemfrage <textarea rows="3" data-frame-note></textarea></label>`);
const renderers = { kreativitaet:matrix, matrix, fixierung:fixation, kokreation:roleDemo, vielfalt:interfaces, innovation:reframe };
export const chatExample = id => renderers[id]?.() || '';

export function wireChatExample(container, state, save) {
  const root = container.querySelector('[data-demo]');
  if (!root) return;
  const q = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const result = q('[data-result]');
  const id = root.dataset.demo;
  if (id === 'kreativitaet') {
    const [original, useful] = all('input');
    const example = q('[data-example]');
    const draw = () => {
      const o = Number(original.value), u = Number(useful.value);
      const x = 36 + u * 3.92, y = 256 - o * 2.4;
      const quadrant = (o < 50 ? 2 : 0) + (u < 50 ? 0 : 1);
      q('[data-guides]').setAttribute('d',`M36 ${y}H${x}V256`);
      q('[data-point]').setAttribute('cx',x);
      q('[data-point]').setAttribute('cy',y);
      all('[data-quadrant]').forEach((group,i)=>group.classList.toggle('is-current',i===quadrant));
      all('output').forEach((out,i)=>{out.value=`${[o,u][i]}/100`;});
      result.textContent = `${quadrants[quadrant][0]}. ${quadrants[quadrant][3]}`;
    };
    example.onchange = () => {
      [,original.value,useful.value] = examples[Number(example.value)];
      draw();
    };
    original.oninput = useful.oninput = draw;
    example.onchange();
  }
  if (id === 'fixierung') {
    const input = q('input');
    input.oninput = () => {
      all('[data-idea]').forEach(dot=>{dot.style.visibility=Number(dot.dataset.idea)<Number(input.value)?'visible':'hidden';});
      q('output').value = input.value;
      result.textContent = `Beide Gruppen zeigen ${input.value} ${input.value === '1' ? 'Idee' : 'Ideen'}. ${input.value === '1' ? 'Erhöhen Sie die Anzahl, um die Streuung zu vergleichen.' : 'Links verteilen sich die Ideen, rechts bleiben sie nah an derselben Vorlage.'}`;
    };
    input.oninput();
  }
  if (id === 'kokreation') {
    const phase=q('[data-phase]'), role=q('[data-role]'), note=q('[data-reason]');
    const choices = state.roleChoices ||= {};
    const load = () => {
      const [index,reason] = choices[phase.value] || [0,''];
      role.value=index; note.value=reason;
      result.textContent=`${phases[Number(phase.value)]} · ${roles[index][0]}. ${roles[index][2]}`;
    };
    phase.onchange=load;
    role.onchange=note.oninput=()=>{
      choices[phase.value]=[Number(role.value),note.value]; save(); load();
    };
    load();
  }
  if (id === 'vielfalt') {
    const ratings = state.interfaceRatings ||= {};
    all('article').forEach((card,i)=>{
      const actions=[...card.querySelectorAll('[data-action]')];
      actions.forEach(action=>{action.onclick=()=>{
        actions.forEach(item=>item.setAttribute('aria-pressed',String(item===action)));
        card.querySelector('[data-interface-result]').textContent=responses[i][Number(action.dataset.action)];
      };});
      card.querySelectorAll('input').forEach((input,j)=>{
        input.value=ratings[input.id] ?? 5;
        const out=card.querySelectorAll('output')[j];
        out.value=`${input.value}/10`;
        input.oninput=()=>{ratings[input.id]=input.value;out.value=`${input.value}/10`;save();};
      });
    });
  }
  if (id === 'innovation') {
    const frame=q('[data-frame]'), note=q('[data-frame-note]');
    const notes=state.reframes ||= {};
    frame.onchange=()=>{
      result.textContent=frames[Number(frame.value)].slice(1).join(' ');
      note.value=notes[frame.value] || '';
    };
    note.oninput=()=>{notes[frame.value]=note.value;save();};
    frame.onchange();
  }
}
