/* Creativity & AI · Learning module 02 – data for choice labs, writing labs and the quiz (English) */
export const choiceLabs = {
  typen: {
    intro: 'Margaret Boden distinguishes three forms of creativity. Classify eight designs from the campus context. Some designs combine several forms: choose the defining one.',
    cats: ['Combinational', 'Exploratory', 'Transformational'], pass: 6,
    items: [
      { t: 'The campus app links directions with library loans: on the way to the room it shows which pick-up locker holds the book you ordered.', a: 0, e: 'Two familiar services are connected in a new way. The rules of both services stay the same.' },
      { t: 'A team draws twelve variants of the map view within the existing design system: different zoom levels, legends and markers.', a: 1, e: 'The variants explore possibilities within a fixed set of rules.' },
      { t: 'The app drops the map and guides people with vibration and short voice prompts, so nobody has to look at the screen.', a: 2, e: 'A core assumption of navigation (orientation via a visual map) is abandoned. This changes the rules of the solution space.' },
      { t: 'The cafeteria menu looks like a departure board: dishes "depart" when they are sold out.', a: 0, e: 'A pattern from another domain is combined with familiar content.' },
      { t: 'Within the rules of Material Design, every sensible combination of navigation bar and navigation rail is tried out for tablets.', a: 1, e: 'Systematically exploring a given system is exploratory creativity.' },
      { t: 'Instead of making people search for rooms, the university automatically moves cancelled sessions to a free room in the same building. The app only informs.', a: 2, e: 'The problem itself is redefined: the search is not improved, its cause disappears.' },
      { t: 'An image generator creates 40 poster variants in the university’s prescribed layout grid.', a: 1, e: 'Many variants in a fixed grid: exploratory. Quantity alone does not change the rules.' },
      { t: 'The bike rental service uses weather data and suggests the covered route to the station when it rains.', a: 0, e: 'Two data sources are combined into a new benefit.' }
    ],
    eval: 'Generative models are particularly strong at combinational and exploratory creativity. Transformational ideas usually require deliberately questioning an assumption. That decision remains a human task (Boden 1998).'
  },
  raum: {
    intro: 'Brief: a person unfamiliar with the campus needs to reach a replacement room within five minutes after a short-notice room change. How far does each variant open up the solution space?',
    cats: ['Same solution, different styling', 'Different solution, same problem', 'New understanding of the problem'], pass: 6,
    items: [
      { t: 'The map is recoloured from blue to purple.', a: 0, e: 'A purely visual variant. The solution space stays the same.' },
      { t: 'Larger text and higher contrast in the map view.', a: 0, e: 'Important for legibility, but the same solution in a different style.' },
      { t: 'Voice-guided directions instead of a map.', a: 1, e: 'A different interaction principle solves the same problem.' },
      { t: 'A colour-coded floor guidance system inside the building.', a: 1, e: 'A spatial rather than digital solution for the same task.' },
      { t: 'Offline directions as a numbered list of steps.', a: 1, e: 'A different form of guidance; the problem is still wayfinding.' },
      { t: 'Room planning always assigns replacement rooms in the same building.', a: 2, e: 'Instead of improving wayfinding, long moves are avoided. The problem is reframed.' },
      { t: 'All participants meet at the old room and walk over together with the lecturer.', a: 2, e: 'The task is reinterpreted from individual orientation to a social solution.' },
      { t: 'An animated instead of a static direction arrow.', a: 0, e: 'A visual variation of the same principle.' }
    ],
    eval: 'In studies on design fixation, participants more often adopted the principle they had been shown after seeing AI images (Wadinambiarachchi et al. 2024). With AI suggestions, check whether they only vary the styling or actually offer different solutions or problem framings.'
  },
  claim: {
    intro: 'Research is often quoted in shortened form. Check eight statements: are they supported by the study named, or do they go beyond its findings? Details are in the study library.',
    cats: ['Supported by the study', 'Goes beyond the findings'], pass: 7,
    items: [
      { t: 'In Doshi and Hauser (2024), stories written with access to AI ideas were on average rated as more creative.', a: 0, e: 'This is what the study reports for short fictional texts.' },
      { t: 'Doshi and Hauser show that AI permanently increases the creativity of design teams.', a: 1, e: 'The study examined one-off writing tasks, not design teams and not long-term effects.' },
      { t: 'In the same study, the AI-assisted stories were more similar to each other.', a: 0, e: 'That is the second key finding: higher individual ratings, lower collective diversity.' },
      { t: 'Wadinambiarachchi et al. (2024) found more fixation in the image-generator condition than in the condition without support.', a: 0, e: 'The study reports stronger fixation and fewer, less varied ideas.' },
      { t: 'According to Wadinambiarachchi et al., image generators should never be used in design projects.', a: 1, e: 'The study examines an early ideation phase in a specific setting. A recommendation for all project phases does not follow.' },
      { t: 'Noy and Zhang (2023) observed shorter completion times for professional writing tasks with ChatGPT.', a: 0, e: 'Completion time dropped considerably on average.' },
      { t: 'Noy and Zhang prove that ChatGPT makes UX prototypes more usable.', a: 1, e: 'The study examined writing tasks. It says nothing about the usability of prototypes.' },
      { t: 'In Kumar et al. (2025), advantages during LLM support did not carry over to subsequent work without help.', a: 0, e: 'This is a central finding of the two experiments.' }
    ],
    eval: 'Ask four questions about every statement: Which task? Which people? Which measure? Which time span? Many exaggerations arise when one of these is silently widened.'
  },
  vergleich: {
    intro: 'Two prototypes at a similar level of detail for the same room change were each tested with eight people (fictional data). Which conclusions are justified?',
    table: `<div class="kk-table"><table><caption>Fictional test, 8 people each, same task</caption><thead><tr><th>Measure</th><th>Campus map (designed with AI support)</th><th>Colour-coded guidance (designed without AI)</th></tr></thead><tbody>
      <tr><td>Reached the room within 5 minutes</td><td>6 of 8</td><td>7 of 8</td></tr>
      <tr><td>Completion time (median)</td><td>4:10 min</td><td>3:20 min</td></tr>
      <tr><td>Wrong turns (total)</td><td>9</td><td>4</td></tr>
      <tr><td>Requests for help</td><td>5</td><td>2</td></tr>
      <tr><td>Satisfaction (1–7, mean)</td><td>5.4</td><td>5.1</td></tr>
      <tr><td>Reached the room, people with visual impairments</td><td>1 of 2</td><td>0 of 2</td></tr></tbody></table></div>`,
    cats: ['Justified', 'Not justified'], pass: 6,
    items: [
      { t: 'With the colour-coded guidance there were fewer wrong turns in this test.', a: 0, e: 'A direct description of the data.' },
      { t: 'The colour-coded guidance is the better solution for all users.', a: 1, e: 'Neither person with a visual impairment reached the room with the guidance system. “For all” is not supported.' },
      { t: 'Satisfaction was slightly higher with the map even though performance was worse.', a: 0, e: 'Self-report and observed performance can diverge. Report them separately.' },
      { t: 'The difference in time proves that the guidance system is faster at every university.', a: 1, e: 'Eight people in one building do not allow generalisation to other places.' },
      { t: 'For people with visual impairments, the guidance system needs an addition such as voice guidance. This should be tested specifically.', a: 0, e: 'A justified hypothesis with a clear next test.' },
      { t: 'Because the map was designed with AI, it is less creative.', a: 1, e: 'The data measure wayfinding, not creativity. The origin of a design is not a quality criterion.' },
      { t: 'With eight people per design you can see tendencies, but no reliable effect sizes.', a: 0, e: 'An appropriate assessment of what the data can show.' },
      { t: 'Because both designs were developed to a similar level and tested with the same task, the comparison is fairer than sketch versus finished prototype.', a: 0, e: 'Same level of detail and same task reduce alternative explanations.' }
    ],
    eval: 'Design quality shows in the context of use. Separate observation, self-report and interpretation, state the limits of the test and derive the next decision from them.'
  }
};

export const writeLabs = {
  matrix: [['matrix-idee', 'Your own idea with reasons for the rating', 'chars', 80]],
  ideen: [['divergent', 'Round without AI', 'lines', 4], ['divergent-ai', 'Round with AI', 'lines', 4], ['konvergent', 'Selected approaches with reasons', 'chars', 80]],
  experiment: [['ohne', 'Task A without reference', 'lines', 3], ['mit', 'Task B with reference', 'lines', 3], ['vergleich-ab', 'Comparison of categories and closeness to the reference', 'chars', 80]],
  abschluss: [['plan', 'Task and success criteria', 'chars', 80], ['ergebnisse', 'Findings', 'chars', 80], ['transfer', 'Limits and next decision', 'chars', 80]],
  konvention: [['konv-regeln', 'Rules of the genre', 'lines', 5], ['konv-bruch', 'Broken rule and design', 'chars', 80], ['konv-wert', 'Evaluation of the design', 'chars', 80]]
};
export const ideaStats = (s) => {
  const n = (k) => (s[k] || '').split('\n').filter((l) => l.trim()).length;
  return `<p>Round without AI: <strong>${n('divergent')}</strong> entries · Round with AI: <strong>${n('divergent-ai')}</strong> entries. Compare not only the number but also how many different solution principles emerged.</p>`;
};

export const quizTopics = { 'Understanding creativity': 'kreativitaet', 'AI as amplifier and brake': 'fixierung', 'Reading research': 'forschung', 'Diversity and co-creation': 'kokreation' };
export const quiz = [
  { topic: 'Understanding creativity', q: 'Which two criteria are commonly used to judge a creative idea?', opts: ['Originality and appropriateness', 'Speed and quantity', 'Novelty and beauty', 'Effort and level of detail'], a: 0, e: 'An idea counts as creative if it is new and also suits the task. Quantity or speed are different measures.' },
  { topic: 'Understanding creativity', q: 'What does “press” stand for in Mel Rhodes’ four Ps?', opts: ['The environment in which creativity happens', 'The finished product', 'Time pressure in the project', 'Publishing the idea'], a: 0, e: 'Person, process, product and press: press refers to the environment with its conditions and influences. Module 01 covers the fundamentals.' },
  { topic: 'Understanding creativity', q: 'Which step is divergent?', opts: ['Sketching different solution principles', 'Selecting one solution against fixed criteria', 'Testing a prototype', 'Working out an idea in detail'], a: 0, e: 'Divergent thinking opens up many different possibilities.' },
  { topic: 'Understanding creativity', q: 'What describes convergent thinking?', opts: ['Narrowing ideas down using criteria', 'Opening as many new categories as possible', 'Associating freely without judging', 'Transferring a task into another domain'], a: 0, e: 'In convergent phases you select, combine and decide with reasons.' },
  { topic: 'Understanding creativity', q: 'What is combinational creativity according to Boden?', opts: ['Connecting familiar elements in new ways', 'Fundamentally changing a set of rules', 'Trying every variant within a grid', 'Inventing an idea without any precedent'], a: 0, e: 'Combinational means linking familiar things in a new way, such as directions and library loans.' },
  { topic: 'Understanding creativity', q: 'What characterises transformational creativity?', opts: ['The rules of the solution space are changed', 'Variants arise within the same grid', 'Two familiar services are connected', 'An idea is implemented faster'], a: 0, e: 'Transformational creativity abandons a core assumption, such as navigating without looking at a map.' },
  { topic: 'AI as amplifier and brake', q: 'What can be concluded from an original AI output?', opts: ['The output can be rated as original', 'The system experiences the process subjectively', 'The system had a creative intention', 'The output is automatically appropriate'], a: 0, e: 'The product is what is judged. Statements about a system’s intention or experience do not follow.' },
  { topic: 'AI as amplifier and brake', q: 'What is most likely to widen a solution space?', opts: ['Developing an alternative problem definition', 'Choosing another colour for the same design', 'Working out the design in more detail', 'Generating more variants of the same map view'], a: 0, e: 'A new understanding of the problem opens up other solutions. More variants of the same solution hardly widen the space.' },
  { topic: 'AI as amplifier and brake', q: 'What is a sign of design fixation?', opts: ['Several designs adopt the principle they were shown without change', 'Several designs solve the same task with different principles', 'A design is improved after a test', 'A team works without examples'], a: 0, e: 'Fixation shows when an example people have seen locks in later ideas.' },
  { topic: 'AI as amplifier and brake', q: 'What does automation bias describe?', opts: ['Giving an automated recommendation too much weight', 'Checking a recommendation against observations', 'Building automated tests into the process', 'Deliberately letting an AI make wrong suggestions'], a: 0, e: 'Automation bias is the tendency to accept system suggestions uncritically.' },
  { topic: 'Diversity and co-creation', q: 'How do you compare collective diversity?', opts: ['Compare solution principles across several outputs', 'Only look at the highest-rated design', 'Add up the number of ideas per person', 'Ask the team about satisfaction'], a: 0, e: 'Collective diversity concerns how different all outputs are together, not the quality of a single one.' },
  { topic: 'Reading research', q: 'Which statement does a measurement of completion time support?', opts: ['How long the measured task took', 'How much creative skill grew in the long term', 'How well the solution works in everyday use', 'How original the output is'], a: 0, e: 'A measure only supports statements about what it measures.' },
  { topic: 'Reading research', q: 'What is a control group useful for?', opts: ['It provides a comparison condition for the intervention studied', 'It makes the finding transferable to every discipline', 'It replaces a larger sample', 'It prevents any practice effect'], a: 0, e: 'Without a comparison condition, an effect cannot be attributed to the intervention.' },
  { topic: 'Reading research', q: 'What does a satisfaction survey measure?', opts: ['Reported satisfaction', 'The effectiveness and efficiency actually achieved in a specific task', 'The error rate in the task', 'The originality of the design'], a: 0, e: 'Under ISO 9241-11, satisfaction is one component of usability, but it is collected as self-report. Effectiveness and efficiency are measured from behaviour in the task. The two kinds of data can diverge.' },
  { topic: 'Reading research', q: 'How can long-term skill development be studied?', opts: ['With repeated tasks at several points in time', 'With a single rating of a finished design', 'With a survey straight after the task', 'With the number of ideas in one session'], a: 0, e: 'Development requires measurements at several points in time, ideally also without support.' },
  { topic: 'Reading research', q: 'What makes a good criterion for a wayfinding test?', opts: ['It is observable in the task', 'It describes the desired mood', 'It is phrased as generally as possible', 'It only emerges after the test'], a: 0, e: 'For example: room reached within five minutes, number of wrong turns, requests for help.' },
  { topic: 'Diversity and co-creation', q: 'Which role can AI sensibly take in a critique phase?', opts: ['Suggest counter-assumptions for your own check', 'Replace observation in usability tests', 'Make the final decision', 'Set the evaluation criteria'], a: 0, e: 'AI can challenge assumptions. Checking and deciding remain human tasks.' },
  { topic: 'Diversity and co-creation', q: 'What distinguishes a prototype from an innovation?', opts: ['An innovation is new or improved and has been brought into use or made available to users', 'Every quickly finished prototype is an innovation', 'Innovation always requires AI', 'A prototype must be original, an innovation need not be'], a: 0, e: 'According to the Oslo Manual (OECD/Eurostat 2018), an innovation is a new or improved product or process that differs significantly from previous ones and has been brought into use or made available to users. Proven success is not a requirement.' },
  { topic: 'Diversity and co-creation', q: 'Which note makes human decisions in co-creation traceable?', opts: ['Why a suggestion was rejected against a criterion', 'How many suggestions the system produced', 'Which model was used', 'How long the session lasted'], a: 0, e: 'Reasoned decisions show the human share in the result.' },
  { topic: 'Reading research', q: 'Why should two study conditions last equally long?', opts: ['Otherwise time would be an alternative explanation for differences', 'So that both conditions deliver the same results', 'Because participants would otherwise drop out', 'So that the AI has enough time'], a: 0, e: 'Different durations can explain differences that are wrongly attributed to AI.' },
  { topic: 'AI as amplifier and brake', q: 'What does the “jagged frontier” described by Dell’Acqua, Mollick et al. mean?', opts: ['AI is strong at some tasks that seem hard and weak at some that seem easy', 'AI gets steadily worse as tasks get harder', 'AI is always weaker at creative tasks than at analytical ones', 'Performance depends only on prompt length'], a: 0, e: 'Where the frontier lies depends on the task and the model. Outside it, consultants using AI reached the correct solution less often than those without.' },
  { topic: 'AI as amplifier and brake', q: 'When do you bring AI into SCAMPER or a brainwriting pool?', opts: ['After collecting your own first ideas', 'Before any thinking of your own, to save time', 'Only during final artwork', 'Never, because the methods exclude AI'], a: 0, e: 'Your own first ideas prevent the first AI suggestion from becoming the template.' },
  { topic: 'Diversity and co-creation', q: 'Where does Jon Kolko see the future core contribution of professional design?', opts: ['In judgement: defining problems, understanding context, taking responsibility', 'In producing artefacts faster', 'In operating as many AI tools as possible', 'In avoiding generative AI'], a: 0, e: 'When making becomes accessible to many, reasoned judgement counts. It grows out of designing yourself.' },
  { topic: 'Understanding creativity', q: 'According to Margaret Boden, which kind of surprise marks transformational creativity?', opts: ['An idea shows that something is possible that was thought impossible', 'A rare but familiar outcome occurs', 'A variant uses an unusual colour', 'A design is finished sooner than expected'], a: 0, e: 'Transformational ideas surprise not because they are unlikely, but because they shift what is thinkable at all.' },
  { topic: 'Understanding creativity', q: 'Why are transformational ideas often underrated at first?', opts: ['The standards used to judge them come from the conceptual space the idea changes', 'They are usually less polished', 'Experts reject anything new on principle', 'They only arise by chance'], a: 0, e: 'Judging by old standards makes it hard to see the value of a new rule. So state your criteria explicitly.' },
  { topic: 'Diversity and co-creation', q: 'What does Boden mean by “implemented, not embodied”?', opts: ['Nothing matters to a system, whereas something is at stake for people', 'AI results cannot be printed', 'Computers cannot generate images', 'People think more slowly than computers'], a: 0, e: 'People have needs such as belonging and esteem. That is why people decide whether a result counts.' }
];
