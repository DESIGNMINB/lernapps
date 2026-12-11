/* Chapters “Futuring & Critical Design”.
   Sections: { h, p: [paragraphs], list, img: [image keys], fig: diagram key, demo, table } */
export const chapters = [
  {
    id: 'einfuehrung', title: 'From Problem Solving to Asking Questions', period: 'Part 1 · Introduction', icon: 'compass',
    lead: 'Design usually solves problems: it makes products usable, more beautiful and more successful. Critical design reverses the direction. It designs in order to ask questions, make assumptions visible and argue about desirable futures.',
    sections: [
      { h: 'Affirmative and critical design', p: [
        'Most design is <b>affirmative</b>: it confirms the world as it is and optimises it within existing markets, technologies and habits. Much UX work is part of this, although UX is not affirmative by definition. It asks how a product becomes usable, but rarely whether this product should exist at all.',
        'The term <b>critical design</b> was coined by Anthony Dunne at the end of the 1990s at the Royal College of Art in London, made known by his book “Hertzian Tales” (1999). Together with Fiona Raby he developed it into <b>speculative design</b>: designs that are mainly meant to spark discussion, often in exhibitions, publications or workshops, rather than primarily to be sold. Exhibition or sale is not a defining feature, though. In “Speculative Everything” (2013), Dunne and Raby juxtapose both attitudes in a list they call “A/B”.'
      ] },
      { h: 'Try it out: the A/B list', p: ['Each card shows a property of affirmative design (A). Flip it to see the counterpart in critical design (B).'], demo: 'ab' },
      { h: 'What critical design achieves and what it does not', p: [
        'Critical design is not better design, but a different brief. It is not there to solve problems, but to spark debate: about technology, power, values and everyday life. The designs often seem familiar and irritating at the same time. This irritation is intended, because it makes the taken-for-granted appear questionable.',
        'This is particularly relevant for media informatics. Digital products are used by millions of people in a short time, and their side effects often only show up late: dependence on notifications, discrimination by algorithms, surveillance in everyday life. Anyone who plays through futures early is more likely to recognise such consequences.'
      ], img: ['ausstellung'] },
      { h: 'Futuring', p: [
        '<b>Futuring</b> is an umbrella term for methods with which futures are systematically explored. It combines futures research (foresight) with design. Futures research asks which futures are possible, probable and desirable. Design makes these futures tangible as objects, scenarios and interfaces. This module follows both sides: parts 2 and 3 introduce tools of futures research, the lab in part 4 translates them into design.'
      ] }
    ],
    task: { title: 'Your position', text: 'Think of a digital product you use every day.', fields: ['Which problems does it solve (affirmative view)?', 'Which questions does it raise that presumably nobody asked during the design (critical view)?'] },
    merke: [
      'Affirmative design confirms and optimises the world as it is. Critical design puts it up for discussion.',
      'Critical design goes back to Anthony Dunne (“Hertzian Tales”, 1999), speculative design to Dunne and Raby (“Speculative Everything”, 2013).',
      'The A/B list juxtaposes both attitudes, such as problem solving versus problem finding, answers versus questions.',
      'Futuring combines futures research with design.'
    ]
  },
  {
    id: 'kegel', title: 'The Futures Cone', period: 'Part 2 · Tool', icon: 'cone',
    lead: 'There is not one future, but many. The futures cone orders them by how probable, plausible, possible and desirable they are.',
    sections: [
      { h: 'Origin', p: [
        'The model comes from futures research. In 1990 Charles Taylor spoke of a “cone of plausibility”. In 1994 Trevor Hancock and Clement Bezold distinguished possible, plausible, probable and preferable futures. Joseph Voros has been working with the cone since 2000 and has gradually extended it, among other things with “preposterous”. His current version (2017) also names “projected” and summarises everything conceivable as “potential”. Dunne and Raby made the cone known in design in “Speculative Everything” (2013).',
        'The cone begins in the present. The further you look into the future, the greater the uncertainty and the wider the cone. The areas lie inside each other: every probable future is also plausible, every plausible one also possible. The cone is a qualitative thinking tool, not a mathematical forecasting model: the width and boundaries of the areas are not measured.'
      ] },
      { h: 'Try it out: the cone up to 2050', p: ['Move the slider on the timeline and watch the cone get wider. Choose an area to see its definition and an example from media informatics. With the keyboard you reach the areas via the buttons below the graphic.'], demo: 'kegel' },
      { h: 'The areas at a glance', table: {
        head: ['Area', 'Guiding question', 'Basis'],
        rows: [
          ['Projected', 'What happens if everything continues as before?', 'Extrapolation of today’s trends'],
          ['Probable', 'What is likely to happen?', 'Current trends and data'],
          ['Plausible', 'What could happen?', 'Today’s knowledge of the world'],
          ['Possible', 'What would be possible at all?', 'Future knowledge we do not yet have'],
          ['Preposterous', 'What do we consider impossible today?', 'Limit of our imagination'],
          ['Preferable', 'What should happen?', 'Values and judgements, across all areas']
        ] } },
      { h: 'Why design aims for the plausible area', p: [
        'Dunne and Raby recommend placing designs in the plausible area. What is too probable hardly makes people think. What is too preposterous is not taken seriously. Plausible futures are strange enough to irritate and close enough to be credible.',
        'The preferable area cuts across the others. It is not a question of probability, but of values. This is exactly what critical design is meant to spark debate about: whose wishes count, and for whom is a future desirable?'
      ] },
      { h: 'The limits of your own imagination', p: [
        'The outer area “preposterous” marks what we consider absurd today. In “Transformative Experience” (2014), the philosopher L. A. Paul uses a thought experiment to show why this boundary is deceptive: should you let yourself be turned into a vampire if everyone who has been turned is delighted? You cannot know beforehand what it feels like, because the experience itself would change your preferences. We face the same problem with futures that fundamentally change our lives: we imagine them by today’s standards.',
        'The cognitive scientist Margaret Boden describes the same for creativity. Conceptual spaces, the styles, conventions and ways of thinking of a period, determine what is thinkable at all. Transformational ideas shift this boundary. For futuring this means: do not mistake the limits of your imagination for the limits of what is possible. For every scenario, ask which present-day assumption it silently relies on.'
      ] }
    ],
    merke: [
      'The futures cone opens from the present into the future: the further away, the greater the uncertainty.',
      'Areas from inside to outside: projected, probable, plausible, possible, preposterous. Preferable cuts across them.',
      'Origin: Taylor (1990), Hancock and Bezold (1994), developed by Voros (since 2000), known in design through Dunne and Raby (2013).',
      'Speculative design mostly aims for the plausible: strange enough to think about, close enough to be taken seriously.'
    ]
  },
  {
    id: 'signale', title: 'From Signals to Scenarios', period: 'Part 3 · Methods', icon: 'signal',
    lead: 'Futures do not come out of nowhere. They can be derived from signals of the present, ordered with simple tools and condensed into scenarios. Design then makes them tangible as objects and interfaces.',
    sections: [
      { h: 'Weak signals, trends, megatrends', p: [
        'In 1975 Igor Ansoff introduced the concept of <b>weak signals</b>: early, fuzzy hints of changes that hardly anyone notices yet, such as a niche product, a research project or a new habit in a small group. If such signals condense, a <b>trend</b> emerges. <b>Megatrends</b> are long-term, global developments over decades, such as the ageing of society, climate change or digitalisation.',
        'There are also <b>wild cards</b>: improbable events with great impact, such as a pandemic. They belong in scenarios because they put assumptions to the test.'
      ], img: ['signalwand'] },
      { h: 'STEEPLE: scanning the environment', p: ['In order not to look for signals only in technology, they are sorted by area. Depending on its scope, the framework is called PEST, STEEP or STEEPLE. Open the areas for guiding questions and examples.'], demo: 'steeple' },
      { h: 'Futures wheel: consequences of consequences', p: [
        'The <b>futures wheel</b> goes back to Jerome C. Glenn (1971). You write a change in the middle, such as “AI assistants take over care documentation”. In the first ring are direct consequences, in the second ring the consequences of these consequences. This makes side effects visible that are missing on first reflection.'
      ], fig: 'wheel' },
      { h: 'Scenario axes', p: [
        'For scenarios you choose two important but uncertain drivers and span them as axes. The four fields result in four different futures. The method was developed among others at Shell and described by Peter Schwartz in “The Art of the Long View” (1991). It is important that all four scenarios are plausible and coherent, not just one “good” and one “bad”.'
      ], fig: 'achsen' },
      { h: 'Three horizons', p: [
        'The <b>three horizons</b> model (Curry and Hodgson 2008, developed by Bill Sharpe) shows three systems side by side: H1 is today’s dominant system, which is losing significance. H3 is the desired future, which today only exists in its beginnings. H2 is the transition with innovations that extend H1 or prepare H3. The model helps to place projects: do they extend what exists or do they prepare something new?'
      ], fig: 'horizonte' },
      { h: 'Design fiction and diegetic prototypes', p: [
        'Scenarios remain abstract as long as they only exist as text. <b>Design fiction</b> makes them tangible. Bruce Sterling coined the term in 2005, Julian Bleecker described it in 2009 in an essay as a combination of design, science and fiction. Sterling later defined it as the deliberate use of diegetic prototypes to suspend disbelief about change.',
        'David A. Kirby (2010) describes <b>diegetic prototypes</b> using the example of cinema: technology that works as a matter of course in the world of a film, such as the gesture control in “Minority Report” (2002), appears to the audience like a working prototype and influences real development. In design, diegetic prototypes are objects, advertisements, instructions or interfaces from an invented future that pretend to have long existed.'
      ], img: ['prototyp'] }
    ],
    task: { title: 'Your signal', text: 'Note a weak signal you have noticed in the last few weeks.', fields: ['Signal and source', 'STEEPLE area', 'Two consequences in the first ring, one consequence each in the second ring'] },
    merke: [
      'Weak signals (Ansoff 1975) are early, uncertain hints and not reliable trends, trends condensed signals, megatrends long-term global developments. Wild cards are improbable but consequential.',
      'STEEPLE: social, technological, economic, environmental, political, legal, ethical.',
      'Futures wheel, scenario axes and three horizons order consequences, uncertainties and transitions.',
      'Design fiction uses diegetic prototypes: artefacts from an invented future that pretend to have long existed.'
    ]
  },
  {
    id: 'fallstudien', title: 'Case Studies and Criticism', period: 'Part 5 · Practice', icon: 'gallery',
    lead: 'What does critical and speculative design look like in practice? The case studies show well-known projects. At the end there is criticism of the discipline itself: whose futures are actually being designed here?',
    sections: [
      { h: 'Case studies', p: ['The projects are protected by copyright. We therefore do not show them, but describe them and link to the pages of the studios and collections.'], demo: 'faelle' },
      { h: 'What the projects have in common', list: [
        'They seem everyday: a flat, a catalogue, a household appliance. This makes the future credible.',
        'They show not only technology, but consequences for people, relationships and power.',
        'They give no answer, but ask the audience a question.',
        'They are mainly meant to be shown and discussed, for example in exhibitions or workshops; sale is usually not their purpose.'
      ] },
      { h: 'Criticism: whose futures?', p: [
        'In 2014 Luiza Prado de O. Martins and Pedro Oliveira published the essay “Questioning the ‘critical’ in Speculative &amp; Critical Design”. Their accusation: many projects are created in wealthy European universities and museums. They present dystopias that have long been everyday life for many people elsewhere and overlook questions of class, gender and origin. The critique of the status quo thus remains privileged itself.',
        'This leads to questions for every project of your own: who designs the future? For whom is it desirable, for whom threatening? Whose voices are missing? And where is the result shown, in a museum or where those affected live? Approaches such as participatory futuring, in which those affected develop scenarios themselves, try to respond to this.'
      ] }
    ],
    merke: [
      'Dunne &amp; Raby, Superflux and the Near Future Laboratory show how futures can be experienced as everyday artefacts.',
      'Speculative projects ask questions instead of selling answers.',
      'Prado de O. Martins and Oliveira (2014) criticise the privileged perspective of many projects.',
      'Ask of every scenario: whose future is this, and who is missing?'
    ]
  },
  {
    id: 'ethik', title: 'Dark Patterns Today and Tomorrow', period: 'Part 5 · Ethics', icon: 'shield',
    lead: 'Dark patterns are design tricks that push people into decisions they did not want to make. In future interfaces with AI, sensors and emotion recognition they can become subtler and more effective. Speculative design helps to recognise them early.',
    sections: [
      { h: 'What dark patterns are', p: [
        'Harry Brignull coined the term in 2010. Today he speaks of <b>deceptive patterns</b> and collects examples at deceptive.design. Typical patterns are pre-ticked boxes, hidden costs, cancellations that are hard to find, shaming decline texts (“No, I don’t want to save”) and constant nagging.',
        'How such patterns work with feelings and what the Digital Services Act and the AI Act prohibit today is shown in the case gallery in <a href="../emotional-design/#ethik">Emotional Design &amp; Affective Computing, The Dark Side</a>. This chapter looks ahead: what might dark patterns look like in future interfaces?'
      ], img: ['benachrichtigungen'] },
      { h: 'Typical patterns', table: {
        head: ['Pattern', 'Example today', 'Possible future'],
        rows: [
          ['Nagging', 'Repeated requests to allow notifications', 'A voice assistant keeps asking until you agree'],
          ['Confirmshaming', '“No thanks, I’d rather not learn anything new”', 'An avatar looks disappointed when you decline'],
          ['Preselection', 'Data sharing is ticked in advance', 'The smart home shares data until you object'],
          ['Obstruction', 'Cancellation only by phone', 'Unsubscribing only via a conversation with an AI agent'],
          ['False urgency', 'Countdown that restarts after expiring', 'The watch reports stress and immediately offers a subscription'],
          ['Emotional exploitation', 'Call to buy after midnight', 'Emotion recognition shows offers when you are sad']
        ] } },
      { h: 'What already applies today', list: [
        '<b>Digital Services Act (DSA), Art. 25:</b> online platforms may not design their interfaces in a way that deceives or manipulates users or materially impairs their free decision. For areas governed by consumer law or the GDPR, these take precedence.',
        '<b>GDPR:</b> consent must be freely given, informed and unambiguous. Pre-ticked boxes are not enough, and withdrawal must be as easy as giving consent (Art. 7).',
        '<b>AI Act, Art. 5:</b> prohibits AI systems that use subliminal, purposefully manipulative or deceptive techniques or exploit vulnerabilities due to age, disability or social situation, if significant harm threatens as a result.',
        '<b>WCAG 2.2:</b> regulates accessibility, for example time limits (2.2.1), pausing motion (2.2.2) and error prevention in important processes (3.3.4). Accessibility and fair design are closely linked.'
      ], p: ['This overview is a learning aid, not legal advice. The legal texts and their interpretation are authoritative.'] },
      { h: 'Speculating to prevent', p: [
        'In the lab (part 4) you design an interface from the future and deliberately turn the sliders until elements become manipulative. The lab names <b>fictional guidelines</b> from the year 2040, labelled as such, and refers to the real rules of today. This is how you practise recognising limits before a product crosses them.'
      ] }
    ],
    merke: [
      'Dark patterns (Brignull 2010, today deceptive patterns) push people into decisions against their intention.',
      'Future interfaces with AI, sensors and emotion recognition can reinforce such patterns.',
      'Today DSA Art. 25, GDPR Art. 7, AI Act Art. 5 and the WCAG apply, among others.',
      'Speculative design makes limits visible before products cross them.'
    ]
  }
];

/* A/B list after Dunne & Raby (2013), selection. [A, B, A original, B original] */
export const abListe = [
  ['Affirmative', 'Critical', 'Affirmative', 'Critical'],
  ['Problem solving', 'Problem finding', 'Problem solving', 'Problem finding'],
  ['Provides answers', 'Asks questions', 'Provides answers', 'Asks questions'],
  ['Design for production', 'Design for debate', 'Design for production', 'Design for debate'],
  ['In the service of industry', 'In the service of society', 'In the service of industry', 'In the service of society'],
  ['Fictional functions', 'Functional fictions', 'Fictional functions', 'Functional fictions'],
  ['For how the world is', 'For how the world could be', 'For how the world is', 'For how the world could be'],
  ['Science fiction', 'Social fiction', 'Science fiction', 'Social fiction'],
  ['Applications', 'Implications', 'Applications', 'Implications'],
  ['Innovation', 'Provocation', 'Innovation', 'Provocation'],
  ['Consumer', 'Citizen', 'Consumer', 'Citizen'],
  ['Makes us buy', 'Makes us think', 'Makes us buy', 'Makes us think'],
  ['User-friendliness', 'Ethics', 'User-friendliness', 'Ethics']
];

/* Futures cone: areas from inside to outside. Width = share of the cone opening */
export const kegelBereiche = [
  { id: 'projected', name: 'Projected', de: 'extrapolated', w: 0.06, def: 'The one future that results if today’s trends simply continue. Often the unspoken basis of plans.', bsp: 'Smartphones get a little faster every year, apps gradually get more AI functions.' },
  { id: 'probable', name: 'Probable', de: 'likely', w: 0.2, def: 'Futures that are likely to occur according to today’s trends and data.', bsp: 'AI assistance takes over documentation in many care homes, carers check and supplement it.' },
  { id: 'plausible', name: 'Plausible', de: 'could happen', w: 0.42, def: 'Futures that could occur according to today’s knowledge. The preferred area of many speculative designs.', bsp: 'Care robots accompany older people at home, relatives see their mood as a traffic light in an app.' },
  { id: 'possible', name: 'Possible', de: 'might happen', w: 0.7, def: 'Futures that are possible but for which we still lack knowledge, such as scientific breakthroughs.', bsp: 'Brain-computer interfaces replace keyboard and touchscreen in everyday life, texts are created by thinking.' },
  { id: 'preposterous', name: 'Preposterous', de: 'impossible?', w: 1, def: 'Futures that we consider impossible or ridiculous today. Voros included them because some preposterous things do happen later.', bsp: 'People upload their consciousness to a cloud and continue working as digital copies.' }
];
export const kegelPreferable = { id: 'preferable', name: 'Preferable', de: 'want to happen', def: 'Futures that we want. This area cuts across the others and is a question of values: who may decide what is desirable?', bsp: 'Care AI relieves carers of documentation, data stays with the people being cared for, and the time gained goes into attention.' };

/* STEEPLE */
export const steeple = [
  ['S', 'Social', 'Society', 'How are values, demographics, lifestyles and relationships changing?', 'Ageing society, loneliness, new forms of family'],
  ['T', 'Technological', 'Technology', 'Which technologies are emerging or spreading?', 'Generative AI, brain-computer interfaces, quantum computing'],
  ['E', 'Economic', 'Economy', 'How are markets, work and distribution changing?', 'Platform work, subscription models, skills shortage'],
  ['E', 'Environmental', 'Environment', 'Which ecological limits and changes are at work?', 'Heatwave summers, scarcity of raw materials, energy consumption of data centres'],
  ['P', 'Political', 'Politics', 'Which power relations and political decisions shape the field?', 'Digital sovereignty, regulation of platforms'],
  ['L', 'Legal', 'Law', 'Which laws and norms apply or are emerging?', 'AI Act, Digital Services Act, European Accessibility Act'],
  ['E', 'Ethical', 'Ethics', 'Which values are at stake, who benefits, who bears the risks?', 'Fairness of algorithms, surveillance, autonomy']
];

/* Case studies: [title, year, studio, description, question, link text, URL] */
export const faelle = [
  ['Technological Dreams Series: No. 1, Robots', '2007', 'Dunne & Raby', 'Four abstract objects instead of humanoid robots. One mainly wants to be independent, one gets nervous when you come too close, one guards the room, one is needy and wants to be held. The objects ask what relationship we want to have with machines.', 'Do robots have to be useful, or may they be dependent and wilful?', 'Work in the MoMA collection', 'https://www.moma.org/collection/works/110124'],
  ['United Micro Kingdoms', '2013', 'Dunne & Raby', 'Exhibition at the Design Museum London: England breaks up into four micro-states with their own rules, technologies and vehicles, including the “Digitarians”, who control everything through data and markets.', 'What would technology and everyday life look like if they were shaped by completely different political ideas?', 'Website of Dunne & Raby', 'https://dunneandraby.co.uk/'],
  ['Uninvited Guests', '2015', 'Superflux', 'A short film about Thomas, 70, who lives alone after the death of his wife. His children send him connected devices that monitor and admonish him. Thomas finds ways to outwit them.', 'Who determines what is good for older people when care happens remotely via smart things?', 'Superflux project page', 'https://superflux.in/index.php/work/uninvited-guests/'],
  ['Mitigation of Shock', '2017', 'Superflux', 'A walk-in flat in London around 2050, furnished for a life with climate-related food scarcity: self-built “food computers” for growing plants, instructions and improvised devices. First shown at the Centre de Cultura Contemporània de Barcelona (CCCB).', 'How does climate adaptation feel in everyday life, and how do you prepare for it?', 'Superflux project page', 'https://superflux.in/index.php/work/mitigation-of-shock/'],
  ['TBD Catalog', '2014', 'Near Future Laboratory', 'A mail-order catalogue from a near future with 166 products and classified ads. Created from a workshop in Detroit in 2012. The products are banal, which is precisely what makes them revealing.', 'What will be so normal in the future that nobody notices it any more?', 'TBD Catalog project page', 'https://tbdcatalog.com']
];
