/* Chapters “Emotional Design & Affective Computing”.
   Sections: { h, p: [paragraphs], list, img: [image keys], fig: diagram key, demo, table } */
export const chapters = [
  {
    id: 'emotionen', title: 'How People Feel', period: 'Part 1 · Psychological foundations', icon: 'heart',
    lead: 'If you want to design or measure feelings, you need a model of what emotions are. Psychology offers two large families: categorical models with a few basic emotions and dimensional models that locate feelings in a space.',
    sections: [
      { h: 'Emotion, mood, affect', p: [
        'In everyday life the terms are often used interchangeably, but not in research. An <b>emotion</b> is a short reaction related to an occasion: anger about a declined payment. A <b>mood</b> lasts longer and often has no clear trigger. <b>Affect</b> is the umbrella term for all emotional states.',
        'This matters for design: an interface rarely triggers deep feelings, but it colours moments. A single error message can turn slight tension into anger, a successful piece of feedback can turn uncertainty into relief.'
      ] },
      { h: 'Categorical models: basic emotions according to Ekman', p: [
        'In 1971 Paul Ekman and Wallace V. Friesen showed people in Papua New Guinea photos of facial expressions and concluded that some expressions are recognised across cultures. This gave rise to the idea of <b>basic emotions</b>: joy, sadness, anger, fear, surprise and disgust, later supplemented by contempt. Ekman summarised the arguments in 1992 in the essay “An argument for basic emotions”.',
        'Categorical models are vivid and easy to code. That is why many emotion recognition systems still build on them today: they assign a face to one of six or seven classes.'
      ], table: {
        head: ['Basic emotion', 'Typical occasion in the interface', 'Possible design response'],
        rows: [
          ['Joy', 'Task done, goal achieved', 'Confirm success, celebrate briefly, do not overdo it'],
          ['Anger', 'Data lost, process blocked', 'Name the cause, offer a solution, save entries'],
          ['Fear', 'Payment, deletion, data protection', 'Show security, allow undo'],
          ['Surprise', 'Unexpected behaviour', 'Explain what happened and why'],
          ['Sadness', 'Farewell, loss, cancellation', 'Phrase respectfully and without pressure'],
          ['Disgust', 'Intrusive advertising, deception', 'Avoid: trust is hard to regain']
        ] } },
      { h: 'Dimensional models: Russell’s circumplex model', p: [
        'In 1980 James A. Russell proposed not sorting feelings into boxes but arranging them in a circle of two dimensions. The horizontal axis is <b>valence</b>: how pleasant or unpleasant something feels. The vertical axis is <b>arousal</b> (excitement, activation): how calm or agitated you are.',
        'Excitement lies top right (pleasant and activated), contentment bottom right (pleasant and calm), distress top left, depression bottom left. The advantage: nuances and mixtures can also be located. For interfaces the model is particularly useful because many moments do not trigger a clear basic emotion, but they are certainly pleasant or unpleasant, calming or exciting.'
      ], fig: 'circumplex' },
      { h: 'Try it out: placing moments', p: ['In the exercise <a href="#u-circumplex">Ex. 1 Circumplex</a> you drag cards with typical interface moments such as “Error 500” or “Successful checkout” onto the coordinate system. With the keyboard you move the cards with the arrow keys.'] },
      { h: 'Criticism: faces are not displays of feelings', p: [
        'The assumption that feelings can be reliably read from the face is controversial. In 2019, in “Emotional Expressions Reconsidered”, Lisa Feldman Barrett and colleagues evaluated a large part of the research on this. Their result: people do not reliably smile when they are happy, and a frown does not reliably mean anger. The same facial expression can mean different things depending on situation, person and culture.',
        'Barrett and colleagues tested four criteria: reliability (does the expression regularly occur with the emotion?), specificity (does it only occur with this emotion?), generalisability (does this hold across cultures?) and validity (does it really show the inner state?). They considered none of the criteria to be sufficiently met.',
        'For media informatics this means: a system can recognise facial movements, but not reliably what a person feels. Parts 4 and 6 take up this point again.'
      ] }
    ],
    task: { title: 'Your observation', text: 'Think of a moment when you were annoyed or pleased by an app or website.', fields: ['Where would you place the moment in the circumplex (valence, arousal)?', 'Could a camera have recognised your feeling from your face? Why or why not?'] },
    merke: [
      'Categorical models (Ekman) work with a few basic emotions such as joy, anger, fear, sadness, surprise and disgust.',
      'The circumplex model (Russell 1980) arranges feelings by valence (pleasant to unpleasant) and arousal (calm to activated).',
      'For interfaces the dimensional model is often more useful because it captures nuances.',
      'Barrett et al. (2019): facial movements are not a reliable indication of feelings.'
    ]
  },
  {
    id: 'joy', title: 'From a Usability Focus to Joy of Use', period: 'Part 2 · Design levels', icon: 'spark',
    lead: 'A product can be operated without errors and still inspire nobody. In “Emotional Design” (2004) Don Norman describes three levels at which design works: visceral, behavioural and reflective.',
    sections: [
      { h: 'Why feelings matter for usability', p: [
        'Norman begins his book with three teapots from his collection: a deliberately unusable one, a beautiful one and a cleverly constructed one. He owns them although only one of them is really practical. His thesis: we do not judge things only by how well they work.',
        'As early as 1995, Masaaki Kurosu and Kaori Kashimura had observed that test participants also considered more beautifully designed ATM interfaces easier to use. What was measured was <i>perceived</i>, not actual usability. Norman bases his sentence “Attractive things work better” on this <b>aesthetic-usability effect</b>: positive feelings can make people more patient and more flexible in their thinking in many situations, so that small hurdles carry less weight. How strong this is depends on task and context.'
      ], img: ['objekte'] },
      { h: 'The three levels according to Norman', table: {
        head: ['Level', 'What it is about', 'Guiding question', 'Example in the interface'],
        rows: [
          ['Visceral', 'First impression, unconscious and fast: form, colour, sound', 'How does it look at first glance?', 'Colour world, typography, illustration, start screen'],
          ['Behavioural', 'Experience during use: function, understandability, control', 'How does it feel to work with it?', 'Clear feedback, fast response, undo'],
          ['Reflective', 'Conscious reflection: meaning, self-image, memory', 'What does it say about me, what do I remember?', 'Making progress visible, sharing successes, personal story']
        ] }, fig: 'ebenen' },
      { h: 'Try it out: three switches, three levels', p: ['The learning dashboard below is deliberately bare. Switch on the levels one at a time and observe what changes. The explanation under the dashboard names what each level contributes.'], demo: 'ebenen' },
      { h: 'Pragmatic and hedonic quality', p: [
        'Marc Hassenzahl distinguishes two kinds of quality. <b>Pragmatic quality</b> describes how well a product helps to achieve goals: efficiently, understandably, controllably. <b>Hedonic quality</b> describes how stimulating it is and how well you can identify with it. This is measured, for example, with the AttrakDiff questionnaire (Hassenzahl, Burmester and Koller 2003).',
        'The widely used <b>User Experience Questionnaire (UEQ)</b> by Laugwitz, Held and Schrepp (2008) takes up both sides: perspicuity, efficiency and dependability are pragmatic, stimulation and novelty hedonic, plus attractiveness. You learn how to use the UEQ in the <a href="../ux-evaluation/#messen">UX &amp; Evaluation module, chapter on measuring and questionnaires</a>.'
      ] },
      { h: 'Joy of use is not icing on the cake', p: [
        'Joy of use does not come from confetti alone. If you cover a poor behavioural level with pretty animations, you disappoint people at the latest with the second error. The order is therefore usually: first make the behavioural level solid, then design the visceral and reflective levels deliberately.'
      ] }
    ],
    task: { title: 'Your analysis', text: 'Choose an app you like to use.', fields: ['What do you like viscerally, i.e. at first glance?', 'What makes using it pleasant (behavioural)?', 'What does the app mean to you, or what does it say about you (reflective)?'] },
    merke: [
      'Norman (2004): visceral level (first impression), behavioural level (use), reflective level (meaning and self-image).',
      'Aesthetic-usability effect (Kurosu and Kashimura 1995): beautiful things are perceived as easier to use.',
      'Hassenzahl: pragmatic quality (achieving goals) and hedonic quality (stimulation, identification).',
      'The UEQ measures both sides, see the UX & Evaluation module.'
    ]
  },
  {
    id: 'handwerk', title: 'Tools for Emotional Design', period: 'Part 3 · Tools', icon: 'tool',
    lead: 'Feelings arise in the details: in a small animation, in a colour, in a sentence. Three tools are at the centre: microinteractions, visual semantics and tone of voice.',
    sections: [
      { h: 'Microinteractions according to Saffer', p: [
        'In “Microinteractions” (2013), Dan Saffer describes the small, self-contained moments of a product that do exactly one job: flipping a switch, checking a password, marking something as a favourite. Each microinteraction consists of four parts:'
      ], list: [
        '<b>Trigger:</b> what starts it? A click, a gesture or a system event.',
        '<b>Rules:</b> what may happen, what may not?',
        '<b>Feedback:</b> how do people learn what is happening? Image, sound, motion, vibration.',
        '<b>Loops and modes:</b> what happens on repetition, over time, in special cases?'
      ], img: ['mikro'] },
      { h: 'Try it out: three microinteractions', p: ['Each card contains a working microinteraction. Below it you can see how Saffer’s four parts appear in it. If your system is set to reduced motion, you will see the feedback without animation.'], demo: 'mikro' },
      { h: 'Visual semantics', p: [
        'Colours, shapes and movements carry meaning before a word is read. Round shapes and warm colours tend to seem friendly and approachable, angular shapes and cool colours more factual and precise. Fast, springy movement seems playful, calm, even movement serious.',
        'These associations are tendencies, not laws of nature. They depend on culture and context. In many interfaces red stands for errors, in other contexts for luck or love. So always check with the target group, and never rely on colour alone: an error also needs a text and a symbol.'
      ] },
      { h: 'Tone of voice', p: [
        'How a product speaks shapes how it is perceived. The Nielsen Norman Group describes tone with four dimensions, each as a scale between two poles. A product can keep its basic voice and adapt the tone depending on the situation: in an error message humour is risky, in a success message it is often welcome.'
      ], table: {
        head: ['Dimension', 'Pole A', 'Pole B'],
        rows: [
          ['Humour', 'funny', 'serious'],
          ['Formality', 'formal', 'casual'],
          ['Respect', 'respectful', 'irreverent, cheeky'],
          ['Enthusiasm', 'enthusiastic', 'matter-of-fact']
        ] } },
      { h: 'Try it out: system messages before and after', p: ['Six typical messages, each in a bad and a revised version. Flip the cards and read why the new version works better.'], demo: 'vorher' }
    ],
    task: { title: 'Your revision', text: 'Find an error message from a product you use, or invent a typical one.', fields: ['Original text', 'Your revised version: what happened, why, and what can the person do now?'] },
    merke: [
      'Microinteractions (Saffer 2013) consist of trigger, rules, feedback as well as loops and modes.',
      'Visual semantics: form, colour and motion carry meaning, depending on culture and context.',
      'Tone of voice according to NN/g: humour, formality, respect and enthusiasm as scales.',
      'Good error messages say what happened, why, and what you can do now, without assigning blame.'
    ]
  },
  {
    id: 'affective', title: 'Affective Computing: Machines That Estimate Feelings', period: 'Part 4 · Emotion recognition', icon: 'sensor',
    lead: 'In 1997, with her book “Affective Computing”, Rosalind Picard shaped a field of research: computers should be able to recognise, express and take feelings into account. Today systems evaluate faces, texts, voices and body signals. What they deliver are estimates, not certainties.',
    sections: [
      { h: 'The idea', p: [
        'Picard, a professor at the MIT Media Lab, first described affective computing in a technical report in 1995 and in detail in the book of the same name in 1997. What is meant is computing that relates to, arises from or deliberately influences emotions. The hope: learning software that notices when someone is frustrated, or aids for people who find it difficult to read feelings.'
      ], img: ['sensoren'] },
      { h: 'Four channels of emotion recognition', table: {
        head: ['Channel', 'Method', 'What is measured', 'Limits'],
        rows: [
          ['Face', 'Facial Action Coding System (FACS), Ekman and Friesen 1978, revised 2002', 'Action units: individual muscle movements, such as AU 12 (raising the corners of the mouth) or AU 4 (lowering the brows)', 'Movement is not the same as feeling; light, camera, skin colour and culture influence recognition'],
          ['Text', 'Sentiment analysis', 'Polarity (positive, neutral, negative), sometimes individual emotions', 'Irony, negation, dialect and jargon lead to errors'],
          ['Skin', 'Electrodermal activity (EDA), formerly galvanic skin response (GSR)', 'Conductance of the skin through sweat glands, controlled by the sympathetic nervous system', 'Shows activation, but not whether it is pleasant or unpleasant; heat and movement interfere'],
          ['Heart', 'Heart rate and heart rate variability (HRV)', 'Beats per minute and fluctuation of the intervals between beats; low HRV can indicate stress', 'Sport, caffeine, illness and posture change the values too']
        ] } },
      { h: 'Multimodal fusion', p: [
        'Because each channel on its own is unreliable, systems combine several channels. In <b>early fusion</b> the features of all sensors are combined before a model decides. In <b>late fusion</b> each channel estimates on its own, and the estimates are then combined with weights. More channels can make the estimate more stable, but they also collect more and more sensitive data.'
      ], fig: 'fusion' },
      { h: 'Try it out: the simulated sensor dashboard', p: [
        'The dashboard shows a fictional person paying in an online shop. After about half the time the payment fails. Switch sensors on and off and watch how the fictional <b>frustration index</b> and its uncertainty change. With the “confounder” switch the pulse rises for a different reason.',
        '<b>Important:</b> everything is simulated. The page uses neither camera nor microphone, and no data is collected or stored.'
      ], demo: 'sensoren' },
      { h: 'Limits of measurability', list: [
        '<b>Validity:</b> what can be measured are signals such as muscle movement, skin conductance or choice of words. The feeling itself cannot be measured directly (cf. Barrett et al. 2019).',
        '<b>Context:</b> a high pulse can mean anger, anticipation, climbing stairs or coffee. Without context the value is ambiguous.',
        '<b>Bias:</b> training data does not represent all people equally well. Part 6 shows how large the differences can be.',
        '<b>Reactivity:</b> people who know they are being observed behave differently.',
        '<b>Law:</b> facial and body data are biometric data. The EU AI Act prohibits emotion recognition in the workplace and in educational institutions, see part 6.'
      ] }
    ],
    merke: [
      'Affective computing goes back to Rosalind Picard (MIT, book 1997).',
      'Channels: face (FACS, action units), text (sentiment analysis), skin (EDA/GSR), heart (heart rate, HRV).',
      'EDA shows activation, not valence. A single channel is ambiguous.',
      'Fusion makes estimates more stable, but does not turn them into knowledge about inner experience.',
      'Every index of feelings is a model with uncertainty, not a measurement of the truth.'
    ]
  },
  {
    id: 'ethik', title: 'The Dark Side: Ethics, Bias and Dark Patterns', period: 'Part 6 · Ethics', icon: 'shield',
    lead: 'Whoever can design feelings can also exploit them. And whoever wants to recognise feelings automatically is not wrong equally often for all people. This chapter shows the risks and the rules that apply in the EU today.',
    sections: [
      { h: 'Emotional manipulation', p: [
        'In 2010 Harry Brignull introduced the term <b>dark patterns</b>; today he speaks of <b>deceptive patterns</b>. Many of these patterns work with feelings: with shame when declining (<b>confirmshaming</b>), with the fear of missing out (artificial scarcity and urgency), with guilt when cancelling.',
        'The difference between emotional design and manipulation lies not in the technique but in the purpose: does the emotional design help people achieve their own goals, or does it make them act against their intention? What dark patterns might look like in future interfaces with AI and sensors is explored in <a href="../futuring/#ethik">Futuring &amp; Critical Design</a>.'
      ] },
      { h: 'Bias in facial analysis', p: [
        'In the 2018 study “Gender Shades”, Joy Buolamwini and Timnit Gebru examined three commercial systems that determine gender from facial photos. For men with light skin the error rate was at most 0.8 per cent, for women with dark skin up to 34.7 per cent. The authors name unbalanced datasets as the likely cause: common benchmarks predominantly showed faces with light skin.',
        'Emotion recognition builds on the same methods of facial analysis. If recognising facial features already works unequally well, the estimates of feelings derived from them are also worse for some groups. Errors then hit precisely the people who are already disadvantaged more often.'
      ], img: ['hoersaal'] },
      { h: 'Try it out: the case gallery', p: ['Each card describes an invented but typical case. First think for yourself about what is problematic here, then reveal the resolution.'], demo: 'galerie' },
      { h: 'The EU AI Act', p: [
        'The AI Act (Regulation (EU) 2024/1689) defines an <b>emotion recognition system</b> in Art. 3(39) as an AI system for identifying or inferring emotions or intentions of people on the basis of their <b>biometric data</b>. Sentiment analysis of texts therefore usually does not fall under this term, whereas facial, voice and body signals do.',
        'Since 2 February 2025, <b>Art. 5(1)(f)</b> has prohibited the use of such systems to infer the emotions of people <b>in the workplace and in educational institutions</b>. The only exceptions are systems used for medical or safety reasons, for example to detect drivers’ fatigue. Outside these areas emotion recognition systems are considered high-risk systems (Annex III), and whoever deploys them must inform the persons concerned under Art. 50(3).',
        'The regulation’s justification (recital 44) names the same weaknesses as research: limited reliability, lack of specificity and limited generalisability, plus the imbalance of power between employers and employees, teachers and learners.'
      ] },
      { h: 'What this means for our university', p: [
        'Karlsruhe University of Applied Sciences is an educational institution within the meaning of the regulation. A system that infers from face, voice or pulse whether students are bored, nervous or frustrated in lectures, online exams or on the learning platform is prohibited here, even as a well-meant pilot. The same applies to software that evaluates the mood of the university’s employees.',
        'It remains permitted to ask students how they are doing, for example with a voluntary and anonymous questionnaire. The difference: people provide information themselves, instead of a system inferring their feelings from body data. These notes are a learning aid, not legal advice.'
      ] },
      { h: 'Digital Services Act', p: [
        'For online platforms, <b>Art. 25 of the Digital Services Act</b> (Regulation (EU) 2022/2065) prohibits designing interfaces in a way that deceives or manipulates people or materially impairs their free decision. Confirmshaming and artificial time pressure are typical examples that can fall under this. For consent to data processing the GDPR also applies: consent must be freely given and unambiguous.'
      ] }
    ],
    task: { title: 'Your assessment', text: 'Imagine the university wants to improve attention in online lectures.', fields: ['Which solution would work without emotion recognition?', 'Which feelings of students could a learning app take into account in its design without measuring them?'] },
    merke: [
      'Emotional design becomes manipulation when it makes people act against their own goals: confirmshaming, artificial urgency, guilt.',
      'Gender Shades (Buolamwini and Gebru 2018): up to 34.7 per cent errors for women with dark skin, at most 0.8 per cent for men with light skin.',
      'AI Act Art. 5(1)(f): emotion recognition in the workplace and in educational institutions has been prohibited since 2 February 2025, except for medical or safety reasons.',
      'HKA is an educational institution: emotion recognition of students or employees is not permitted here.',
      'DSA Art. 25 prohibits manipulative design of online platforms.'
    ]
  }
];

/* Levels demo after Norman: explanations per switch */
export const ebenen = [
  { id: 'visceral', name: 'Visceral', en: 'visceral', an: 'Colour, illustration, typography and rounded corners make the first impression friendly and high-quality. None of this changes the function, but the dashboard looks more inviting.', aus: 'Without visceral design only grey remains: correct, but without appeal.' },
  { id: 'behavioral', name: 'Behavioural', en: 'behavioural', an: 'Labelled buttons, a clear next task and immediate feedback with undo make use reliable.', aus: 'Without behavioural design the buttons are just symbols, and a click has no visible effect.' },
  { id: 'reflective', name: 'Reflective', en: 'reflective', an: 'The learning streak, a personal sentence and a milestone give learning meaning. They address the self-image: I keep at it.', aus: 'Without the reflective level there is no look back and no story, only the next task.' }
];

/* Microinteractions: [title, trigger, rules, feedback, loops and modes] */
export const mikro = [
  { id: 'copy', titel: 'Copy link', teile: ['Click on “Copy link”', 'The link is placed on the clipboard (only simulated here)', 'The icon becomes a tick, the text changes to “Copied”', 'After two seconds the initial state returns; copying again is possible at any time'] },
  { id: 'fav', titel: 'Save as favourite', teile: ['Click on the heart', 'One click saves, a second removes it again', 'The heart fills and pulses briefly, the number changes', 'The state is retained; when removing there is no celebration, just a calm return'] },
  { id: 'pw', titel: 'Check password', teile: ['Typing in the password field', 'Length and character types determine the strength', 'A bar grows and changes colour, a text names the strength', 'The check runs with every input; hints name what is still missing instead of scolding'] }
];

/* Before/after: [situation, before, after, why] */
export const meldungen = [
  ['Page not found', 'Error 404. Not Found.', 'This page no longer exists. It may have been moved. Continue searching here or go to the home page.', 'Jargon is replaced by an explanation and two ways to continue.'],
  ['Payment declined', 'Transaction failed (code 402). Invalid input.', 'The payment didn’t go through. Your bank declined it; your basket has been saved. Try another payment method or contact your bank.', 'Cause, relief (“basket saved”) and concrete options. No reproach to the person.'],
  ['Form error', 'Wrong input!', 'The postcode has five digits, for example 76133.', 'Instead of a reproach with an exclamation mark, a hint on how to get it right, directly at the field.'],
  ['Empty state', 'No data available.', 'No projects yet. Create your first one; it takes about a minute.', 'An empty screen becomes a starting point with a clear next action and a realistic expectation.'],
  ['Deleting', 'Are you sure? OK / Cancel', 'Delete “Semester project”? It will stay in the bin for 30 days. Delete / Keep', 'Concrete object, reassuring information and clearly labelled buttons.'],
  ['Waiting time', 'Please wait …', 'We are creating your invoice. This takes about ten seconds.', 'What is happening and for how long: this removes uncertainty and makes waiting more bearable.']
];

/* Sensor dashboard (simulated) */
export const sensoren = [
  { id: 'cam', name: 'Face (FACS simulation)', kurz: 'Face', farbe: 'a', info: 'Simulated: share of AU 4 (lowering the brows) and AU 24 (pressing the lips). No camera active.', gewicht: 0.35 },
  { id: 'text', name: 'Text (sentiment simulation)', kurz: 'Text', farbe: 'b', info: 'Simulated: negative polarity of prepared chat messages. No input of your own, nothing is stored.', gewicht: 0.25 },
  { id: 'hr', name: 'Heart rate (simulated)', kurz: 'Pulse', farbe: 'c', info: 'Simulated: heart rate relative to the resting value. No sensor connected.', gewicht: 0.4 }
];
/* Prepared chat messages of the fictional person, [second, text] */
export const chat = [
  [3, 'OK, basket looks fine.'],
  [9, 'Entering address …'],
  [16, 'Why is this taking so long?'],
  [21, 'Payment declined?! Great. Just great.'],
  [26, 'Trying again …'],
  [32, 'It worked, finally.']
];

/* Ethics case gallery: { titel, szene, art, aufloesung, regel } */
export const galerie = [
  { titel: 'Newsletter unsubscribe', szene: 'A pop-up offers ten per cent off. The decline button reads: “No thanks, I’d rather pay more.”', art: 'Dark pattern: confirmshaming', aufloesung: 'Declining is associated with shame. The decision is meant to be steered by a bad feeling, not by arguments.', regel: 'May violate DSA Art. 25. Better: “No thanks” as an equal option.' },
  { titel: 'Hotel booking', szene: 'Next to the room it flashes: “Only 1 room left! 14 people are looking at this right now.” The figures are not substantiated.', art: 'Dark pattern: artificial scarcity and urgency', aufloesung: 'The fear of missing out is meant to cut the deliberation short. Invented scarcity is deception.', regel: 'Misleading information is not permitted under unfair competition law (in Germany the UWG, EU Unfair Commercial Practices Directive); for platforms DSA Art. 25 also applies.' },
  { titel: 'Switching off notifications', szene: 'Anyone who turns off reminders in a learning app sees the mascot cry: “You’re leaving me alone?”', art: 'Emotional manipulation: guilt', aufloesung: 'A setting that protects people is associated with guilt. The mascot is meant to feign a relationship that binds.', regel: 'Borderline case under DSA Art. 25. Design question: may an app be sad when people set boundaries?' },
  { titel: 'Advertising by mood', szene: 'A music app infers from playlists and chat texts that someone is sad and then shows advertising for instant loans.', art: 'Exploiting vulnerability', aufloesung: 'A moment of weakness is deliberately used for sales, and instant loans particularly hit people in a difficult economic situation. The example is invented, but technically feasible.', regel: 'Being text-based, it is not an emotion recognition system within the meaning of the AI Act (no biometric data). But Art. 5(1)(b) prohibits AI that exploits vulnerability due to age, disability or a specific social or economic situation and can thereby cause significant harm, and point (a) prohibits manipulative techniques. The GDPR and the DSA also apply.' },
  { titel: 'Facial analysis in application videos', szene: 'Software rates applicants’ videos for “enthusiasm” and “self-confidence” based on facial expressions and voice.', art: 'Bias and lack of validity', aufloesung: 'Facial expressions are not a reliable indication of feelings (Barrett et al. 2019), and facial analysis is wrong much more often for some groups (Gender Shades 2018). Disadvantaged are, for example, people with dark skin, neurodivergence or a different cultural style of facial expression.', regel: 'AI in personnel selection is a high-risk system under AI Act Annex III. Emotion recognition of employees in the workplace is prohibited under Art. 5(1)(f).' },
  { titel: 'Online exam with mood analysis', szene: 'Proctoring software films students during an exam and flags “nervousness” as a possible attempt to cheat.', art: 'Prohibited emotion recognition in education', aufloesung: 'Nervousness is normal in exams and says nothing about cheating. The software infers feelings from body data and intentions from those feelings.', regel: 'Prohibited at an educational institution such as HKA under AI Act Art. 5(1)(f).' },
  { titel: 'Call centre coaching', szene: 'Software analyses the voices of customer service employees and reports to the team leader who sounds “irritated”.', art: 'Prohibited emotion recognition in the workplace', aufloesung: 'The employees can hardly avoid the measurement, and the results can decide about evaluation and job.', regel: 'Prohibited under AI Act Art. 5(1)(f). An exception would only exist for medical or safety reasons.' }
];
