export const lessons = [
  {
    id: 'grundlagen', title: 'Plot and Causality', subtitle: 'From a sequence of events to a story', icon: 'chain',
    lead: 'A story makes a change comprehensible. This requires a connection between what happens and what a character does in response.',
    goals: ['Distinguish between sequence of events, plot and narrative order', 'Connect scenes through causes, decisions and consequences'],
    theory: [
      ['What happens, and why?', '“The model breaks, and then two people come in” names two events. “Because the model breaks, Mira calls her team back” connects cause, decision and consequence. The connection does not have to be stated explicitly in the sentence. The audience can infer it from the image, the dialogue or the order.'],
      ['Plot and narrative order', 'In the story world the model breaks first. The narrative can nevertheless begin with the presentation and only later show why the team turns up with scraps of cardboard. The plot stays the same. The opening changes which question the audience asks first.'],
      ['The deletion test', 'Try deleting a moment. If the following decision remains just as plausible and nothing changes for the audience, the moment can probably be shorter. A quiet scene can also be necessary, for example if it establishes a promise that is broken later.']
    ],
    case: 'Mira wants to present a bridge model at ten o’clock. The rain softens the piers. When the glue does not hold, she has to decide whether to ask her team for help. The repair thus becomes the trigger for a change in how they work together.',
    check: ['Which continuation turns the break into a plot?', ['Because the model collapses, Mira asks the team back into the workshop.', 'The model collapses. Afterwards the clock shows 9:45.', 'The model collapses. The camera shows an empty cup.'], 0, 'Mira’s decision follows from the problem and sets something new in motion.'],
    task: 'Write down three events for a story of your own. Connect them with “because” and “therefore”. As a test, remove the middle event.',
    review: 'Example: because the piers are wet, Mira tries to glue them. Because the joint tears under load, she asks the team for help. Without the failed attempt there is no reason for her change of course.'
  },
  {
    id: 'figur', title: 'Character, Goal and Conflict', subtitle: 'Motivation, resistance and stakes', icon: 'person',
    lead: 'The audience follows a character more easily if it understands the character’s goal and recognises what is at stake if they fail.',
    goals: ['Formulate an observable goal and an inner need', 'Design an obstacle that triggers a difficult decision'],
    theory: [
      ['Goal and need', 'An external goal can be observed: Mira wants the bridge to carry one kilogram at the presentation. Her inner need could be to share responsibility with others. These two levels can work against each other. The longer Mira repairs alone, the less likely success becomes.'],
      ['Resistance and stakes', 'An obstacle becomes a conflict when it endangers a goal. The rain is weather. The rain on the unsuitable model piers endangers Mira’s presentation. External stakes concern, for example, a place in the exhibition. A personal stake would be the trust of her team.'],
      ['Showing characters through decisions', 'A character description helps with the draft. In the scene, character shows itself through a choice with consequences. Mira can pass off the damaged model as intact or openly explain what went wrong and present an improvised variant. Both paths have a price.'],
      ['Three levels of conflict', 'Robert McKee describes conflict as the gap between what a character expects and what actually happens. This gap can arise on three levels. An inner conflict takes place within the character, for instance as fear of making mistakes. A social conflict arises with others, for example through resistance in the team. A systemic conflict comes from structures such as rigid requirements, legacy systems or deadlines. Mira’s conflict combines all three: her pride, the excluded team and the fixed presentation date.'],
      ['Which need does the story address?', 'The model of the four basic needs describes four directions in which people strive: security and stability, community, freedom and independence, and development and change. It goes back to Fritz Riemann and was developed further for communication by Christoph Thomann as the Riemann-Thomann model. You can imagine it as the four corners of a room: every person has a share in all four but stands at a different place in the room. For your story this means: the same feature can be told as security, as a shared experience, as self-determination or as a chance for something new. The model is a rule of thumb from communication psychology, not an empirically tested typology. Research with your target group shows which version fits.'],
      ['Who is the protagonist in a UX story?', 'As a rule of thumb, the user is the protagonist and the product helps as a mentor. This keeps the focus on the person’s goal and hurdle. The rule is not a dogma. In a case study the design team can also be at the centre, for instance when it is about a difficult decision in the project. What matters is that it remains clear whose change is being told.']
    ],
    case: 'Mira sent the team away the day before to make the last changes alone. Now a phone call could save the model. At the same time she has to admit that she excluded the team too early.',
    check: ['Which change creates a personal stake?', ['The table gets a different colour.', 'If she fails, Mira may lose her team’s trust.', 'The clock is shown larger.'], 1, 'The trust at risk explains why the outcome matters to Mira personally.'],
    task: 'Develop a character in four lines: who acts? What does the character want, by when? What stands in the way? What does the character lose if they fail?',
    review: 'Check whether someone from outside could recognise when the goal has been reached. Then formulate two options for action that each cost something.'
  },
  {
    id: 'struktur', title: 'Dramaturgy and Turning Points', subtitle: 'Beginning, middle and end', icon: 'arc',
    lead: 'A dramaturgical model helps with revision. Dividing a story into three parts makes visible where the conflict begins, intensifies and has consequences.',
    goals: ['Recognise inciting incident, setback, climax and resolution in scenes', 'Develop an ending from the character’s decisions'],
    theory: [
      ['Beginning: situation and trigger', 'The initial situation shows enough of everyday life for the disruption to gain meaning. Two shots can be enough: the carefully packed model and the soaked packaging. The trigger creates a new situation to which the character has to react.'],
      ['Middle: attempts change the situation', 'In a good middle, an attempt leaves traces. If three gluing attempts have the same effect, the result is repetition. If the first fails and the second costs the last available time, the decision situation shifts. A turning point can arise from new information, a loss or a decision.'],
      ['End: climax and consequence', 'At the climax the central conflict comes to a head. Mira’s decision to get help gains weight because both the solo repair and the presentation are at stake at the same time. The resolution shows what follows from it. The final image can mirror the beginning: at first Mira holds the model alone, at the end three people carry it.']
    ],
    case: 'At the beginning a phone call would only be one option. After the failed load test it is a decision under time pressure. The same action has a different meaning depending on its position in the story.',
    check: ['Which resolution takes up Mira’s decision?', ['The exhibition is unexpectedly cancelled.', 'A replacement model found by chance solves everything.', 'The team presents the repair it developed together.'], 2, 'The consequence follows from Mira’s decision and closes the conflict about working together.'],
    task: 'Arrange six moments: initial situation, trigger, first attempt, setback, decision and consequence. Mark the moment at which the further course changes.',
    review: 'Read only the setback, the decision and the ending. If the connection is recognisable, this chain carries the finale. The three acts are a planning aid; the number of scenes is up to you.'
  },
  {
    id: 'spannung', title: 'Suspense and Rhythm', subtitle: 'Expectation, pace and release of information', icon: 'pulse',
    lead: 'Suspense arises when the audience can assess the possible outcome and cares about it. Rhythm gives the audience time to anticipate and process consequences.',
    goals: ['Distinguish suspense, curiosity and surprise using examples', 'Justify a suspense curve with concrete scenes'],
    theory: [
      ['Three questions to the audience', 'Suspense is directed at a coming event: will the bridge hold? Curiosity looks for a cause or backstory: why is the pier damaged? A surprise suddenly changes the assumptions: the seemingly intact model buckles. The same scene can combine these effects.'],
      ['Releasing information deliberately', 'If the audience sees the loose pier before Mira does, it can anticipate the danger when she carries it. If it only discovers the weak point when it breaks, it experiences the moment together with Mira. An early hint can prepare a later twist without giving away its outcome.'],
      ['Rhythm and contrast', 'A pause after the load test gives the decision room. If every scene stays equally tense, climaxes lose their weight. A curve shows how you intend the course. Testing with an audience tells you whether the expectations actually arise.']
    ],
    case: 'The clock shows 9:58. In one shot we see a pier bend. The next stays on Mira’s face while she lifts the test weight. The suspense comes from the expected consequence.',
    check: ['How does suspense arise in the load test?', ['The audience sees the finished model only at the end.', 'The audience knows the weak point before Mira puts the weight on.', 'The break is shown without any prior hint.'], 1, 'The prior knowledge gives the audience time to fear a possible break.'],
    task: 'Set the suspense curve for your own story and remember it as curve A. Then change at least two stations, for example the rising action and the climax. Compare both curves and justify the differences with an open question and the audience’s knowledge.',
    review: 'Every high value needs a comprehensible stake. For the highest point, name the question that remains open and the moment in which it is answered. When comparing, check whether the highest point in both curves lies at the most important decision and whether the resolution gives the audience time to process the consequences.'
  },
  {
    id: 'perspektive', title: 'Perspective and Scene', subtitle: 'Limits of knowledge and observable details', icon: 'eye',
    lead: 'Perspective controls what the audience gets to know. Your choice influences closeness, trust and the interpretation of a scene.',
    goals: ['Develop a scene from two positions of knowledge', 'Combine showing and telling deliberately'],
    theory: [
      ['Who perceives?', 'From Mira’s perspective the team’s arrival can be surprising. If we follow Samir, we see him collecting tools in the workshop beforehand. The change of perspective provides new information. When switching, give orientation early, for instance through place, character or time.'],
      ['Showing and telling', '“Mira was nervous” condenses a state. “Mira smooths her cards for the third time” makes it observable in the scene. A detail works if it fits the moment and can be interpreted from the context. A summary makes sense if the next important decision only comes later.'],
      ['Subtext', 'When Mira says “We have time” while checking the clock, a tension arises between words and behaviour. Subtext lets the audience draw conclusions. Give enough hints so that different plausible interpretations remain possible and the central action is understandable.']
    ],
    case: 'From Mira’s point of view, Samir’s silence is a rejection. In his own scene we see that he is looking for the right tool. The scene can show the same moment and still raise a different expectation.',
    check: ['Which detail makes tension observable?', ['Mira was very nervous.', 'The situation was exhausting.', 'When her name is called, Mira folds her card so tightly that it tears.'], 2, 'The visible action gives the audience a clue to Mira’s state.'],
    task: 'Write the same moment in two short versions. In each, let one character know something the other lacks. Replace a description of a feeling with a concrete detail.',
    review: 'Mark every piece of information that only one character can know. Read the texts aloud and check whether the details remain understandable without explanation.'
  },
  {
    id: 'bild', title: 'Visual Storytelling', subtitle: 'Shots, editing and storyboard', icon: 'film',
    lead: 'A sequence of images gives the audience clues from which it assembles time, space and action. A storyboard makes these decisions testable before production.',
    goals: ['Choose framings according to their narrative task', 'Plan an action in six shots with image and sound'],
    theory: [
      ['Framing directs attention', 'A long shot can show how far the table stands from the stage. A detail shows the crack that remains invisible from a distance. A close-up of Mira directs attention to her reaction. Before each shot, ask what information it adds.'],
      ['The cut creates a connection', 'An image of the crack is followed by Mira’s glance at the team. The audience can read both as problem and possible solution. If you reverse the order, it first sees what she is reacting to, possibly only in the next image. A constant feature such as the shape of the bridge makes orientation easier.'],
      ['Planning image, sound and accessibility', 'Sound can add information: an announcement sets a deadline while the image stays on the model. Also note relevant sounds and dialogue in the storyboard. Plan subtitles for important audio information and an accessible description for key visual moments.']
    ],
    case: 'First show the empty stage in a long shot. Then cut to the broken strut. The sequence connects the visible defect with the place where the model is supposed to work shortly.',
    check: ['What should a cut from the crack to Mira’s face convey?', ['Her reaction to the damage she has just noticed.', 'Another project in the next room.', 'A second explanation of a place that is already clear.'], 0, 'Detail and reaction link the information about the damage with the character.'],
    task: 'Plan six shots for your story. For each image, record framing, action and sound. Choose a visible moment for the decision.',
    review: 'Show the sequence to a person without prior knowledge. Can they name goal, obstacle and decision? Also check what information is lost with the sound muted or without the image.'
  },
  {
    id: 'transmedia', title: 'Transmedia Storytelling', subtitle: 'One storyworld, several entry points', icon: 'network',
    lead: 'A story can be distributed across film, audio, web or a physical place. In transmedia storytelling each medium contributes something of its own to the shared storyworld.',
    goals: ['Distinguish adaptation, repurposing and transmedia extension', 'Design independent media contributions, entry points and transitions'],
    theory: [
      ['What each medium adds', 'A film shows Mira’s decision during the presentation. A recorded diary entry by Samir can tell why the team split up the day before. An interactive web view can let visitors try out different load distributions and reveal how a rejected design prepared the later success. The medium gets its task from the narrative added value.'],
      ['Adaptation, reuse and extension', 'If a comic retells the same plot, it is an adaptation. A shortened film clip on a second platform is reuse. If, on the other hand, a comic follows a minor character in a previously unknown situation, it can extend the storyworld. A project can combine these forms.'],
      ['Entry points and transitions', 'A contribution should offer enough context to be understandable on its own. Anyone who listens to the audio first learns there who is speaking and why the argument is relevant. A good transition raises a concrete question. A linked sketch of the failed prototype answers it on the web. Plan visible links and accessible alternatives such as a transcript.'],
      ['Continuity and participation', 'Record shared characters, places, timeline and rules in a story bible. Separate fixed facts from open areas for contributions by the audience. If visitors are allowed to try out a repair or contribute their own designs, make clear whether their decision changes only their own experience or also the further plot.']
    ],
    case: 'In the fictional project “Bridge at Ten”, the audience experiences the crisis in the short film. An audio note makes Samir’s view of the argument audible. The web lab shows the design history and allows your own attempts. Each offering explains its immediate context and optionally refers to the other contributions.',
    check: ['Which contribution extends the storyworld?', ['The same film clip in a different aspect ratio.', 'An audio scene tells for the first time why Samir had left the team.', 'A poster shows the film cover and the release date.'], 1, 'Samir’s audio scene adds a new part to the shared storyworld.'],
    task: 'Design three media contributions. For each, describe its own narrative gain, the context for a new audience and a transition to another contribution.',
    review: 'As a test, remove one medium. Is a narrative contribution of its own lost? Do the other entry points remain understandable? Check the facts in all three media against the same timeline.'
  },
  {
    id: 'transfer', title: 'Developing and Testing a Story', subtitle: 'Logline, prototype and revision', icon: 'edit',
    lead: 'A short draft can be tested quickly. This lets you find out where your audience needs more orientation and where it can draw its own conclusions.',
    goals: ['Formulate a logline and a testable intention', 'Translate feedback into concrete revisions'],
    theory: [
      ['Focusing with the logline', 'Condense character, goal and conflict into one sentence. A first draft can follow this pattern: when an event changes the situation, a character has to reach a goal although something concrete stands in their way. Then replace all placeholders with your own decisions.'],
      ['Choosing a small prototype', 'Sketch only the scenes that test your open question. For comprehensibility, six stills are often enough. For a change of perspective, two short texts may be enough. A transmedia test can simulate one entry point in audio and one on the web without producing the entire project.'],
      ['Observing and revising', 'Ask about the character’s goal, the decisive choice and the moment at which an expectation arose. Let people tell the story freely first. If a misunderstanding recurs, revise the relevant clue and test exactly this point again. Keep variants so that changes can be compared.']
    ],
    case: 'Two people think Samir broke the model. In the draft the model falls right after he appears. An earlier detail of the soaked pier can make the intended cause recognisable.',
    check: ['Which question is suitable for an open test?', ['What did Mira want to achieve, and how did you recognise that?', 'You did see that Mira wanted to save the model, didn’t you?', 'Did you like the colours?'], 0, 'The open question checks whether goal and clues were understood without being prompted.'],
    task: 'Write a logline, plan a short test and note one concrete change that could follow from the test.',
    review: 'Compare expected and observed effect. First change the point that most strongly influences the understanding of goal, conflict or decision.'
  }
];

/* Quiz: 15 questions that go beyond the lessons' check questions */
export const quizQuestions = [
  ['Why does the Story Spine connect events with “Because of that” instead of “And then”?', ['Because the sentence opening makes the story shorter.', 'Because each event should follow from the previous one instead of merely coming after it.', 'Because “And then” is only allowed in flashbacks.'], 1, '“Because of that” requires a cause. This turns a list into a chain of consequences.'],
  ['What changes with a flashback?', ['The order in which the audience learns about events.', 'Necessarily the character’s goal.', 'The causes of all events.'], 0, 'The flashback changes the order of information, not the plot itself.'],
  ['A user is afraid of making a mistake in her online tax return. Which level of conflict is this?', ['A social conflict, because the tax office is involved.', 'A systemic conflict, because forms set requirements.', 'An inner conflict, because it takes place within the person.'], 2, 'The fear lies within the person. The form’s requirements would be an additional systemic level.'],
  ['What characterises a threshold guardian in a product story?', ['A hurdle before entering the new world, such as registration or payment details.', 'The person who first recommends the product.', 'The last obstacle directly before the climax.'], 0, 'The threshold guardian tests whether the heroine dares to step into the new world. Good design explains this hurdle.'],
  ['What does the inciting incident do?', ['It introduces the protagonist for the first time.', 'It throws the initial situation off balance and creates a need for action.', 'It answers the central question of the story.'], 1, 'Only the disruption forces the character to act. Introducing the character belongs to the initial situation.'],
  ['When is a quiet scene dramaturgically relevant?', ['When it can easily be removed.', 'When it prepares a later decision.', 'When it is just as long as the climax.'], 1, 'The scene can build up meaning for a later moment.'],
  ['Alfred Hitchcock distinguished suspense and surprise using the example of a bomb under the table. When does suspense arise?', ['When the bomb explodes without warning.', 'When the characters at the table know about the bomb.', 'When the audience knows about the bomb but the characters do not.'], 2, 'The audience’s prior knowledge creates the expectation. Without a hint, only a brief shock remains.'],
  ['What does Robert McKee describe as the gap between expectation and result?', ['The moment in which an action does not have the expected effect and the character has to decide anew.', 'The pause between two acts.', 'The distance between logline and plot.'], 0, 'In an interface this gap arises, for example, when someone expects a one-click purchase and finds four mandatory fields.'],
  ['Which shot size is suitable for showing tension in a face?', ['Long shot', 'Medium shot', 'Close-up'], 2, 'The close-up directs attention to facial expression and reaction.'],
  ['Which task suits a long shot?', ['Showing a trembling hand in detail.', 'Automatically making every character likeable.', 'Making the position of stage, table and character spatially understandable.'], 2, 'The long shot provides spatial orientation.'],
  ['What helps when someone enters through a side contribution?', ['A short context of its own and an optional link to the main story.', 'Complete prior knowledge as a prerequisite.', 'The resolution of the main story as the headline.'], 0, 'An independent entry point makes access easier.'],
  ['What belongs in a story bible?', ['Above all the design rules for logo and colours.', 'Characters, timeline and shared rules of the storyworld.', 'A publication plan for all channels.'], 1, 'The story bible helps keep contributions in different media consistent.'],
  ['What is Simon Sinek’s Golden Circle used for in a pitch?', ['It determines the order of the acts.', 'It starts with the why before approach and result follow.', 'It measures how convincing a presentation was.'], 1, 'The model orders arguments: why, how, what. It is a rule of thumb for pitches, not a narrative structure with character and conflict.'],
  ['What is the danger of a case study that only lists the work steps chronologically?', ['It becomes too short for a portfolio.', 'It does not show which problem triggered a decision and what changed as a result.', 'It violates the order of the design process.'], 1, 'A list shows diligence, but no justification. Only problem, decision and consequence make the work comprehensible.'],
  ['How do you check whether the cause was understandable?', ['You explain it before the test.', 'You compare the length of all scenes.', 'You let the audience describe the cause in their own words.'], 2, 'A free answer shows which clues actually got across.']
];

/* Glossary: term, explanation, example from the UX context */
export const terms = [
  ['Adaptation', 'Transfer of an existing plot into another medium.', 'A case study is retold as a short video.'],
  ['Archetype', 'Recurring role in stories, such as heroine, mentor, shadow or threshold guardian (after C. G. Jung and Christopher Vogler).', 'In onboarding, the product takes on the role of the mentor.'],
  ['Inciting incident', 'An event that changes the initial situation and sets the plot in motion.', 'A user comes across an urgent problem and looks for a solution.'],
  ['Diegesis', 'The story world with its own rules.', 'A design system ensures that a product feels like a coherent world on all devices.'],
  ['Stakes', 'What a character can gain or lose through the outcome of the plot.', 'If a ticket purchase fails, someone misses the train.'],
  ['Shot', 'Continuous framing between two cuts.', 'A storyboard panel usually corresponds to one shot.'],
  ['Shot size', 'How much of character and space an image shows, such as long shot, medium shot, close-up or detail.', 'In an explainer video a detail shows the finger on the button.'],
  ['Gap (expectation gap)', 'According to Robert McKee, the gap between what a character expects and what happens.', 'Someone expects a one-click purchase and finds four mandatory fields.'],
  ['Narrative perspective', 'Organisation of perception and knowledge in the narrative.', 'A journey map shows the same process from the point of view of the customer and of support.'],
  ['Golden Circle', 'Communication model by Simon Sinek: first the why, then the how, finally the what. A pitch model, not a narrative structure.', 'A project pitch begins with the concern, not with the feature list.'],
  ['Hero’s journey (monomyth)', 'Basic pattern described by Joseph Campbell: departure, ordeal and return of a transformed character. Christopher Vogler condensed it into twelve stages for screenplays.', 'An onboarding leads from the first hurdle to the first success of one’s own.'],
  ['Hook', 'Opening that arouses curiosity in the first few seconds.', 'A pitch begins with a question from the audience’s everyday life.'],
  ['Climax', 'Moment of greatest tension in which the central decision is made.', 'The decisive step in the checkout process.'],
  ['Catharsis', 'According to Aristotle, the relief of the audience at the end of a tragedy. Today often used generally for the relief after the resolution.', 'The confirmation after a completed task noticeably closes the process.'],
  ['Causality', 'Connection between cause and consequence.', 'A case study shows which observation led to which design decision.'],
  ['Conflict', 'Resistance that endangers a goal or makes two goals incompatible. It can be inner, social or systemic.', 'A form asks for data that the user does not have to hand at the moment.'],
  ['Logline', 'Condensing a story into one sentence with character, goal and conflict.', 'The first sentence of a portfolio case study.'],
  ['Media appropriateness', 'Each medium tells what it does best.', 'The watch shows only the next departure; detailed planning stays on the smartphone.'],
  ['Mentor', 'Character who equips the heroine with knowledge or tools without acting in her place.', 'An introductory dialogue shows how to succeed at the first task.'],
  ['Migratory cues', 'Hints that invite a switch to another medium (term from transmedia research).', 'The watch reports: “Detailed analysis on your smartphone”.'],
  ['Editing (montage)', 'Selection and arrangement of shots that creates a connection.', 'In a product video the error is followed directly by the solution in the interface.'],
  ['Negative capability', 'Deliberately left gaps that make the audience curious and that it can fill itself.', 'Locked areas hint at what becomes possible after the first steps.'],
  ['Rabbit hole', 'Entry point that leads into a larger storyworld.', 'A QR code on a poster leads to an interactive project page.'],
  ['Retarding moment', 'Delay shortly before the end that makes the outcome seem open once more.', 'In the pitch a last obstacle appears shortly before the result.'],
  ['Shadow', 'The heroine’s antagonist. Does not have to be a person; circumstances can also take on this role.', 'Media breaks, time pressure or the fear of making mistakes.'],
  ['Threshold guardian', 'Hurdle before entering the new world that tests whether the heroine dares to take the step.', 'Registration, two-factor sign-in or a paywall.'],
  ['Show, don’t tell', 'Showing a state through observable action instead of asserting it.', 'Instead of “quick and easy”, a situation in which the payment is finished before the receipt.'],
  ['Story bible', 'Reference for a project’s characters, world rules, places and timeline.', 'A project wiki records tone of voice and personas for all channels.'],
  ['Story Spine', 'Sentence framework by Kenn Adams, made famous through Pixar: Once upon a time … Every day … Until one day … Because of that … Until finally … And ever since then …', 'Framework for telling a UX case study.'],
  ['StoryBrand (SB7)', 'Marketing model by Donald Miller in seven steps: character, problem, guide, plan, call to action, looming failure, success.', 'A landing page presents the customer as the heroine and the product as the guide.'],
  ['Storyboard', 'Drawn or described sequence of planned shots.', 'A UX storyboard shows context, problem, interaction and result in four images.'],
  ['Storyworld', 'Shared narrative world with characters, places, backstory and rules.', 'A service with an app, a website and a shop that refer to each other.'],
  ['Subtext', 'Meaning that is inferred from context and behaviour.', 'In a usability test someone says “it’s fine” and abandons the process.'],
  ['Suspense', 'Tension in the expectation of a possible event. Unlike surprise, the audience knows what is looming.', 'A progress indicator makes visible what is still to come instead of surprising with costs at the end.'],
  ['Transmedia storytelling', 'Coordinated storytelling across several media, each of which makes independent contributions to the shared storyworld.', 'Film, audio and an interactive map each tell part of a campus project.'],
  ['Four basic needs (Riemann-Thomann model)', 'Rule of thumb from communication psychology: people strive to differing degrees for security (permanence), community (closeness), freedom (distance) and development (change). Described figuratively as the four corners of a room.', 'The same feature is told as reliable for a security-oriented target group and as self-determined for a freedom-oriented one.'],
  ['Turning point', 'An event or decision that substantially changes the further course.', 'In a case study, the test finding that overturned the design.'],
  ['Worldbuilding', 'Designing a storyworld that is richer than a single story.', 'A service blueprint shows all the places where the service is experienced.']
];
