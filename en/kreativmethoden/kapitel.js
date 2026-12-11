/* Chapters “Creativity and Design Methods”.
   Sections: { h, p: [paragraphs], list, fig: diagram key, demo, table }
   Chapters without sections are still in preparation and only show lead and note. */
export const chapters = [
  {
    id: 'einfuehrung', title: 'Why Creativity Methods?', period: 'Introduction', icon: 'spark',
    lead: 'Good design ideas rarely fall from the sky. They emerge because designers generate, organise, select and justify many possibilities. Creativity methods make this path plannable, even when the deadline is pressing.',
    sections: [
      { h: 'What creativity is', p: [
        'In research an idea is considered <b>creative</b> if it meets two conditions: it is <b>original</b>, i.e. new or unusual, and it is <b>effective</b>, i.e. suitable and useful for the task. Runco and Jaeger (2012) call this the standard definition of creativity.',
        'For media design this means: a poster is not creative just because it looks unusual. It must also reach the target group, convey the message and fit the briefing. Conversely, a solution that merely works but looks like a hundred others is usable, but not creative.',
        'The cognitive scientist Margaret Boden adds a third criterion: a creative idea is new, valuable and <b>surprising</b>. She also distinguishes whether an idea is new only to the person who has it or new in all of history. In your studies it is almost always the former, and that is perfectly fine: an idea that already exists elsewhere is still a creative achievement if you developed it yourself.'
      ] },
      { h: 'Three common myths', table: {
        head: ['Myth', 'What speaks against it'],
        rows: [
          ['You are either creative or you are not.', 'Creativity can to a large extent be learned. A meta-analysis by Scott, Leritz and Mumford (2004) of around 70 studies shows that creativity training demonstrably works. Margaret Boden (2004) argues similarly: creativity is not a special gift of a few, but rests on everyday abilities such as perceiving, remembering, forming concepts and critically reviewing your own work.'],
          ['Good ideas come as a flash of inspiration.', 'The idea seems sudden, but it has a history: research, trying things out and breaks. Chapter 02 describes these stages.'],
          ['Methods are restrictive.', 'Methods provide a structure, not the result. They help especially when you are stuck or working in a team.']
        ] } },
      { h: 'Try it out: the first idea and the sixteenth', p: ['The task is: a poster for the university’s summer party. The series shows sixteen ideas in the order in which they typically emerge. Move the slider and watch when the first surprising ideas appear.'], demo: 'reihe' },
      { h: 'Why the first idea is rarely the best', p: [
        'The first ideas are usually the obvious ones. They are obvious because they occur to everyone: sun, palm trees, cocktail glass. Studies on divergent thinking have long shown that later answers are on average more original than early ones. Christensen, Guilford and Wilson described this <b>serial order effect</b> as early as 1957; Beaty and Silvia (2012) explain it by the fact that over time you deliberately move away from the obvious answers.',
        'Then there is <b>fixation</b>. Jansson and Smith (1991) showed engineering students an example before a design task. Their designs then strikingly often adopted features of this example, even its mistakes. So if you have a reference or your own first idea in front of you early on, it is harder to break away from it. Many methods in this module are therefore tools against fixation.'
      ] },
      { h: 'Four tasks of creativity methods', p: ['The methods in this module can be organised by their task in the process. Some open up the space, others close it again.'], table: {
        head: ['Task', 'What happens', 'Examples', 'Chapter'],
        rows: [
          ['Open up', 'Generate many different ideas without evaluating them straight away', 'Brainwriting, random word, Crazy 8s', '05, 06, 08'],
          ['Organise', 'Group, combine and systematically vary ideas', 'Mind map, morphological box, SCAMPER', '05, 07'],
          ['Select', 'Compare ideas by criteria and set a direction', 'Dot voting, effort-impact matrix, weighted scoring', '09'],
          ['Justify', 'Make the decision comprehensible to the team, clients or teachers', 'Criteria from the briefing, design critique', '04, 09']
        ] } },
      { h: 'Methods in the design process', p: [
        'The other basic modules provide the <b>means</b> of design: <a href="../typografie/">Typography</a>, <a href="../layout-raster/">Layout and Grid</a>, <a href="../farbgestaltung/">Colour Design</a> and <a href="../logogestaltung/">Logo Design</a>. This module describes the <b>path</b> there: from the briefing via many ideas and sketches to a design you can justify.',
        'Chapters 02 and 03 clarify how creative processes work. Chapters 04 to 08 present methods for understanding, generating ideas and designing. Chapters 09 and 10 show how to select, work in a team and sensibly include AI.'
      ] }
    ],
    task: { title: 'Your starting point', text: 'Set a stopwatch to two minutes and note down as many ideas as possible for a poster for your university’s summer party.', fields: ['Your ideas, one per line', 'How many ideas did you come up with, and where in the series is the one you yourself find most original?', 'How have you proceeded so far when you need a design idea?'] },
    merke: [
      'A creative idea is both original and effective (Runco and Jaeger 2012).',
      'Creativity can be learned: training demonstrably works (Scott, Leritz and Mumford 2004).',
      'Later ideas are on average more original than early ones (serial order effect). So collect more than the first three.',
      'Fixation clings to examples and first ideas (Jansson and Smith 1991). Methods help to break away from them.',
      'Methods have four tasks: open up, organise, select and justify.'
    ]
  },
  {
    id: 'kreativitaet', title: 'Understanding Creativity', period: 'Basics', icon: 'brain',
    lead: 'Divergent and convergent thinking, the four stages according to Wallas and the 4 P model explain what happens in a creative process and what it depends on. If you know these basics, you understand why the methods in the following chapters are structured the way they are.',
    sections: [
      { h: 'Divergent and convergent thinking', p: [
        'In 1950 the psychologist J. P. Guilford made creativity a research topic in his inaugural address as president of the American Psychological Association. Later he distinguished two ways of thinking. <b>Divergent thinking</b> is about finding as many different solutions to a task as possible. <b>Convergent thinking</b> is about working out the one suitable solution from many possibilities.',
        'Both are necessary. If you only think divergently, you end up with a hundred ideas and no design. If you only think convergently, you quickly opt for the first usable solution, usually an obvious one. The key is to use the two ways of thinking <b>one after the other</b> and not at the same time: if you evaluate every idea while collecting, you collect fewer and more cautiously. Alex F. Osborn therefore made this deferral of judgement the first rule of brainstorming (chapter 05).'
      ] },
      { h: 'Try it out: collect, organise, decide', p: ['The task is: name and image idea for a new café in the university building. Switch between the three steps and watch how the idea space first opens up and then closes.'], demo: 'denken' },
      { h: 'How divergent thinking is measured', p: ['Tests of divergent thinking, such as the Torrance Tests of Creative Thinking, rate ideas according to four criteria. They are also suitable for assessing your own collection of ideas.'], table: {
        head: ['Criterion', 'Question', 'Café example'],
        rows: [
          ['Fluency', 'How many ideas are there?', 'Twelve names instead of three'],
          ['Flexibility', 'From how many different directions do they come?', 'Wordplay, location, time of day: three directions'],
          ['Originality', 'How rare is an idea compared with others?', '“Academic Quarter” instead of “Campus Café”'],
          ['Elaboration', 'How detailed is an idea worked out?', 'Name plus image idea plus colour world']
        ] } },
      { h: 'The four stages according to Wallas', p: [
        'In 1926, in “The Art of Thought”, Graham Wallas described four stages that he found in reports by researchers and artists. The model is almost a hundred years old and greatly simplified, but it describes well what many people experience in design work.'
      ], fig: 'wallas', table: {
        head: ['Stage', 'What happens', 'In media design'],
        rows: [
          ['Preparation', 'You deal with the task consciously and thoroughly.', 'Read the briefing, research the target group and competitors, first sketches'],
          ['Incubation', 'You leave the task and do something else.', 'Break, walk, work on another project, sleep on it'],
          ['Illumination', 'A solution appears seemingly suddenly, the aha moment.', 'The image idea that brings everything together'],
          ['Verification', 'The idea is elaborated and checked.', 'Measure the design against the briefing, get feedback, improve or discard']
        ] } },
      { h: 'What incubation brings', p: [
        'It is well documented that breaks can help with problem solving. A meta-analysis by Sio and Ormerod (2009) of more than a hundred studies found a positive effect of incubation that was clearest for tasks with many possible solutions, i.e. divergent tasks. But the break only works after thorough preparation. If you have never seriously engaged with the task, nothing will occur to you on a walk either.',
        'In practice this means: plan breaks instead of forcing ideas until the last minute. And start preparing early so that there is time for incubation. In reality the stages rarely run as neatly as in the model. You often jump back, for example when verification shows that the idea does not hold up.'
      ] },
      { h: 'The 4 P model: what creativity depends on', p: [
        'In 1961 Mel Rhodes reviewed numerous definitions of creativity and assigned them to four areas that all begin with P. The model shows that creativity is not just a characteristic of individual people.'
      ], fig: 'vierp', table: {
        head: ['Area', 'Question', 'Starting point in everyday design'],
        rows: [
          ['Person', 'Who is creative, with what knowledge and what attitude?', 'Expertise in typography, colour and layout, curiosity, perseverance'],
          ['Process', 'How do ideas emerge?', 'Stages and methods as presented in this module'],
          ['Press (environment)', 'Which environment promotes or inhibits creativity?', 'Time pressure, team climate, feedback culture, workspace'],
          ['Product', 'How do you recognise the creative result?', 'Original and effective, measured against the briefing']
        ] } },
      { h: 'Components and system', p: [
        'Two later models sharpen the view of person and environment. Teresa Amabile (1983) names three components that must come together: <b>domain expertise</b> in the respective field, <b>creativity-relevant skills</b> such as breaking away from habitual thought patterns, and <b>intrinsic motivation</b>, i.e. interest in the task itself. External pressure, for example through constant evaluation, can weaken this motivation.',
        'Mihaly Csikszentmihalyi (1988, 1996) regards creativity as a <b>system</b> of three parts: a person who produces something new, a <b>domain</b> with its rules and knowledge, such as typography, and a <b>field</b> of experts who decide what is recognised as creative, such as juries, clients or teachers. In this model a design is only creative when the field accepts it as a contribution to the domain.'
      ] },
      { h: 'How big does creativity have to be?', p: [
        'Kaufman and Beghetto (2009) distinguish four levels. <b>Mini-c</b> is the personal insight while learning, for example when you realise for the first time why a grid creates order. <b>Little-c</b> is everyday creativity. <b>Pro-c</b> is the professional creativity of experts who master their field. <b>Big-C</b> are works that change a discipline in the long term.',
        'During your studies you move mainly between mini-c and Pro-c. The goal is not the masterpiece of the century, but reliably good, well-founded ideas for real tasks. That is exactly what methods are for.'
      ] }
    ],
    task: { title: 'Your own process', text: 'Think of your last design task, in your studies or in private.', fields: ['What did preparation, incubation, illumination and verification look like for you? Which stage was too short?', 'When did you collect and when did you evaluate? Did you mix the two?', 'What in your environment promoted or inhibited your creativity?'] },
    merke: [
      'Divergent thinking opens up the idea space, convergent thinking closes it. Use both one after the other, not at the same time.',
      'Fluency, flexibility, originality and elaboration describe the quality of a collection of ideas.',
      'Wallas (1926): preparation, incubation, illumination, verification. Breaks demonstrably work, but only after thorough preparation (Sio and Ormerod 2009).',
      '4 P model (Rhodes 1961): person, process, press (environment) and product.',
      'Amabile: domain expertise, creative skills and intrinsic motivation. Csikszentmihalyi: person, domain and field.',
      'The goal during your studies is Pro-c: reliably good, well-founded ideas, not the work of genius.'
    ]
  },
  {
    id: 'prozess', title: 'Process Models', period: 'Process', icon: 'diamond',
    lead: 'Double Diamond, design thinking and design sprint compared: when which model is suitable and where its limits lie. Process models provide orientation, but they replace neither expertise nor judgement.',
    sections: [
      { h: 'What are process models for?', p: [
        'A process model describes the steps in which a design task is worked on. It helps to plan time, to find a common language in the team and to recognise which phase you are currently in: are you still collecting or already deciding?',
        'Many design tasks are not neatly defined problems. In 1973 Horst Rittel and Melvin Webber called such tasks <b>wicked problems</b>: you only really understand them while working on solutions, and there is no clearly right solution, only better and worse ones. Modern process models are therefore <b>iterative</b>. They provide for repeating steps and jumping back when you learn something new.'
      ] },
      { h: 'The Double Diamond', p: [
        'The British <b>Design Council</b> presented the Double Diamond in 2005 after studying how design teams work in large companies. The model consists of two diamonds. Each diamond first opens up (divergent) and then closes (convergent), just as you know from chapter 02.',
        'The first diamond is the <b>problem space</b>: here it is about designing the right thing. The second diamond is the <b>solution space</b>: here it is about designing the thing right. In between lies a clearly formulated task. In 2019 the Design Council extended the model into the “Framework for Innovation” with principles and methods; the four phases stayed the same.'
      ] },
      { h: 'Try it out: the Double Diamond', p: ['Choose a phase in the graphic or via the buttons to see what happens in it and which methods from this module fit. With the model switch below you can see how other process models roughly map onto the four phases.'], demo: 'diamant' },
      { h: 'Design thinking', p: [
        'Design thinking became known mainly through the agency IDEO and the Stanford d.school. Tim Brown, then head of IDEO, described it in 2008 in the Harvard Business Review as an approach that transfers design methods to innovation in companies. According to this, good solutions combine three requirements: they are <b>desirable</b> for people, technically <b>feasible</b> and economically <b>viable</b>.',
        'In German-speaking countries, the model of the HPI School of Design Thinking in Potsdam with six phases became particularly widespread. The Stanford d.school works with five phases: Empathize, Define, Ideate, Prototype, Test. Typical of both are interdisciplinary teams, a focus on the people who use the solution, and early, simple prototypes.'
      ], table: {
        head: ['Phase (HPI)', 'What happens', 'Chapter'],
        rows: [
          ['Understand', 'Grasp the task and its context, build up expertise', '04'],
          ['Observe', 'Observe and interview people in their everyday lives', '04'],
          ['Define point of view', 'Condense insights and formulate them as a task', '04'],
          ['Ideate', 'Generate and select many solution ideas', '05 to 09'],
          ['Prototype', 'Make ideas tangible quickly and simply', '08'],
          ['Test', 'Try out prototypes with users and learn from them', '<a href="../ux-evaluation/">UX &amp; Evaluation</a> module']
        ] } },
      { h: 'The design sprint', p: [
        'Jake Knapp developed the design sprint at Google Ventures and described it in 2016 with John Zeratsky and Braden Kowitz in the book “Sprint”. In five days a small team answers a specific question, from understanding to testing a prototype with five people from the target group. The sprint is strictly timed. It requires that the challenge is already roughly known and is particularly suitable for digital products and services.'
      ], table: {
        head: ['Day', 'Goal', 'Typical methods'],
        rows: [
          ['Monday', 'Understand and set the goal', 'Expert interviews, map of the process, “How might we …?” questions'],
          ['Tuesday', 'Sketch solutions', 'Crazy 8s, solution sketch in individual work'],
          ['Wednesday', 'Decide', 'Dot voting, storyboard'],
          ['Thursday', 'Build a prototype', 'Realistic-looking click dummy'],
          ['Friday', 'Test', 'Five individual interviews with users']
        ] } },
      { h: 'And the classic agency workflow?', p: [
        'In media design a linear workflow is common: briefing, concept, design, final artwork, production. It suits clearly defined commissions with a fixed budget, such as a flyer or an advertisement. The Double Diamond is in here too, only condensed: the re-briefing closes the problem space, the scribbles open up the solution space, and the presentation of the designs closes it again.'
      ] },
      { h: 'Models compared', table: {
        head: ['Model', 'Duration', 'Strength', 'Limit', 'Suitable for'],
        rows: [
          ['Double Diamond', 'open', 'Simple, easy to remember, separates problem and solution', 'Very abstract, says nothing about methods', 'Orientation in any project'],
          ['Design thinking', 'days to months', 'Focus on people, interdisciplinary, prototypes', 'Easily becomes a workshop ritual', 'Open tasks, new products and services'],
          ['Design sprint', 'five days', 'Fast, concrete, ends with a test result', 'Needs a clear question and a fixed team', 'Testing a product idea quickly'],
          ['Agency workflow', 'days to weeks', 'Plannable, calculable, familiar to clients', 'Little room for jumping back', 'Clearly defined commissions']
        ] } },
      { h: 'Limits and criticism', p: [
        'All models are idealisations. In real projects the phases overlap, and you jump back when a test shows that an assumption was wrong. A model is a map, not a timetable.',
        'There is also fundamental criticism of design thinking. In a widely noticed talk in 2017, the designer Natasha Jen (Pentagram) criticised that design thinking is often reduced to sticky notes and workshop formats. What is missing is what makes good design: critical engagement with the design and craftsmanship. This matches the componential model from chapter 02: without expertise even the best process helps little. The modules on typography, layout and colour therefore remain indispensable.'
      ] }
    ],
    task: { title: 'Your next project', text: 'Think of a project you will be working on soon, in your studies or outside.', fields: ['Which process model suits it, and why?', 'In which phase of the Double Diamond do you usually spend the most time, and in which the least?', 'Where do you plan jumping back or tests?'] },
    merke: [
      'Many design tasks are wicked problems (Rittel and Webber 1973). That is why modern process models work iteratively.',
      'Double Diamond (Design Council 2005): Discover, Define, Develop, Deliver. First diamond problem space, second diamond solution space.',
      'Each diamond opens up divergently and closes convergently.',
      'Design thinking (IDEO, d.school, HPI): focus on people, interdisciplinary teams, early prototypes. Good solutions are desirable, feasible and viable.',
      'Design sprint (Knapp, Zeratsky and Kowitz 2016): five days from the question to the tested prototype.',
      'Models are maps, not timetables. They replace neither expertise nor critique of the design.'
    ]
  },
  {
    id: 'briefing', title: 'Briefing and Understanding the Problem', period: 'Process', icon: 'search',
    lead: 'With W questions, re-briefing and “How might we …?” questions, a commission becomes a task that is easy to work on. This work belongs to the first diamond of the Double Diamond and often decides more about the result than the later idea generation.',
    sections: [
      { h: 'What a briefing is', p: [
        'A <b>briefing</b> is the task description with which a commission begins. It comes from the client, from your own company or, during your studies, from teachers. A good briefing answers what is to be achieved, for whom and under what conditions. But it does not prescribe what the solution looks like. That is your task.',
        'In practice, briefings are often incomplete, contradictory or already name a solution (“We need a poster”) where there should actually be a goal (“More students should know about the offer”). That is why it is worth checking every briefing systematically.'
      ], table: {
        head: ['Building block', 'Question', 'Example'],
        rows: [
          ['Background', 'What is the occasion, what has happened so far?', 'The new dish of the day has hardly been chosen for two months.'],
          ['Goal', 'What should change, and how do you notice it?', 'Twice as many orders by the end of the semester'],
          ['Target group', 'Whom should the design reach?', 'First-year students who eat in the canteen at lunchtime'],
          ['Key message', 'What should people take away?', '“Vegetarian is the quick and cheap choice here.”'],
          ['Tone of voice', 'How should the design come across?', 'Casual, appetising, not preachy'],
          ['Mandatories', 'What absolutely has to be included?', 'Logo, price, note on allergens'],
          ['Format and media', 'Where and in what form does the design appear?', 'A1 poster at the entrance, screen above the counter, Instagram'],
          ['Budget', 'What resources are available?', 'Printing costs up to 400 euros, no photo production'],
          ['Deadlines', 'What is due when?', 'Designs in one week, printing in three weeks'],
          ['Contact person', 'Who approves and answers queries?', 'Head of marketing at the student services organisation']
        ] } },
      { h: 'Reading a briefing with W questions', p: [
        'A simple checking method are the <b>W questions</b> (the “five Ws and how”): Who? What? Why? For whom? Where? When? How? How much? For communication tasks, the formula of the communication researcher Harold D. Lasswell (1948) is also suitable: Who says what in which channel to whom with what effect? Every unanswered question is a candidate for the re-briefing.'
      ] },
      { h: 'Try it out: what is in the briefing?', p: ['Read the short briefing and check for each building block whether it is included, too vague or missing. The vague information is the tricky part: it seems complete but hardly helps with designing.'], demo: 'check' },
      { h: 'The re-briefing', p: [
        'In the <b>re-briefing</b> you return your understanding of the task to the client, ideally in writing. You summarise what you have understood, ask about gaps and contradictions and make assumptions visible. Only when both sides agree does idea generation begin. This protects against costly misunderstandings, for example when after two rounds of design it becomes clear that the target group was a different one.',
        'Good queries are open and specific. Instead of “Is the target group clear?” it is better to ask: “Which students already eat vegetarian today, and which ones do you want to win over in addition?”'
      ], list: [
        '<b>Summarise:</b> “We have understood that …”',
        '<b>Close gaps:</b> “What budget is available for printing?”',
        '<b>Clarify contradictions:</b> “The poster should appeal to all students, but the tone should be young and cheeky. Which takes priority?”',
        '<b>Translate solutions into goals:</b> “You would like a poster. Is it about making the dish better known, or about more people trying it?”',
        '<b>Disclose assumptions:</b> “We assume that the allergen labelling will be supplied by the student services organisation.”'
      ] },
      { h: 'Research and mood board', p: [
        'Before ideas emerge, you need knowledge about the environment. In <b>desk research</b> you collect existing information: how do other canteens and cafés communicate? Which imagery is common for vegetarian food? What data is there on the target group?',
        'A <b>mood board</b> compiles images, colours, typefaces and materials that show the desired mood. It is well suited for agreeing on the tone with the client before a lot of work goes into designs. But remember fixation from chapter 01: if you build a mood board from other people’s finished designs, you easily adopt their solutions. So collect moods, colours, textures and images from other areas rather than finished posters.'
      ] },
      { h: 'Understanding people', p: [
        'Figures and briefings say little about how people actually think and act. Short conversations or observations on site help: how do students decide at the counter? How long do they look at the board? From such insights you can condense <b>personas</b>, fictional profiles of typical users that are nevertheless based on observations. Alan Cooper made them known in interaction design in 1999.',
        'You deepen interviews, observation and personas in the modules <a href="../ux-grundlagen/">UX Basics</a> and <a href="../ux-evaluation/">UX &amp; Evaluation</a>. For this module the attitude is enough: first understand, then design.'
      ] },
      { h: 'Formulating the task: “How might we …?”', p: [
        'At the end of the first diamond there is a clearly formulated task. The question form <b>“How might we …?”</b> has proven itself. It goes back to Min Basadur, who used it at Procter &amp; Gamble in the 1970s. It became known through IDEO and the Stanford d.school. Every word has a job: “How” assumes that there is a solution. “Might” allows for many and for some to fail. “We” makes it a shared task.',
        'The art lies in the right breadth. A question that is too narrow already anticipates the solution. A question that is too broad gives no direction. A good question allows many solutions, but all of them aim at the same problem. The d.school recommends deriving the question from a <b>point of view</b>: a statement about a user group, its need and a surprising insight.'
      ] },
      { h: 'Try it out: too narrow or too broad?', p: ['Move the slider from narrow to broad and watch how the solution space changes. The starting point is the same as above: the canteen’s vegetarian dish of the day is hardly chosen.'], demo: 'weite' }
    ],
    task: { title: 'Your task in one question', text: 'Take the canteen example or a briefing from your studies.', fields: ['Three queries for the re-briefing', 'A point of view: user group, need, insight', 'Three “How might we …?” questions: one too narrow, one too broad and one you would work with'] },
    merke: [
      'A briefing describes goal, target group and constraints, but not the solution.',
      'Check every briefing with W questions or the Lasswell formula. Vague information is as problematic as missing information.',
      'In the re-briefing you summarise, close gaps, clarify contradictions and disclose assumptions.',
      'Mood boards help agree on the tone. Collect moods rather than finished solutions to avoid fixation.',
      '“How might we …?” questions formulate the task. They should neither anticipate the solution nor lose direction.'
    ]
  },
  {
    id: 'intuitiv', title: 'Intuitive Methods', period: 'Generating ideas', icon: 'cloud',
    lead: 'Brainstorming and its limits, brainwriting 6-3-5, mind map, random word and reverse brainstorming: methods that generate many ideas in a short time. They work with associations and chance rather than with system and are suitable for the start of the second diamond.',
    sections: [
      { h: 'What intuitive methods have in common', p: [
        'Intuitive methods rely on quantity and association. They follow two principles you know from the first chapters: judgement is deferred as long as you are collecting (chapter 02), and later ideas are often more original than early ones (chapter 01). That is why almost all of these methods specify a fixed time or a minimum number of ideas.',
        'The starting point in this chapter is the question from chapter 04: <i>How might we make students curious about the vegetarian dish during their lunch break?</i>'
      ] },
      { h: 'Brainstorming', p: [
        'Alex F. Osborn developed brainstorming from the late 1930s in his advertising agency BBDO and made it known with, among other things, the book “Applied Imagination” (1953). A group collects ideas on a question orally, one person takes notes. Osborn set up four rules:'
      ], list: [
        '<b>No criticism.</b> Evaluation comes later.',
        '<b>Wild ideas are welcome.</b> A crazy idea can turn into a usable one.',
        '<b>Quantity before quality.</b> In the collecting phase: the more ideas, the greater the chance of good ones. Evaluation comes afterwards.',
        '<b>Pick up and combine ideas.</b> Building on other people’s ideas is explicitly encouraged.'
      ] },
      { h: 'What research says about brainstorming', p: [
        'As well known as brainstorming is, its weakness is just as well documented. Michael Diehl and Wolfgang Stroebe (1987) compared real groups with the same number of people who worked alone and whose ideas were pooled afterwards. Together the individuals produced significantly more ideas. As the main cause they found <b>production blocking</b>: in a group only one person can speak at a time, the others wait, forget their idea or hold it back. In addition there is <b>evaluation apprehension</b>, i.e. the worry about embarrassing yourself in front of others, and <b>free riding</b>, when individuals rely on the group.',
        'Brainstorming is therefore not useless. It strengthens cohesion and helps to build on other people’s ideas. It becomes more effective with a simple procedure: first collect alone and in writing for a few minutes, then present the ideas in turn and develop them together. A facilitator watches the rules and the time.'
      ] },
      { h: 'Brainwriting: method 6-3-5', p: [
        'Bernd Rohrbach presented method 6-3-5 in 1969. It avoids production blocking because everyone writes at the same time. <b>Six</b> people each write <b>three</b> ideas in one row of a form and have <b>five</b> minutes to do so. Then the sheet moves on to the next person, who reads the ideas and adds three more in the next row, preferably as a further development. After six rounds and 30 minutes there are up to 108 ideas on the sheets.',
        'The numbers can be adapted, for example to four people and four minutes. The basic idea is what matters: everyone writes at the same time, and every idea is developed further by several minds. In the “Idea sprint” exercise you use a solo variant with a timer.'
      ] },
      { h: 'Mind map', p: [
        'Tony Buzan made the <b>mind map</b> known in the 1970s. The topic goes in the middle of a sheet in landscape format, ideally as a small drawing. Main branches with individual key words branch off from it, and finer branches branch off from these. Colours and images help to recognise connections.',
        'In design the mind map is particularly suitable for fanning out a topic before looking for image ideas: which terms, feelings, places and objects belong to “vegetarian”, to “lunch break”, to “curious”? The further out a branch, the more unusual the association, and the more likely an independent image idea will emerge there.'
      ] },
      { h: 'Random word method', p: [
        'When ideas run out, an outside impulse helps. In “Lateral Thinking” (1970), Edward de Bono described working with a <b>random word</b>. You draw a word that has nothing to do with the task, collect its characteristics and transfer them to the task. Precisely because the connection is forced, it leads away from the obvious ideas. Instead of words, images, objects or photos from a pile of magazines are also suitable.',
        'Arthur Koestler explained why forced connections work as early as 1964 in “The Act of Creation”. He called it <b>bisociation</b>: two frames of reference that previously had nothing to do with each other are linked. The Italian children’s author Gianni Rodari turned this into a writing exercise in “The Grammar of Fantasy” (1973), the <b>fantastic binomial</b>: two words that are far enough apart together produce a story. Margaret Boden calls this combinational creativity and stresses that a connection is only creative if it is intelligible and valuable. The random word method supplies the connection; choosing is up to you.'
      ] },
      { h: 'Try it out: draw a random word', p: ['Draw a word, read its characteristics and think about how one of them could fit the canteen task. Only then is it worth looking at the example.'], demo: 'reizwort' },
      { h: 'Reverse brainstorming', p: [
        '<b>Reverse brainstorming</b>, also called the reversal method, turns the question around: instead of asking how something succeeds, you ask how to make it fail for sure. Such ideas come easily and are fun. Then each negative idea is turned around again. This often produces solutions you would have overlooked on the direct route, because the reversal makes typical mistakes visible.'
      ] },
      { h: 'Try it out: turned upside down', p: ['The reversed question is: <i>How might we make sure that nobody chooses the vegetarian dish?</i> Choose a card to turn the negative idea around again.'], demo: 'kopfstand' },
      { h: 'Organising ideas: clustering', p: [
        'After every intuitive method there are many unordered ideas. In <b>clustering</b> they are grouped by similarity, for example on sticky notes on a wall. The procedure goes back to the affinity diagram by Jiro Kawakita, also known as the KJ method. The groups are given headings, and it becomes visible from how many directions the ideas come. This is the flexibility from chapter 02, and it is the transition from divergent to convergent thinking.'
      ] },
      { h: 'The methods compared', table: {
        head: ['Method', 'People', 'Duration', 'Strength', 'Watch out'],
        rows: [
          ['Brainstorming', '4 to 8', '15 to 30 min.', 'Picking up other people’s ideas, team spirit', 'Production blocking, evaluation apprehension'],
          ['Brainwriting 6-3-5', '6 (adaptable)', '30 min.', 'Everyone writes at the same time, many ideas', 'Rigid format, little exchange'],
          ['Mind map', '1 to 4', '10 to 20 min.', 'Fanning out a topic, showing connections', 'Easily stays with obvious terms'],
          ['Random word', '1 to 8', '10 min. per word', 'Breaks up habitual ways of thinking', 'Some words lead nowhere, then draw again'],
          ['Reverse brainstorming', '1 to 8', '15 min.', 'Easy start, shows typical mistakes', 'Do not forget the reversal']
        ] } }
    ],
    task: { title: 'Your ideas', text: 'Work on the canteen task or on your own “How might we …?” question.', fields: ['Mind map in key words: topic in the middle, three main branches, three sub-branches each', 'Two ideas from random words, each with word and characteristic', 'Three reverse brainstorming ideas and their reversal'] },
    merke: [
      'Intuitive methods rely on quantity, association and deferred judgement.',
      'Brainstorming according to Osborn: no criticism, wild ideas, quantity, combine ideas.',
      'Group brainstorming produces fewer ideas than the same number of individuals (Diehl and Stroebe 1987). The main reason is production blocking. Better: first collect alone, then develop together.',
      'Method 6-3-5 (Rohrbach 1969): six people, three ideas, five minutes, up to 108 ideas in 30 minutes.',
      'Random word (de Bono) and reverse brainstorming lead away from obvious ideas.',
      'Clustering organises the ideas and leads over to convergent thinking.'
    ]
  },
  {
    id: 'perspektive', title: 'Change of Perspective', period: 'Generating ideas', icon: 'eye',
    lead: 'The Walt Disney method and the Six Thinking Hats separate dreaming, planning and criticising so that the roles do not slow each other down. Outside perspectives also help to see a task with different eyes.',
    sections: [
      { h: 'Why change perspective?', p: [
        'In a meeting everything often happens at the same time: one person suggests something, the next calculates the costs, the third says why it will not work. The idea hardly has a chance to develop. This is the same problem as in chapter 02: if you collect and evaluate at the same time, you collect less.',
        'The methods in this chapter solve this by <b>separating roles</b>. Everyone takes the same point of view for a while, then everyone switches to the next one together. This way every point of view gets its place, including criticism, but only when it helps. Ideas from chapter 05 for the canteen task serve as an example.'
      ] },
      { h: 'The Walt Disney method', p: [
        'Robert Dilts described the method in 1994 in the book “Strategies of Genius”. He derived it from reports on the working method of Walt Disney, who apparently thought through ideas in three roles: as <b>dreamer</b>, as <b>realist</b> and as <b>critic</b>. Dilts comes from neuro-linguistic programming (NLP), an approach that is scientifically controversial. Nevertheless, the method itself is widespread as a simple structure for teams.',
        'There is a separate place for each role, for example three chairs or three corners of the room. Everyone switches together. The sequence starts with the dreamer, moves via the realist to the critic and from there back to the dreamer, who translates the objections into new ideas. After two or three rounds a vague idea has become a viable concept. Important: the critic criticises the idea, not the person, and phrases objections as questions wherever possible.'
      ] },
      { h: 'Try it out: three chairs', p: ['The idea from chapter 05 is: <i>offer tasting bites at the counter.</i> Switch between the three roles and read how the idea changes.'], demo: 'disney' },
      { h: 'The Six Thinking Hats', p: [
        'Edward de Bono, whom you already know from the random word method, presented the <b>Six Thinking Hats</b> in 1985. Each hat stands for a way of thinking and has a colour so that it is easy to remember. The core is <b>parallel thinking</b>: everyone wears the same hat at the same time. Instead of arguing against each other, everyone looks at the idea together from the same direction.',
        'In the common facilitated variant, a facilitator who wears the blue hat sets the order. A common sequence for evaluating an idea is blue, white, yellow, black, green, red, blue: first clarify the framework and collect facts, then benefits before concerns, develop new ideas from the concerns, ask about gut feeling and finally record the result. The black hat is not the “bad” one but a necessary one: it protects against costly mistakes.'
      ], table: {
        head: ['Hat', 'Way of thinking', 'Guiding question'],
        rows: [
          ['White', 'Facts and information', 'What do we know, what are we still missing?'],
          ['Red', 'Feelings and intuition', 'How does it feel, without any justification?'],
          ['Black', 'Risks and concerns', 'What speaks against it, what can go wrong?'],
          ['Yellow', 'Benefits and opportunities', 'What speaks for it, what use does it have?'],
          ['Green', 'New ideas and alternatives', 'How can it be developed further or solved differently?'],
          ['Blue', 'Overview and control', 'Where are we, and what is the next step?']
        ] } },
      { h: 'Try it out: putting on hats', p: ['This time it is about the idea <i>picture puzzle on the tray display stand, the solution is an ingredient of the dish.</i> Put on the hats one after the other.'], demo: 'huete' },
      { h: 'Outside perspectives', p: [
        'A third group of methods borrows the view of others. With the question <b>“How would … solve this?”</b> you insert a person, a brand or an industry: how would a children’s museum present the dish? How would a star chef, a football club, a furniture store? Each answer brings design means that are unusual in the canteen and stand out precisely for that reason.',
        'Another option is to look through the eyes of the target group. Take the persona from chapter 04 and ask: what would they notice at the counter, what would they overlook? The Stanford d.school also recommends talking to <b>extreme users</b>, i.e. people at the edge of the target group, for example someone who never goes to the canteen and someone who eats there every day. Their needs are more clearly visible and often lead to ideas that benefit everyone.'
      ] },
      { h: 'What research says', p: [
        'The Walt Disney method and the thinking hats are widespread in agencies, companies and universities, but have hardly been examined in controlled studies. Their effect can mainly be explained by mechanisms that are well documented: judgement is deferred (chapter 02), everyone gets an equal say, and criticism is given a fixed, limited place. So use the methods as a structure for discussions, not as a guarantee of better ideas.'
      ] },
      { h: 'The methods compared', table: {
        head: ['Method', 'People', 'Duration', 'Strength', 'Watch out'],
        rows: [
          ['Walt Disney method', '1 to 8', '30 to 60 min.', 'Turns vague ideas into feasible concepts', 'Do not let the critic round become a settling of scores'],
          ['Six Thinking Hats', '3 to 10', '20 to 60 min.', 'Structures discussions, everyone looks in the same direction', 'Needs consistent facilitation'],
          ['“How would … solve this?”', '1 to 8', '10 to 20 min.', 'Brings outside design means into play', 'Do not stop at mere copying'],
          ['Extreme users', '1 to 4', '30 min. per conversation', 'Makes needs visible', 'Transfer insights to the whole target group']
        ] } }
    ],
    task: { title: 'Your idea in three roles', text: 'Take an idea from chapter 05 or from your own project and go through the Walt Disney method once.', fields: ['Dreamer: what would the idea look like ideally?', 'Realist: what does it take, who does what by when?', 'Critic: what questions and objections are there?', 'Back to the dreamer: what does the revised idea look like?'] },
    merke: [
      'Perspective methods separate roles so that dreaming, planning and criticising do not block each other.',
      'Walt Disney method (Dilts 1994): dreamer, realist, critic, then back to the dreamer. A separate place for each role.',
      'Six Thinking Hats (de Bono 1985): white facts, red feelings, black risks, yellow benefits, green ideas, blue control. Everyone wears the same hat at the same time.',
      '“How would … solve this?” and extreme users bring in outside points of view.',
      'The methods have hardly been tested empirically. They work as a structure because they defer judgement and give everyone room.'
    ]
  },
  {
    id: 'systematisch', title: 'Systematic Methods', period: 'Generating ideas', icon: 'table',
    lead: 'The morphological box, SCAMPER and analogies break a task down into parts and put them together in new ways. They complement the intuitive methods when spontaneous ideas run out or all ideas look similar.',
    sections: [
      { h: 'What makes systematic methods', p: [
        'Intuitive methods wait for the idea. Systematic methods force it: they <b>break down</b> a task into its components, <b>vary</b> each part and <b>recombine</b> the parts. This also brings possibilities to the table that nobody would have thought of on their own. It is an effective remedy against fixation from chapter 01.',
        'These methods are particularly well suited to media design because design consists of building blocks anyway: image, type, colour, format, text and location. If you vary these building blocks deliberately, you quickly arrive at many different designs.'
      ] },
      { h: 'Attribute listing', p: [
        'The simplest systematic method comes from Robert P. Crawford (1954). You list the characteristics of an object and ask for each one: how could it be different? For a poster these are, for example, format, material, image, type, colour, text and mounting. Even the question “Does a poster have to be rectangular and hang on the wall?” opens up new possibilities, from a floor sticker to a display stand.'
      ] },
      { h: 'The morphological box', p: [
        'The Swiss astrophysicist Fritz Zwicky developed the morphological method in the 1940s at the California Institute of Technology, initially for technical problems such as propulsion systems. He later described it in detail in “Entdecken, Erfinden, Forschen im morphologischen Weltbild” (1966).',
        'The procedure has four steps. First, you define the <b>parameters</b> of the task, i.e. the characteristics that every solution must have. They should be independent of each other. Second, you collect several <b>options</b> for each parameter. Third, you choose one option from each row and connect them into a combination, often drawn as a line through the table. Fourth, you check the combinations and select the most promising ones.',
        'Even a few rows result in a great many combinations: five parameters with four options each give 4 × 4 × 4 × 4 × 4 = 1,024 possibilities. The art lies in deliberately checking unusual combinations too and not just drawing the first obvious line.'
      ] },
      { h: 'Try it out: a box for the canteen', p: ['Choose one option in each row or let chance combine them. Check each combination: does it fit the task from chapter 04? Would it be surprising?'], demo: 'kasten' },
      { h: 'SCAMPER', p: [
        'Alex F. Osborn, whom you know from brainstorming, collected questions in “Applied Imagination” (1953) with which an existing design can be changed. In 1971 Bob Eberle arranged them into a mnemonic: <b>SCAMPER</b>. Each letter stands for a question that you ask of an existing idea or first design one after the other.'
      ], table: {
        head: ['Letter', 'Stands for', 'Question'],
        rows: [
          ['S', 'Substitute', 'What can be replaced by something else?'],
          ['C', 'Combine', 'What can be connected or merged?'],
          ['A', 'Adapt', 'What can be borrowed from elsewhere?'],
          ['M', 'Modify, magnify, minify', 'What changes if it is larger, smaller or shaped differently?'],
          ['P', 'Put to other uses', 'What else can it be used for?'],
          ['E', 'Eliminate', 'What can be left out or simplified?'],
          ['R', 'Reverse, rearrange', 'What happens if you change order or direction?']
        ] } },
      { h: 'Try it out: changing a poster with SCAMPER', p: ['The starting point is a solid but ordinary design: <i>a photo of the dish, above it the heading “Vegetarian today”, the price at the bottom.</i> Choose a letter to see how the question changes the design.'], demo: 'scamper' },
      { h: 'Analogies and biomimicry', p: [
        'An <b>analogy</b> transfers a solution from another area to your own task. Nature is particularly fruitful. In the 1940s the Swiss engineer George de Mestral came up with the idea of the hook-and-loop fastener when he looked at the burrs in his dog’s fur under the microscope. The botanist Wilhelm Barthlott researched the self-cleaning surface of the lotus plant, which is now imitated in facade paints and coatings. This transfer of principles from nature is called <b>biomimicry</b>.',
        'In media design, analogies are often visual. A wayfinding system can work like an underground map, a menu like a departure board, an infographic like a recipe. The random word method from chapter 05 is a random analogy. It becomes systematic when you ask specifically: where is there a similar problem, and how is it solved there?'
      ] },
      { h: 'Synectics', p: [
        'William J. J. Gordon developed <b>synectics</b> in the 1950s with George M. Prince and described it in 1961 in the book of the same name. Its guiding principle is: make the strange familiar and the familiar strange. A group gradually moves away from the task via several analogies and then returns to it with the outside view.',
        'Gordon distinguished four types of analogy. In the <b>personal analogy</b> you put yourself in the place of the object itself: how does the tray on which the dish lies feel? The <b>direct analogy</b> looks for similar solutions in other areas, the <b>symbolic analogy</b> condenses the problem into a paradoxical image, such as “filling lightness”. The <b>fantasy analogy</b> asks how you would solve the problem if anything were possible. Synectics needs practice and experienced facilitation. Individual analogies are enough to get started.'
      ] },
      { h: 'Outlook: TRIZ', p: [
        'From the 1940s the Soviet engineer Genrich Altshuller analysed thousands of patents and found recurring solution principles. This gave rise to <b>TRIZ</b>, the Russian abbreviation for “theory of inventive problem solving”. At its core are 40 inventive principles and the idea that good inventions resolve a contradiction instead of making a compromise, such as “light and yet stable”. TRIZ is mainly used in engineering and product development. For media design the basic idea is useful: name the contradiction in your task, such as “a lot of information and yet graspable at a glance”, and look for a solution that fulfils both.'
      ] },
      { h: 'The methods compared', table: {
        head: ['Method', 'Starting point', 'Strength', 'Watch out'],
        rows: [
          ['Attribute listing', 'An object or design', 'Fast, without preparation', 'Stays close to what exists'],
          ['Morphological box', 'A task that can be broken down', 'Very many, also unusual combinations', 'Parameters must be independent, selection takes time'],
          ['SCAMPER', 'An existing design', 'Targeted variants of a design', 'Improves rather than invents something new'],
          ['Analogy and biomimicry', 'A functional principle', 'Transfers proven solutions', 'Check the transfer, do not just copy the look'],
          ['Synectics', 'A stuck problem', 'Radically new points of view', 'Needs practice and facilitation']
        ] } }
    ],
    task: { title: 'Your own box', text: 'Take your own project or the canteen task.', fields: ['Three parameters with three options each', 'Two combinations from them: an obvious one and a surprising one', 'Three SCAMPER questions for your current design and the answers'] },
    merke: [
      'Systematic methods break down, vary and combine. They help against fixation and when ideas run out.',
      'Attribute listing (Crawford 1954): list characteristics and vary each one.',
      'Morphological box (Zwicky): independent parameters, options, combinations. A few rows give a great many possibilities.',
      'SCAMPER (Eberle 1971, after Osborn): substitute, combine, adapt, modify, put to other uses, eliminate, reverse.',
      'Analogies and biomimicry transfer solutions from other areas. Synectics (Gordon 1961) makes the familiar strange.',
      'TRIZ (Altshuller) looks for solutions that resolve contradictions instead of making compromises.'
    ]
  },
  {
    id: 'visuell', title: 'Visual Thinking', period: 'Designing', icon: 'pen',
    lead: 'From thumbnail via scribble to final artwork: sketches are a thinking tool, and many variants lead to better designs. In this chapter ideas become something visible for the first time.',
    sections: [
      { h: 'Thinking with a pen', p: [
        'Designers do not only sketch to record a finished idea. They sketch to <b>find</b> an idea. Donald Schön described designing as a conversation with the material: you draw something, look at it, see something unexpected in it and keep drawing (Schön and Wiggins 1992). In protocols of design sessions, Gabriela Goldschmidt (1991) showed how designers constantly discover new properties when looking at their own sketches that they had not planned while drawing.',
        'A sketch is therefore deliberately fuzzy. Precisely the open areas invite you to see something in them. A worked-out design on screen, by contrast, already looks finished and tempts you to polish details before the basic idea is in place.'
      ] },
      { h: 'Sketch and prototype', p: [
        'In “Sketching User Experiences” (2007), Bill Buxton distinguishes between sketch and prototype. Both are provisional, but they have different tasks. Sketches are quick, cheap, numerous and disposable. Prototypes are more elaborate and serve to test a solution.'
      ], table: {
        head: ['Sketch', 'Prototype'],
        rows: [
          ['evokes', 'describes'],
          ['suggests', 'specifies'],
          ['explores', 'refines'],
          ['asks questions', 'answers questions'],
          ['provokes', 'tests'],
          ['tentative', 'specific']
        ] } },
      { h: '“I can’t draw”', p: [
        'Thinking sketches do not require any talent for drawing. They require a small repertoire of simple shapes that can be called up in any situation. What matters is not that the sketch is beautiful, but that you and your team recognise what is meant.'
      ], list: [
        '<b>Basic shapes:</b> rectangle, circle, triangle and line are enough for almost any layout.',
        '<b>Images:</b> a rectangle with a cross stands for a photo, a rectangle with a wavy line for a landscape.',
        '<b>Text:</b> thick strokes for headings, thin wavy lines for body text.',
        '<b>People:</b> stick figures or star people with a head and four strokes.',
        '<b>Emphasis:</b> arrows, frames, shadows and a single accent colour.'
      ] },
      { h: 'The design stages', p: [
        'In media design a design typically goes through four stages. With each stage the level of detail and thus the effort increases. Accordingly, the willingness to change something fundamentally decreases. That is why it is worth playing through as many possibilities as possible in the early, cheap stages.'
      ] },
      { h: 'Try it out: from idea to final artwork', p: ['Move the slider and see how the same design for the canteen poster changes from stage to stage.'], demo: 'stufen' },
      { h: 'Variants instead of perfection', p: [
        'Many students keep developing a single idea. A study by Steven Dow and colleagues (2010) speaks in favour of pursuing several ideas in parallel. The participants designed web banners for a website. One group developed their designs one after the other and received feedback on one at a time. The other group developed several designs at the same time and received feedback on all of them. The banners of the group working in parallel were clicked more often, rated better by experts and differed more from each other. Afterwards the participants also had more confidence in themselves.',
        'A simple tool for this are <b>thumbnails</b>: small sketches in the aspect ratio of the later format, for example six to twelve on one sheet. They force you to concentrate on the composition, i.e. on the distribution of image, type and space. Details do not fit in at all.'
      ] },
      { h: 'Try it out: eight thumbnails', p: ['The generator keeps reassembling the same building blocks of the canteen poster: image, heading, text and price. Generate new variants and choose the two you would develop further.'], demo: 'varianten' },
      { h: 'Crazy 8s', p: [
        'Crazy 8s comes from the design sprint (chapter 03). An A4 sheet is folded three times to create eight panels. In eight minutes a sketch is drawn in each panel, i.e. one minute per idea. The time pressure prevents you from getting stuck on one idea and forces you to keep thinking beyond the obvious ideas. The “Idea sprint” exercise in this module accompanies you with a timer.'
      ] },
      { h: 'Storyboard', p: [
        'If a design has a sequence, a single image is not enough. A <b>storyboard</b> shows the most important moments in a sequence of panels, similar to a comic. It comes from film but is also used for animations, social media clips, scrollytelling and interactions: what does a person see first, what happens when they scroll or tap? In the canteen example a storyboard could show how someone sees the display stand at the entrance, tries a sample at the counter and solves the puzzle at the table. You deepen dramaturgy and storyboards in <a href="../storytelling/">Storytelling</a> and <a href="../scrollytelling/">Scrollytelling with Figma</a>.'
      ] },
      { h: 'Wireframe, mock-up and style tiles', p: [
        'There are separate stages for digital media. A <b>wireframe</b> shows the structure and content of a page in greyscale, without colours and images. A <b>mock-up</b> shows the visual appearance, often placed in a device or an environment. Around 2012 Samantha Warren proposed <b>style tiles</b>: a board with colours, typefaces, image style and controls with which the design direction can be agreed before whole pages are designed. They sit between mood board and mock-up. You deepen grids and components in <a href="../layout-raster/">Layout and Grid</a> and <a href="../designsysteme/">Design Systems &amp; Style Guides</a>.'
      ] },
      { h: 'Sketchnotes', p: [
        'Visual thinking does not only help with designing. <b>Sketchnotes</b> are notes made of text, symbols, frames and arrows, as described by Mike Rohde (2013). They are suitable for lectures, briefing meetings and workshops. If you translate content into images while listening, you have to condense it and therefore often understand it better. The same repertoire of basic shapes thus carries you through your entire studies.'
      ] }
    ],
    task: { title: 'Your thumbnails', text: 'Take a sheet of paper and a pen. Choose an idea from chapters 05 to 07 or from your own project.', fields: ['Draw eight thumbnails in the correct aspect ratio. Briefly describe here the two you are pursuing, and why.', 'What did you discover while drawing that you had not planned beforehand?', 'Which stage comes next, and who should see it?'] },
    merke: [
      'Sketching is thinking: when looking at your own sketch you discover something new (Schön and Wiggins 1992, Goldschmidt 1991).',
      'Sketches evoke and explore, prototypes describe and test (Buxton 2007).',
      'Design stages: thumbnail, scribble, rough, final artwork. The earlier the stage, the cheaper changes are.',
      'Several designs in parallel lead to better and more diverse results than one design after another (Dow et al. 2010).',
      'Crazy 8s: eight sketches in eight minutes. Storyboards show sequences, wireframes and style tiles structure digital designs.'
    ]
  },
  {
    id: 'bewerten', title: 'Evaluating and Selecting', period: 'Selecting', icon: 'scale',
    lead: 'Dot voting, the effort-impact matrix and weighted scoring help you decide on an idea with good reasons rather than by taste. This also includes giving good feedback and knowing typical errors of judgement in selection.',
    sections: [
      { h: 'From collecting to deciding', p: [
        'After chapters 05 to 08 there are many ideas and sketches on the table. Now the convergent thinking from chapter 02 begins: the selection narrows until a direction is fixed. This phase is often underestimated. If you collect well but select badly, you give away the best idea.',
        'The most important basis are <b>criteria</b>. They come from the briefing and the re-briefing (chapter 04): target group, goal, key message, budget, deadlines. Set the criteria <b>before</b> you evaluate the ideas. Otherwise you unconsciously adapt the criteria to your favourite idea.'
      ] },
      { h: 'Preselection with dot voting', p: [
        'In <b>dot voting</b> each person receives a few sticky dots, say three, and distributes them among the ideas on the wall. Several dots can also be stuck on one idea. After a few minutes it is visible where the group sees potential. In the design sprint (chapter 03) this creates a “heat map”, and at the end a decision-maker places a special dot.',
        'So that nobody follows the example of others, voting is silent and simultaneous. It is also important to note: dot voting shows preferences, not justifications. It is suitable for preselecting from many ideas, not for the final decision.'
      ] },
      { h: 'The effort-impact matrix', p: [
        'The matrix sorts ideas by two questions: how great is the <b>effort</b>, and how great is the expected <b>impact</b>? This creates four fields. <b>Quick wins</b> have a lot of impact for little effort and are often a good place to start. This does not automatically give them priority over strategically important projects. <b>Major projects</b> have a strong impact but need planning. <b>Fill-ins</b> cost little and bring little, they can happen on the side. <b>Time wasters</b> cost a lot and bring little and are usually discarded.'
      ] },
      { h: 'Try it out: ideas in the matrix', p: ['Five ideas from the previous chapters are already placed. Move effort and impact if you assess them differently and watch which field an idea moves into.'], demo: 'matrix' },
      { h: 'Weighted scoring', p: [
        'For the final decision between a few ideas, <b>weighted scoring</b> is suitable, known in German-speaking countries mainly through Christof Zangemeister (1970) as “Nutzwertanalyse”. It proceeds in four steps:'
      ], list: [
        '<b>Define criteria</b>, such as attention, fit with the target group, cost and originality.',
        '<b>Weight the criteria</b> so that the weights add up to 100 per cent.',
        '<b>Rate each idea per criterion</b>, for example on a scale from 1 to 5.',
        '<b>Calculate the weighted sum</b>: rating times weight, added up over all criteria. The idea with the highest score comes out on top.'
      ] },
      { h: 'Try it out: shifting weights', p: ['Three ideas have already been rated. Change only the weights and watch how the ranking changes. This shows you how strongly the weighting shapes the result; the rating scale and the ratings work together with it. It therefore belongs openly on the table and should be justified with the briefing.'], demo: 'nutzwert' },
      { h: 'Plus, minus, interesting', p: [
        'A quick alternative is <b>PMI</b> by Edward de Bono. For an idea you note in three columns what speaks for it (plus), what speaks against it (minus) and what is interesting, i.e. neither good nor bad, but remarkable. The third column is the real gain: it records thoughts that would be lost with a quick yes or no, and often leads to further development.'
      ] },
      { h: 'Feedback and design critique', p: [
        'In agencies and at university, designs are discussed together in the design critique, or simply “crit”. Good feedback relates to the criteria of the task, not to personal taste. Instead of “I don’t like it”, it might then be: “The heading is hard to read from three metres away, but the target group walks past with their tray.”',
        'A proven format from the Stanford d.school are three sentence starters: <b>I like …</b> (what works), <b>I wish …</b> (what is missing or disturbing) and <b>What if …</b> (a new possibility). A fixed order is also helpful, as Edmund Feldman proposed for looking at works of art: first describe what can be seen, then analyse how it is made, then interpret what it says, and only at the end judge.'
      ], list: [
        'The person showing the design listens first and only explains afterwards.',
        'Criticism is aimed at the design, not at the person.',
        'Questions are often more helpful than judgements: “What should you see first?”',
        'Take notes instead of defending: what happens with the feedback is decided later.'
      ] },
      { h: 'Typical errors in selection', p: ['Even with good methods, people do not judge neutrally. Some biases are particularly common when selecting ideas. Rietzschel, Nijstad and Stroebe (2006), for example, showed that when selecting, people often do not choose the most original ideas, but rather familiar ones that are safely feasible.'], table: {
        head: ['Error', 'What happens', 'Remedy'],
        rows: [
          ['Preference for the familiar', 'Original ideas fail because they seem riskier.', 'Weight originality as a separate criterion, pursue at least one bold variant'],
          ['Anchoring effect', 'The first idea or number mentioned shapes all further judgements (Tversky and Kahneman 1974).', 'Rate silently and independently before discussing'],
          ['IKEA effect', 'You rate what you made yourself higher (Norton, Mochon and Ariely 2012).', 'Have ideas rated anonymously or by others'],
          ['Halo effect', 'One striking feature outshines everything else, such as an attractive presentation (Thorndike 1920).', 'Show all ideas at the same level of detail, rate criteria individually'],
          ['Groupthink', 'The group seeks agreement and suppresses doubts (Janis 1972).', 'One person deliberately takes on the opposing role, for example with the black hat from chapter 06']
        ] } },
      { h: 'Justifying the decision', p: [
        'At the end there is a justification that also convinces people who were not there. A simple structure is: <i>We recommend idea X because it best fulfils criteria A and B from the briefing. We solve its weakness in C through D.</i> In presentations, many agencies show two or three variants with a clear recommendation. This gives the client a real choice, and the recommendation remains comprehensible.'
      ] }
    ],
    task: { title: 'Your selection', text: 'Take three ideas from your project or from chapters 05 to 08.', fields: ['Four criteria from the briefing and their weighting in per cent', 'Rating of the three ideas from 1 to 5 per criterion and the weighted sums', 'Your justification in two sentences: We recommend …, because …'] },
    merke: [
      'Criteria come from the briefing and are set before evaluation.',
      'Dot voting is suitable for preselection, not for justification. Vote silently and simultaneously.',
      'Effort-impact matrix: quick wins, major projects, fill-ins, time wasters.',
      'Weighted scoring: criteria, weights, rating, weighted sum. Weights, scales and ratings work together; the weighting shapes the result in particular.',
      'Feedback relates to criteria: I like, I wish, what if. Describe first, then judge.',
      'People like to choose the familiar and their own. Rate silently, anonymously and with originality as a criterion.'
    ]
  },
  {
    id: 'team', title: 'Team, Workshop and AI', period: 'Practice', icon: 'people',
    lead: 'How to facilitate a creative workshop, deal with blocks and use AI as a sparring partner without all ideas looking the same. The last chapter puts the methods from the whole module into practice.',
    sections: [
      { h: 'Creativity in the team', p: [
        'Design rarely emerges alone. Teams bring together different knowledge and different perspectives, and that is exactly where surprising connections often arise. For this to succeed, everyone must dare to voice unfinished ideas too. Amy Edmondson (1999) called this prerequisite <b>psychological safety</b>: the shared feeling that in the team you can ask questions, admit mistakes and make unusual suggestions without being exposed. In her studies, teams with high psychological safety learned more and worked better.',
        'Many methods from this module create exactly this safety through structure: silent writing before speaking (chapter 05), separate roles (chapter 06), anonymous or simultaneous evaluation (chapter 09). The facilitator makes sure the rules apply.'
      ] },
      { h: 'Facilitating a creative workshop', p: [
        'A creative workshop follows the Double Diamond on a small scale: first clarify the task, then open up, then close. The <b>facilitator</b> plans the schedule, explains the methods, watches the time and makes sure everyone gets a say. They contribute no ideas themselves and do not evaluate. This is hard if you are part of the project yourself, and is therefore often a separate role.'
      ], list: [
        '<b>Facilitator:</b> leads through the schedule, stays neutral on content.',
        '<b>Timekeeper:</b> watches the <b>timeboxing</b>, i.e. fixed times for each step.',
        '<b>Minutes:</b> records results, most simply with photos of the walls.',
        '<b>Decision-maker:</b> makes the choice at the end, for example the client or the project lead.',
        '<b>Participants:</b> as mixed as possible, ideally four to eight people.'
      ] },
      { h: 'Try it out: a workshop in 90 minutes', p: ['The bar shows a typical schedule for the canteen task. The curve above it shows when the idea space opens up and when it closes. Choose a block for the details. In the “Plan a workshop” exercise you will later build your own schedule.'], demo: 'workshop' },
      { h: 'Resolving creative blocks', p: [
        'Everyone knows moments when nothing works any more. The causes differ, and that is why different remedies help. A surprising remedy are <b>constraints</b>. Using examples from art and science, the psychologist Patricia Stokes (2005) showed how targeted restrictions lead to new solutions. A well-known anecdote is that Dr. Seuss wrote “Green Eggs and Ham” after his publisher bet him that he could not write a book with only 50 different words. A specification such as “typography only” or “only two colours” can therefore be liberating.'
      ], table: {
        head: ['Block', 'How to recognise it', 'What helps'],
        rows: [
          ['Blank page', 'You do not know where to start.', 'Draw a random word, start with a bad idea, reverse brainstorming'],
          ['Perfectionism', 'Every sketch is discarded immediately because it is not good enough.', 'Thumbnails with a time limit, Crazy 8s, deliberately sketch “ugly”'],
          ['Fixation', 'All ideas resemble the first one or a model.', 'Morphological box, SCAMPER, put references away'],
          ['Fear of evaluation', 'Ideas are held back.', 'Brainwriting instead of brainstorming, collect anonymously'],
          ['Exhaustion', 'Nothing comes to mind any more, even though you have been sitting at it for a long time.', 'Break and incubation, change of location, sleep on it'],
          ['Too much freedom', 'Everything is possible, nothing becomes concrete.', 'Set a constraint: format, colour, material, time']
        ] } },
      { h: 'AI as a sparring partner', p: [
        'Generative AI can help in every phase of the design process. It summarises research, suggests questions, generates dozens of idea variants in seconds, simulates perspectives such as the thinking hats or a persona and supplies image ideas for a mood board. This makes it a powerful tool for divergent thinking.',
        'But research also shows risks. Anil Doshi and Oliver Hauser (2024) had people write short stories, some of whom were allowed to use ideas from an AI. The stories with AI help were rated as more creative individually, especially for less experienced writers. But they were more similar to each other: the diversity of the group as a whole decreased. A study by Wadinambiarachchi and colleagues (2024) found in design tasks that working with an AI image generator can increase fixation on examples and lead to fewer, more similar ideas. This is the fixation from chapter 01 in a new form.',
        'When AI widens the solution space and when it narrows it, how robust the studies are and how you stay creatively independent is explored in depth in <a href="../kreativitaet-ki/">02 · Creativity &amp; AI</a> with eight labs.',
      ] },
      { h: 'Try it out: humans and AI in the process', p: ['Choose a phase of the Double Diamond and see where AI can help, what remains with the human and what you should watch out for.'], demo: 'ki' },
      { h: 'Rules for working with AI', list: [
        '<b>First yourself, then AI.</b> Collect your own ideas first, as in brainwriting. This preserves your perspective, and the AI adds rather than replaces.',
        '<b>Provide context.</b> A good prompt contains the briefing: target group, goal, tone of voice, constraints. The <a href="../ux-ki/">UX &amp; AI</a> module shows how to build prompts.',
        '<b>Use the quantity, keep the selection.</b> AI is suitable for opening up. Selecting, justifying and taking responsibility remain your tasks.',
        '<b>Work against uniformity.</b> Ask specifically for unusual variants, combine AI ideas with random words or the morphological box.',
        '<b>Check.</b> AI invents facts, figures and sources. Everything that goes into the design or the justification must be correct.',
        '<b>Disclose.</b> Record where and how you used AI, as required by the rules of your university and your clients.'
      ] },
      { h: 'Law and labelling', p: [
        'German copyright law only protects “personal intellectual creations” (§ 2 (2) UrhG). According to the prevailing view, what an AI produces without a significant human creative contribution is therefore not protected by copyright. This also means: others may also be allowed to use it. How much of your own contribution is necessary for a work created with AI support to be protected is still being discussed. Also check the terms of use of the tool, especially for commercial commissions.',
        'In Art. 50, the European AI Act sets out two things: providers of generative AI systems must mark outputs as artificial in a machine-readable way, and anyone publishing deepfakes, i.e. AI images, videos or sounds that resemble real persons, places or events and would falsely appear authentic, must disclose them. The law does not require a visible label on every AI image. In addition, many universities and agencies require every use of AI to be disclosed. The learning apps in this series therefore label AI images with a note. Legal notes in this module are a learning aid, not legal advice.'
      ] },
      { h: 'Review: the path through the module', p: [
        'You now know the whole path: understanding creativity (chapters 01 and 02), choosing a process (03), clarifying the task (04), finding ideas intuitively, from other perspectives and systematically (05 to 07), making them visible (08), selecting with reasons (09) and organising all of this in a team and with AI (10). In the exercises you apply the methods yourself. No method guarantees a good idea. But if you know many methods, you will find your way out of almost any dead end.'
      ] }
    ],
    task: { title: 'Your toolkit', text: 'Think of your next project with a team.', fields: ['Sketch a 60-minute workshop: blocks, methods, times', 'Which role do you take on, and who decides at the end?', 'Your three personal rules for working with AI'] },
    merke: [
      'Psychological safety (Edmondson 1999) is the basis for creativity in a team. Structure creates safety.',
      'A workshop follows the Double Diamond on a small scale. The facilitator leads, stays neutral and keeps time.',
      'Blocks have different causes. Constraints can be liberating (Stokes 2005).',
      'AI often enhances the individual idea but can reduce diversity and increase fixation (Doshi and Hauser 2024, Wadinambiarachchi et al. 2024).',
      'First yourself, then AI. AI opens up, the human selects, justifies and bears responsibility.',
      'Purely AI-generated content is usually not protected by copyright. The AI Act requires deceptively real AI content to be labelled.'
    ]
  }
];

/* Demo chapter 01: [idea, level] in typical order of emergence. Level: 0 obvious, 1 varied, 2 surprising */
export const ideenReihe = [
  ['Sun, palm trees and a cocktail glass', 0],
  ['A deckchair on the beach', 0],
  ['Happy people dancing in front of a stage', 0],
  ['The date large in yellow on blue', 0],
  ['An ice lolly with the university logo', 1],
  ['A spotlight beam containing the programme', 0],
  ['Confetti made of the letters of the university’s name', 1],
  ['The campus map as a treasure map to the party', 1],
  ['Lecture hall benches that turn into a lawn for lounging', 1],
  ['The poster melts away downwards like ice cream in the sun', 2],
  ['A timetable in which every slot says “summer party”', 2],
  ['A thermometer that shows the programme times instead of degrees', 1],
  ['An exam with only one question: “Are you coming?”', 2],
  ['A canteen tray as a stage, cutlery as microphones', 2],
  ['An empty poster on which the text only appears as a sunburn imprint', 2],
  ['A QR code made of deckchairs, photographed from above', 2]
];
export const stufen = ['obvious', 'varied', 'surprising'];

/* Demo chapter 02: collect, organise, decide. Ideas with group index, in the order of collection */
export const denkGruppen = ['Wordplay on studying', 'Location and architecture', 'Time and rhythm'];
export const denkIdeen = [
  ['Credit Point', 0], ['The Atrium', 1], ['Break 10:15', 2], ['Coffee Exam', 0],
  ['Windowsill', 1], ['Academic Quarter', 2], ['The Revision Course', 0], ['Ground Floor South', 1],
  ['Semester Break', 2], ['Café Exam Office', 0], ['Stairwell', 1], ['Night Shift', 2]
];
export const denkKriterien = ['short and memorable', 'fits the university', 'easy to illustrate'];
/* [name, criteria met, image idea] */
export const denkAuswahl = [
  ['Credit Point', [true, true, false], 'A coffee cup as a point on a grading scale'],
  ['The Atrium', [true, false, true], 'Sunlight falls through a glass roof onto a cup'],
  ['Academic Quarter', [true, true, true], 'A clock on which the quarter of an hour after the full hour is marked as a coffee stain (lectures traditionally start a quarter past)']
];

/* Demo chapter 03: phases of the Double Diamond */
export const ddPhasen = [
  { id: 'discover', en: 'Discover', de: 'Discover', modus: 'divergent', raum: 'Problem space',
    frage: 'What is it really about, and whom does it affect?',
    tun: 'Read the briefing, interview and observe the target group, research competitors and trends, collect mood boards.',
    methoden: [['W questions and re-briefing', 'briefing'], ['Mood board', 'briefing'], ['Mind map', 'intuitiv']] },
  { id: 'define', en: 'Define', de: 'Define', modus: 'convergent', raum: 'Problem space',
    frage: 'Which task exactly are we solving?',
    tun: 'Organise insights, sharpen the target group, formulate the task as a “How might we …?” question, set criteria for the later selection.',
    methoden: [['“How might we …?” questions', 'briefing'], ['Clustering', 'intuitiv']] },
  { id: 'develop', en: 'Develop', de: 'Develop', modus: 'divergent', raum: 'Solution space',
    frage: 'Which solutions are conceivable?',
    tun: 'Collect many ideas, change perspectives, vary systematically, draw thumbnails and scribbles.',
    methoden: [['Brainwriting 6-3-5', 'intuitiv'], ['Walt Disney method', 'perspektive'], ['Morphological box', 'systematisch'], ['Crazy 8s', 'visuell']] },
  { id: 'deliver', en: 'Deliver', de: 'Deliver', modus: 'convergent', raum: 'Solution space',
    frage: 'Which solution do we implement, and does it work?',
    tun: 'Evaluate and select ideas, work out designs, test, incorporate feedback, final artwork and handover.',
    methoden: [['Dot voting', 'bewerten'], ['Weighted scoring', 'bewerten'], ['Design stages', 'visuell']] }
];
/* Models with phases as [name, first column, last column] in the grid of the four diamond phases (1 to 4). Approximate mapping. */
export const ddModelle = [
  { id: 'dd', name: 'Double Diamond', phasen: [['Discover', 1, 1], ['Define', 2, 2], ['Develop', 3, 3], ['Deliver', 4, 4]] },
  { id: 'hpi', name: 'Design Thinking (HPI)', phasen: [['Understand', 1, 1], ['Observe', 1, 1], ['Define point of view', 2, 2], ['Ideate', 3, 3], ['Prototype', 3, 4], ['Test', 4, 4]] },
  { id: 'sprint', name: 'Design Sprint', phasen: [['Mon · understand, goal', 1, 2], ['Tue · sketch', 3, 3], ['Wed · decide', 4, 4], ['Thu · prototype', 4, 4], ['Fri · test', 4, 4]] },
  { id: 'agentur', name: 'Agency workflow', phasen: [['Briefing and research', 1, 1], ['Re-briefing, concept', 2, 2], ['Scribbles, designs', 3, 3], ['Presentation, final artwork', 4, 4]] }
];

/* Demo chapter 04: briefing check. Verdict: drin (included), vage (too vague), fehlt (missing) */
export const briefingText = 'The student services organisation would like to make the new vegetarian dish of the day better known. The target group is the students. The poster should look modern and fresh. The logo of the student services organisation must be included. Delivery of the print files in two weeks.';
export const briefingUrteile = [['drin', 'included'], ['vage', 'too vague'], ['fehlt', 'missing']];
/* [building block, correct verdict, explanation] */
export const briefingCheck = [
  ['Background', 'fehlt', 'Why is the dish unknown, how long has it existed, what has already been tried? There is nothing about this in the text.'],
  ['Goal', 'vage', '“Make better known” is a direction, but not a measurable goal. Better known among whom, and by how much?'],
  ['Target group', 'vage', '“The students” are almost everyone. Who already eats vegetarian, whom do you want to win over in addition?'],
  ['Key message', 'fehlt', 'What should people think about the dish? Cheap, quick, tasty, sustainable? This remains open.'],
  ['Tone of voice', 'drin', '“Modern and fresh” is brief, but gives a direction. In the re-briefing it can be sharpened with a mood board.'],
  ['Mandatories', 'drin', 'The logo is mentioned. Still ask whether other mandatory information belongs to it, such as price or allergens.'],
  ['Format and media', 'vage', 'A poster is mentioned, but not size, number and location. And is a poster the right means at all?'],
  ['Budget', 'fehlt', 'Without a budget you do not know whether photo production, spot colours or many posters are possible.'],
  ['Deadlines', 'drin', 'The delivery date is fixed. However, interim dates for designs and approval are missing.'],
  ['Contact person', 'fehlt', 'Who answers queries, and who approves the designs? This should be clarified before starting.']
];

/* Demo chapter 04: breadth of the “How might we …?” question. [question, assessment, explanation, example solutions, breadth of the solution space 0 to 1] */
export const weiteStufen = [
  ['How might we hang a green poster with the word “Veggie” next to the till?', 'too narrow', 'The solution is already fixed: medium, colour, word and location. Only the execution remains.', ['the green poster'], 0.08],
  ['How might we design a poster for the vegetarian dish of the day?', 'narrow', 'The goal is missing, the medium is specified. Perhaps a note directly at the counter would be more effective than a poster.', ['Poster with photo', 'Poster with illustration', 'Typographic poster'], 0.25],
  ['How might we make students curious about the vegetarian dish during their lunch break?', 'suitable', 'User group, situation and effect are clear, the solution is open. That is easy to work with.', ['Tasting bites at the counter', 'Tray display stand with a question', 'Scent and light at the counter', 'Poster with a puzzle', 'Instagram story'], 0.55],
  ['How might we make students’ diets healthier?', 'broad', 'An important topic, but bigger than the commission. The dish of the day is only one building block among many.', ['Cooking classes', 'New menu', 'Nutrition app', 'Fruit in lecture halls', 'Campaign', 'Price reduction'], 0.8],
  ['How might we make the world more sustainable?', 'too broad', 'No direction, no connection to the canteen. Everything and nothing is a solution.', ['…'], 1]
];

/* Demo chapter 05: random words [word, characteristics, example idea for the canteen task] */
export const reizwoerter = [
  ['Lighthouse', ['visible from afar', 'gives orientation', 'rotates'], 'A rotating light above the counter marks the vegetarian dish every day.'],
  ['Railway station', ['departure board', 'departure times', 'tracks'], 'A display like on the platform: “Next departure Veggie: 11:30, counter 2”.'],
  ['Treasure chest', ['hidden', 'key', 'surprise'], 'The dish is announced as a surprise. What is inside is only revealed at the counter.'],
  ['Weather forecast', ['forecast', 'symbols', 'every day'], 'A menu forecast with weather symbols: sunny and spicy today, mild tomorrow.'],
  ['Football', ['teams', 'league table', 'fans'], 'A league table in which the student councils compete for the most vegetarian orders.'],
  ['Museum', ['exhibit', 'label', 'guided tour'], 'The dish stands on a plinth like a work of art, with a museum label about the ingredients.'],
  ['Cinema', ['trailer', 'preview', 'popcorn'], 'A 15-second trailer on the screen above the counter, new every morning.'],
  ['Garden', ['growing', 'seasons', 'soil'], 'A small card on each tray tells where the vegetables come from and when they were harvested.'],
  ['Traffic light', ['red, amber, green', 'signal', 'waiting'], 'A small traffic light at the counter shows how many portions are left.'],
  ['Postcard', ['greetings', 'motif', 'sending'], 'The dish comes with a postcard with the recipe to take away and send on.'],
  ['Puzzle', ['question', 'solution', 'reward'], 'A picture puzzle on the tray display stand. The solution is an ingredient of the dish.'],
  ['Concert', ['stage', 'encore', 'setlist'], 'The ingredients of the day are presented like a band’s setlist, with the dessert as the “encore”.']
];

/* Demo chapter 05: reverse brainstorming [negative idea, reversal] */
export const kopfstand = [
  ['Hide the dish right at the back', 'Show the dish first and at eye level'],
  ['Name the ingredients only in Latin', 'Describe briefly and appetisingly what is in it'],
  ['Make it more expensive than the meat dish', 'Highlight the price advantage visibly'],
  ['Long, preachy texts about climate protection', 'Put enjoyment first, sustainability only as a side note'],
  ['No image, just grey text on a grey background', 'An appetising photo or an illustration'],
  ['Nobody is allowed to try it beforehand', 'Offer tasting bites at the counter']
];

/* Demo chapter 06: Walt Disney method for the idea “tasting bites at the counter” */
export const disneyRollen = [
  { id: 'traeumer', name: 'Dreamer', ort: 'Chair 1 · open, leaning back',
    fragen: ['What do we want to achieve?', 'What would it look like ideally?', 'What would be the biggest, boldest version?'],
    aussage: 'Every lunchtime a cook stands at a small stall and hands out spoons with the dish. It smells good, quiet music is playing, and the queue becomes a tasting station.' },
  { id: 'realist', name: 'Realist', ort: 'Chair 2 · upright, at the table',
    fragen: ['What do we need for this?', 'Who does what by when?', 'What does it cost, and how do we check success?'],
    aussage: 'For two weeks from 11:30 to 13:00, small tasting cups at counter 2. One temporary helper, about 30 portions a day. We count the orders before and after. Start next Monday.' },
  { id: 'kritiker', name: 'Critic', ort: 'Chair 3 · at a distance, looking at the other two',
    fragen: ['What can go wrong?', 'What is still missing?', 'Does it fulfil the goal from the briefing?'],
    aussage: 'Will the queue at counter 2 back up? How do we label allergens? And will we also reach the students who never pass counter 2?',
    weiter: 'Back to the dreamer: the tasting station is in the entrance area, where everyone passes, with a sign about the allergens. New round with the realist.' }
];

/* Demo chapter 06: Six Thinking Hats for the idea “picture puzzle on the tray display stand” */
export const huete = [
  ['weiss', 'White', 'Facts and information', 'What do we know, what are we still missing?', 'There are 120 tables with display stands. We do not know how long students sit at the table on average.'],
  ['rot', 'Red', 'Feelings and intuition', 'How does it feel, without any justification?', 'It is fun for me. But I fear it will be boring after a week.'],
  ['schwarz', 'Black', 'Risks and concerns', 'What speaks against it, what can go wrong?', 'Anyone who does not solve the puzzle may feel shown up. The display stands quickly get dirty.'],
  ['gelb', 'Yellow', 'Benefits and opportunities', 'What speaks for it, what use does it have?', 'It costs little, gives something to talk about while eating and makes people curious about tomorrow’s dish.'],
  ['gruen', 'Green', 'New ideas and alternatives', 'How can it be developed further or solved differently?', 'A new puzzle every week, the solution via QR code. Anyone who guesses correctly gets a dessert.'],
  ['blau', 'Blue', 'Overview and control', 'Where are we, and what is the next step?', 'We test for two weeks and count the orders. Next, we use the green hat to collect ideas against the concerns.']
];

/* Demo chapter 07: morphological box. The first option of each row is the obvious one. */
export const kastenParameter = [
  ['Location', ['Poster at the entrance', 'Tray display stand', 'Screen above the counter', 'Floor sticker in front of the counter']],
  ['Image motif', ['the finished dish', 'an ingredient in close-up', 'people eating', 'an object from the canteen']],
  ['Image style', ['Photo', 'Illustration', 'Collage', 'Typography only']],
  ['Colour climate', ['fresh green', 'warm earth tones', 'bright complementary colours', 'black and white with one accent colour']],
  ['Form of address', ['Call to action', 'Question', 'Wordplay', 'Number or fact']]
];

/* Demo chapter 07: SCAMPER on the poster [letter, term, question, variant] */
export const scamper = [
  ['S', 'Substitute', 'What can be replaced by something else?', 'The photo is replaced by the real plate: the dish stands in an illuminated display case next to the entrance.'],
  ['C', 'Combine', 'What can be connected?', 'Poster and weekly menu become one: the poster shows the whole week, the vegetarian dish is highlighted every day.'],
  ['A', 'Adapt', 'What can be borrowed from elsewhere?', 'The principle of the film poster is adopted: stars and short reviews from students, “The surprise hit of the semester”.'],
  ['M', 'Modify', 'What changes if it is larger, smaller or shaped differently?', 'A single chickpea fills the whole poster. The dish becomes a monument.'],
  ['P', 'Put to another use', 'What else can it be used for?', 'The poster becomes a voting wall: anyone who has tried the dish sticks a dot on “tasty” or “so-so”.'],
  ['E', 'Eliminate', 'What can be left out?', 'No image, no heading. Only the price in huge type: €3.20.'],
  ['R', 'Reverse', 'What happens if you change order or direction?', 'Instead of the full plate, the poster shows the empty plate afterwards, with the line “Gone again.”']
];

/* Demo chapter 08: design stages [name, purpose, tool, time, who sees it] */
export const entwurfsStufen = [
  ['Thumbnail', 'Compare many compositions in a short time', 'Pencil or fineliner, small frames in the aspect ratio', 'Seconds to a minute per sketch', 'You and your team'],
  ['Scribble', 'Roughly record a selected idea in original proportions', 'Pen, marker or tablet', 'A few minutes', 'The team, first agreement'],
  ['Rough', 'Check composition, hierarchy and space requirements, also called rough layout', 'Layout program with placeholders and the real heading', '15 to 60 minutes', 'Clients or teachers at the presentation'],
  ['Final artwork', 'The finished version for print or publication', 'Layout program, real images and texts, colour profiles', 'Several hours', 'Print shop, publication, audience']
];

/* Demo chapter 09: effort-impact matrix [idea, effort 1 to 5, impact 1 to 5] */
export const matrixIdeen = [
  ['Tasting station at the entrance', 3, 5],
  ['Puzzle on the tray display stand', 2, 3],
  ['Trailer on the screen', 4, 3],
  ['Poster with a large price', 1, 2],
  ['Display case with a real plate', 4, 2]
];
export const matrixFelder = { gewinn: 'Quick wins', vorhaben: 'Major projects', klein: 'Fill-ins', fresser: 'Time wasters' };

/* Demo chapter 09: weighted scoring. Cost: 5 = very cheap */
export const nwKriterien = [['Attention', 3], ['Fits the target group', 3], ['Cost (cheap)', 2], ['Originality', 2]];
export const nwIdeen = [
  ['Tasting station', [5, 4, 2, 3]],
  ['Puzzle display stand', [3, 3, 4, 4]],
  ['Poster with a large price', [3, 3, 5, 2]]
];

/* Demo chapter 10: workshop schedule [block, minutes, breadth 0 to 1, goal, method, facilitation, tip] */
export const workshopAblauf = [
  ['Arriving', 10, 0.25, 'Arrive, clarify goal and rules, clear your head', 'Warm-up “30 circles”: turn as many circles as possible into objects in three minutes', 'Welcomes, explains goal and schedule, writes the rules up visibly', 'Do not skip the warm-up: it lowers the threshold for wild ideas.'],
  ['Clarify task', 15, 0.15, 'Everyone has the same question in mind', 'Briefly present the briefing, sharpen the “How might we …?” question together', 'Asks questions, summarises, writes the question large on the wall', 'If the question is too narrow or too broad, an extra round is worthwhile here.'],
  ['Collect ideas', 25, 1, 'As many and as different ideas as possible', 'Brainwriting 6-3-5, then a round with random words', 'Keeps time, reminds of “no criticism”, brings in new random words', 'First write alone, then read out: this way there is no production blocking.'],
  ['Organise', 10, 0.7, 'Gain an overview of the directions', 'Clustering on the wall, give groups headings', 'Lets the group sort, asks about gaps', 'Gaps between the clusters often indicate ideas that are still missing.'],
  ['Select', 15, 0.3, 'One to three ideas for further work', 'Silent dot voting, then an effort-impact matrix for the favourites', 'Reminds of the criteria from the briefing, pays attention to quiet voices', 'Pursue at least one bold idea, even if it has few dots.'],
  ['Closing', 15, 0.1, 'Clear next steps', 'Who does what by when? Short feedback round, photos of the walls', 'Summarises, secures the results, says thank you', 'Without concrete next steps, even good workshops fizzle out.']
];

/* Demo chapter 10: humans and AI per phase of the Double Diamond */
export const kiPhasen = [
  ['Discover', ['Bundle and summarise research', 'Suggest questions for interviews', 'Collect trends and examples'], ['Interview and observe real people', 'Check sources'], 'AI invents sources and figures. It does not replace conversations with the target group.'],
  ['Define', ['Organise insights', 'Formulate variants of the “How might we …?” question'], ['Decide which problem is solved', 'Compare with the briefing'], 'Smooth phrasing can miss the actual problem.'],
  ['Develop', ['Generate many idea variants', 'Simulate perspectives such as thinking hats or personas', 'Image ideas for mood boards'], ['First collect your own ideas', 'Combine ideas and develop them further'], 'Fixation on AI examples and similar ideas among everyone who uses the same tool.'],
  ['Deliver', ['Edit images and adapt formats', 'Text variants', 'Notes on legibility and contrast'], ['Justify the selection', 'Check quality and rights', 'Take responsibility'], 'Copyright, labelling and an interchangeable style.']
];
