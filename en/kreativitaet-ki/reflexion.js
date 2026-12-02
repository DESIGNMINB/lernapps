const strategies = [
  ['Reframe the problem','Frame the task from three perspectives. For each, identify an assumption and ask a question that helps me test it.'],
  ['AI as a critical counterpart','Take a critical UX perspective. Challenge my concept, identify unsupported assumptions and blind spots, and ask questions that help me develop my own ideas. Hold back finished solutions until I ask for them.'],
  ['Cross-Domain Transfer','Name three principles from different fields. Explain what can transfer and ask how I might apply each one.'],
  ['Conceptual diversity','Help me group my ideas by interaction principle. Identify gaps and give me prompts for functionally distinct approaches.'],
  ['Break the rules','Identify three implicit rules of the current approach. Ask a reversal question for each and help me assess the implications for users.'],
  ['Creative synthesis','Help me combine the strengths of two ideas. Ask about trade-offs and suggest a testable hypothesis for my next prototype.']
];
const prompts = [
  'Which ideas did I develop myself?',
  'What ideas did AI contribute?',
  'Which assumptions did AI challenge?',
  'Did I explore enough alternatives?',
  'Did an early AI suggestion steer me towards a particular approach?',
  'Which AI suggestions did I deliberately reject?',
  'Is the outcome more original or more polished?',
  'What did I learn that I can apply without AI?'
];
const exampleTask='Design an interactive system that helps students focus while studying.';

export const builder = () => `<section class="kk-demo" data-builder>
  <h2>Create a brief for AI</h2>
  <label for="strategy-task">Design task</label><textarea id="strategy-task" rows="3"></textarea>
  <fieldset><legend>Creative strategy</legend>${strategies.map(([label],i)=>`<label class="kk-strategy"><input type="radio" name="strategy" value="${i}"> ${label}</label>`).join('')}</fieldset>
  <label for="strategy-output">Generated brief</label><textarea id="strategy-output" rows="7" readonly></textarea>
  <button type="button" class="btn" data-copy>Copy brief</button><p role="status"></p>
  </section>`;

export const journal = () => `<section class="kk-demo" data-journal>
  <h2>Reflect on your creative process</h2>
  <div class="kk-demo-grid"><label>Project <select data-project></select></label>
    <button type="button" class="btn" data-new>New project</button></div>
  <label>Project name <input type="text" data-title></label>
  <label>Questions answered <progress max="8" value="0"></progress> <output>0/8</output></label>
  ${prompts.map((prompt,i)=>`<details><summary><span data-check="${i}">○</span> ${prompt}</summary>
    <textarea rows="3" aria-label="${prompt}" data-answer></textarea></details>`).join('')}
  <button type="button" class="btn" data-download>Export journal as Markdown</button>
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
        status.textContent='Brief copied.';
      } catch {
        output.focus();output.select();
        status.textContent='The brief is selected so you can copy it manually.';
      }
    };
    update();
  }

  const book = container.querySelector('[data-journal]');
  if (!book) return;
  const projects = state.journalProjects ||= [{title:'Project 1',answers:Array(8).fill('')}];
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
    project.replaceChildren(...projects.map(({title},i)=>new Option(title.trim() || `Project ${i+1}`,i)));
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
    projects.push({title:`Project ${projects.length+1}`,answers:Array(8).fill('')});
    switchProject(projects.length-1);title.focus();title.select();
  };
  book.querySelector('[data-download]').onclick=()=>{
    const entry=projects[selected];
    const markdown=[`# ${entry.title || 'Creative reflection journal'}`,...prompts.map((prompt,i)=>`## ${prompt}\n\n${entry.answers[i]}`),state.journal ? `## Previous free-form note\n\n${state.journal}` : ''].filter(Boolean).join('\n\n');
    download(markdown,'creative-reflection-journal.md');
  };
  load();
}
