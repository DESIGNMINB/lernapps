/* Chapters of the excursus “Scrollytelling with Figma”.
   Sections: { h, p: [paragraphs], list, img: [image keys], fig: diagram key, demo, table, code } */
export const chapters = [
  {
    id: 'einstieg', title: 'What Is Scrollytelling?', period: 'Basics', icon: 'scroll',
    lead: 'In scrollytelling, scrolling controls when text, image, graphic or animation appears. Readers set the pace themselves, can stop and go back. This chapter is itself a small example of this.',
    sections: [
      { h: 'Scrolling as a timeline', p: [
        'A long web page has a built-in timeline: the scroll position. Scrollytelling uses it to tell stories. Instead of clicking “Next”, readers scroll, and the page reacts: an image becomes larger, a map zooms into a region, a diagram draws itself step by step.',
        'Unlike a video, it is not the design that determines the pace, but the audience. Anyone who wants to read faster scrolls faster. Anyone who wants to look at something more closely stops or scrolls back.',
        'The form became known in online journalism. The New York Times feature “Snow Fall” from 2012, which combined text, video, maps and animation on a single long page, is regarded as a milestone. Today newsrooms, museums, universities and brands use scrollytelling for features, data stories, product pages and annual reports.'
      ], img: ['handy-scroll'] },
      { h: 'Try it out', p: ['Scroll through a small, complete scrollytelling page in the window below. It tells the journey of water, the same story as in the prompt for Figma Make. Look out for the patterns: parallax in the header (sky, title and grass move at different speeds), an image that stays in place while three text steps move past it, a number that counts up once, an image band with parallax and content that appears as you scroll. Use the switch to see the smartphone version.'], demo: 'sticky' },
      { h: 'Five basic patterns', p: ['Almost all scrollytelling pages combine a handful of recurring patterns:'], list: [
        '<b>Sticky graphic with text steps:</b> a graphic stays in view, text sections scroll over it or past it. Each step changes the graphic.',
        '<b>Fade in (reveal):</b> elements appear as soon as they enter the visible area, for example by fading in and sliding up.',
        '<b>Parallax:</b> layers move at different speeds and thus create spatial depth.',
        '<b>Scroll-linked animation (scrubbing):</b> the progress of an animation is linked directly to the scroll position. Scrolling back rewinds the animation.',
        '<b>Chapter jumps and horizontal sections:</b> anchor links jump to chapters, individual sections move sideways when scrolling, for example for a timeline.'
      ], fig: 'muster' },
      { h: 'When is scrollytelling worthwhile?', p: [
        'Scrollytelling is worthwhile when something changes: a process, a development over time, a path through a space or a connection that builds up step by step. Then scrolling translates this change into experience.',
        'It is less suitable for content that people want to skim quickly or look up specifically, such as price lists, forms or help pages. There effects only slow things down. The dramaturgy behind good stories, i.e. dramatic arc, character and conflict, is covered in the <a href="../storytelling/">Storytelling</a> module.'
      ] }
    ],
    task: { title: 'Your observation', text: 'Look for a scrollytelling page, for example from a newspaper or The Pudding, and note which patterns it uses.', fields: ['Page and topic', 'Which patterns do you recognise? Where exactly?', 'What does the effect contribute to the story, what tends to distract?'] },
    merke: [
      'In scrollytelling the scroll position is the timeline of the story. Readers set the pace.',
      'The five basic patterns are sticky graphic with text steps, fade in, parallax, scroll-linked animation as well as chapter jumps and horizontal sections.',
      'Scrollytelling is worthwhile when something changes in the story, not for content that people look up.'
    ]
  },
  {
    id: 'konzept', title: 'Concept and Scroll Storyboard', period: 'Planning', icon: 'board',
    lead: 'Good scrollytelling does not begin in Figma but on paper. First comes the story, then the division into steps, then the question of what happens when scrolling.',
    sections: [
      { h: 'Content first', p: [
        'Formulate the key message in one sentence. Clarify who reads the page and on which device. Most people read long pages on a smartphone, so plan for the narrow portrait format from the start.',
        'Write the text before you plan effects. If the story does not work without motion, it will not get better with motion.'
      ] },
      { h: 'From dramatic arc to scroll steps', p: [
        'Divide the story into steps. A step is one idea, usually a short text block of 40 to 80 words plus a change in the image. A rule of thumb: one idea per screen height.',
        'Plan resting points. Not every step needs an effect. Especially after a strong movement, a calm text section works like taking a breath.'
      ], img: ['storyboard-tisch'] },
      { h: 'The scroll storyboard', p: ['A scroll storyboard is a table in which each row describes one step. It replaces the classic frame-by-frame storyboard from film, because here it is not time but the scroll position that determines the sequence.'], table: {
        head: ['Step', 'Text (short version)', 'Image or graphic', 'What happens when scrolling?', 'Pattern'],
        rows: [
          ['1', 'Rain falls on the mountains.', 'Landscape in three layers', 'Clouds slower than mountains', 'Parallax'],
          ['2', 'The water seeps away.', 'Cross-section through the soil', 'Graphic stays in place, water sinks', 'Sticky, scrubbing'],
          ['3', 'Wells pump up groundwater.', 'Cross-section with well', 'Well fades in', 'Sticky, fade in'],
          ['4', 'Around 122 litres per person per day.', 'Large number image', 'Number counts up', 'Fade in'],
          ['5', 'What you can do.', 'Three tips as cards', 'No motion', 'Resting point']
        ] }, fig: 'storyboard' },
      { h: 'Thinking of images in layers', p: [
        'For parallax you need motifs that are broken down into layers: foreground, middle ground, background. Plan this when drawing or selecting images. Save cut-out layers as PNG with transparency or as SVG. How to obtain layers from a depth map with AI is shown in the <a href="../kibildlab_exkurs/#tiefe">AI Image App, Depth Maps for Parallax</a>.',
        'Give each layer some overhang. Because the layers shift against each other, they must be larger than the visible section, otherwise gaps appear at the edges.',
        'Give the layers meaningful names in Figma, such as “bg-sky”, “mg-mountains”, “fg-grass”. This helps when setting up the effects and when handing over to others.'
      ], img: ['ebenen-diorama'] }
    ],
    task: { title: 'Your first storyboard', text: 'Choose a topic that can be told in five steps, for example the path of your breakfast from the field to the table.', fields: ['Key message in one sentence', 'The five steps in key words', 'Which step becomes the resting point, which the climax?'] },
    merke: [
      'First the story, then the steps, then the effects.',
      'A step is one idea: short text plus a change in the image.',
      'The scroll storyboard records text, image, scroll behaviour and pattern for each step.',
      'Create images for parallax in layers with overhang and give them meaningful names.'
    ]
  },
  {
    id: 'werkzeuge', title: 'Choosing a Tool: Design, Sites or Make', period: 'Overview', icon: 'tools',
    lead: 'Figma offers three routes to a scrollytelling page. They differ in whether effects are really linked to scrolling, how much control you have and whether there is a real web page at the end.',
    sections: [
      { h: 'Three routes compared', p: ['The following overview helps with the decision. Many projects combine the routes: design in Figma Design, implementation in Figma Sites or Figma Make.'], table: {
        head: ['', 'Figma Design', 'Figma Sites', 'Figma Make'],
        rows: [
          ['Result', 'Clickable prototype', 'Published website', 'Working web app from generated code'],
          ['Effects linked to scrolling', 'No, only workarounds', 'Yes: reveal, scroll parallax, scroll transform', 'Yes, anything that can be programmed'],
          ['Way of working', 'Layers and prototype connections', 'Layers and interactions panel', 'Prompts, preview and code'],
          ['Control over the design', 'Very high', 'High, effects are predefined', 'High, but indirectly via prompts'],
          ['Publishing', 'Prototype link for viewing', 'Own domain or Figma address', 'As a web app or in the Community'],
          ['Well suited for', 'Showing and testing a concept', 'Finished page without programming', 'Unusual interactions, data graphics']
        ] } },
      { h: 'What the routes achieve', p: [
        '<b>Figma Design</b> is the familiar tool for layout and prototypes. It can scroll, fix elements and navigate to sections with a click. But it has no “on scroll” trigger. For scrollytelling it is therefore mainly suitable for showing and testing the idea.',
        '<b>Figma Sites</b> turns designs into real, responsive web pages. Ready-made effects are available in the interactions panel, including reveal, scroll parallax and scroll transform. This lets you implement most scrollytelling patterns without code.',
        '<b>Figma Make</b> generates a working application with code from prompts and attached designs. Almost anything is possible here, but you steer the result through language and have to check it carefully.'
      ] },
      { h: 'Plans and costs', p: [
        'According to the Figma help, Sites and Make are available in several plans, including Starter and Education, in some cases with restrictions. Make uses AI credits per prompt. Students and teachers can apply for Figma’s free education plan. Check the current conditions before starting a project, as functions and quotas change frequently.'
      ] }
    ],
    merke: [
      'Figma Design: prototype for showing and testing, no real scroll triggers.',
      'Figma Sites: published website with ready-made scroll effects, without code.',
      'Figma Make: web app from prompts and code, very flexible, but to be checked carefully.',
      'The routes can be combined: design in Design, implement in Sites or Make.'
    ]
  },
  {
    id: 'design', title: 'Route A: Prototype in Figma Design', period: 'Route A', icon: 'frame',
    lead: 'In Figma Design you build the page as a long frame, set the scroll behaviour and connect sections with interactions. This creates a prototype that shows the idea and can be tested.',
    sections: [
      { h: 'Building the page', list: [
        'Create two frames: one for desktop (about 1440 pixels wide) and one for smartphone (about 390 pixels wide). Start with the smartphone.',
        'Build each step as a separate frame with vertical auto layout. Stack the steps in a parent frame, also with auto layout.',
        'Organise variants and designs with sections so that the file stays clear.'
      ] },
      { h: 'Setting up scrolling', p: [
        'For a frame to scroll in the prototype, its content must extend beyond it. Give the device frame the height of the screen, let the page inside be longer and in the <b>Prototype</b> tab under <b>Scroll behavior</b> activate the <b>Vertical</b> option for <b>Overflow</b>.',
        'For each layer, set under <b>Position</b> how it behaves when scrolling:'
      ], list: [
        '<b>Scroll with parent:</b> the layer scrolls normally.',
        '<b>Fixed:</b> the layer always stays in the same place, such as a navigation bar. In auto layout frames this only works with absolute position.',
        '<b>Sticky:</b> the layer first scrolls along and stays in place as soon as its top edge reaches the top edge of the frame. This is the basis for sticky graphics and chapter headings that move along.'
      ], fig: 'position' },
      { h: 'Jumping and navigating', p: [
        'With the <b>Scroll to</b> action a click jumps to a section of the page, optionally animated. This is how you build a table of contents or a “Next” arrow. When switching between frames you can keep or reset the scroll position.'
      ] },
      { h: 'Motion without a scroll trigger', p: [
        'Figma Design has no “on scroll” trigger. For a prototype these workarounds are usually enough:'
      ], list: [
        '<b>Smart Animate between states:</b> you duplicate a step, change position, size or opacity and connect both frames with Smart Animate. It is triggered by a click, a key press or <b>After delay</b>.',
        '<b>Interactive components:</b> variants with hover or press states show reactions without you needing many frames.',
        '<b>On drag:</b> dragging with Smart Animate comes close to scrubbing because the movement follows the hand.',
        '<b>Suggesting parallax:</b> in the second state, move each layer a different distance. Smart Animate then moves them at different speeds. This shows the idea, but it is not real parallax.'
      ] },
      { h: 'Variables for progress and states', p: [
        'With variables the prototype remembers values, such as the number of the current chapter. The <b>Set variable</b> action changes the value on a click, a condition (<b>Conditional</b>) shows different content depending on the value. This is how you build a progress indicator or a chapter menu that highlights the current section.'
      ] },
      { h: 'Presenting and sharing', p: [
        'Set a starting point for the flow (flow starting point) and share the prototype link. Others can open it in the browser or in the Figma app on their smartphone and comment. Always test on a real device, because scroll feel and legibility are hard to judge on a large screen.'
      ] }
    ],
    task: { title: 'A small finger exercise', text: 'In Figma Design, build a smartphone frame with fixed navigation, a sticky heading and three text steps. Connect a menu item with the third step via “Scroll to”.', fields: ['What worked?', 'Where did you reach limits?'] },
    merke: [
      'Scrolling needs overflow “Vertical” and content that extends beyond the frame.',
      'Position: Scroll with parent, Fixed or Sticky. Sticky is the basis for sticky graphics.',
      'Figma Design has no scroll trigger. Smart Animate, interactive components and On drag serve as workarounds.',
      'Variables and conditions make progress and states visible.'
    ]
  },
  {
    id: 'sites', title: 'Route B: Website with Figma Sites', period: 'Route B', icon: 'globe',
    lead: 'With Figma Sites you design a website directly in Figma and publish it. Ready-made interactions such as reveal, scroll parallax and scroll transform really react to scrolling.',
    sections: [
      { h: 'From design to website', p: [
        'Figma Sites was presented in 2025. You create a site, design pages with the same tools as in Figma Design and adapt them for several breakpoints, i.e. for desktop, tablet and smartphone. You can copy existing designs in from Figma Design.',
        'Pay attention to auto layout from the start. It ensures that the sections arrange themselves sensibly at other screen widths.'
      ] },
      { h: 'The interactions for scrollytelling', p: ['In the <b>Interactions</b> area you add an effect to an element with <b>Add interaction</b>. These are particularly important for scrollytelling:'], list: [
        '<b>Reveal:</b> fades an element in. Triggers are “In view” (the element comes into view), “Page load” or “Other layer in view” (another layer comes into view).',
        '<b>Scroll parallax:</b> moves layers at different speeds when scrolling. “Clip content” on the parent frame limits the movement to its edges. The effect is switched off for fixed and sticky elements.',
        '<b>Scroll transform:</b> changes size, position, opacity and rotation depending on scrolling. Triggers are “On scroll”, “Layer in view” and “Other layer in view”. This is how you build scroll-linked animations.',
        '<b>Hover effect and press effect:</b> react to pointing and pressing. Hover does not exist on touch devices; use press there.',
        '<b>Scroll to:</b> jumps to a section, immediately or animated.',
        '<b>Others:</b> marquee, typewriter, lightbox, mouse parallax and cursor effect. Use them sparingly.'
      ] },
      { h: 'The sticky pattern in Sites', p: [
        'For the “sticky graphic with text steps” pattern, set the graphic to Sticky and place the text steps next to or below it. The graphic changes with <b>Scroll transform</b> or <b>Reveal</b> and the “Other layer in view” trigger: as soon as a text step comes into view, the matching layer of the graphic is faded in or moved.',
        'On the smartphone there is no room next to the text. Show the graphic fixed and smaller at the top there, or let graphic and text follow one another alternately.'
      ], fig: 'sticky-mobil' },
      { h: 'Designing with accessibility in mind', p: [
        'The Figma help does not describe a separate setting for reduced motion. So design in such a way that every state of the page is understandable without motion, keep movements short and small and test the published page with the “reduce motion” system setting switched on. Add alternative texts for images and check the order of the headings.'
      ] },
      { h: 'Publishing', p: [
        'Use the preview to check every breakpoint view. Then publish the site under a Figma address or your own domain. For special cases that the ready-made interactions do not cover, there are code layers with your own code. For a public page in Germany, remember the legal notice (Impressum) and privacy policy.'
      ] }
    ],
    task: { title: 'Planning effects', text: 'Transfer your storyboard from chapter 2 to Figma Sites: which interaction with which trigger do you use for each step?', fields: ['Steps 1 to 5: interaction and trigger', 'What does the smartphone version look like?'] },
    merke: [
      'Figma Sites publishes responsive web pages directly from Figma.',
      'Reveal, scroll parallax and scroll transform really react to scrolling.',
      'With the “Other layer in view” trigger, a text step controls the sticky graphic.',
      'Hover does not work on touch devices. Every state must also be understandable without motion.'
    ]
  },
  {
    id: 'make', title: 'Route C: Prototype by Prompt with Figma Make', period: 'Route C', icon: 'spark',
    lead: 'Figma Make generates a working application from prompts and attached designs. This also lets you implement effects that Sites does not offer, such as data graphics linked to scrolling.',
    sections: [
      { h: 'How Make works', p: [
        'You describe in the chat what should be created. Make writes the code, shows a preview and lets you refine it via further prompts, by clicking directly in the preview or in the code. Each prompt uses AI credits.',
        'You start a new Make file in the file browser via <b>Make</b>. Attach your designs: copy frames from Figma Design into the chat or use <b>Attach design</b>. Frames are better than images because Make can then read layers, texts and spacing.'
      ], img: ['make-arbeitsplatz'] },
      { h: 'A good prompt for scrollytelling', p: ['Make implements what you describe and invents what you leave open. So describe content, structure and motion precisely. A proven structure:'], list: [
        '<b>Goal and content:</b> what is it about, for whom, on which device?',
        '<b>Structure:</b> which sections in which order? Only refer to frames you have actually attached.',
        '<b>Pattern per section:</b> sticky graphic, fade in, parallax or scrubbing.',
        '<b>Precise motion:</b> trigger, direction, distance, duration and easing.',
        '<b>Accessibility:</b> respect reduced motion, keyboard operation, alternative texts, content visible even without animation.',
        '<b>Technology, if you know it:</b> for example CSS “position: sticky”, the Intersection Observer or CSS scroll-driven animations.'
      ], code: 'Build a scrollytelling page “The Path of Water”. There are no templates: create all graphics yourself as simple, flat SVG illustrations. Design for smartphones first (390 px), then for desktop. Style: calm and light, shades of blue and green, easily legible sans serif typeface, body text at least 18 px.\n\nSection 1: title “The Path of Water” above a landscape of three layers: sky with clouds, mountains, meadow in the foreground. Parallax: sky moves at 30 %, mountains at 60 %, meadow at 100 % of the scroll speed.\n\nSections 2–3: a cross-section graphic through the ground (soil, gravel, rock, groundwater, a well) stays sticky. On the right (mobile: below) three short text steps scroll past: 1. Rain seeps into the ground. 2. The water collects as groundwater. 3. A well pumps it to the waterworks. When a step reaches the middle of the screen, the graphic highlights the matching layer (cross-fade 300 ms, ease-out).\n\nSection 4: the number “around 122 litres” with the subline “drinking water per person per day in Germany” counts up once when it comes into view.\n\nSection 5: three cards without animation with saving tips: shower for less time, turn off the tap while brushing your teeth, only run the washing machine when full.\n\nWhen “prefers-reduced-motion: reduce” is active: no parallax or counting animation, states change without a transition. All texts remain legible without animation. Use semantic headings, alternative texts for all graphics and a visible keyboard focus.', note: 'This prompt works without templates; Make creates the graphics itself. If you attach your own frames from Figma Design, add a sentence such as “Adopt layout, colours, fonts and layers from the attached frames”. Only mention frames if you actually attach them, otherwise Make will ask for them.' },
      { h: 'Improving step by step', list: [
        'Change only one thing per prompt. That way you can see what has which effect.',
        'Check the result on a smartphone, with the keyboard and with the “reduce motion” setting switched on.',
        'Take a look at the code, even if you do not program. Ask Make what a section does.',
        'An intermediate state can be copied back to Figma Design as design layers, for example for a presentation.'
      ] },
      { h: 'Publishing and limits', p: [
        'You publish finished results as a web app, share the preview or put it in the Figma Community. Bear in mind: the AI can make mistakes, invent content or forget accessibility. You remain responsible for the result. Do not enter personal or confidential data in prompts. You will find more on working with AI in the design process in the <a href="../ux-ki/">UX &amp; AI</a> module.'
      ] }
    ],
    task: { title: 'Your prompt', text: 'Write a prompt for the first section of your own page. Use the structure above. You can have it checked in exercise 5.', fields: ['Prompt for section 1'] },
    merke: [
      'Make generates working code from prompts and attached frames.',
      'Attach frames instead of images: this lets Make read layers, texts and spacing.',
      'A good prompt describes goal, structure, pattern, motion and accessibility.',
      'One change per prompt, always check the result: you remain responsible.'
    ]
  },
  {
    id: 'parallax', title: 'Designing Parallax and Motion', period: 'Design', icon: 'layers',
    lead: 'Parallax creates depth, motion directs attention. Both only work if they are used in measured doses and serve the story.',
    sections: [
      { h: 'The principle', p: [
        'Looking out of a train window, you see nearby trees rush past and distant mountains barely move. Our brain interprets this motion parallax as depth. On the web it is imitated by having layers move at different speeds when scrolling.',
        'A speed factor describes how strongly a layer follows the scrolling. Factor 1 means: the layer scrolls normally. Factor 0.3 means: it only covers 30 per cent of the distance and therefore appears far away. With 400 pixels of scrolling, a layer with factor 0.3 thus moves 120 pixels.'
      ], fig: 'parallax' },
      { h: 'Dosing', list: [
        'Two to four layers are enough. More quickly looks restless.',
        'Small differences are enough. A background with 0.5 and a foreground with 1.0 already create clear depth.',
        'Never move body text with parallax. Text must scroll calmly, otherwise it becomes hard to read.',
        'Every movement needs a reason: showing depth, marking a transition, directing the eye.'
      ] },
      { h: 'Timing and easing', p: [
        'Fade-ins usually last 200 to 500 milliseconds and end softly (ease-out). If several elements appear one after the other, short intervals of 50 to 100 milliseconds are enough. Scroll-linked animations, by contrast, need no easing; they follow the finger or the mouse wheel directly. The <a href="../ux-animation/">UX &amp; Animation</a> module goes deeper into duration, easing and choreography.'
      ] },
      { h: 'No scroll hijacking', p: [
        'Scroll hijacking means that a page takes over scrolling: it slows it down, changes the direction or jumps ahead unasked. This takes control away from readers and is one of the most common annoyances on scrollytelling pages. Leave speed and direction untouched. If a section stays in place for a long time, show the progress so that nobody thinks the page has frozen.'
      ] },
      { h: 'Performance', p: [
        'Animations stay smooth if they only change translation, scaling, rotation (transform) and opacity. Animating width, height or spacing forces the browser to recalculate the layout, and that judders. Compress images (for example as WebP), load images further down only when needed and test on an older smartphone.'
      ] }
    ],
    merke: [
      'Parallax: layers move with different factors. Far is slow, near is fast.',
      'Two to four layers, small differences, no parallax on body text.',
      'Fade in over 200 to 500 ms with ease-out. Scroll-linked motion without easing.',
      'No scroll hijacking. Only animate transform and opacity.'
    ]
  },
  {
    id: 'barrierefrei', title: 'Accessibility and Quality', period: 'Quality', icon: 'access',
    lead: 'Motion can inspire, but it can also exclude. A good scrollytelling page works for everyone, even without effects.',
    sections: [
      { h: 'Motion can make people ill', p: [
        'People with disorders of the sense of balance react to large-scale motion, parallax and zoom with dizziness, nausea or headaches. That is why operating systems offer the “reduce motion” setting. Web pages can read it via the CSS query <code>prefers-reduced-motion</code> and switch effects off or tone them down.',
        'The Web Content Accessibility Guidelines (WCAG) require that motion triggered by interaction can be switched off (success criterion 2.3.3, level AAA), and that motion which starts automatically, lasts longer than five seconds and runs alongside other content can be paused, stopped or hidden unless it is essential (2.2.2, level A). An endless ticker therefore needs a pause button. How to reduce motion without losing feedback is shown in <a href="../ux-animation/#zugang">UX &amp; Animation, Accessible Motion</a>.'
      ] },
      { h: 'Content must not depend on effects', list: [
        'Every text and every graphic must also be visible and understandable without animation.',
        'Fade-in effects must not hide content permanently. Otherwise screen readers, search engines or printing will not find it.',
        'Information in graphics needs a text alternative, for diagrams for example a short summary of the message.'
      ] },
      { h: 'Keyboard, screen reader, legibility', list: [
        'The order in the code corresponds to the reading order. What is to be read first comes first.',
        'All controls can be reached by keyboard and have a visible focus.',
        'Text over images needs sufficient contrast in every state of the animation. A semi-transparent background behind the text helps.',
        'On the smartphone there is no hover, little space and sometimes a slow network.'
      ] },
      { h: 'Checklist before publishing', list: [
        'Tested with “reduce motion”?',
        'All content visible without animation?',
        'Alternative texts for images and graphics present?',
        'Contrast at least 4.5 : 1 for body text in every state?',
        'Operable by keyboard, focus visible?',
        'Checked on a real smartphone, also with a slow connection?'
      ] }
    ],
    merke: [
      'Respect “reduce motion”: evaluate prefers-reduced-motion or keep motion so small that it does not disturb.',
      'Content must be completely visible and understandable without effects.',
      'Running motion lasting more than five seconds needs a way to pause it.',
      'Check reading order, keyboard, contrast and alternative texts. More on this in the <a href="../ux-grundlagen/#accessibility">UX Basics</a> module.'
    ]
  },
  {
    id: 'testen', title: 'Testing, Handover, Publishing', period: 'Conclusion', icon: 'check',
    lead: 'Only testing with real people shows whether the story works when scrolling. After that it is about a clean handover and responsible publishing.',
    sections: [
      { h: 'A short test with three to five people', p: [
        'Ask three to five people to read the page on their own smartphone and observe without helping. Pay attention to this: do they keep scrolling, or do they get stuck? Do they overlook content because it fades in too late? Can they afterwards reproduce the key message in their own words?',
        'The <a href="../ux-evaluation/">UX &amp; Evaluation</a> module goes deeper into methods for tests and surveys.'
      ], img: ['usability-test'] },
      { h: 'Handing over motion', p: [
        'If others implement your design, describe each movement precisely enough that it can be rebuilt: element, trigger, property, start and end value, duration and easing. In Figma’s Dev Mode you can record such information as annotations on the layers.'
      ], table: {
        head: ['Element', 'Trigger', 'Property', 'From → to', 'Duration, easing'],
        rows: [
          ['Number “122”', 'comes into view', 'numeric value, opacity', '0 → 122, 0 → 1', '800 ms, ease-out'],
          ['mg-mountains', 'scrolling in section 1', 'translation y', 'factor 0.6', 'linked to scroll'],
          ['Graphic step 2', 'text step 2 in the middle of the screen', 'opacity', '0 → 1', '300 ms, ease-out']
        ] } },
      { h: 'Publishing responsibly', list: [
        'Clarify the rights to all images, fonts and data.',
        'Label AI-generated images.',
        'Public pages in Germany usually need a legal notice (Impressum) and a privacy policy.',
        'Measure usage only sparingly and in a privacy-friendly way.'
      ] }
    ],
    merke: [
      'Test with three to five people on real smartphones and observe without helping.',
      'Describe motion completely for handover: element, trigger, property, values, duration, easing.',
      'Before publishing, clarify rights, AI labelling, legal notice and data protection.'
    ]
  }
];
