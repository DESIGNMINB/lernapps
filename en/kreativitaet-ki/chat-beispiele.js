const button = (text, attr) => `<button type="button" class="btn" ${attr}>${text}</button>`;
const select = (label, options, attr) => `<label>${label} <select ${attr}>${options.map((name, i) => `<option value="${i}">${name}</option>`).join('')}</select></label>`;
const panel = (id, title, body) => `<section class="kk-demo" data-demo="${id}"><h2>${title}</h2>${body}</section>`;

const quadrants = [
  ['Original but impractical', 36, 16, 'Explore how the idea can be more useful in practice.'],
  ['Creative solution', 232, 16, 'Test both strengths on a concrete task.'],
  ['Limited added value', 36, 136, 'Reframe the problem or try a different principle.'],
  ['Conventional solution', 232, 136, 'Check whether a familiar solution already serves the task well.']
];
const examples = [['Animated campus avatar', 75, 30], ['Map with room codes', 30, 80], ['Vibration-based directions', 80, 60], ['Your own idea', 50, 50]];
const matrix = () => panel('kreativitaet', 'Creativity matrix', `
  ${select('Design', examples.map(item => item[0]), 'data-example')}
  <svg class="kk-matrix" viewBox="0 0 448 306" aria-hidden="true">
    ${quadrants.map(([title,x,y],i) => `<g data-quadrant="${i}"><rect x="${x}" y="${y}" width="196" height="120"/><text x="${x+98}" y="${y+(i<2?25:103)}" text-anchor="middle">${title}</text></g>`).join('')}
    <text x="232" y="289" text-anchor="middle">Usefulness →</text>
    <text x="15" y="136" text-anchor="middle" transform="rotate(-90 15 136)">Originality →</text>
    <path data-guides/><circle data-point r="9"/>
  </svg>
  ${['Originality','Usefulness'].map((name,i)=>`<label class="kk-slider">${name}<output for="kk-matrix-${i}"></output><input id="kk-matrix-${i}" aria-label="${name}" type="range" min="0" max="100"></label>`).join('')}
  <p data-result aria-live="polite"></p><small>A teaching model for assessing ideas in context.</small>`);

const scatter = (cluster) => {
  const spread = [[39,44],[49,96],[63,66],[66,25],[74,115],[83,75],[94,48],[99,110],[106,86],[113,35],[123,62],[122,100]];
  return `<svg viewBox="15 7 125 126" aria-hidden="true"><circle class="kk-cloud-outline" cx="78" cy="70" r="61"/>
    ${cluster ? '<circle class="kk-cloud-target" cx="78" cy="70" r="27"/>' : ''}
    ${spread.map(([x,y],i)=>`<circle data-idea="${i}" cx="${cluster ? 78+(x-78)*.42 : x}" cy="${cluster ? 70+(y-70)*.42 : y}" r="3.3"/>`).join('')}
    ${cluster ? '<circle class="kk-cloud-anchor" cx="78" cy="70" r="5"/>' : ''}</svg>`;
};
const fixation = () => panel('fixierung','Broad exploration and design fixation', `
  <div class="kk-demo-grid">${['Broad exploration','Design fixation'].map((title,i)=>`<figure class="kk-demo-card"><h3>${title}</h3>${scatter(i)}<figcaption>${i?'Variants of a campus map':'Map, markers, voice and other principles'}</figcaption></figure>`).join('')}</div>
  <label class="kk-slider">Ideas per solution space <output for="kk-cloud-count"></output><input id="kk-cloud-count" aria-label="Ideas per solution space" type="range" min="1" max="12" value="12"></label>
  <p data-result aria-live="polite"></p><small>Illustrative comparison. Positions represent similarity between ideas.</small>`);

const roles = [
  ['Tool',86,'The team defines the design. AI handles specific steps.'],
  ['Assistant',72,'The team leads. AI suggests ideas and variations.'],
  ['Co-creation',50,'The team and AI take turns refining approaches.'],
  ['Critical counterpart',65,'AI challenges assumptions and offers other perspectives.'],
  ['Autonomous generator',18,'AI generates largely independently. The team reviews and selects.']
];
const phases = ['Understand the task','Generate ideas','Refine a prototype','Review the design'];
const roleDemo = () => panel('kokreation','Human and AI roles', `
  <div class="kk-role-list">${roles.map(([title,share,detail])=>`<div><h3>${title}</h3><div class="kk-role-bar" style="--human:${share}%"><span>Human</span><span>AI</span></div><p>${detail}</p></div>`).join('')}</div>
  <small>The bars illustrate the roles rather than measured proportions.</small>
  <div class="kk-demo-grid">${select('Project phase',phases,'data-phase')}${select('AI role',roles.map(item=>item[0]),'data-role')}</div>
  <label>Why does this role fit the phase? <textarea rows="3" data-reason></textarea></label>
  <p data-result aria-live="polite"></p>`);

const concepts = [
  ['Conventional dashboard','Familiar cards and direct task selection.',['Open tasks','Next session','My progress'],[1,0,2]],
  ['Spatial knowledge map','Navigate through relationships between topics.',['Learning objective','Practice space','Knowledge check'],[2,0,1]],
  ['Time-based interaction','Navigate along a study timeline.',['14:00 · Prepare','14:15 · Practise','14:35 · Review'],[0,1,2]],
  ['Conversational interface','Navigate through questions and answers.',['What is next?','Show me an exercise','How far have I got?'],[2,1,0]]
];
const responses = [
  ['Two tasks remain. Start by comparing the designs.','Your next exercise is today at 14:15.','You have completed one of three tasks.'],
  ['Learning objective: distinguish criteria for evaluating designs.','Exercise: assess two designs for originality and usefulness.','Knowledge check: what changes when a design is more polished?'],
  ['Prepare: read the brief and select two criteria.','Practise: assess two designs using your criteria.','Review: explain which choice you would make again.'],
  ['Your next step is to compare two designs.','Compare the designs first for originality and then for usefulness.','You have completed one of three tasks.']
];
const interfaces = () => panel('vielfalt','Four interface concepts for the same learning task', `
  <p>Find the same exercise in each prototype. Then rate the appearance and interaction separately.</p>
  <div class="kk-demo-grid">${concepts.map(([title,description,items,order],i)=>`<article class="kk-demo-card">
    <h3>${title}</h3><p>${description}</p>
    <div class="kk-prototype kk-prototype-${i}">${order.map(j=>button(items[j],`data-action="${j}" aria-pressed="false"`)).join('')}</div>
    <p data-interface-result aria-live="polite">Choose an item.</p>
    ${['Visual originality','Functional originality'].map((label,j)=>`<label class="kk-slider">${label}<output for="kk-rating-${i}-${j}"></output><input id="kk-rating-${i}-${j}" aria-label="${label}" type="range" min="0" max="10"></label>`).join('')}
    </article>`).join('')}</div>`);

const frames = [
  ['Attention','What distracts someone before they even begin the task?','Idea: set up a distraction-free workspace before the session.'],
  ['Environment','How does the setting affect concentration?','Idea: distinguish quiet and collaborative work areas.'],
  ['Time','When is it hard to resume after an interruption?','Idea: write down the next action before pausing.'],
  ['Collaboration','How can a study group avoid interrupting one another?','Idea: agree on visible periods for quiet work and questions.']
];
const reframe = () => panel('innovation','Reframing Lab', `
  <p>Starting brief: design an application that supports focused study.</p>
  ${select('Perspective',frames.map(row=>row[0]),'data-frame')}<p data-result aria-live="polite"></p>
  <label>Your own problem statement <textarea rows="3" data-frame-note></textarea></label>`);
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
      result.textContent = `Both groups show ${input.value} ${input.value === '1' ? 'idea' : 'ideas'}. ${input.value === '1' ? 'Increase the count to compare dispersion.' : 'Ideas spread out on the left and cluster around one reference on the right.'}`;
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
