/* All photos are AI-generated mood images (Magnific, November 2026) without a real model. Schematic drawings: diagramme.js */
const ki = { ki: true, w: 1000, h: 750 };
export const bilder = {
  hero: { ...ki, file: 'hero.webp', w: 1200, h: 900,
    caption: 'Creative workshop in the studio: thumbnails on the table, sticky notes in groups on the wall',
    alt: 'Two students at a wooden table full of small pencil sketches; one draws in a sketchbook, the other points at a sketch. Sticky notes in groups hang on the wall.' },
  skizzenbuch: { ...ki, file: 'skizzenbuch.webp',
    caption: 'Many ideas, one selection: most sketches are discarded, one is circled',
    alt: 'Open sketchbook with many small pencil sketches of lamps and furniture, almost all crossed out, one lamp circled in purple; next to it a pencil and an eraser.' },
  pause: { ...ki, file: 'pause.webp',
    caption: 'Incubation: a break at a distance from the task is part of the creative process',
    alt: 'A student sits at the window with a cup and looks out onto a green campus; a sketchbook lies on the windowsill next to her.' },
  diamant: { ...ki, file: 'diamant.webp',
    caption: 'The Double Diamond on the wall: ideas open up and are condensed again',
    alt: 'Two diamonds made of purple tape on a white wall, inside them colourful sticky notes that become denser towards the middle; a hand sticks on a note.' },
  briefing: { ...ki, file: 'briefing.webp',
    caption: 'A briefing with highlights and queries, next to it a first mood board',
    alt: 'Printed document with yellow highlights and margin notes on a wooden table, next to it colour swatches, fabric samples and photos of vegetables, a coffee cup and highlighters.' },
  brainwriting: { ...ki, file: 'brainwriting.webp',
    caption: 'Brainwriting: everyone writes at the same time, then the sheet moves on',
    alt: 'Students sit around a table and write on sheets of paper; one person passes their sheet on to the next.' },
  stuehle: { ...ki, file: 'stuehle.webp',
    caption: 'Three chairs, three roles: dreamer, realist and critic',
    alt: 'Bright room with three different seats: a cosy armchair with cushions and a blanket, an office chair at a small desk and a simple wooden stool.' },
  kasten: { ...ki, file: 'kasten.webp',
    caption: 'A morphological box made of cards: a thread connects one option per row',
    alt: 'Top view of cards with drawn symbols, arranged in rows and columns; purple threads connect cards in each row into a zigzag line, a hand places a card.' },
  crazy8: { ...ki, file: 'crazy8.webp',
    caption: 'Crazy 8s: eight sketches in eight minutes on a folded sheet',
    alt: 'A sheet folded into eight panels with colourful felt-tip sketches, a hand draws in the last panel; next to it a stopwatch and pens.' },
  punkte: { ...ki, file: 'punkte.webp',
    caption: 'Dot voting: sticky dots show where the group sees potential',
    alt: 'Wall with sketches and sticky notes, purple dots are stuck on some sketches; a hand is just sticking on a dot.' },
  team: { ...ki, file: 'team.webp',
    caption: 'A facilitated workshop: one person leads, the team works at the table',
    alt: 'A person stands facilitating in front of a whiteboard with sticky notes, five students sit at the table with laptop, notebooks and cups and listen.' }
};
/* Assignment of images to pages: tile on the overview and image in the chapter */
export const seitenBild = {
  einfuehrung: 'skizzenbuch', kreativitaet: 'pause', prozess: 'diamant', briefing: 'briefing', intuitiv: 'brainwriting',
  perspektive: 'stuehle', systematisch: 'kasten', visuell: 'crazy8', bewerten: 'punkte', team: 'team',
  'u-prozess': 'diamant', 'u-sprint': 'crazy8', 'u-kasten': 'kasten', 'u-scamper': 'skizzenbuch', 'u-bewerten': 'punkte', 'u-workshop': 'team',
  methodenkoffer: 'hero', glossar: 'briefing', literatur: 'pause', quiz: 'brainwriting'
};
