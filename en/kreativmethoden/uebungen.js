/* Exercise data */

/* Ex. 1: [activity, phase, explanation] */
export const prozessPhasenOpt = [['discover', 'Discover'], ['define', 'Define'], ['develop', 'Develop'], ['deliver', 'Deliver']];
export const prozessTaetigkeiten = [
  ['Observe students in the canteen as they choose their food', 'discover', 'Observing broadens the understanding of the problem: first diamond, divergent.'],
  ['Research how other canteens and cafés advertise vegetarian dishes', 'discover', 'Research opens up the problem space.'],
  ['Collect a mood board with moods on “fresh” and “appetising”', 'discover', 'The mood board collects impressions before the task is fixed.'],
  ['Evaluate interviews and cluster the insights', 'define', 'Organising and condensing closes the problem space.'],
  ['Phrase the task as a “How might we …?” question', 'define', 'The question stands at the end of the first diamond.'],
  ['Define criteria for the later selection', 'define', 'Criteria are derived from the clarified problem before ideas emerge.'],
  ['Brainwriting 6-3-5 in the team', 'develop', 'Collecting ideas opens up the solution space.'],
  ['Draw eight thumbnails for the poster', 'develop', 'Sketching many variants is divergent: develop.'],
  ['Set up a morphological box', 'develop', 'Systematic combining generates possible solutions.'],
  ['Choose three favourites with dot voting', 'deliver', 'Selecting closes the solution space.'],
  ['Test the prototype of the display stand with five students', 'deliver', 'Testing and improving are part of delivery.'],
  ['Hand over the final artwork to the print shop', 'deliver', 'The handover is the last step of the second diamond.']
];

/* Ex. 4: SCAMPER prompts */
export const scamperFragen = [
  ['S', 'Substitute', 'What can be replaced by something else: image, material, place, medium?'],
  ['C', 'Combine', 'What can be combined: with another medium, a function, an idea?'],
  ['A', 'Adapt', 'What can be borrowed from elsewhere: from another industry, era, genre?'],
  ['M', 'Modify', 'What changes if it is much larger, smaller, longer or shaped differently?'],
  ['P', 'Put to another use', 'What else can the design be used for, and for whom?'],
  ['E', 'Eliminate', 'What can be left out until only the essentials remain?'],
  ['R', 'Reverse', 'What happens if order, direction or roles are reversed?']
];

/* Ex. 5: evaluation errors [situation, error, explanation] */
export const fehlerOpt = [['vertraut', 'Preference for the familiar'], ['anker', 'Anchoring effect'], ['ikea', 'IKEA effect'], ['halo', 'Halo effect'], ['gruppe', 'Groupthink']];
export const fehlerFaelle = [
  ['Lena rates her own idea much higher than equivalent ideas of the others.', 'ikea', 'Things you made yourself are overrated. Remedy: rate anonymously.'],
  ['One design has already been worked out in colour, the others are pencil sketches. The coloured one wins in all criteria.', 'halo', 'The attractive presentation outshines everything. Remedy: the same level of detail for all.'],
  ['The first idea presented becomes the benchmark. All further ones are only measured by whether they are better or worse.', 'anker', 'The first idea acts as an anchor. Remedy: rate silently and independently.'],
  ['Nobody voices concerns about the favourite because the mood in the team is so good.', 'gruppe', 'Agreement becomes more important than doubt. Remedy: one person deliberately takes on the opposing role.'],
  ['Everyone found the puzzle idea the most original, but the classic poster with a photo is chosen anyway, “because posters work”.', 'vertraut', 'The safe option beats the original one. Remedy: weight originality as a criterion.']
];

/* Ex. 6: building blocks [id, name, minutes, type, description]. Types: start, klaeren, offen, ordnen, schliessen, pause, ende */
export const typNamen = { start: 'Opening', klaeren: 'Clarify task', offen: 'Collect ideas', ordnen: 'Organise', schliessen: 'Select', pause: 'Break', ende: 'Closing' };
export const bausteine = [
  ['warmup', 'Warm-up “30 circles”', 10, 'start', 'Turn circles into objects in three minutes, break down inhibitions'],
  ['ziel', 'Goal, schedule and rules', 5, 'start', 'Welcome, goal of the workshop, make the rules visible'],
  ['hmw', 'Sharpen the “How might we …?” question', 15, 'klaeren', 'Present the briefing and phrase the question together (chapter 04)'],
  ['persona', 'Present the persona', 10, 'klaeren', 'Make the target group tangible (chapter 04)'],
  ['brainwriting', 'Brainwriting 6-3-5', 30, 'offen', 'Everyone writes at the same time and develops further (chapter 05)'],
  ['brainstorming', 'Brainstorming, first silently, then together', 20, 'offen', 'First note down alone, then present and build on (chapter 05)'],
  ['reizwort', 'Random word round', 10, 'offen', 'Connect random words with the task (chapter 05)'],
  ['kopfstand', 'Reverse brainstorming', 15, 'offen', 'Reverse the question and turn the answers back (chapter 05)'],
  ['crazy8', 'Crazy 8s', 10, 'offen', 'Eight sketches in eight minutes (chapter 08)'],
  ['kasten', 'Morphological box', 20, 'offen', 'Combine parameters and options (chapter 07)'],
  ['disney', 'Walt Disney method', 30, 'offen', 'Think through an idea as dreamer, realist and critic (chapter 06)'],
  ['cluster', 'Clustering', 10, 'ordnen', 'Group and name ideas (chapter 05)'],
  ['dot', 'Dot voting', 5, 'schliessen', 'Distribute dots silently and simultaneously (chapter 09)'],
  ['matrix', 'Effort-impact matrix', 10, 'schliessen', 'Place favourites by effort and impact (chapter 09)'],
  ['huete', 'Six Thinking Hats on the favourite', 20, 'schliessen', 'Check the favourite idea with all hats (chapter 06)'],
  ['pause', 'Break', 10, 'pause', 'Short break, good after intensive idea phases'],
  ['abschluss', 'Next steps and feedback', 10, 'ende', 'Who does what by when? Short feedback round, photos of the walls']
];
