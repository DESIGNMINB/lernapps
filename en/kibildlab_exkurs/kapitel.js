/* AI image app, excursion to learning module 11 (UX & AI).
   Sections: { h, p: [paragraphs], list, img: [image keys], fig: diagram key, demo, table } */
export const chapters = [
  {
    id: 'copyspace', title: 'Copy Space: Room for Text and Interface', period: 'Lab 1 · Layout and grid', icon: 'layout',
    lead: 'An AI image can look great and still fail in the layout because there is no calm space left for heading, text and button. Copy space is this free space. It can be created in the prompt, made afterwards and checked against the grid.',
    sections: [
      { h: 'Negative space as a means of design', p: [
        '<b>Copy space</b> is a calm, even image area on which text remains easy to read: sky, a wall, water, a blurred surface. In design this is called <b>negative space</b>. It is not leftover, but part of the composition and directs the eye to the subject.',
        'For interfaces, copy space is doubly important. Text over images must meet the contrast requirements of WCAG 2.2 (at least 4.5 : 1 for normal text, 3 : 1 for large text), and at every point where letters lie. A restless background with light and dark areas makes this almost impossible.'
      ], img: ['fluss'] },
      { h: 'Creating copy space in the prompt', p: [
        'Image models react to information about the composition, but not reliably. Phrasings that describe the subject and the free space at the same time have proven themselves: where the subject stands, how big it is and what fills the rest. Check every result, because position information such as “left” and “right” is often swapped or ignored.'
      ], table: {
        head: ['Goal', 'Possible phrasing', 'What to watch out for'],
        rows: [
          ['Moving the subject out of the centre', '“subject in the right third”, “off-center composition”', 'Rule of thirds; the subject must not lie under the text'],
          ['Calm area', '“large calm empty sky”, “plain wall”, “soft blurred background”', 'Area without patterns and jumps in contrast'],
          ['Small subject', '“small figure in a wide landscape”, “wide shot”', 'Wide shot instead of close-up'],
          ['Choosing a suitable format', 'Set the aspect ratio directly, for example 16:9 for a hero image', 'Set the format in the tool instead of only describing it in the text'],
          ['Avoiding the unwanted', '“no text, no logo” or a separate field for exclusions', 'Not every model understands negations']
        ] } },
      { h: 'Try it out: placing text on the grid', p: ['Place a text block on the 12-column grid over the example image. The feedback measures the contrast at every point of the block, the restlessness of the background and whether the block covers the subject. You operate everything with drop-down fields, so also by keyboard.'], demo: 'copyspace' },
      { h: 'When space is missing', list: [
        '<b>Outpainting:</b> extend the image to one side to gain space (lab 4).',
        '<b>Specifying structure:</b> fix the position of the subject with ControlNet or a sketch (lab 2).',
        '<b>Solving it through design:</b> place a gradient or semi-transparent area behind the text, set text next to instead of on the image.',
        '<b>Do not force it:</b> if an image has no space, a different image is often the better solution.'
      ] }
    ],
    merke: [
      'Copy space is calm, even image space for text and controls.',
      'Text on images needs at least 4.5 : 1 contrast everywhere (large text 3 : 1).',
      'Composition information in the prompt helps, but is not followed reliably: always check.',
      'If space is missing, outpainting, a specified structure or a design solution help.'
    ]
  },
  {
    id: 'controlnet', title: 'ControlNet: Structure Instead of Chance', period: 'Lab 2 · Spatial control', icon: 'grid',
    lead: 'A text prompt describes what should be in the image, but hardly where. ControlNet adds a second input to an image model: an edge drawing, sketch, depth map or pose. This turns a wireframe into an image with exactly this arrangement.',
    sections: [
      { h: 'The idea', p: [
        'Lvmin Zhang, Anyi Rao and Maneesh Agrawala presented ControlNet in 2023 (ICCV 2023). An already trained image model such as Stable Diffusion remains unchanged. Next to it, a trainable copy of its encoder is placed that processes the additional condition. Both are connected via so-called <b>zero convolutions</b>: layers that start at zero so that training does not disturb the existing model at first.',
        'For design this means: you can specify the structure of an image and leave the rest to the model. The publication shows, among other things, conditions from edges, depth, segmentation and human pose.'
      ], img: ['skizze'] },
      { h: 'Types of control', table: {
        head: ['Condition', 'What it specifies', 'Typical use'],
        rows: [
          ['Edges (e.g. Canny method)', 'Hard outlines from a photo or a drawing', 'Adopting a product or architecture exactly'],
          ['Sketch (scribble)', 'Rough, free lines', 'From wireframe or pencil draft to image'],
          ['Depth', 'What lies in front and what behind', 'Spatial layering, parallax layers (lab 3)'],
          ['Pose', 'Posture of figures as a skeleton', 'Putting figures into a particular posture'],
          ['Segmentation', 'Areas with meaning (sky, building, road)', 'Planning the image structure by areas']
        ] } },
      { h: 'How strong should the control be?', p: [
        'Tools offer a slider for the strength of the control. Depending on the program it is called “control weight”, “strength” or, in the Diffusers library, “controlnet_conditioning_scale” (default value there 1.0). What is meant in each case is how strongly the result follows the template.',
        'In general: with low strength the image deviates clearly from the template, with high strength it follows it closely. Very high values can make an image look stiff or exaggerated, especially with rough sketches. Which values are good depends on model, condition and template. There are no fixed ideal values, which is why you work with test series.',
        'The test series below shows the principle with the “house and tree” template from the simulator: same image prompt, from “without sketch” to “sticks to the sketch”. The images were created with Magnific, which offers no ControlNet slider. The levels are therefore re-enacted and not a series of measurements with fixed weights.'
      ], img: ['cn0', 'cn1', 'cn2', 'cn3'], figs: 'four' },
      { h: 'Try it out: from sketch to control map', p: [
        'Choose a template or draw your own sketch with mouse, pen or finger. The condition determines which control map is created from it, the slider the strength of the control.'
      ], demo: 'controlnet' },
      { h: 'Limits and responsibility', list: [
        'ControlNet controls structure, not quality: hands, text and details can still be faulty.',
        'Anyone who takes edges from someone else’s photo adopts its composition. Rights and sources remain an issue (see <a href="../ux-ki/#recht">UX &amp; AI, chapter on law, ethics, role</a>).',
        'Many online tools offer similar functions under other names, such as “structure reference” or “sketch to image”.'
      ] }
    ],
    merke: [
      'ControlNet (Zhang, Rao and Agrawala 2023) adds a spatial condition to an image model.',
      'Conditions: edges, sketch, depth, pose, segmentation.',
      'The strength regulates how closely the image follows the template. Good values are found through test series, not fixed rules.',
      'Structure can be controlled; errors in details remain possible.'
    ]
  },
  {
    id: 'tiefe', title: 'Depth Maps for Parallax and Scrollytelling', period: 'Lab 3 · Layers', icon: 'layers',
    lead: 'Parallax lives from layers that move at different speeds when scrolling. A depth map shows what lies in front and what lies behind in the image. This makes it possible to break a single image down into foreground, middle ground and background.',
    sections: [
      { h: 'What a depth map is', p: [
        'A depth map is a greyscale image of the same size as the photo. Each pixel indicates how far away the spot is. Many tools show near things light and far things dark; check in the respective program which way round the scale runs.',
        'Models such as MiDaS (Ranftl et al., IEEE TPAMI, online 2020) or Depth Anything (Yang et al. 2024) estimate depth from a single image. They usually deliver <b>relative</b> depth: the order is often correct, real distances in metres are not.',
        'The example below shows an AI-generated photo and the depth map that Magnific estimated from it with Depth Anything 3. The tree in front is brightest, the sky darkest. At the edges of the tree crown you can see that the estimate only roughly hits edges.'
      ], img: ['tiefeFoto', 'tiefeKarte'], figs: 'two' },
      { h: 'From image to layers', list: [
        '<b>1. Estimate depth:</b> generate a depth map, for example with an image tool or a depth model.',
        '<b>2. Set thresholds:</b> divide the grey levels into two or three ranges. This creates masks for foreground, middle ground and background.',
        '<b>3. Cut out and fill in:</b> cut out each layer. Where a front layer was hiding something, a hole appears at the back. Inpainting fills it (lab 4).',
        '<b>4. Move:</b> shift the layers at different speeds when scrolling: slow at the back, fast at the front.'
      ] },
      { h: 'Try it out: thresholds and parallax', p: ['The landscape below is the photo from above with its depth map. Set the two thresholds: the image is actually cut into three layers using the depth map. With the “scroll position” slider you shift the layers. Where the foreground moves away, a gap appears, which in practice is filled by inpainting. If your system prefers reduced motion, the layers stay in place and the shift is shown as a number.'], demo: 'tiefe' },
      { h: 'Using parallax responsibly', p: [
        'Strong motion can cause dizziness and nausea. Respect the “reduce motion” setting (CSS media query prefers-reduced-motion), keep the shift small, and never let text move over moving layers if this makes it harder to read. How parallax is designed and implemented accessibly in scrollytelling pages is shown in the <a href="../scrollytelling/#parallax">Scrollytelling with Figma module, chapter on parallax and motion</a>.'
      ] }
    ],
    merke: [
      'A depth map assigns an estimated distance to each pixel.',
      'Depth models such as MiDaS or Depth Anything usually estimate relative depth from a single image.',
      'Thresholds divide depth into layers; hidden areas must be filled by inpainting.',
      'Parallax: slow at the back, fast at the front, and always with consideration for reduced motion.'
    ]
  },
  {
    id: 'painting', title: 'In- and Outpainting for Responsive Formats', period: 'Lab 4 · Correction and extension', icon: 'expand',
    lead: 'A hero image in landscape format does not fit on a smartphone screen in portrait format. Cropping loses content, distorting is taboo. Outpainting extends the image, inpainting replaces a marked area.',
    sections: [
      { h: 'Two tools', table: {
        head: ['Method', 'What happens', 'Typical use', 'Risk'],
        rows: [
          ['Inpainting', 'A marked area is regenerated, the rest stays', 'Removing distractions, correcting errors such as deformed hands, filling gaps behind cut-out layers', 'Visible seams, repetitions, wrong details'],
          ['Outpainting', 'The image is extended beyond its edge', 'Different aspect ratio, gaining space for text', 'Invented content at the edge: check perspective, light and logic'],
          ['Cropping (for comparison)', 'A section is chosen, nothing new is created', 'When the subject remains complete in the section', 'Subject or context is lost']
        ] } },
      { h: 'Inpainting: one area, regenerated', p: [
        'In inpainting, a mask marks the area to be newly created: white is replaced, black stays. In the example Magnific replaces the coffee cup with a vase. Pay attention to the edges of the mask: if the old object extends beyond it, remnants remain. In the first attempt for this example, a glassy remnant of the saucer remained; only a larger mask solved this.',
        'Then check light, shadows and reflections. They must match the rest of the image, otherwise the replaced area looks stuck on.'
      ], img: ['tischVorher', 'tischMaske', 'tischNachher'], figs: 'three' },
      { h: 'Try it out: one image, three formats', p: ['Choose the target format and compare cropping with outpainting. The dashed line shows where the original image ends and generated content begins. The extended image is a real example, created with Magnific’s expand tool.'], demo: 'formate' },
      { h: 'Responsive images in code', p: [
        'For different formats, the web delivers different image versions, for example with the HTML element <code>picture</code> and media queries or with <code>object-fit</code> and <code>object-position</code> in CSS. Outpainting complements this approach: it supplies the versions that could not be created by mere cropping.'
      ] },
      { h: 'Staying honest', list: [
        'Documentary images, such as press photos or images of real events, must not be extended or changed with invented content.',
        'Label AI-generated and AI-edited images. The EU AI Act requires labelling in certain cases, and standards such as C2PA can document the origin (see <a href="../ux-ki/#recht">UX &amp; AI, chapter on law, ethics, role</a>).',
        'Check generated edges carefully: perspective, shadows, reflections and lettering are typical sources of error.'
      ] }
    ],
    merke: [
      'Inpainting replaces a marked area, outpainting extends the image beyond its edge.',
      'Outpainting creates new formats and copy space, but invents content: check and label.',
      'Cropping is the more honest solution if the subject remains complete.',
      'Documentary images are not extended or changed.'
    ]
  }
];

/* Lab 3: scene with depth 0 (far) to 1 (near), values read from the photo’s depth map */
export const szene = [
  { id: 'himmel', name: 'Sky with sun', tiefe: 0.05 },
  { id: 'berge', name: 'Mountains', tiefe: 0.2 },
  { id: 'huegel', name: 'Hills', tiefe: 0.42 },
  { id: 'haus', name: 'House', tiefe: 0.58 },
  { id: 'baum', name: 'Tree in the foreground', tiefe: 0.9 },
  { id: 'wiese', name: 'Meadow at the front', tiefe: 0.95 }
];

/* Lab 4: scenarios [situation, correct choice, explanation]; options: crop, out, in, keine */
export const verfahren = [['crop', 'Cropping'], ['out', 'Outpainting'], ['in', 'Inpainting'], ['keine', 'Do not edit']];
export const faelle = [
  ['A hero image in landscape format is to appear in portrait format on the smartphone. There is no room at the top for the heading.', ['out'], 'Outpainting extends the sky upwards and creates copy space without cropping the subject.'],
  ['In an AI image a person has six fingers on one hand.', ['in'], 'Inpainting only regenerates the marked area. Check again afterwards.'],
  ['A press photo of a demonstration is too narrow for the teaser slot.', ['crop', 'keine'], 'Documentary images are not extended with invented content. Crop or choose a different layout.'],
  ['A square product photo is to go into a feed as a 4:5 image. The product only fills the middle.', ['crop'], 'The subject remains complete in the section. Cropping is enough, nothing has to be invented.'],
  ['For parallax the tree in the foreground was cut out. Behind it a hole gapes in the background.', ['in'], 'Inpainting fills the hidden area so that no hole is visible when shifting.'],
  ['A portrait of a real colleague is to be given a “friendlier” facial expression for the website.', ['keine'], 'Changing the appearance of real people without their consent is ethically and legally delicate. Better take a new photo.']
];
