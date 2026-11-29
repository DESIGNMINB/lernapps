/* Additional “Try it” exercises, inspired by the StoryLab collection, revised for accuracy. */

// 01 Plot and causality · sort the Story Spine (correct order = index 0 … 6)
export const spineSort = {
  items: [
    'Once upon a time … there was a student at HKA who took the tram to the university every day.',
    'Every day … she bought her ticket at a slow machine that accepted only a few payment methods.',
    'Until one day … the machine kept her card while the tram pulled in.',
    'Because of that … she was late for the introduction to exam registration and had to apply for admission retrospectively.',
    'Because of that … she described the incident in a survey with which the transport company examined its ticket purchase.',
    'Until finally … the design team shortened the purchase to a single tap on the smartphone.',
    'And ever since then … many students get on without queuing at the machine first.'
  ],
  start: [4, 0, 6, 2, 5, 1, 3],
  success: 'Correct. Every “Because of that” sentence follows from the sentence before: the retained card causes the delay, the delay is the reason for her feedback, and the feedback feeds into the revision.',
  hint: (pos) => `Check from position ${pos} onwards: which sentence provides the reason for the next one? A “Because of that” needs a cause immediately before it.`
};

// 02 Character · hero’s journey in UX
export const heroJourney = {
  stations: [
    ['Ordinary world', 'The team plans shifts with paper lists and several spreadsheets.'],
    ['Call to adventure', 'After a planning error the team leader looks for a digital tool.'],
    ['Meeting the mentor', 'A short introduction leads her to a first success with her own data.'],
    ['Decisive ordeal', 'For the first time she plans a real week and presents the plan to the team.'],
    ['Return with the elixir', 'She works confidently with the tool and shows it to a colleague from another department.']
  ],
  feedback: 'Pay attention to who changes: the team leader becomes more confident and relaxed. The product stays the same and takes on the role of the mentor.'
};

// 02 Character · archetypes in the “KlimaMobil” case
export const archetypes = {
  intro: 'KlimaMobil is a fictional app that combines train, rental bike and car sharing into one route in Karlsruhe. Assign the matching cast to each role.',
  roles: [
    ['Heroine', 'Elena, 29, commutes to work every day and wants to arrive on time.', 'She pursues the goal and changes over the course of the story.'],
    ['Mentor', 'The KlimaMobil app with its route suggestions.', 'The mentor provides tools and orientation; the heroine has to act herself.'],
    ['Shadow', 'Rush-hour traffic jams and looking for a parking space.', 'The antagonist does not have to be a person. Here it is conditions that endanger Elena’s goal.'],
    ['Threshold guardian', 'Driving licence check and entering payment details during registration.', 'The hurdle stands before the new world. Good design makes it understandable instead of hiding it.']
  ]
};

// 02 Character · levels of conflict (verbal levels instead of scores)
export const conflictLevels = [
  ['innen', 'Inner conflict', 'Doubt, fear of making mistakes, being overwhelmed'],
  ['sozial', 'Social conflict', 'Resistance in the team, contradictory wishes of those involved'],
  ['system', 'Systemic conflict', 'Legacy systems, rigid requirements, deadlines']
];
export const conflictSteps = ['none', 'low', 'clear', 'strong'];

// 05 Perspective · show, don’t tell
export const showTell = [
  ['Claim: “Our banking app is quick and easy.”', [
    'The app is based on a modern framework and loads content in the background.',
    'Users tap “Send” to make a transfer.',
    'At the supermarket checkout, Jana confirms the payment with a glance at her phone before the cashier has even torn off the receipt.'
  ], 2, 'The third version shows a situation in which the speed becomes tangible. The others describe technology or a feature.'],
  ['Claim: “The new ward software takes the load off the nursing staff.”', [
    'The interface was revised according to ISO 9241.',
    'Miriam used to fetch files from the ward office several times a night. Now she reads the values at the bedside and has time to answer a patient.',
    'The new version has fewer menu items and looks tidier.'
  ], 1, 'The second version shows a nurse in a concrete situation before and after. The standard and the number of menu items are evidence for experts, not a scene.'],
  ['Claim: “Our learning portal motivates students.”', [
    'The portal offers over 100 modules and a points system.',
    'The portal makes learning fun, and grades improve.',
    'On the tram, Felix solves one more exercise and sends the next one to a fellow student.'
  ], 2, 'The third version shows motivation as action. The second only asserts an effect, the first lists features.']
];

// 06 Visual storytelling · cafeteria storyboard
export const shotSizes = [
  ['totale', 'Long shot', 'shows the space and gives context'],
  ['halbnah', 'Medium shot', 'shows action and body language'],
  ['nah', 'Close-up', 'shows facial expression and emotion'],
  ['detail', 'Detail', 'shows an object or the interface']
];
export const storyboard = [
  { title: 'Place and situation', scene: 'Lunchtime in the cafeteria: the entrance hall is full, there are long queues at the counters.', answer: 'totale', img: 'mensa-1-totale', alt: 'Long shot: crowded cafeteria entrance hall with long queues at the counters',
    why: 'The long shot establishes the place. The audience sees how crowded it is before getting to know a single character.' },
  { title: 'Conflict', scene: 'Lukas glances at the clock in a hurry. His exam starts in 15 minutes.', answer: 'nah', img: 'mensa-2-nah', alt: 'Close-up: student looks worriedly at his wristwatch, the queue behind him is blurred',
    why: 'The close-up makes the time pressure visible in his face. This is where the question arises whether he will make it.' },
  { title: 'Interaction', scene: 'His thumb taps “Express pick-up”, a QR code appears.', answer: 'detail', img: 'mensa-3-detail', alt: 'Detail: thumb taps a smartphone showing a QR code',
    why: 'The detail shows exactly the moment in which the interface helps. In a UX story this is the turning point.' },
  { title: 'Result', scene: 'Lukas takes his food, smiles and heads towards the lecture hall.', answer: 'halbnah', img: 'mensa-4-halbnah', alt: 'Medium shot: student takes a tray at the counter with relief',
    why: 'The medium shot shows action and body language at the same time: he gets his food and is already on his way.' }
];

// 07 Transmedia · Jenkins’ seven principles
export const jenkins = [
  ['Spreadability and drillability', 'Content can easily be shared. Anyone who wants to know more can go into depth.', 'A short teaser on social media leads to detailed project documentation.'],
  ['Continuity and multiplicity', 'The storyworld remains coherent. At the same time, deliberately different versions are possible.', 'A design system keeps terms and components consistent across web, app and watch.'],
  ['Immersion and extractability', 'The audience immerses itself in the world and takes parts of it into everyday life.', 'A watch complication is a reminder of a small habit from the app.'],
  ['Worldbuilding', 'The world is richer than a single story can show.', 'A customer journey map shows all the places and channels where someone comes into contact with the service.'],
  ['Seriality', 'The story is told in parts that make you curious about the next one.', 'An onboarding unlocks new features after first successes.'],
  ['Subjectivity', 'The same events are told from different points of view.', 'An application shows administration, team and customers each their own view of the same process.'],
  ['Performance', 'The audience contributes its own contributions to the world.', 'Users share their own templates that others can adopt.']
];

// 03 Dramaturgy · pitch example
export const keynote = 'At Macworld in January 2007, Steve Jobs announced three new products: a widescreen iPod, a mobile phone and an internet communicator. He repeated the list several times until he revealed that these were not three devices but a single one: the iPhone. The list builds up an expectation; the reveal is the turning point of the presentation. For a pitch of your own this means: lead the audience to a question before you show the answer. The twist only works if the product lives up to it.';

// Introduction · feature list or story
export const lisa = {
  features: ['Calendar syncs in real time', 'Meeting rooms can be rebooked from the watch', 'The team is notified automatically', 'Available for iOS and Android'],
  story: 'Monday, 7:45 a.m. Lisa is standing at the bus stop with her son when her meeting is brought forward by an hour. In the past she would now have opened four apps and made two phone calls. Today a glance at her watch is enough: she sees the change, rebooks the room, and her team is informed automatically. The bus arrives, and Lisa has both hands free.',
  note: 'Both versions describe the same features. The story shows a person with a goal, an obstacle and a change. This makes it clear in which situation a feature helps. A product story should be based on observed situations, otherwise it promises more than the product delivers.'
};

// Story builder · loadable examples (fictional, without success figures)
export const spineExamples = [
  { id: 'case', label: 'UX case study “Buying a ticket on the move”', values: {
    titel: 'Buying a ticket on the move (fictional example)',
    ausgangslage: 'Elena commutes to Karlsruhe by train every day and buys her ticket shortly before departure in the transport association’s app.',
    gewohnheit: 'She searches through a fare overview with zones and discounts, often while walking and with one hand.',
    ausloeser: 'One morning the payment process aborts while the train pulls in.',
    folge: 'Elena gets on without a valid ticket and tries to repeat the purchase on the train.',
    zuspitzung: 'Interviews and observations at the station show: many commuters buy under time pressure and one-handed. Choosing the fare is the biggest hurdle.',
    entscheidung: 'The team replaces the fare overview with a selection of saved routes and tests a prototype that can be operated with the thumb.',
    ergebnis: 'In the fictional follow-up test, all participants buy their ticket while walking without aborting. It remains open whether the process also works with a weak network.'
  } },
  { id: 'pitch', label: 'Pitch “Cafeteria app against food waste”', values: {
    titel: 'Cafeteria app against food waste (fictional pitch)',
    ausgangslage: 'The cafeteria management wants to throw away less food without students having to give up spontaneous decisions.',
    gewohnheit: 'The kitchen plans quantities based on experience. Students only decide at the counter what they eat.',
    ausloeser: 'A petition by the student council criticises the amount of food waste.',
    folge: 'The cafeteria looks for a way to know demand earlier.',
    zuspitzung: 'Conversations show: students do not want to plan days in advance. Long queues annoy them more than a limited choice.',
    entscheidung: 'The team designs a same-morning pre-order with a display of free pick-up times. Those who order in time collect loyalty points.',
    ergebnis: 'A pilot semester is to show whether the amount of waste decreases and the waiting time becomes shorter. The metrics are defined before the start.'
  } }
];

// 02 Character · four basic needs (Riemann-Thomann model), as a rule of thumb
export const needs = [
  { key: 'sicherheit', name: 'Security and stability', pole: 'Permanence', desc: 'Reliability, order, predictability', question: 'Can I rely on it?' },
  { key: 'gemeinschaft', name: 'Community and belonging', pole: 'Closeness', desc: 'Relationship, exchange, belonging', question: 'Who do I share this with?' },
  { key: 'freiheit', name: 'Freedom and independence', pole: 'Distance', desc: 'Self-determination, own paths, control', question: 'Do I decide for myself?' },
  { key: 'entfaltung', name: 'Development and change', pole: 'Change', desc: 'Trying new things, growing, variety', question: 'What new things can I experience or learn?' }
];
export const needsMatch = {
  intro: 'The same feature, the cafeteria app’s express pick-up, is told four times. Which need does each sentence mainly address?',
  sentences: [
    'Before the exam, Lukas knows exactly when his food will be ready and gets to the lecture hall on time.',
    'Lena orders for her study group too, and after five minutes they are all sitting at the table together.',
    'Between two lectures, Jonas decides for himself when to eat, without having to adapt to peak times.',
    'Every week Mia tries a dish from the new world cuisine series that the app suggests to her.'
  ],
  done: 'Correctly assigned. A feature can address each of the four needs. Which version works depends on what mattered to your target group in research.'
};
