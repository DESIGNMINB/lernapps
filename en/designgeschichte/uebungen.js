/* Design history · six exercises */

// 1 · Sort the timeline (correct order = index)
export const zeitstrahl = {
  items: [
    ['1851', 'Great Exhibition in London in the Crystal Palace'],
    ['around 1879', 'Christopher Dresser designs a geometric teapot for James Dixon & Sons'],
    ['1907', 'Founding of the Deutscher Werkbund, Peter Behrens starts at AEG'],
    ['1919', 'Founding of the Bauhaus in Weimar'],
    ['1934', 'Raymond Loewy’s Coldspot refrigerator in streamlined form'],
    ['1956', 'Braun SK 4 by Dieter Rams and Hans Gugelot'],
    ['1981', 'First exhibition of the Memphis group in Milan'],
    ['1984', 'Apple Macintosh with icons by Susan Kare']
  ],
  start: [3, 6, 1, 7, 0, 5, 2, 4],
  success: 'Correctly sorted. Note Dresser’s teapot: it is around 40 years older than the Bauhaus and yet already shows a form developed from material, manufacture and use.',
  hint: (pos) => `Check from position ${pos}. A tip: the unornamented teapot looks modern, but it is older than the Werkbund and the Bauhaus.`
};

// 2 · Chair detective: [chair, description, epoch key, feature key, link]
export const stuhlEpochen = [
  ['industrialisierung', 'Industrialisation'], ['jugendstil', 'Art Nouveau / Glasgow'], ['destijl', 'De Stijl'], ['bauhaus', 'Bauhaus'],
  ['skandinavien', 'Scandinavian design'], ['pop', 'Pop design'], ['memphis', 'Memphis / postmodernism']
];
export const stuhlMerkmale = [
  ['dampf', 'Steam-bent wood, few parts, shipped disassembled'],
  ['lehne', 'Very high, straight back as a spatial element'],
  ['flaechen', 'Slats and boards in primary colours, construction visible'],
  ['stahlrohr', 'Bent tubular steel with stretched fabric'],
  ['schichtholz', 'Seat shell of moulded plywood, light and stackable'],
  ['kunststoff', 'Cantilever chair made of a single piece of plastic'],
  ['ironie', 'Colourful, slanted shapes that emphasise signs and wit rather than function']
];
export const stuehle = [
  ['Thonet No. 14', 'Michael Thonet, 1859', 'industrialisierung', 'dampf'],
  ['Chair for the Hill House', 'Charles Rennie Mackintosh, 1902–1904', 'jugendstil', 'lehne'],
  ['Red and Blue Chair', 'Gerrit Rietveld, 1918, colour scheme around 1923', 'destijl', 'flaechen'],
  ['Club chair', 'Marcel Breuer, 1925', 'bauhaus', 'stahlrohr'],
  ['Ant chair', 'Arne Jacobsen, 1952', 'skandinavien', 'schichtholz'],
  ['Plastic cantilever chair', 'Verner Panton, series from 1967', 'pop', 'kunststoff'],
  ['“First” chair', 'Michele De Lucchi for Memphis, 1983', 'memphis', 'ironie']
];

// 3 · Three attitudes, one radio
export const radios = [
  { id: 'us', name: 'US streamlined radio', example: 'for example Emerson Patriot by Norman Bel Geddes (1940)', desc: 'Case of coloured cast resin (Catalin) in red, white and blue, rounded edges and streamlined ribs.', haltung: 'verkaufen', material: 'catalin', form: 'stromlinie', zitat: 'Loewy called his principle MAYA: as modern as possible, but still familiar enough to be bought.' },
  { id: 'braun', name: 'Braun SK 4', example: 'Dieter Rams and Hans Gugelot (1956)', desc: 'White sheet-metal case with wooden side panels, controls arranged on the top, lid of acrylic glass.', haltung: 'ordnen', material: 'blech', form: 'raster', zitat: 'Rams later summed up his attitude as “Less, but better”.' },
  { id: 'brionvega', name: 'Brionvega TS 502', example: 'Marco Zanuso and Richard Sapper (1964)', desc: 'Two plastic halves that open up like a suitcase. Closed a smooth cube, open loudspeaker and control panel.', haltung: 'begeistern', material: 'abs', form: 'klappwuerfel', zitat: 'The radio surprises when opened: operating it becomes an experience.' },
  { id: 'simson', name: 'Simson S50 (moped, GDR)', example: 'Karl Clauss Dietel and Lutz Rudolph (1975), as a fourth perspective', desc: 'Frame, tank, seat and engine are designed as visible, individually replaceable assemblies. Many parts can be repaired and retrofitted yourself.', haltung: 'erhalten', material: 'normteile', form: 'offen', zitat: 'Dietel and Rudolph called this attitude the “open principle”: repair and develop further instead of replacing.' }
];
export const radioOptionen = {
  haltung: [['verkaufen', 'Sell: show modernity, encourage purchase'], ['ordnen', 'Order: clarity, restraint, durability'], ['begeistern', 'Delight: surprise, play, emotion'], ['erhalten', 'Preserve: repair, retrofit, use for a long time']],
  material: [['catalin', 'Coloured cast resin (Catalin)'], ['blech', 'Painted sheet metal, wood and acrylic glass'], ['abs', 'Glossy plastic (ABS)'], ['normteile', 'Sheet steel and standard parts that can be replaced']],
  form: [['stromlinie', 'Rounded streamline as a symbol of progress'], ['raster', 'Ordered surfaces and grids'], ['klappwuerfel', 'Hinged cube with a surprise effect'], ['offen', 'Visible, replaceable assemblies']]
};
export const radioTransfer = [
  ['A banking app should create trust and remain operable in the same way for years.', 'ordnen', 'Order fits: clarity and consistency support trust. A touch of “delight” can lie in micro-animations.'],
  ['A streaming app wants to attract attention with a new look every season.', 'verkaufen', 'This resembles the styling of the 1930s. Check whether frequent changes disrupt operation.'],
  ['A learning app for children should arouse curiosity when opened.', 'begeistern', 'Delight fits: surprise and play are inviting. Order is still needed so that children can find their way around.'],
  ['An app for cargo bike sharing should work for years with different devices and spare parts.', 'erhalten', 'Preserve fits: modular functions and understandable repair instructions extend use. Order also helps.']
];

// 4 · Form and purpose in the Nazi state: the Volksempfänger as a source
export const quelle = {
  intro: 'The Volksempfänger (“people’s receiver”) VE 301 was presented in August 1933. Examine the device like a historical source. Answer the four questions and then read the assessment.',
  facts: ['Case made of Bakelite, design by Walter Maria Kersting', 'Model number 301 after 30 January 1933', 'Price 76 Reichsmarks (mains unit)', 'Simple reception technology, good mainly for nearby German stations', 'Manufactured by many companies according to uniform specifications'],
  questions: [
    ['Design: how can the case be described?', ['Matter-of-fact and plain, shaped by material and series production.', 'Richly decorated with carvings.', 'Futuristic with streamlining.'], 0, 'The case is matter-of-fact. Modern formal language and dictatorship are not mutually exclusive: design alone says nothing about the political intention.'],
    ['Price: what does the fixed price achieve?', ['The device remains a luxury item.', 'Many households can afford a radio, the reach of broadcasting grows.', 'The price plays no role in its spread.'], 1, 'A low price was politically intended. With source information on wages and purchasing power, always check where the comparative figures come from.'],
    ['Technology and reach: what is the consequence of the simple reception technology?', ['Foreign stations are particularly easy to hear.', 'Mainly nearby German stations can be received well.', 'The device only receives music.'], 1, 'The technology favours the state-controlled stations. From 1939, listening to foreign stations is also a criminal offence.'],
    ['Political purpose: which statement is correct?', ['The device was a neutral consumer product without a political function.', 'The device served to bring propaganda into as many households as possible.', 'The device was only delivered to authorities.'], 1, 'Design, price and technology work together for a political purpose. The model number 301 makes this reference visible.']
  ],
  reflexion: 'Which questions would you ask of a digital product today that spreads information to very many people?'
};

// 5 · Who said it? [statement, person key, type, source]
export const zitatPersonen = [
  ['morris', 'William Morris'], ['dresser', 'Christopher Dresser'], ['loos', 'Adolf Loos'], ['rodtschenko', 'Alexander Rodchenko'],
  ['gropius', 'Walter Gropius'], ['loewy', 'Raymond Loewy'], ['rams', 'Dieter Rams'], ['sottsass', 'Ettore Sottsass']
];
export const zitate = [
  ['“Have nothing in your houses that you do not know to be useful, or believe to be beautiful.”', 'morris', 'verbatim', 'Lecture “The Beauty of Life”, Birmingham 1880, printed in “Hopes and Fears for Art” (1882).'],
  ['Ornament should be derived from nature, but ordered strictly according to material, manufacture and purpose. A vessel must above all serve its use.', 'dresser', 'paraphrased', 'After “Principles of Decorative Design” (1873).'],
  ['“evolution der kultur ist gleichbedeutend mit dem entfernen des ornamentes aus dem gebrauchsgegenstande.” (The evolution of culture is synonymous with the removal of ornament from objects of everyday use.)', 'loos', 'verbatim, in Loos’ lower case; English version own translation', 'Lecture “Ornament and Crime” (1910), printed in “Trotzdem” (1931). Text on Wikisource: https://de.wikisource.org/wiki/Ornament_und_Verbrechen'],
  ['Art should no longer paint pictures for museums, but construct for production and agitation: posters, advertising, books, clothing.', 'rodtschenko', 'paraphrased', 'After the attitude of the Constructivists around 1921–1923, summarised.'],
  ['“Architects, sculptors, painters, we must all return to the crafts!”', 'gropius', 'verbatim (in translation)', 'Manifesto and programme of the State Bauhaus in Weimar, April 1919.'],
  ['A product should be as advanced as possible, but still familiar enough for customers to accept it.', 'loewy', 'paraphrased (MAYA principle)', 'After Loewy’s principle “Most Advanced Yet Acceptable”, described in his autobiography (1951).'],
  ['“Less, but better.”', 'rams', 'verbatim, title of his book', 'Dieter Rams: Less but Better (1995).'],
  ['Design should not only function, but bring sensuality, irony and signs into everyday life.', 'sottsass', 'paraphrased', 'After Sottsass’ attitude at Olivetti and in the Memphis group, summarised.']
];

// 6 · Rams’ principles applied to the interface (after Dieter Rams, wording after Vitsœ)
export const thesen = [
  ['Good design is innovative.', 'Does the app use new technical possibilities sensibly instead of just repeating the familiar?'],
  ['Good design makes a product useful.', 'Can the most important tasks be completed quickly and reliably?'],
  ['Good design is aesthetic.', 'Does the interface look coherent, calm and carefully designed?'],
  ['Good design makes a product understandable.', 'Is the app self-explanatory, without instructions?'],
  ['Good design is unobtrusive.', 'Does the design step back behind the content and tasks?'],
  ['Good design is honest.', 'Does the app promise no more than it delivers? Are there no dark patterns?'],
  ['Good design is long-lasting.', 'Will the design still work in a few years, or does it follow a short-lived trend?'],
  ['Good design is thorough down to the last detail.', 'Are spacing, states, texts and error messages designed consistently?'],
  ['Good design is environmentally friendly.', 'Is the app economical with data, energy and attention?'],
  ['Good design is as little design as possible.', 'Has everything superfluous been left out?']
];
export const thesenStufen = [['ja', 'applies'], ['teils', 'partly'], ['nein', 'does not apply']];

// Addition to exercise 6: inclusion (not part of Rams’ principles)
export const inklusion = [
  ['Operable with the keyboard', 'Can all functions be reached without mouse or touch, in a sensible order?'],
  ['Visible focus', 'Is it always recognisable which element is currently selected?'],
  ['Understandable labels', 'Do buttons, fields and symbols have unambiguous names, also for screen readers?'],
  ['Information not only via colour', 'Are states such as errors or selection also conveyed through text, shape or symbol?']
];
