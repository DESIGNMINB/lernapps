const conditions = [
  'Eigenständig', 'KI zuerst', 'Eigene Ideen zuerst, danach KI', 'Mensch und KI im Wechsel'
];
const criteria = [
  ['Ideenanzahl', 30], ['Lösungskategorien', 15], ['Originalität', 10],
  ['Ausarbeitung', 10], ['Nutzen', 10], ['Machbarkeit', 10],
  ['Neuartigkeit der Interaktion', 10], ['Vielfalt', 10]
];
const examples = [[8, 4, 6, 5, 6, 7, 5, 7], [14, 4, 5, 7, 6, 7, 5, 4],
  [11, 6, 7, 7, 7, 7, 7, 8], [12, 6, 7, 8, 8, 7, 7, 7]];

const axes = [[2,'Originalität'],[4,'Nutzen'],[7,'Vielfalt'],[6,'Interaktionsinnovation'],[3,'Ausarbeitung']];
const colors = ['#7b8496','#a26db8','#64378c','#20818c'];
const polar = (i, radius) => {
  const angle = i * 2 * Math.PI / axes.length - Math.PI / 2;
  return [240 + Math.cos(angle) * radius, 151 + Math.sin(angle) * radius];
};
const polygon = radii => radii.map((radius,i)=>polar(i,radius).join(',')).join(' ');
const radar = (values, active) => `
  ${[20,40,60,80,100].map(radius=>`<polygon class="kk-radar-grid" points="${polygon(axes.map(()=>radius))}"/>`).join('')}
  ${axes.map(([,label],i)=>{
    const [x,y]=polar(i,100),[tx,ty]=polar(i,121);
    const anchor=i===0?'middle':(i<3?'start':'end');
    return `<path d="M240 151L${x} ${y}"/><text x="${tx}" y="${ty}" text-anchor="${anchor}">${label}</text>`;
  }).join('')}
  ${[0,1,2,3].filter(i=>i!==active).concat(active).map(i=>
    `<polygon class="kk-radar-data" stroke="${colors[i]}" fill="${colors[i]}" stroke-width="${i===active?4:2}" stroke-dasharray="${['','6 3','2 3','10 3'][i]}" points="${polygon(axes.map(([index])=>values[i][index]*10))}"/>`).join('')}`;

export function assessment() {
  return `<section class="kk-assessment">
    <h2>Creativity Research Dashboard</h2>
    <p>Entwickeln Sie eine Hilfe zum konzentrierten Lernen. Halten Sie Briefing, Zeit und Ressourcen in allen Bedingungen vergleichbar. Lassen Sie die Entwürfe im Kurs möglichst anonym und ohne Kenntnis der jeweiligen Bedingung bewerten.</p>
    <p>Die voreingestellten Werte sind fiktive Beispieldaten. Ersetzen Sie sie durch Ihre eigenen Beobachtungen. Die Skalen reichen je nach Kriterium unterschiedlich weit.</p>
    <svg class="kk-radar" viewBox="0 0 480 270" aria-hidden="true"></svg>
    <ul class="kk-radar-legend">${conditions.map((name,i)=>`<li><span style="--series:${colors[i]}"></span>${name}</li>`).join('')}</ul>
    <details><summary>Radarwerte aller Versuchsbedingungen als Tabelle</summary><div class="kk-table-scroll" tabindex="0"><table data-radar-table></table></div></details>
    <div class="kk-graphic-controls">
      <label>Versuchsbedingung <select>${conditions.map((name, i) => `<option value="${i}">${name}</option>`).join('')}</select></label>
      <button class="btn" type="button" data-reset>Beispielwerte wiederherstellen</button>
    </div>
    <div class="kk-assessment-scores">${criteria.map(([name, max], i) =>
      `<label for="score-${i}">${name} <input id="score-${i}" type="${max===10?'range':'number'}" min="0" max="${max}" step="1"></label>
      <output for="score-${i}"></output>`).join('')}</div>
    <p data-assessment-status aria-live="polite"></p>
    <p>Bearbeiten Sie anschließend eine vergleichbare Aufgabe ohne KI. Dokumentieren Sie, welche Ideen und Strategien Sie eigenständig einsetzen konnten.</p>
  </section>`;
}

export function wireAssessment(container, state, save) {
  const panel = container.querySelector('.kk-assessment');
  if (!panel) return;
  const values = state.assessment ||= examples.map(row => [...row]);
  const select = panel.querySelector('select');
  const status = panel.querySelector('[data-assessment-status]');
  const fields = [...panel.querySelectorAll('input')];
  const outputs = [...panel.querySelectorAll('output')];
  const draw = () => {
    panel.querySelector('svg').innerHTML=radar(values,Number(select.value));
    panel.querySelector('[data-radar-table]').innerHTML=`<thead><tr><th scope="col">Versuchsbedingung</th>${axes.map(([,name])=>`<th scope="col">${name}</th>`).join('')}</tr></thead>
      <tbody>${values.map((row,i)=>`<tr><th scope="row">${conditions[i]}</th>${axes.map(([index])=>`<td>${row[index]}/10</td>`).join('')}</tr>`).join('')}</tbody>`;
  };
  const update = () => {
    fields.forEach((field, i) => {
      field.value = values[Number(select.value)][i];
      outputs[i].value = `${field.value}/${criteria[i][1]}`;
    });
    draw();
  };
  fields.forEach((field, i) => {
    field.oninput = () => {
      if (!field.value || !field.validity.valid) return;
      values[Number(select.value)][i] = field.valueAsNumber;
      outputs[i].value = `${field.value}/${criteria[i][1]}`;
      draw();
      save();
    };
    field.onblur = update;
  });
  select.onchange = update;
  panel.querySelector('[data-reset]').onclick = () => {
    const row = Number(select.value);
    values[row] = [...examples[row]];
    save();
    update();
    status.textContent = `Beispielwerte für „${conditions[row]}“ wiederhergestellt.`;
  };
  update();
}
