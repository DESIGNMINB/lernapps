export const modelle = [
  {
    title: 'Freytag’s Pyramid',
    question: 'How does suspense change over the course of the story?',
    steps: 'Exposition → rising action → climax → falling action → resolution',
    example: 'Nora hardly knows the campus. A short-notice room change puts her under time pressure. At the wrong door she discovers the replacement room in the course schedule. She checks the route and reaches the class.',
    limit: 'For a case study the curve helps to show a decisive moment. An interface should remove avoidable hurdles.',
    source: ['Gustav Freytag: Die Technik des Dramas', 'https://www.gutenberg.org/ebooks/50616']
  },
  {
    title: 'Hero’s Journey',
    question: 'Who changes, and who helps?',
    steps: 'Departure → ordeal and insight → return',
    example: 'Nora enters an unfamiliar building, finds her way to the new room with directions and afterwards knows how to proceed at the next room change. The wayfinding aid supports her in this.',
    limit: 'For an onboarding a few stations are often enough. Check whether each station helps with a real task and can be skipped.',
    source: ['Joseph Campbell Foundation: The Hero’s Journey', 'https://www.jcf.org/learn/joseph-campbell-heros-journey']
  },
  {
    title: 'Story Spine',
    question: 'Does an event follow from the previous one?',
    steps: 'Initial situation → routine → trigger → consequences → decision → new state',
    example: 'Nora uses a static site map. After the room change her saved route is no longer correct. Therefore she checks the course schedule and chooses a new route based on the current room number.',
    limit: 'The sentence openings help with drafting. In a UX case study, indicate which cause was observed and which you only suspect.',
    source: ['Pixar in a Box: Story Spine', 'https://www.khanacademy.org/computing/pixar/storytelling/story-structure/v/video1a-fine']
  },
  {
    title: 'Transmedia Narrative Architecture',
    question: 'Which new part of the story does each medium tell?',
    steps: 'Shared storyworld → independent contributions → understandable transitions',
    example: 'A short film shows Nora’s room change. An audio interview adds the view of a person who covers the route without visual cues. An interactive map makes different routes and their obstacles explorable.',
    limit: 'Repeating a room change on the website and smartphone makes sense for orientation. A narrative becomes transmedia when the media contribute different parts of the same storyworld.',
    source: ['Henry Jenkins: Transmedia Storytelling 101', 'https://henryjenkins.org/blog/2007/03/transmedia_storytelling_101.html']
  },
  {
    title: 'Golden Circle',
    tag: 'Marketing and pitch model',
    question: 'Why does the project exist, and how does the result follow from that?',
    steps: 'Why → How → What',
    example: 'Why: nobody should miss a class because a room changes at short notice. How: room changes appear where students look anyway. What: the course view shows the current room with directions.',
    limit: 'The model orders arguments for a pitch. It contains no character and no conflict and therefore does not replace a story. It is a communication rule of thumb, not an empirically tested theory.',
    source: ['Simon Sinek: How great leaders inspire action (TED, 2009)', 'https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action']
  },
  {
    title: 'StoryBrand (SB7)',
    tag: 'Marketing and pitch model',
    question: 'How does the customer become the heroine and the product the guide?',
    steps: 'Character → problem → guide → plan → call to action → looming failure → success',
    example: 'Nora (character) wants to be on time for the seminar. The room has changed (problem, external), she feels lost on campus (internal). The campus app (guide) shows three steps to the new room (plan) and asks her to activate notifications (call to action). This way she does not miss the start (avoiding failure) and arrives relaxed (success).',
    limit: 'Donald Miller developed the model for brand communication. It is suitable for landing pages and pitches. The “looming failure” step easily leads to fear appeals and should be used sparingly in product copy.',
    source: ['Donald Miller: Building a StoryBrand (2017)', 'https://storybrand.com/']
  }
];

export const uxTransfer = {
  figur: 'Sketch an onboarding for a person who has to find a new seminar room at short notice. What does she want to achieve? Where is the hurdle? Which wayfinding aid can she choose herself? Check whether the help is also available when entering directly.',
  struktur: 'For a UX case study, draw the course from the initial situation to the result. Mark the moment in which an observed problem changed your design decision.',
  bild: 'Sketch a room change in four images: context, obstacle, action and result. In the first image show the person in the building, in the second the contradictory room number and only then the interface.',
  transmedia: 'Compare two variants: a room change appears on three devices, or film, audio and map each tell a different part of a campus project. Which information must be available everywhere? What may the audience optionally explore in more depth?',
  transfer: 'Use the story builder for your case study. Separate the observed problem, your design decision and the evidence for the result.'
};

export const spineFields = [
  { id: 'ausgangslage', label: 'Initial situation', prompt: 'Who is trying to achieve what, in which situation?', example: 'In her first week, Nora attends a class on an unfamiliar campus.' },
  { id: 'gewohnheit', label: 'Routine', prompt: 'How has the person solved this task so far?', example: 'She saves the room and finds her way with a site map.' },
  { id: 'ausloeser', label: 'Trigger', prompt: 'What breaks the previous routine?', example: 'Shortly before the start, the class is moved to another building.' },
  { id: 'folge', label: 'First consequence', prompt: 'What happens because of that? Describe an observable action.', example: 'Nora follows the saved route and stands in front of the empty room.' },
  { id: 'zuspitzung', label: 'Further consequence', prompt: 'What insight or hurdle results from this?', example: 'Under time pressure she has to look for the current room number and the route in different places.' },
  { id: 'entscheidung', label: 'Decision', prompt: 'Which decision changes the situation? Which help comes into play?', example: 'In the tested prototype, Nora opens the updated course view and chooses the route directly from there.' },
  { id: 'ergebnis', label: 'Result and evidence', prompt: 'What has changed? Which observation supports your statement?', example: 'In the fictional test run Nora finds the entrance. A further test is to show whether the process is also understandable without visual orientation.' }
];
