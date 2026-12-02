const strategies = [
  ['Problem neu definieren','Formuliere die Aufgabe aus drei verschiedenen Perspektiven. Lege für jede Perspektive eine Annahme offen und stelle mir eine Frage, mit der ich sie prüfen kann.'],
  ['KI als kritisches Gegenüber','Übernimm eine kritische UX-Fachperspektive. Hinterfrage mein Konzept, benenne unbelegte Annahmen und blinde Flecken und stelle Fragen, die mich zu eigenen Ideen anregen. Warte mit fertigen Lösungsvorschlägen.'],
  ['Cross-Domain Transfer','Nenne drei Prinzipien aus unterschiedlichen Fachgebieten. Erkläre kurz, was sich übertragen lässt, und stelle mir für jedes Prinzip eine Frage zur Anwendung.'],
  ['Konzeptionelle Vielfalt','Hilf mir, meine Ideen nach Bedienprinzip zu sortieren. Benenne fehlende Richtungen und gib mir Impulse für Ansätze, die sich in ihrer Funktion unterscheiden.'],
  ['Regeln aufbrechen','Lege drei implizite Regeln des bisherigen Ansatzes offen. Formuliere für jede eine Umkehrfrage und hilf mir, die Folgen für Nutzende abzuschätzen.'],
  ['Kreative Synthese','Hilf mir, die Stärken zweier vorhandener Ideen zu verbinden. Stelle Rückfragen zu Zielkonflikten und schlage eine überprüfbare Hypothese für meinen nächsten Prototyp vor.']
];
const prompts = [
  'Welche Ideen habe ich selbst entwickelt?',
  'Welche Impulse kamen von der KI?',
  'Welche Annahmen wurden durch KI infrage gestellt?',
  'Habe ich Alternativen ausreichend untersucht?',
  'Hat mich ein früher KI-Vorschlag in eine bestimmte Richtung gelenkt?',
  'Welche KI-Vorschläge habe ich bewusst verworfen?',
  'Ist mein Ergebnis tatsächlich origineller oder besser ausgearbeitet?',
  'Was habe ich gelernt, das ich künftig auch ohne KI anwenden kann?'
];
const exampleTask='Entwickle ein interaktives System, das Studierende beim konzentrierten Lernen unterstützt.';

export const builder = () => `<section class="kk-demo" data-builder>
  <h2>Arbeitsauftrag für die KI erstellen</h2>
  <label for="strategy-task">Designaufgabe</label><textarea id="strategy-task" rows="3"></textarea>
  <fieldset><legend>Kreative Strategie</legend>${strategies.map(([label],i)=>`<label class="kk-strategy"><input type="radio" name="strategy" value="${i}"> ${label}</label>`).join('')}</fieldset>
  <label for="strategy-output">Generierter Arbeitsauftrag</label><textarea id="strategy-output" rows="7" readonly></textarea>
  <button type="button" class="btn" data-copy>Arbeitsauftrag kopieren</button><p role="status"></p>
  </section>`;

export const journal = () => `<section class="kk-demo" data-journal>
  <h2>Reflexion des kreativen Prozesses</h2>
  <div class="kk-demo-grid"><label>Projekt <select data-project></select></label>
    <button type="button" class="btn" data-new>Neues Projekt</button></div>
  <label>Projektname <input type="text" data-title></label>
  <label>Beantwortete Fragen <progress max="8" value="0"></progress> <output>0/8</output></label>
  ${prompts.map((prompt,i)=>`<details><summary><span data-check="${i}">○</span> ${prompt}</summary>
    <textarea rows="3" aria-label="${prompt}" data-answer></textarea></details>`).join('')}
  <button type="button" class="btn" data-download>Tagebuch als Markdown exportieren</button>
  </section>`;

export function wireReflection(container, state, save, download) {
  const block = container.querySelector('[data-builder]');
  if (block) {
    const task = block.querySelector('#strategy-task');
    const output = block.querySelector('#strategy-output');
    const radios = [...block.querySelectorAll('input[type="radio"]')];
    const status = block.querySelector('[role="status"]');
    task.value = state.strategyTask ?? state.ziel ?? exampleTask;
    radios[state.strategyChoice ?? 1].checked = true;
    const update = () => {
      const current = radios.findIndex(radio=>radio.checked);
      output.value = [task.value.trim(),strategies[current][1]].filter(Boolean).join('\n\n');
      status.textContent = '';
    };
    block.addEventListener('input',()=>{
      state.strategyTask=task.value;
      state.strategyChoice=radios.findIndex(radio=>radio.checked);
      save();update();
    });
    block.querySelector('[data-copy]').onclick=async()=>{
      try {
        await navigator.clipboard.writeText(output.value);
        status.textContent='Arbeitsauftrag kopiert.';
      } catch {
        output.focus();output.select();
        status.textContent='Der Arbeitsauftrag ist markiert und kann manuell kopiert werden.';
      }
    };
    update();
  }

  const book = container.querySelector('[data-journal]');
  if (!book) return;
  const projects = state.journalProjects ||= [{title:'Projekt 1',answers:Array(8).fill('')}];
  const project = book.querySelector('[data-project]');
  const title = book.querySelector('[data-title]');
  const answers = [...book.querySelectorAll('textarea')];
  let selected = state.activeJournalProject ?? 0;
  const updateCount = () => {
    const count = answers.filter(field=>field.value.trim()).length;
    book.querySelector('progress').value=count;
    book.querySelector('output').value=`${count}/8`;
    answers.forEach((field,i)=>{book.querySelector(`[data-check="${i}"]`).textContent=field.value.trim()?'✓':'○';});
  };
  const names = () => {
    project.replaceChildren(...projects.map(({title},i)=>new Option(title.trim() || `Projekt ${i+1}`,i)));
    project.value=selected;
  };
  const load = () => {
    title.value=projects[selected].title;
    answers.forEach((field,i)=>{field.value=projects[selected].answers[i];field.closest('details').open=false;});
    names();updateCount();
  };
  title.oninput=()=>{projects[selected].title=title.value;names();save();};
  answers.forEach((field,i)=>{field.oninput=()=>{projects[selected].answers[i]=field.value;updateCount();save();};});
  const switchProject = index => {selected=index;state.activeJournalProject=index;save();load();};
  project.onchange=()=>switchProject(Number(project.value));
  book.querySelector('[data-new]').onclick=()=>{
    projects.push({title:`Projekt ${projects.length+1}`,answers:Array(8).fill('')});
    switchProject(projects.length-1);title.focus();title.select();
  };
  book.querySelector('[data-download]').onclick=()=>{
    const entry=projects[selected];
    const markdown=[`# ${entry.title || 'Kreativitätstagebuch'}`,...prompts.map((prompt,i)=>`## ${prompt}\n\n${entry.answers[i]}`),state.journal ? `## Bisherige freie Notiz\n\n${state.journal}` : ''].filter(Boolean).join('\n\n');
    download(markdown,'kreativitaetstagebuch.md');
  };
  load();
}
