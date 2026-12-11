import { GestaltPrinciple, IsoPrinciple, LiteratureItem, OnlineResource, NielsenHeuristic, GlossaryTerm, GuideSection, UxLaw } from './types';

export const UX_LAWS_DATA: UxLaw[] = [
  {
    id: "hicks-law",
    name: "Hick's Law",
    description: "The Hick–Hyman law (Hick 1952, Hyman 1953) describes, under certain experimental conditions, the relationship between decision time and the information content of the choices. With equally likely alternatives, the time increases logarithmically with their number.",
    takeaway: "When quick decisions are required (e.g. navigation, checkout), fewer or well-grouped alternatives help. For familiar menus in which people search for a specific item, the law applies only to a limited extent.",
    category: "Psychology"
  },
  {
    id: "fitts-law",
    name: "Fitts's Law",
    description: "A well-supported empirical, quantitative model of motor target acquisition (Fitts 1954): the time to reach a target depends logarithmically on the ratio of distance to target width, here in the Shannon form T = a + b · log₂(D/W + 1). The constants a and b are determined experimentally for a device and task.",
    takeaway: "Rule of thumb derived from it: make important buttons large and close to the starting point. Small targets far away are hard to hit.",
    category: "Psychology"
  },
  {
    id: "jakobs-law",
    name: "Jakob's Law",
    description: "Rule of thumb by Jakob Nielsen: users spend most of their time on other websites and bring expectations from there. Prior experience with familiar products can reduce the learning effort.",
    takeaway: "Use established conventions where they fit the task (e.g. shopping cart at the top right). Deviations need a recognisable benefit.",
    category: "Principle"
  },
  {
    id: "millers-law",
    name: "Miller's Law",
    description: "According to George Miller (1956), people can hold about 7 (plus/minus 2) items in working memory. More recent research (Cowan, 2001) assumes around four items.",
    takeaway: "Organise content into small chunks to minimise cognitive load.",
    category: "Psychology"
  },
  {
    id: "parkinsons-law",
    name: "Parkinson's Law",
    description: "Originally a satirical rule of thumb about bureaucracy (C. Northcote Parkinson, 1955): work expands so as to fill the time available for its completion. Not an experimentally established HCI law.",
    takeaway: "As food for thought: clear time frames and lean processes can tighten tasks. Autofill and good defaults save time, but they do not follow from this law; they are design tools in their own right.",
    category: "Principle"
  },
  {
    id: "peak-end-rule",
    name: "Peak-End Rule",
    description: "According to Kahneman et al. (1993), particularly intense moments and the end can carry disproportionate weight in retrospective evaluations of certain experiences, while duration is often neglected. This is not a universal rule.",
    takeaway: "Pay particular attention to the most intense moments (positive/negative) and the end of a user journey (e.g. success message).",
    category: "Psychology"
  },
  {
    id: "serial-position-effect",
    name: "Serial Position Effect",
    description: "Users best remember the first and last items in a series.",
    takeaway: "Place the most important information at the beginning and end of lists or menus.",
    category: "Psychology"
  },
  {
    id: "teslers-law",
    name: "Tesler's Law",
    description: "The law of conservation of complexity states that every system has a certain amount of complexity that cannot be reduced.",
    takeaway: "Either the development team handles the complexity or the person using the product does. Take the burden off the users.",
    category: "Principle"
  },
  {
    id: "von-restorff-effect",
    name: "Von Restorff Effect",
    description: "When several similar objects are present, the one that differs is most likely to be remembered (isolation effect).",
    takeaway: "Make important calls to action (CTAs) visually distinct from other elements.",
    category: "Psychology"
  },
  {
    id: "zeigarnik-effect",
    name: "Zeigarnik Effect",
    description: "According to Bluma Zeigarnik (1927), interrupted tasks are, under certain conditions, remembered better than completed ones; replications are mixed. This is distinct from the tendency to resume interrupted tasks (Ovsiankina effect).",
    takeaway: "Progress indicators can make open steps visible and invite people to resume. A higher completion rate is not guaranteed and should be tested.",
    category: "Psychology"
  },
  {
    id: "doherty-threshold",
    name: "Doherty Threshold",
    description: "System responses under 400 ms hold attention. Modern standards (e.g. Core Web Vitals) often aim for under 200 ms to count as “instant”.",
    takeaway: "Ideally give feedback immediately. Use skeleton screens or optimistic UI to shorten perceived waiting times.",
    category: "Heuristic"
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: 'A/B Testing', definition: 'Method for comparing two versions of a web page or app to determine which performs better.', category: 'Testing' },
  { term: 'Accessibility', definition: 'The design of products, devices, services or environments for people with disabilities.', category: 'Basics' },
  { term: 'Affordance', definition: 'The quality of an object that signals to users how it can be used (e.g. a button looks pressable).', category: 'Psychology' },
  { term: 'Agile', definition: 'An iterative approach to project management and software development that helps teams deliver value to their customers faster.', category: 'Process' },
  { term: 'Breadcrumbs', definition: 'Secondary navigation that shows the user’s path from the home page to the current location.', category: 'UI elements' },
  { term: 'Card Sorting', definition: 'Method in which participants organise topics into categories in order to develop an intuitive information architecture.', category: 'Testing' },
  { term: 'Cognitive Load', definition: 'The mental effort required to complete a task or process information.', category: 'Psychology' },
  { term: 'Conversion Rate', definition: 'The percentage of users who perform a desired action (e.g. purchase, sign-up).', category: 'Metrics' },
  { term: 'Dark Pattern', definition: 'User interfaces designed to trick users into actions they did not actually intend.', category: 'Psychology' },
  { term: 'Design System', definition: 'A collection of reusable components, guidelines and standards for designing and developing products.', category: 'Basics' },
  { term: 'Design Thinking', definition: 'An iterative process in which we try to understand users, challenge assumptions and redefine problems.', category: 'Process' },
  { term: 'Eye Tracking', definition: 'Technology for measuring eye movements to see where users look and how long they fixate.', category: 'Testing' },
  { term: 'Fitts\' Law', definition: 'A model of human movement that predicts that the time required to reach a target is a function of the distance to the target and the size of the target.', category: 'Psychology' },
  { term: 'Flat Design', definition: 'A minimalist design style that does without three-dimensional effects such as shadows and textures.', category: 'UI elements' },
  { term: 'Gestalt laws', definition: 'Rules of human perception that describe how people organise visual elements into groups or patterns.', category: 'Psychology' },
  { term: 'Heatmap', definition: 'Graphical representation of data in which values are represented by colours (often used for click or scroll behaviour).', category: 'Testing' },
  { term: 'Heuristic', definition: 'A rule of thumb or best practice that helps to solve problems quickly (if not always perfectly).', category: 'Basics' },
  { term: 'Hick\'s Law', definition: 'Hick–Hyman law: describes, under certain experimental conditions, the relationship between decision time and the information content of the alternatives; with equally likely alternatives, the time increases logarithmically with their number.', category: 'Psychology' },
  { term: 'Information Architecture (IA)', definition: 'The structural design of information environments; the art and science of organising and labelling.', category: 'Basics' },
  { term: 'Iterative', definition: 'A process in which solutions are improved step by step through repeated cycles of design, prototyping and testing.', category: 'Process' },
  { term: 'KPI (Key Performance Indicator)', definition: 'A measurable value that shows how effectively a company is achieving its key business objectives.', category: 'Metrics' },
  { term: 'Mental Model', definition: 'The idea users have of how a system works, based on their previous experience.', category: 'Psychology' },
  { term: 'Microinteraction', definition: 'Small, functional animations that give feedback, visualise tasks or strengthen the feeling of direct manipulation.', category: 'UI elements' },
  { term: 'Mockup', definition: 'A static design that shows what the finished product will look like (high fidelity) but is not yet interactive.', category: 'Process' },
  { term: 'MVP (Minimum Viable Product)', definition: 'A version of a new product that allows a team to collect the maximum amount of validated learning about customers with the least effort.', category: 'Process' },
  { term: 'NPS (Net Promoter Score)', definition: 'A metric for measuring customer loyalty based on the question: “How likely is it that you would recommend us?”.', category: 'Metrics' },
  { term: 'Persona', definition: 'A fictional character representing a particular type of user within the target group.', category: 'Process' },
  { term: 'Prototype', definition: 'A preliminary model of a product with which concepts can be tested.', category: 'Process' },
  { term: 'Responsive Design', definition: 'An approach in which the layout of a website automatically adapts to the screen size of the device.', category: 'Basics' },
  { term: 'Scrum', definition: 'An agile framework for managing complex projects, often used in software development.', category: 'Process' },
  { term: 'Skeuomorphism', definition: 'A design style in which digital objects imitate their real-world counterparts (e.g. a notes app with a leather texture).', category: 'UI elements' },
  { term: 'User Journey Map', definition: 'A visualisation of the process a person goes through to achieve a goal.', category: 'Process' },
  { term: 'Usability', definition: 'The extent to which a product can be used by specified users in a specified context of use to achieve specified goals with effectiveness, efficiency and satisfaction.', category: 'Basics' },
  { term: 'User Centered Design (UCD)', definition: 'A design process in which the needs, wishes and limitations of the end users are at the centre of every phase.', category: 'Basics' },
  { term: 'Wireframe', definition: 'A schematic blueprint of a page or app that shows structure and content without graphic details (low fidelity).', category: 'Process' },
  { term: 'White Space', definition: 'The empty space between design elements (also “negative space”), which is important for legibility and structure.', category: 'UI elements' },
  { term: 'Design System', definition: 'Shared language of design and development made up of principles, design tokens, components, patterns and documentation, maintained and versioned like a product.', category: 'UI elements' },
  { term: 'Design Token', definition: 'Named design value such as colour, spacing or font size, e.g. color.action.primary. Usually in three levels: primitive, semantic, component-specific.', category: 'UI elements' },
  { term: 'Atomic Design', definition: 'Method by Brad Frost (2016) for building interfaces from atoms, molecules, organisms, templates and pages.', category: 'UI elements' }
];

export const LEARNING_GUIDE_2026: GuideSection[] = [
  {
    id: "foundations",
    title: "Phase 1: Build a foundation",
    description: "Design principles & theory are essential. Without them you are just “prompting” blindly.",
    resources: [
      {
        title: "Laws of UX",
        description: "Collection of psychologically grounded design principles (Fitts's Law, Hick's Law, etc.).",
        isFree: true,
        url: "https://lawsofux.com/"
      },
      {
        title: "Nielsen Norman Group Articles",
        description: "The gold standard for UX research. Usability heuristics and fundamentals.",
        isFree: true,
        url: "https://www.nngroup.com/articles/"
      },
      {
        title: "Google Material Design",
        description: "Comprehensive design system. Teaches component thinking and accessibility.",
        isFree: true,
        url: "https://m3.material.io/"
      },
      {
        title: "Apple Human Interface Guidelines",
        description: "Design documentation for iOS/macOS. Important for cross-platform understanding.",
        isFree: true,
        url: "https://developer.apple.com/design/human-interface-guidelines/"
      },
      {
        title: "Google UX Design Certificate (Audit)",
        description: "Over 200 hours of content. Videos and reading material are free in audit mode.",
        isFree: true,
        url: "https://www.coursera.org/professional-certificates/google-ux-design"
      }
    ]
  },
  {
    id: "figma",
    title: "Phase 2: Learn Figma",
    description: "Figma is the industry standard. Fortunately, learning it costs nothing.",
    resources: [
      {
        title: "Figma Official YouTube",
        description: "Official tutorials from the basics to auto layout.",
        isFree: true,
        url: "https://www.youtube.com/@Figma"
      },
      {
        title: "Figma 101 by Shift Nudge",
        description: "Free one-hour course on the absolute basics.",
        isFree: true,
        url: "https://www.youtube.com/watch?v=jwO911qY_eE"
      },
      {
        title: "UXtoast Figma Certificate",
        description: "Free course with certificate (< 90 min).",
        isFree: true,
        url: "https://www.uxtoast.com/"
      }
    ]
  },
  {
    id: "ai-tools",
    title: "Phase 3: AI tools (free tiers)",
    description: "The 2026 toolkit includes AI. These tools offer free access.",
    resources: [
      {
        title: "Figma AI & Make",
        description: "AI integrated into Figma for layouts and content.",
        isFree: true,
        url: "https://www.figma.com/ai/"
      },
      {
        title: "Leonardo.ai",
        description: "Best free alternative to Midjourney for image generation.",
        isFree: true,
        url: "https://leonardo.ai/"
      },
      {
        title: "Microsoft Designer",
        description: "AI graphics tool with DALL-E integration.",
        isFree: true,
        url: "https://designer.microsoft.com/"
      }
    ]
  },
  {
    id: "inspiration",
    title: "Phase 4: Inspiration & Patterns",
    description: "Studying existing patterns speeds up learning.",
    resources: [
      {
        title: "Mobbin (Free Tier)",
        description: "Real app screenshots (iOS/Android). Ideal for pattern research.",
        isFree: true,
        url: "https://mobbin.com/"
      },
      {
        title: "Collect UI",
        description: "Curated gallery by UI type (login, checkout, etc.).",
        isFree: true,
        url: "https://collectui.com/"
      },
      {
        title: "Page Flows",
        description: "Videos of user flows of real products.",
        isFree: true,
        url: "https://pageflows.com/"
      }
    ]
  },
  {
    id: "accessibility",
    title: "Phase 5: Accessibility",
    description: "AI often overlooks accessibility. Human review is critical.",
    resources: [
      {
        title: "WebAIM",
        description: "Articles, training and the essential contrast checker.",
        isFree: true,
        url: "https://webaim.org/"
      },
      {
        title: "W3C WAI",
        description: "Official WCAG guidelines.",
        isFree: true,
        url: "https://www.w3.org/WAI/"
      },
      {
        title: "A11y Project",
        description: "Checklists and myth-busting.",
        isFree: true,
        url: "https://www.a11yproject.com/"
      }
    ]
  }
];

export const GESTALT_PRINCIPLES: GestaltPrinciple[] = [
  {
    id: 'proximity',
    name: 'Law of Proximity',
    detailedDescription: 'Elements that are close together are perceived as belonging together. Proximity often beats other features such as colour or shape. It is the most powerful tool for layouts.',
    visualType: 'proximity',
    examples: [
      { context: 'Forms', title: 'Label–field relationship', description: 'Labels must be closer to their field than to the field above.' },
      { context: 'Cards', title: 'Content groups', description: 'Image, title and text form a unit (card) through proximity.' },
      { context: 'Dashboard', title: 'Function groups', description: 'Related buttons or controls are grouped spatially.' }
    ]
  },
  {
    id: 'similarity',
    name: 'Law of Similarity',
    detailedDescription: 'Elements with the same visual features (colour, shape, size, orientation) are perceived as a group or as belonging together.',
    visualType: 'similarity',
    examples: [
      { context: 'Navigation', title: 'Links & menus', description: 'All clickable links have the same colour/underline.' },
      { context: 'Filter', title: 'Categories', description: 'Tags or filter chips use identical styles for the same hierarchy level.' },
      { context: 'Smart Home', title: 'Status indicators', description: 'Active devices share the same visual state (e.g. highlight).' }
    ]
  },
  {
    id: 'closure',
    name: 'Law of Closure',
    detailedDescription: 'We tend to perceive shapes as closed even if they contain gaps. Our brain “fills in” the missing information.',
    visualType: 'closure',
    examples: [
      { context: 'Icons', title: 'Simplification', description: 'The hamburger menu (3 lines) is recognised as a “list” or a whole object.' },
      { context: 'Feedback', title: 'Loader', description: 'A circle of dots or segments is seen as a rotating ring.' },
      { context: 'Content', title: 'Teaser / “below the fold”', description: 'Cut-off content signals: “there is more here”.' }
    ]
  },
  {
    id: 'continuity',
    name: 'Law of Continuity',
    detailedDescription: 'The eye follows lines, paths or curves. Elements arranged on a line are perceived as belonging together.',
    visualType: 'continuity',
    examples: [
      { context: 'Slider', title: 'Carousel / Slider', description: 'The horizontal arrangement suggests a continuation beyond the screen.' },
      { context: 'Navigation', title: 'Breadcrumbs', description: 'The path shows a linear hierarchy from left to right.' },
      { context: 'Data Viz', title: 'Graphs', description: 'We automatically connect individual data points into a trend line.' }
    ]
  },
  {
    id: 'figure-ground',
    name: 'Figure–Ground Relationship',
    detailedDescription: 'We automatically distinguish between an object (figure) in the foreground and the background. This is essential for focus and hierarchy.',
    visualType: 'figure-ground',
    examples: [
      { context: 'Overlays', title: 'Modals / dialogs', description: 'A darkened background (backdrop) emphasises the modal as the figure.' },
      { context: 'Buttons', title: 'Floating Action Button', description: 'Shadows lift the button off the background (elevation).' },
      { context: 'Maps', title: 'Pins & markers', description: 'Pins are perceived as figures on the “background” of the map.' }
    ]
  },
  {
    id: 'experience',
    name: 'Law of Past Experience',
    detailedDescription: 'We draw on learned knowledge to interpret new things. Cultural conventions and familiar patterns steer perception.',
    visualType: 'experience',
    examples: [
      { context: 'UI Pattern', title: 'Save icon', description: 'The floppy disk is outdated but is understood as “save” through learning.' },
      { context: 'Status', title: 'Traffic light colours', description: 'Red = error/stop, green = success/go is deeply rooted knowledge.' },
      { context: 'Mobile', title: 'Hamburger Icon', description: 'Three lines have no inherent meaning but have been learned as “menu”.' }
    ]
  },
  {
    id: 'pragnanz',
    name: 'Law of Prägnanz',
    detailedDescription: 'Also “law of good form”. We interpret complex or ambiguous images in the simplest possible form.',
    visualType: 'pragnanz',
    examples: [
      { context: 'Logo Design', title: 'Olympic rings', description: 'We see 5 rings, not hundreds of complex intersecting shapes.' },
      { context: 'Wireframing', title: 'Low-Fidelity', description: 'Boxes with an “X” are immediately recognised as placeholders for images.' },
      { context: 'Avatars', title: 'User icons', description: 'A circle and a semicircle are enough to recognise a “person”.' }
    ]
  }
];

export const ISO_PRINCIPLES: IsoPrinciple[] = [
  {
    id: 1,
    title: "Suitability for the user’s tasks",
    englishTitle: "Aufgabenangemessenheit",
    description: "An interactive system is suitable for the user’s tasks if it supports users in completing their tasks effectively and efficiently without burdening them with unnecessary interaction steps.",
    example: "An online form that automatically fills in the town from the postcode."
  },
  {
    id: 2,
    title: "Self-descriptiveness",
    englishTitle: "Selbstbeschreibungsfähigkeit",
    description: "An interactive system is self-descriptive if users always know where they are, which actions are possible and how they are carried out, either directly visible or explained when needed.",
    example: "Tooltips that explain what a complex settings icon stands for."
  },
  {
    id: 3,
    title: "Conformity with user expectations",
    englishTitle: "Erwartungskonformität",
    description: "An interactive system conforms with user expectations if it meets the needs of users that are predictable from the context of use as well as generally accepted conventions.",
    example: "A link is underlined or highlighted in colour; the shopping cart is at the top right."
  },
  {
    id: 4,
    title: "Learnability",
    englishTitle: "Erlernbarkeit",
    description: "An interactive system is learnable if it supports users in discovering its functions and learning how to use them.",
    example: "A short, skippable introductory tour on first use."
  },
  {
    id: 5,
    title: "Controllability",
    englishTitle: "Steuerbarkeit",
    description: "An interactive system is controllable if users can determine the sequence, direction and pace of the interaction themselves and adapt the presentation to their needs.",
    example: "A “Back” button in the ordering process; a toggle for dark mode."
  },
  {
    id: 6,
    title: "Use error robustness",
    englishTitle: "Robustheit gegen Benutzungsfehler",
    description: "An interactive system is robust against use errors if it helps to avoid errors and the intended result can be achieved despite incorrect input with no or minimal correction effort.",
    example: "The “Undo” function or a search that forgives typos."
  },
  {
    id: 7,
    title: "User engagement",
    englishTitle: "Benutzerbindung",
    description: "An interactive system promotes user engagement if it presents functions and information in such an inviting and motivating way that users like to use it continuously.",
    example: "A progress indicator and a friendly confirmation after completing a profile."
  }
];

export const NIELSEN_HEURISTICS: NielsenHeuristic[] = [
  {
    id: 1,
    title: "Visibility of system status",
    description: "The system should always keep users informed about what is going on, through appropriate feedback within a reasonable time.",
    example: "A progress bar during a file upload."
  },
  {
    id: 2,
    title: "Match between system and the real world",
    description: "The system should speak the users’ language, with words, phrases and concepts familiar to them.",
    example: "A trash can icon for deleted files."
  },
  {
    id: 3,
    title: "User control and freedom",
    description: "Users often perform actions by mistake and need a clearly marked “emergency exit” to leave the unwanted state.",
    example: "The undo and redo function."
  },
  {
    id: 4,
    title: "Consistency and standards",
    description: "Users should not have to wonder whether different words, situations or actions mean the same thing. Platform conventions should be followed.",
    example: "The logo always leads to the home page; blue underlined text is a link."
  },
  {
    id: 5,
    title: "Error prevention",
    description: "Even better than a good error message is a careful design that prevents a problem from occurring in the first place.",
    example: "A calendar widget for choosing a date prevents formatting errors."
  },
  {
    id: 6,
    title: "Recognition rather than recall",
    description: "Minimise the user’s cognitive load by making objects, actions and options visible.",
    example: "A list of recently visited pages (history)."
  },
  {
    id: 7,
    title: "Flexibility and efficiency of use",
    description: "Accelerators (shortcuts) – often invisible to novices – can speed up the interaction for experts.",
    example: "Keyboard shortcuts such as Ctrl+C / Ctrl+V."
  },
  {
    id: 8,
    title: "Aesthetic and minimalist design",
    description: "Dialogues should not contain information that is irrelevant or rarely needed.",
    example: "The Google home page (just a search field, no unnecessary distraction)."
  },
  {
    id: 9,
    title: "Help users recognise, diagnose and recover from errors",
    description: "Error messages should be expressed in plain language (no codes), precisely indicate the problem and constructively suggest a solution.",
    example: "“The email address is missing the @ sign.” instead of “Error: invalid input (code 422)”."
  },
  {
    id: 10,
    title: "Help and documentation",
    description: "Even though it is better if the system can be used without documentation, it may be necessary to provide help and documentation.",
    example: "A searchable FAQ page or a context-sensitive help button."
  }
];

export const LITERATURE_ITEMS: LiteratureItem[] = [
  {
    id: "don-norman",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    year: "1988/2013",
    isbn: "978-0465050659",
    description: "The bible of user-centred design. Norman explains affordances, signifiers and mappings using doors, teapots and light switches.",
    category: "Must Read",
    color: "text-orange-100 bg-orange-600"
  },
  {
    id: "steve-krug",
    title: "Don't Make Me Think",
    author: "Steve Krug",
    year: "2000",
    isbn: "978-0321965516",
    description: "The classic on web usability. Quick to read, pragmatic and full of humour. The first law: if users have to think, the design has failed.",
    category: "Web Usability",
    color: "text-blue-100 bg-blue-700"
  },
  {
    id: "nielsen",
    title: "Usability Engineering",
    author: "Jakob Nielsen",
    year: "1993",
    isbn: "978-0125184069",
    description: "The standard work on usability methods. Although older, the concepts (heuristics, discount usability engineering) are still valid today.",
    category: "Engineering",
    color: "text-emerald-100 bg-emerald-700"
  },
  {
    id: "kahneman",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    year: "2011",
    isbn: "978-0374275631",
    description: "Nobel laureate Kahneman explains System 1 (fast, intuitive) and System 2 (slow, logical). Essential for understanding cognitive biases.",
    category: "Psychology",
    color: "text-stone-100 bg-stone-700"
  },
  {
    id: "sprint",
    title: "Sprint",
    author: "Jake Knapp",
    year: "2016",
    isbn: "978-1501121746",
    description: "How to solve problems and test new ideas in just five days. The design sprint process from Google Ventures.",
    category: "Process",
    color: "text-yellow-100 bg-yellow-700"
  },
  {
    id: "lean-ux",
    title: "Lean UX",
    author: "Jeff Gothelf",
    year: "2013",
    isbn: "978-1449311650",
    description: "Applying lean principles to UX design. Less documentation, more collaboration and faster feedback.",
    category: "Agile",
    color: "text-red-100 bg-red-700"
  },
  {
    id: "weinschenk",
    title: "100 Things Every Designer Needs to Know About People",
    author: "Susan Weinschenk",
    year: "2011",
    isbn: "978-0321767534",
    description: "Compact facts about human perception and psychology. Explains on a scientific basis why people react the way they do.",
    category: "Psychology",
    color: "text-purple-100 bg-purple-700"
  },
  {
    id: "shneiderman",
    title: "Human-Centered AI",
    author: "Ben Shneiderman",
    year: "2022",
    isbn: "978-0192845290",
    description: "How to design AI systems that support people instead of replacing them. An optimistic look at the future of human-centred AI.",
    category: "AI & UX",
    color: "text-cyan-100 bg-cyan-700"
  }
];

export const ONLINE_RESOURCES: OnlineResource[] = [
  {
    id: "nng",
    platform: "Nielsen Norman Group",
    title: "UX Articles & Videos",
    description: "Probably the most renowned source for UX research. Thousands of free articles based on empirical studies.",
    level: "All levels",
    cost: "Free",
    icon: "🔬"
  },
  {
    id: "lawsofux",
    platform: "Laws of UX",
    title: "Psychology for designers",
    description: "Beautifully designed overview of the most important psychological principles (Hick's Law, Fitts's Law, etc.).",
    level: "Beginner",
    cost: "Free",
    icon: "⚖️"
  },
  {
    id: "google-ux",
    platform: "Coursera / Google",
    title: "Google UX Design Certificate",
    description: "Comprehensive introductory course for absolute beginners. Covers the entire design thinking process.",
    level: "Beginner",
    cost: "Subscription",
    icon: "🎓"
  },
  {
    id: "idf",
    platform: "Interaction Design Foundation",
    title: "UX courses",
    description: "Wide range of specialised courses (psychology, gamification, mobile UX) at a fair annual price.",
    level: "Intermediate",
    cost: "Subscription",
    icon: "🏛️"
  },
  {
    id: "pair",
    platform: "Google PAIR",
    title: "People + AI Research",
    description: "Google’s guidelines for AI design. Contains the famous “PAIR Guidebook” with best practices for AI user interfaces.",
    level: "Advanced",
    cost: "Free",
    icon: "🤖"
  },
  {
    id: "growth-design",
    platform: "Growth.design",
    title: "Psychology Case Studies",
    description: "Interactive comic-strip case studies that analyse well-known apps for psychological principles. Extremely entertaining.",
    level: "All Levels",
    cost: "Free",
    icon: "🍬"
  }
];