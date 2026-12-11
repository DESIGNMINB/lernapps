/* Glossary, quiz, plugins, sources */

export const terms = [
  ['Scrollytelling', 'Form of web storytelling in which scrolling controls when text, image, graphic or animation appears. Portmanteau of “scrolling” and “storytelling”.'],
  ['Viewport', 'The visible area of a web page in the browser window or on the screen.'],
  ['Scroll position', 'How far a page is currently scrolled. In scrollytelling the timeline of the story.'],
  ['Step', 'A section of a scrollytelling page with one idea: short text plus a change in the image.'],
  ['Scroll storyboard', 'Table that records text, image, scroll behaviour and pattern for each step.'],
  ['Overflow', 'In Figma Design the setting whether and in which direction a frame scrolls in the prototype: No scrolling, Horizontal, Vertical or Both directions.'],
  ['Fixed', 'Position of a layer that always stays in the same place when scrolling, such as a navigation bar.'],
  ['Sticky', 'Position of a layer that first scrolls along and stays in place as soon as it reaches the top edge. The basis of the sticky graphic.'],
  ['Sticky graphic', 'Graphic that stays in place while text steps pass next to it or over it and change it.'],
  ['Reveal', 'Fade-in effect as soon as an element enters the visible area. A ready-made interaction in Figma Sites.'],
  ['Parallax', 'Layers move at different speeds when scrolling and thus create spatial depth.'],
  ['Speed factor', 'Indicates how strongly a parallax layer follows the scrolling. 1 means scrolling along normally, smaller values appear further away.'],
  ['Scroll parallax', 'Interaction in Figma Sites with which layers run at different speeds when scrolling.'],
  ['Scroll transform', 'Interaction in Figma Sites that changes size, position, opacity or rotation depending on scrolling.'],
  ['Mouse parallax', 'Layers shift with the mouse movement. Not available on touch devices.'],
  ['Scrubbing', 'Animation whose progress is linked directly to the scroll position. Scrolling back rewinds it.'],
  ['Trigger', 'Event that starts an interaction, such as a click, “In view” or “Other layer in view”.'],
  ['Scroll hijacking', 'A page takes over scrolling, slows it down, changes the direction or jumps ahead unasked. Regarded as bad practice.'],
  ['Scroll snap', 'The page snaps into place at defined points after scrolling. Helpful when used gently, annoying when too strict.'],
  ['Anchor link', 'Link that jumps to a place on the same page. In Figma the “Scroll to” action.'],
  ['Smart Animate', 'Figma animation that smoothly cross-fades layers of the same name between two frames or variants.'],
  ['Interactive component', 'Component with variants between which interactions such as hover or click switch.'],
  ['Variable', 'Stored value in Figma, such as a number or text, that interactions can read and change.'],
  ['Breakpoint', 'Screen width from which the layout changes, for example from smartphone to tablet.'],
  ['Auto layout', 'Figma function that automatically arranges elements in a frame and lets them grow with it.'],
  ['Clip content', 'Setting of a frame that cuts off content outside its edges. Limits parallax movement in Sites.'],
  ['Easing', 'Course of the speed of an animation, for example gently slowing down (ease-out).'],
  ['prefers-reduced-motion', 'CSS query that detects whether someone has switched on “reduce motion” in the operating system.'],
  ['Intersection Observer', 'Browser interface that reports when an element enters the visible area. Frequently used for text steps.'],
  ['Scroll-driven animations', 'CSS technique with which animations are linked directly to the scroll position.'],
  ['Lottie', 'Open format for vector-based animations that can be played on the web, in apps and in Figma.'],
  ['Figma Sites', 'Figma product for designing and publishing responsive websites.'],
  ['Figma Make', 'AI tool in Figma that generates working applications with code from prompts and designs.'],
  ['Code layer', 'Layer in Figma Sites with its own code for effects that the ready-made interactions do not cover.'],
  ['Dev Mode', 'View in Figma for handover to development, with measurements, code hints and annotations.'],
  ['Plugin', 'Extension that adds functions to Figma and usually does not come from Figma itself. Installed via the Figma Community.']
];

/* [question, answers, index correct, explanation] */
export const quiz = [
  ['What controls the course of the story in scrollytelling?', ['A fixed playback time as in a video', 'The readers’ scroll position', 'A click on “Next” after each section'], 1, 'The scroll position is the timeline. The readers determine the pace.'],
  ['Which pattern describes a fixed graphic past which text sections move?', ['Parallax', 'Sticky graphic with text steps', 'Scroll snap'], 1, 'The graphic is sticky, the text steps change it.'],
  ['A background layer has a parallax factor of 0.25. How far does it move with 400 pixels of scrolling?', ['25 pixels', '100 pixels', '400 pixels'], 1, '400 × 0.25 = 100 pixels. This makes it appear far away.'],
  ['What do you need in Figma Design so that a frame scrolls in the prototype?', ['Overflow “Vertical” and content that extends beyond the frame', 'A plugin for scrolling', 'The position “Fixed” for all layers'], 0, 'Scrolling requires overflow and content that extends beyond the frame.'],
  ['Which position only stays in place when its top edge reaches the top edge of the frame?', ['Fixed', 'Scroll with parent', 'Sticky'], 2, 'Sticky first scrolls along and then stays in place.'],
  ['Which route offers ready-made effects truly linked to scrolling without code?', ['Figma Design', 'Figma Sites', 'None of the three'], 1, 'Figma Sites offers reveal, scroll parallax and scroll transform.'],
  ['With which trigger in Figma Sites does a text step control another graphic?', ['Page load', 'Other layer in view', 'Hover'], 1, '“Other layer in view” starts the interaction when another layer comes into view.'],
  ['Why is it better to attach frames rather than images in Figma Make?', ['Images are forbidden there', 'Make can read layers, texts and spacing from frames', 'Frames use no AI credits'], 1, 'Frames contain structure, images only pixels.'],
  ['Which properties should you prefer for smooth animations?', ['Width and height', 'Spacing and margins', 'Translation, scaling, rotation and opacity'], 2, 'The browser does not have to recalculate transform and opacity.'],
  ['What is scroll hijacking?', ['A page takes over the speed or direction of scrolling', 'A plugin that records scrolling', 'A sticky element at the top edge'], 0, 'It takes control away from readers and is regarded as bad practice.'],
  ['What does WCAG 2.2.2 require for an endlessly running ticker?', ['Nothing, as long as it runs slowly', 'A way to stop it', 'That it only appears on desktop'], 1, 'If motion starts automatically, lasts more than five seconds and runs alongside other content, there must be a way to pause, stop or hide it, unless it is essential.'],
  ['How does a web page recognise that someone has switched on “reduce motion”?', ['By the CSS query prefers-reduced-motion', 'By the screen size', 'Not at all'], 0, 'prefers-reduced-motion reads out the system setting.'],
  ['What is a prototype in Figma Design mainly suitable for in scrollytelling?', ['For the finished, published page', 'To show the idea and test it with people', 'For data graphics from real data'], 1, 'Without scroll triggers it remains a prototype for showing and testing.'],
  ['Which item does not belong in a complete motion description for handover?', ['Trigger and duration', 'Start and end value', 'The team’s favourite colour'], 2, 'Element, trigger, property, values, duration and easing are enough.']
];

/* Plugins: [name, category, cost, benefit, note] – cost: frei (free) | freemium */
export const pluginKategorien = [
  ['planen', 'Planning and storyboard'],
  ['bilder', 'Images, icons and layers'],
  ['bewegung', 'Motion and animation'],
  ['a11y', 'Checking accessibility'],
  ['code', 'From design to web page']
];
export const plugins = [
  ['Autoflow', 'planen', 'freemium', 'Draws arrows between frames and thus makes the flow of a scroll storyboard visible.', 'Basic function free, larger diagrams paid.'],
  ['Content Reel', 'planen', 'frei', 'Fills designs with placeholder texts, names and images so that steps look realistic.', ''],
  ['Unsplash', 'bilder', 'frei', 'Inserts freely usable photos directly into frames, good for first designs and moods.', 'Observe the Unsplash licence and credit photographers where possible.'],
  ['Iconify', 'bilder', 'frei', 'Very large collection of free icon sets as vectors, for example for chapter menus and notes.', 'Check the licence of the respective icon set.'],
  ['Blush', 'bilder', 'freemium', 'Customisable illustrations that can be used as layers for parallax.', 'Some collections free, others by subscription.'],
  ['Figmotion', 'bewegung', 'frei', 'Timeline with keyframes directly in Figma. Lets you try out motion ideas precisely and export them, among other things, as code.', ''],
  ['LottieFiles', 'bewegung', 'freemium', 'Inserts Lottie animations and exports your own Figma animations as Lottie, for example for icons that start when scrolling.', 'Basic functions free.'],
  ['Stark', 'a11y', 'freemium', 'Checks contrasts, simulates colour vision deficiencies and helps with focus order and alternative texts.', 'Contrast check free, further checks by subscription.'],
  ['Able', 'a11y', 'frei', 'Lean contrast checker: select two layers, see the WCAG result immediately.', ''],
  ['Color Blind', 'a11y', 'frei', 'Shows a frame as people with different colour vision deficiencies perceive it.', ''],
  ['html.to.design', 'code', 'freemium', 'Imports existing web pages as editable Figma layers to analyse models.', 'Limited number of free imports. For analysis only, do not adopt other people’s design.'],
  ['Anima', 'code', 'freemium', 'Converts Figma designs into code, with responsive breakpoints and simple interactions.', 'Basic functions free. Designs are transferred to the service.'],
  ['Builder.io (Visual Copilot)', 'code', 'freemium', 'Generates code for various frameworks from frames as a starting point for your own implementation.', 'Free quota. Designs are transferred to the service.']
];

/* Sources and links: [title, URL, note] */
export const quellen = [
  ['Figma Help: Prototype scroll and overflow behavior', 'https://help.figma.com/hc/en-us/articles/360039818734-Prototype-scroll-and-overflow-behavior', 'Overflow, Fixed and Sticky in Figma Design'],
  ['Figma Help: Add interactions to an element (Figma Sites)', 'https://help.figma.com/hc/en-us/articles/31242843431575-Add-interactions-to-an-element', 'Reveal, scroll parallax, scroll transform and other interactions'],
  ['Figma Help: Figma Sites – Add interactions to a website', 'https://help.figma.com/hc/en-us/articles/35895820755095-Figma-Sites-collection-Add-interactions-to-a-website', 'Collection of help articles on interactions in Sites'],
  ['Figma Help: Create a Figma Make file', 'https://help.figma.com/hc/en-us/articles/31304485164695-Create-a-Figma-Make-file', 'Starting Make, attaching designs, plans'],
  ['Figma Blog: Introducing Figma Sites', 'https://www.figma.com/blog/introducing-figma-sites/', 'Introduction of Sites, 2025'],
  ['Figma Blog: Introducing Figma Make', 'https://www.figma.com/blog/introducing-figma-make/', 'Introduction of Make, 2025'],
  ['Figma for Education', 'https://www.figma.com/education/', 'Free education plan for students and teachers'],
  ['Figma Community: Plugins', 'https://www.figma.com/community/plugins', 'All plugins with description, price and privacy information'],
  ['MDN: prefers-reduced-motion', 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion', 'Technical basis for reduced motion'],
  ['MDN: CSS scroll-driven animations', 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations', 'Linking animations to the scroll position'],
  ['MDN: Intersection Observer API', 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API', 'Detecting when an element comes into view'],
  ['W3C: Understanding WCAG 2.3.3 Animation from Interactions', 'https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html', 'Making motion triggered by interaction switchable'],
  ['W3C: Understanding WCAG 2.2.2 Pause, Stop, Hide', 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html', 'Being able to stop automatic motion'],
  ['The Pudding: How to implement scrollytelling', 'https://pudding.cool/process/how-to-implement-scrollytelling/', 'Patterns and techniques from practice'],
  ['The Pudding', 'https://pudding.cool/', 'Visual essays with many scrollytelling examples'],
  ['The New York Times: Snow Fall (2012)', 'https://www.nytimes.com/projects/2012/snow-fall/', 'Milestone of multimedia scrollytelling']
];
