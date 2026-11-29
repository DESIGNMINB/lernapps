/* Exercise data */

export const musterOptionen = [
  ['sticky', 'Sticky graphic with text steps'],
  ['reveal', 'Fade in (reveal)'],
  ['parallax', 'Parallax'],
  ['scrub', 'Scroll-linked animation (scrubbing)'],
  ['sprung', 'Chapter jump or horizontal section']
];
/* [description, correct pattern, explanation] */
export const musterFaelle = [
  ['A map of Europe stays on the left. On the right four paragraphs scroll past, and with each paragraph a different country is highlighted.', 'sticky', 'The graphic stays in place, the text steps change it.'],
  ['When scrolling, clouds hardly move, mountains a little more and trees in the foreground almost normally.', 'parallax', 'Different speeds of the layers create depth.'],
  ['A drawing of a house is created stroke by stroke. If you scroll back, the strokes disappear again.', 'scrub', 'The progress of the animation is linked directly to the scroll position.'],
  ['Quotations from contemporary witnesses appear with a short fade-in as soon as they come into view.', 'reveal', 'A one-off effect when reaching the visible area.'],
  ['A menu at the top lists five chapters. A click leads directly to the selected chapter with a short animation.', 'sprung', 'Anchor links or “Scroll to” jump to sections.'],
  ['A diagram stays in place while three explanations pass underneath. With each explanation a line is added.', 'sticky', 'Here too, text steps control the fixed graphic.'],
  ['In a section on the company’s history, a timeline moves sideways through the image as you scroll down.', 'sprung', 'A horizontal section translates vertical scrolling into a sideways movement.'],
  ['A smartphone model slowly rotates around its own axis as you scroll and shows the front and back one after the other.', 'scrub', 'The rotation follows the scrolling directly, a typical case for scroll transform.']
];

/* Sort the storyboard: entries in the correct order, start shuffled */
export const storyboard = {
  items: [
    ['Opening', 'An image arouses curiosity: a glass of tap water in close-up, above it the question “Where does it come from?”'],
    ['Origin', 'Rain falls on a landscape of three parallax layers.'],
    ['Path', 'Sticky cross-section: the water seeps through layers of soil and rock.'],
    ['Turning point', 'A well pumps up the groundwater, the waterworks cleans it.'],
    ['Climax', 'The number “around 122 litres per person per day” counts up.'],
    ['Resting point and outlook', 'Three cards without animation: what you can do yourself.']
  ],
  start: [3, 0, 5, 1, 4, 2],
  success: 'Correct. Opening, origin, path, turning point, climax and a calm ending result in a clear dramatic arc.',
  hint: (n) => `Position ${n} does not fit yet. Think of the dramatic arc: where does the water’s path begin, where is the climax?`
};

export const werkzeugOptionen = [['design', 'Figma Design'], ['sites', 'Figma Sites'], ['make', 'Figma Make']];
/* [scenario, best choice, explanation] */
export const werkzeugFaelle = [
  ['Tomorrow in the team meeting you want to show how the story should feel. It will be published later.', 'design', 'A prototype is enough for a quick concept. Smart Animate and Sticky are enough to show the idea.'],
  ['A museum would like a public page with parallax images and fade-ins, without anyone programming.', 'sites', 'Sites offers scroll parallax and reveal ready-made and publishes the page directly.'],
  ['A data story should show a line chart that builds up point by point in line with the scroll position and accesses real data.', 'make', 'Charts from data that follow scrolling require code. Make can generate it.'],
  ['In a usability test you want to check whether people understand the chapter menu.', 'design', 'For a test of the navigation, a prototype with “Scroll to” and variables is enough.'],
  ['A university wants to publish a responsive project page with a sticky graphic and its own domain.', 'sites', 'Sticky, scroll transform with “Other layer in view”, breakpoints and publishing under your own domain are provided for in Sites.'],
  ['A game element should count how far someone has scrolled and show a personal evaluation at the end.', 'make', 'Custom logic and states go beyond the ready-made interactions. Generated code helps here.']
];

/* Prompt workshop: criteria with search terms (all lower case) */
export const promptKriterien = [
  ['Goal and topic named', ['topic', 'story', 'page about', 'show', 'explain', 'scrollytelling'], 'What is it about? Name the topic and goal of the page.'],
  ['Device or width named', ['smartphone', 'mobile', 'desktop', ' px', 'breakpoint', 'tablet'], 'Which device are you designing for first?'],
  ['Sections described', ['section', 'step', 'chapter', 'part '], 'Divide the page into sections or steps.'],
  ['Pattern named', ['sticky', 'parallax', 'fade', 'reveal', 'scrub', 'scroll transform', 'stays in place'], 'Which scrollytelling pattern applies to which section?'],
  ['Precise motion (duration, distance, factor or easing)', [' ms', 'second', '%', 'factor', 'ease', 'pixel'], 'Describe motion with numbers: duration, distance, factor, easing.'],
  ['Trigger named', ['when', 'as soon as', 'reaches', 'into view', 'on scroll', 'in view'], 'When does the motion start? Name the trigger.'],
  ['Reduced motion considered', ['reduced-motion', 'reduced motion', 'reduce motion', 'without animation'], 'What happens if someone has switched on “reduce motion”?'],
  ['Further accessibility (keyboard, alt text, headings)', ['keyboard', 'alternative text', 'alt text', 'heading', 'contrast', 'screen reader'], 'Name keyboard operation, alternative texts or contrast.'],
  ['Design defined (style, colours, type or attached frames)', ['attached', 'frame', 'style', 'colour', 'color', 'font', 'typeface', 'illustration'], 'Describe style, colours and type. Only refer to frames you actually attach, otherwise Make will ask for them.']
];
export const promptBausteine = [
  ['Goal', 'Build a scrollytelling page on the topic “…” for students, first for smartphones (390 px).'],
  ['Design', 'Style: calm and light, shades of blue and green, sans serif typeface, body text at least 18 px. Create all graphics as simple SVG illustrations.'],
  ['Only with frames', 'Adopt layout, colours, fonts and layers from the attached frames.'],
  ['Sections', 'Section 1: … Section 2: … Section 3: …'],
  ['Parallax', 'Section 1 shows three layers with parallax: background 30 %, middle ground 60 %, foreground 100 % of the scroll speed.'],
  ['Sticky', 'The graphic in section 2 stays sticky. As soon as a text step reaches the middle of the screen, it switches to the matching state (cross-fade 300 ms, ease-out).'],
  ['Accessibility', 'When “prefers-reduced-motion: reduce” is active, parallax and transitions are omitted. All content remains visible without animation. Use semantic headings, alternative texts and a visible keyboard focus.']
];

/* Accessible or not? [statement, true = unproblematic, explanation] */
export const a11yFaelle = [
  ['A ticker with partner logos runs endlessly and cannot be stopped.', false, 'Automatic motion lasting more than five seconds needs a way to pause it (WCAG 2.2.2).'],
  ['When the “reduce motion” setting is switched on, the states of the sticky graphic change without a transition.', true, 'The content remains complete, only the motion is omitted. That is how it should be.'],
  ['Paragraphs remain invisible until a fade-in animation shows them. If JavaScript does not load, they remain empty.', false, 'Content must not depend on effects. It must be visible without script or animation.'],
  ['The body text scrolls normally, only the background layers move with parallax.', true, 'Calm text, depth only in the background: easy to read.'],
  ['White text sits over a photo that changes from dark to light when scrolling.', false, 'The contrast must be sufficient in every state. A semi-transparent background behind the text helps.'],
  ['A diagram builds up as you scroll. Below it is a sentence summarising the key message.', true, 'The text alternative also makes the statement accessible to screen readers.'],
  ['The page slows down scrolling and jumps automatically to the next section after every movement.', false, 'This is scroll hijacking. It takes away control and can cause nausea.'],
  ['A hover effect shows additional information. On smartphones it appears when tapped instead.', true, 'There is no hover on touch devices. An alternative by tapping is right.']
];

/* Mini project: fields */
export const projektFelder = [
  ['thema', 'Topic and title of the page'],
  ['kern', 'Key message in one sentence'],
  ['publikum', 'Target group and most important device'],
  ['werkzeug', 'Chosen tool (Design, Sites, Make) and justification'],
  ['a11y', 'Measures for accessibility']
];
export const projektSchritte = 5;
