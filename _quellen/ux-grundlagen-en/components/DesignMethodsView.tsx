import React, { useState } from 'react';
import { Users, Map, PenTool, Smartphone, MonitorPlay, ChevronDown, ChevronUp, CheckCircle, XCircle, X, Maximize2, BookOpen } from 'lucide-react';
import { KiBadge, isKiImage } from './KiBadge';
import {
  PersonaCard, JourneyMap, EmpathyMap, BehaviorVariables, PersonaSet, PersonaExercise,
  OpportunityMatrix, JourneySortExercise, WireframeFidelity,
} from './DesignMethodsVisuals';

type VisualKey = 'persona' | 'journey' | 'empathy' | 'variables' | 'personaSet' | 'personaExercise' | 'matrix' | 'journeyExercise' | 'wireframe';
const VISUALS: Record<VisualKey, React.ComponentType> = {
  persona: PersonaCard,
  journey: JourneyMap,
  empathy: EmpathyMap,
  variables: BehaviorVariables,
  personaSet: PersonaSet,
  personaExercise: PersonaExercise,
  matrix: OpportunityMatrix,
  journeyExercise: JourneySortExercise,
  wireframe: WireframeFidelity,
};

interface Method {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  imageUrl: string;
  key_benefits: string[];
  basics: {
    title: string;
    content: string[];
    more?: { label: string; text: string; href: string };
  };
  example: {
    title: string;
    scenario: string;
    details: string[];
  };
  visualExampleUrl?: string;
  dos?: string[];
  donts?: string[];
  visual?: VisualKey;
  visualTitle?: string;
  sections?: Section[];
  sources?: string[];
}

interface Section {
  title: string;
  intro?: string;
  items: { term?: string; text: string }[];
  steps?: boolean;
  visual?: VisualKey;
  wide?: boolean;
}

export const DesignMethodsView = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const methods: Method[] = [
    {
      id: 1,
      title: 'User Personas',
      description: 'Personas are fictional characters that represent the different user groups that might use your website or product. They are based on real data and help to understand the needs, experiences, behaviours and goals of the users.',
      icon: Users,
      imageUrl: '../../ux-grundlagen/img/method-personas.webp',
      key_benefits: ['Encourages empathy', 'Focuses design decisions', 'Makes communication in the team easier'],
      basics: {
        title: 'Basics of creating personas',
        content: [
          'Personas are more than just demographic data. They give abstract target groups a face and a story. A good persona is always based on user research (interviews, surveys, observations) and not on mere assumptions.',
          'Typically, a persona profile contains a name, a photo, demographic details (age, profession), but above all psychographic information: what are their goals? What frustrates them (pain points)? What technical knowledge do they have?',
          'The method was made popular by Alan Cooper at the end of the 1990s. His basic idea: those who design for “everyone” design for no one. A concrete person with clear goals forces the team to make decisions and set priorities.'
        ]
      },
      visual: 'persona',
      visualTitle: 'Example of a persona profile',
      sections: [
        {
          title: 'What a persona is – and what it is not',
          items: [
            { term: 'Not a target group', text: 'A target group describes characteristics (“women, 25–40, urban”). A persona describes goals, behaviour and context. Two people of the same age can act completely differently.' },
            { term: 'Not a real person', text: 'A persona condenses patterns from many interviews. Those who depict a single real person design for their peculiarities instead of for the group.' },
            { term: 'Not a cliché', text: 'Stereotypes (“the technophobe granny”) are assumptions, not insights. They obscure the view of actual behaviour.' },
          ],
        },
        {
          title: 'Types of personas',
          items: [
            { term: 'Data-based persona', text: 'Emerges from qualitative research (interviews, observation) and is backed up with quantitative data (surveys, analytics). The standard for projects in which decisions build on it.' },
            { term: 'Proto-persona', text: 'Created quickly in a workshop from the team’s knowledge. Good as a starting point, but a hypothesis: it must be checked with real users.' },
            { term: 'Primary persona', text: 'The most important persona. The product is optimised for her. If her needs are met, the others are usually served too.' },
            { term: 'Secondary persona', text: 'Is largely satisfied with the design for the primary persona but has some additional requirements.' },
            { term: 'Anti-persona', text: 'Deliberately describes who the product is not made for. This protects against features that nobody from the core target group needs.' },
          ],
        },
        {
          title: 'Example: a persona set for the mobility app',
          intro: 'A single persona is rarely enough. A typical set consists of one primary, one or two secondary and sometimes an anti-persona. The roles determine whose needs take priority in case of doubt.',
          items: [],
          visual: 'personaSet',
        },
        {
          title: 'Building blocks of a persona profile',
          items: [
            { term: 'Name, image, short title', text: 'Make the persona memorable (“Anna, the efficient commuter”). The image should be realistic but not judgemental.' },
            { term: 'Quotation', text: 'A typical sentence from the interviews sums up the attitude in one sentence.' },
            { term: 'Goals', text: 'What does the person want to achieve, in the product and beyond? Goals are more important than feature requests.' },
            { term: 'Frustrations (pain points)', text: 'What prevents them from reaching their goals today? This is where the biggest opportunities for design lie.' },
            { term: 'Behaviour and context of use', text: 'When, where, how often and with which device? Calmly at the desk or one-handed on the go?' },
            { term: 'Skills and attitude', text: 'Experience with technology and with the subject area, motivation, trust. Often shown as scales.' },
            { term: 'Scenario', text: 'A short story in which the persona solves a concrete task with the product. Requirements and test tasks emerge from it.' },
          ],
        },
        {
          title: 'Six steps to a persona',
          steps: true,
          items: [
            { term: 'Clarify the research question', text: 'For which product and which decision do we need the personas?' },
            { term: 'Collect data', text: 'Interviews and observations, typically 5–10 conversations per assumed user group, supplemented by surveys or analytics.' },
            { term: 'Find patterns', text: 'Cluster statements on sticky notes (affinity mapping) and form behavioural variables, e.g. “plans ahead ↔ spontaneous”.' },
            { term: 'Derive personas', text: 'Bundle people with similar patterns into 3–5 personas and define a primary persona.' },
            { term: 'Write them up', text: 'Write the profile, quotation and scenarios. Every statement should be traceable to research data.' },
            { term: 'Use and maintain', text: 'Make them visible in the team, use them in reviews and check them as soon as new data is available.' },
          ],
        },
        {
          title: 'Interview questions for persona research',
          intro: 'Good questions aim at past, concrete behaviour. People are bad at predicting what they would do in the future.',
          items: [
            { term: 'Opening', text: '“Tell me how a typical working day starts for you.”' },
            { term: 'Concrete experience', text: '“When did you last travel by bus or train? Tell me step by step what it was like.”' },
            { term: 'Goals and motives', text: '“What matters most to you? Why?”' },
            { term: 'Problems', text: '“What annoyed you most recently? What did you do then?”' },
            { term: 'Tools and workarounds', text: '“Which apps, notes or tricks do you use to solve this?”' },
            { term: 'Avoid', text: 'Leading questions (“Wouldn’t a push notification be practical?”) and hypothetical questions (“Would you use …?”). They deliver politeness instead of insight.' },
          ],
        },
        {
          title: 'From interview to pattern: behavioural variables',
          intro: 'Following Alan Cooper, the interviewees are placed on scales that describe their behaviour. Those who repeatedly lie close together on several scales form a pattern. Each pattern becomes a persona.',
          items: [],
          visual: 'variables',
        },
        {
          title: 'Intermediate step: the empathy map',
          intro: 'An empathy map arranges observations about a person in four fields: what does she say, think, do and feel? Below are pains and gains. The map makes contradictions visible, for example between what someone says and what they do.',
          items: [],
          visual: 'empathy',
        },
        {
          title: 'Using personas in the project',
          items: [
            { term: 'Design decisions', text: 'Instead of “I think …”, the team asks: “Would Anna manage this in 30 seconds at the stop?”' },
            { term: 'Prioritisation', text: 'Features that do not help the primary persona move to the back.' },
            { term: 'User Stories', text: '“As a commuter, I want to see an alternative immediately when there is a delay so that I arrive on time.”' },
            { term: 'Usability tests', text: 'The personas determine which people are recruited for tests and which tasks they solve.' },
          ],
        },
        {
          title: 'Inclusive personas',
          intro: 'Microsoft’s Inclusive Design Toolkit distinguishes three forms of limitation. Those who consider them in personas and scenarios design for more people.',
          items: [
            { term: 'Permanent', text: 'A person has only one arm, is blind or deaf.' },
            { term: 'Temporary', text: 'A broken arm, an eye infection, an ear infection.' },
            { term: 'Situational', text: 'A child on your arm, glaring sun, a noisy platform. Anna’s coffee cup in her hand is exactly such a situation.' },
            { term: 'For the design', text: 'What is solved for the permanent limitation helps everyone: large controls in the thumb zone benefit Anna as much as people with a tremor.' },
          ],
        },
        {
          title: 'Personas and related methods',
          items: [
            { term: 'Marketing persona', text: 'Describes purchase motives and channels for campaigns. UX personas describe usage behaviour. The two complement each other but do not replace each other.' },
            { term: 'Empathy Map', text: 'Condenses the observations about a person or group. Often the raw material for the persona.' },
            { term: 'Jobs to be Done', text: 'Does not ask “Who is the person?” but “Which job should the product do for them?”, e.g. “Get me to work on time.” Combines well with personas.' },
            { term: 'Scenario and user story', text: 'Turn the persona into concrete situations and requirements for design and development.' },
          ],
        },
        {
          title: 'Quality check: is the persona usable?',
          items: [
            { term: 'Evidence-based', text: 'Can every statement be traced back to interviews or data?' },
            { term: 'Distinguishable', text: 'Do the personas differ in behaviour, not just in age or profession?' },
            { term: 'Decision-relevant', text: 'Does the persona help to choose between two design variants?' },
            { term: 'Respectful', text: 'Does it manage without clichés? Would a real person feel fairly described by it?' },
            { term: 'Up to date', text: 'When was it last compared with new data?' },
            { term: 'Known', text: 'Does everyone in the team know the primary persona by name?' },
          ],
        },
        {
          title: 'Limits of the method',
          items: [
            { term: 'False precision', text: 'A photo and a name make an assumption look like a fact. Proto-personas should therefore be clearly marked as a hypothesis.' },
            { term: 'Becoming outdated', text: 'Behaviour changes, for instance through new fares or technology. Personas need an expiry date or regular maintenance.' },
            { term: 'No substitute for real people', text: 'Personas help with thinking. They do not replace the usability test with real users.' },
          ],
        },
        {
          title: 'Exercise: does this belong in the persona?',
          intro: 'You are revising Anna’s profile. Decide for each statement whether it belongs in it.',
          items: [],
          visual: 'personaExercise',
        },
      ],
      dos: [
        'Base personas on real research data',
        'Few personas (3–5) with a clear primary persona',
        'Put goals, behaviour and context at the centre',
        'Make personas visible in the team and use them regularly',
      ],
      donts: [
        'Invent personas at the desk and never check them',
        'Irrelevant details (favourite colour, pet) with no link to the product',
        'Adopt clichés and stereotypes',
        'Create one persona per marketing customer segment',
      ],
      sources: [
        'Cooper, A. (1999): The Inmates Are Running the Asylum. Sams.',
        'Pruitt, J.; Adlin, T. (2006): The Persona Lifecycle. Morgan Kaufmann.',
        'Cooper, A.; Reimann, R.; Cronin, D.; Noessel, C. (2014): About Face. The Essentials of Interaction Design. 4. Aufl., Wiley.',
        'Microsoft (2016): Inclusive Design Toolkit (inclusive.microsoft.design).',
        'Gray, D.; Brown, S.; Macanufo, J. (2010): Gamestorming. O’Reilly (Empathy Map).',
        'Nielsen Norman Group: Personas Make Users Memorable for Product Team Members (nngroup.com).',
      ],
      example: {
        title: 'Example: “Anna, the efficient commuter”',
        scenario: 'For a new mobility app, we develop the persona Anna.',
        details: [
          'Background: 34 years old, architect, commutes 45 min every day.',
          'Goal: wants to get from A to B as quickly as possible, without waiting.',
          'Frustration: unclear delay notices, complicated ticket purchase.',
          'Design implication: the app must offer “one-click ticketing” and real-time push notifications about delays.'
        ]
      }
    },
    {
      id: 2,
      title: 'User Journey Mapping',
      description: 'A user journey map visualises the story of the users with your product across different channels and points in time. It helps to identify weak points (pain points) and opportunities for optimisation throughout the usage process.',
      icon: Map,
      imageUrl: '../../ux-grundlagen/img/method-journey.webp',
      key_benefits: ['Holistic view', 'Identifying gaps', 'Understanding the user’s context'],
      basics: {
        title: 'Understanding the user’s journey',
        content: [
          'The user journey sees the experience not as a single moment but as a process with several phases. Which phases make sense depends on the scenario. For an online purchase they are, for example, trigger, research, selection, purchase, delivery and use.',
          'Important elements of a map are touchpoints (points of contact with the product), emotions (mood curve) and the users’ thoughts at each step.',
          'A journey map always tells the story of a particular persona in a particular scenario. It does not show how the product works but how it feels for this person. This makes visible where people drop out and why.'
        ]
      },
      visual: 'journey',
      visualTitle: 'Example of a user journey map – switch between current and target state',
      sections: [
        {
          title: 'Building blocks of a journey map',
          items: [
            { term: 'Actor', text: 'Whose journey is shown? Usually a persona. A separate map is created for each persona.' },
            { term: 'Scenario and expectation', text: 'Which task does the person want to solve, and what do they expect?' },
            { term: 'Phases', text: 'The major sections of the journey, e.g. research, selection, purchase, delivery, use. They form the columns.' },
            { term: 'Actions, thoughts, emotions', text: 'What does the person do, think and feel in each phase? Original quotations from interviews make the map credible.' },
            { term: 'Touchpoints and channels', text: 'Where does the person encounter the offering: website, app, email, hotline, branch, parcel?' },
            { term: 'Pain Points', text: 'Hurdles and negative moments. The emotion curve shows them at a glance.' },
            { term: 'Opportunities', text: 'Concrete ideas for improving each low point, with responsibility in the team.' },
          ],
        },
        {
          title: 'Types and distinctions',
          items: [
            { term: 'Current state', text: 'Shows today’s experience based on research. Starting point for finding problems.' },
            { term: 'Future state', text: 'Describes what the journey should look like in future. Serves as a vision and planning basis.' },
            { term: 'Day in the Life', text: 'Looks at a person’s whole day, including beyond the product. Helps to understand the context.' },
            { term: 'Service Blueprint', text: 'Adds the processes “behind the scenes” to the journey: staff, systems, workflows.' },
            { term: 'User Flow', text: 'Not to be confused: a user flow shows the click path through screens. The journey map shows the experience across all channels.' },
          ],
        },
        {
          title: 'Seven steps to a journey map',
          steps: true,
          items: [
            { term: 'Define the goal', text: 'Which question should the map answer, e.g. “Why do so many people abandon the purchase?”' },
            { term: 'Choose persona and scenario', text: 'One persona, one concrete task with a beginning and an end.' },
            { term: 'Collect data', text: 'Interviews, diary studies, support requests, analytics, reviews.' },
            { term: 'Define phases and touchpoints', text: 'Roughly structure the journey and enter all points of contact.' },
            { term: 'Fill in the experience', text: 'Transfer actions, thoughts and emotions per phase from the data.' },
            { term: 'Mark pain points and opportunities', text: 'Analyse the low points of the emotion curve and collect ideas for improvement.' },
            { term: 'Share and implement', text: 'Discuss the map with the team, prioritise opportunities and assign responsibilities.' },
          ],
        },
        {
          title: 'Choose phases to suit the scenario',
          intro: 'There is no fixed phase scheme. The phases describe the journey as the person experiences it, not as the company is organised.',
          items: [
            { term: 'Purchase in an online shop', text: 'Trigger → research → selection → purchase → delivery → use' },
            { term: 'Marketing funnel', text: 'Awareness → consideration → decision → retention. Fits when it is about winning new customers.' },
            { term: 'Starting university', text: 'Interest → application → acceptance → enrolment → first week' },
            { term: 'Visit to the doctor', text: 'Symptoms → find an appointment → journey → waiting room → treatment → aftercare' },
          ],
        },
        {
          title: 'Reading the emotion curve',
          items: [
            { term: 'Low points first', text: 'The lowest points show where people drop out or need help. In the example, this is choosing the size.' },
            { term: 'Peak–end rule', text: 'According to Daniel Kahneman, the most intense moment and the end can shape the retrospective evaluation of an experience disproportionately. A strong ending (easy return) can improve the overall judgement.' },
            { term: 'Moments of truth', text: 'Moments in which it is decided whether someone continues or gives up, such as compulsory registration at checkout.' },
            { term: 'Frequency times severity', text: 'A small annoyance that everyone experiences can be more important than a big one that only a few have.' },
            { term: 'Protect the high points', text: 'What delights today (fast delivery) must not be lost when making changes.' },
          ],
        },
        {
          title: 'From pain point to opportunity: how-might-we questions',
          intro: 'A “How might we …?” question turns a problem into a brief without anticipating the solution. Ideas are then collected.',
          items: [
            { term: 'Pain Point', text: 'Inconsistent sizes, no comparison with the old shoe.' },
            { term: 'How might we …', text: '… make Jonas sure that the shoe fits before he orders it?' },
            { term: 'Possible ideas', text: 'Size finder based on the previous model, foot measurement with the phone camera, size hint from reviews (“runs small”).' },
            { term: 'Too narrow', text: '“How might we build a size finder?” – that is already a solution.' },
            { term: 'Too broad', text: '“How might we improve buying shoes?” – that gives no direction.' },
          ],
        },
        {
          title: 'Where does the content come from?',
          items: [
            { term: 'Actions', text: 'Observation, contextual interviews, analytics (click paths, drop-off points).' },
            { term: 'Thoughts', text: 'Verbatim quotations from interviews and diary studies.' },
            { term: 'Emotions', text: 'Interviews, diaries, reviews, think-aloud protocols from usability tests.' },
            { term: 'Touchpoints', text: 'Interviews and internal overviews of all channels (email, hotline, branch).' },
            { term: 'Pain Points', text: 'Support requests, reasons for returns, negative reviews, abandonment rates.' },
          ],
        },
        {
          title: 'Prioritising opportunities',
          intro: 'Not every opportunity can be implemented immediately. A benefit–effort matrix helps the team to rank the ideas from the map together.',
          items: [],
          visual: 'matrix',
        },
        {
          title: 'Journey mapping as a workshop (approx. 3 hours)',
          steps: true,
          items: [
            { term: 'Prepare', text: 'Prepare research results, define persona and scenario, prepare a wall or digital whiteboard with rows and columns.' },
            { term: 'Warm-up (20 min)', text: 'Introduce the persona, clarify the aim of the workshop, read out original quotations.' },
            { term: 'Build the journey (45 min)', text: 'Record phases and actions together on sticky notes.' },
            { term: 'Add the experience (45 min)', text: 'Enter thoughts, emotions and touchpoints from the data, draw the emotion curve.' },
            { term: 'Find opportunities (45 min)', text: 'Formulate low points as how-might-we questions, collect ideas, vote with dots.' },
            { term: 'Wrap up (25 min)', text: 'Prioritise opportunities, define owners and next steps, photograph and share the map.' },
          ],
        },
        {
          title: 'Quality check: is the map usable?',
          items: [
            { term: 'One perspective', text: 'Does the map show exactly one persona in exactly one scenario?' },
            { term: 'Evidence-based', text: 'Do thoughts and emotions come from research rather than guesswork?' },
            { term: 'Complete', text: 'Are phases before and after using your own product also included?' },
            { term: 'Actionable', text: 'Is there at least one opportunity with a responsible person for every major pain point?' },
          ],
        },
        {
          title: 'Exercise: where does this belong?',
          items: [],
          visual: 'journeyExercise',
        },
      ],
      dos: [
        'One map per persona and scenario',
        'Use emotions and quotations from real research',
        'Consider channels outside your own product',
        'Conclude each map with concrete opportunities and responsibilities',
      ],
      donts: [
        'Draw the map from the company’s perspective instead of the users’',
        'Mix all target groups in a single map',
        'Only map your own screen flow (that is a user flow)',
        'Hang the map up as a poster and never use it again',
      ],
      sources: [
        'Kalbach, J. (2020): Mapping Experiences. 2nd ed., O’Reilly.',
        'Stickdorn, M. et al. (2018): This Is Service Design Doing. O’Reilly.',
        'Kaplan, K. (2016): When and How to Create Customer Journey Maps. Nielsen Norman Group.',
        'Kahneman, D. (2011): Thinking, Fast and Slow. Farrar, Straus and Giroux (peak–end rule).',
        'Knapp, J.; Zeratsky, J.; Kowitz, B. (2016): Sprint. Simon & Schuster (How-Might-We-Notizen).',
      ],
      example: {
        title: 'Example: “Buying shoes online”',
        scenario: 'We map how Jonas, a hobby runner, buys new running shoes online.',
        details: [
          'Research: searches on Google, reads test reports, does not understand the technical terms. (Emotion: unsure)',
          'Selection: finds a model, but the size is unclear. (Emotion: annoyed – low point)',
          'Purchase: has to create an account before paying. (Emotion: unsure)',
          'Delivery: the parcel arrives earlier than expected. (Emotion: delighted)',
          'Insight: advice on size during selection has the biggest leverage, e.g. through a size finder.'
        ]
      }
    },
    {
      id: 3,
      title: 'Wireframing',
      description: 'Wireframes are schematic representations (blueprints) of a user interface. They concentrate on structure, layout and information architecture without being distracted by visual details such as colours or images (“low fidelity”).',
      icon: PenTool,
      imageUrl: '../../ux-grundlagen/img/method-wireframe.webp',
      key_benefits: ['Fast iteration', 'Clear focus on structure', 'Low-cost error correction'],
      basics: {
        title: 'Structure before design',
        content: [
          'Wireframes are the skeleton of the design. They define where content is placed, how much space it takes up and how navigation works. A distinction is made between low fidelity (sketches, rough blocks) and high fidelity (more detailed greyscale layouts).',
          'The aim is to validate the information architecture before time is invested in pixel-perfect design. Changes are still “cheap” at this stage.'
        ]
      },
      sections: [
        {
          title: 'Fidelity levels',
          items: [
            { term: 'Sketch', text: 'Paper and pen, a few minutes per screen. Ideal for comparing many variants (e.g. “Crazy 8s”).' },
            { term: 'Low fidelity', text: 'Grey boxes, placeholders, rough texts. Shows structure and order.' },
            { term: 'Mid fidelity', text: 'Real content and labels, grid, spacing. Basis for coordination with development and the specialist department.' },
            { term: 'High fidelity', text: 'Close to the final layout, but still without colours and images. Transition to visual design.' },
          ],
        },
        {
          title: 'One screen, three stages',
          items: [],
          visual: 'wireframe',
        },
        {
          title: 'Conventions and annotations',
          items: [
            { term: 'Image placeholder', text: 'A rectangle with a diagonal cross stands for images whose content is still open.' },
            { term: 'Text', text: 'Headings as real words, body text as grey lines or – better – as real draft text.' },
            { term: 'Annotations', text: 'Numbered notes in the margin explain behaviour that you cannot see: “List loads more when scrolling”, “Button only active when all fields are filled in”.' },
            { term: 'States', text: 'Empty list, loading state and error message also belong in the wireframe, not just the ideal case.' },
            { term: 'Grid', text: 'A simple column grid ensures that the structure can later be carried over into the visual design.' },
          ],
        },
      ],
      sources: [
        'Garrett, J. J. (2011): The Elements of User Experience. 2nd ed., New Riders.',
        'Brown, D. M. (2010): Communicating Design. 2nd ed., New Riders.',
      ],
      dos: [
        'Stay black and white (greyscale at most)',
        'Use placeholders for images (box with X)',
        'Real content instead of lorem ipsum (if possible)',
        'Focus on layout and hierarchy'
      ],
      donts: [
        'Use colours (distracting)',
        'Add detailed icons or logos',
        'Measure pixel-perfect spacing',
        'Discuss design details too early'
      ],
      example: {
        title: 'Example: “Dashboard for a finance app”',
        scenario: 'Planning the overview page (dashboard) for users.',
        details: [
          'Element 1: large account balance at the top left (priority 1).',
          'Element 2: list of recent transactions below it.',
          'Element 3: “Send money” button prominent as a floating action button.',
          'Feedback in the review: “The balance is too dominant, users want to see their spending first.” The wireframe is adjusted in five minutes.'
        ]
      }
    },
    {
      id: 4,
      title: 'Prototyping',
      description: 'Prototypes are interactive simulations of the end product. They can range from simple click dummies to high-fidelity models that look and feel very similar to the finished product.',
      icon: Smartphone,
      imageUrl: 'https://images.unsplash.com/photo-1650636353551-1275516077b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBwcm90b3R5cGluZyUyMHNjcmVlbiUyMGludGVyYWN0aW9ufGVufDF8fHx8MTc3MDEyMjIwNnww&ixlib=rb-4.1.0&q=80&w=1080',
      key_benefits: ['Testable interactions', 'Realistic feedback', 'Validation before development'],
      basics: {
        title: 'Making interaction tangible',
        content: [
          'A prototype simulates the interaction. It answers the question: “What does it feel like to use the product?”. Tools such as Figma or ProtoPie allow you to link screens, animate transitions and test micro-interactions.',
          'Prototypes are essential for usability tests because users can play through tasks realistically without a line of code being written.'
        ],
        more: { label: 'Explore further · learning module 12', text: 'How to design transitions, timing, easing and micro-interactions deliberately and implement them accessibly is shown in the UX & Animation module.', href: '../ux-animation/' }
      },
      sections: [
        {
          title: 'Types of prototypes',
          items: [
            { term: 'Paper prototype', text: 'Printed or drawn screens; one person plays “computer” and swaps the sheets. Fast and cheap.' },
            { term: 'Click dummy', text: 'Linked screens in Figma or similar. Sufficient for most tests of navigation and flows.' },
            { term: 'High-fidelity prototype', text: 'With final design, animations and micro-interactions. For detailed questions and presentations.' },
            { term: 'Wizard of Oz', text: 'A person in the background simulates a system that does not yet exist, e.g. a chatbot.' },
          ],
        },
        {
          title: 'What should the prototype answer?',
          intro: 'Houde and Hill (1997) distinguish three questions a prototype can clarify. Each prototype should focus on one of them.',
          items: [
            { term: 'Role', text: 'What use does the product have in everyday life? Example: a video or storyboard shows how Anna receives the delay notice in the morning.' },
            { term: 'Look and Feel', text: 'What does it look like, how does operating it feel? Example: a designed click prototype in Figma.' },
            { term: 'Implementation', text: 'Is it technically feasible and fast enough? Example: a code prototype that loads real timetable data.' },
          ],
        },
      ],
      dos: [
        'Build only as much as the test question requires',
        'Use realistic content and data',
        'Click through the prototype yourself beforehand',
      ],
      donts: [
        'Invest weeks in a prototype that has never been tested',
        'Build in dead ends without a “Back” option',
        'Confuse a prototype with the finished product',
      ],
      sources: [
        'Houde, S.; Hill, C. (1997): What Do Prototypes Prototype? In: Helander, M. u. a. (Hrsg.): Handbook of Human-Computer Interaction. 2. Aufl., Elsevier.',
        'Snyder, C. (2003): Paper Prototyping. Morgan Kaufmann.',
      ],
      example: {
        title: 'Example: “Checkout flow”',
        scenario: 'Test of the new payment process.',
        details: [
          'Setup: a high-fidelity prototype in Figma.',
          'Flow: cart → address entry → payment method → confirmation.',
          'Interaction: the participant taps “Buy”, a loading animation appears, then a success message.',
          'Purpose: test whether users understand that they have not yet paid after entering their address.'
        ]
      }
    },
    {
      id: 5,
      title: 'Usability Testing',
      description: 'In usability testing you observe real users trying to complete tasks with your product. This is the most effective method for uncovering usability problems because it is based on actual behaviour rather than assumptions.',
      icon: MonitorPlay,
      imageUrl: '../../ux-grundlagen/img/method-usability.webp',
      key_benefits: ['Objective data', 'Uncovering operating errors', 'Direct user feedback'],
      basics: {
        title: 'Looking over the users’ shoulders',
        content: [
          'A distinction is often made between moderated tests (a facilitator guides through the test) and unmoderated tests (users complete tasks independently and remotely).',
          'The most important rule: “We are testing the product, not the users.” A common method is the think-aloud method, in which users say their thoughts out loud while operating the product.'
        ]
      },
      sections: [
        {
          title: 'Procedure of a usability test',
          steps: true,
          items: [
            { term: 'Set goals', text: 'What do we want to find out? E.g. “Do users find the returns option?”' },
            { term: 'Formulate tasks', text: 'Realistic tasks without hints at the solution: not “Click on Favourites” but “Save the recipe for later”.' },
            { term: 'Recruit participants', text: 'Matching the personas. As a guideline for formative, iterative tests, Jakob Nielsen suggests about 5 people per round and target group; how many problems they find depends on how often a problem occurs.' },
            { term: 'Conduct the test', text: 'Encourage thinking aloud, do not help, observe and take notes.' },
            { term: 'Analyse', text: 'Collect problems, weight them by severity and derive improvements. Then test again.' },
          ],
        },
        {
          title: 'Severity ratings according to Jakob Nielsen',
          items: [
            { term: '0 – not a problem', text: 'No usability weakness.' },
            { term: '1 – cosmetic', text: 'Fix if there is time.' },
            { term: '2 – minor', text: 'Low priority.' },
            { term: '3 – major', text: 'Important, high priority.' },
            { term: '4 – catastrophic', text: 'Must be fixed before release.' },
          ],
        },
        {
          title: 'What is measured?',
          intro: 'The metrics follow the definition of usability in ISO 9241-11.',
          items: [
            { term: 'Effectiveness', text: 'Success rate: how many complete the task fully?' },
            { term: 'Efficiency', text: 'Time per task, number of errors and detours.' },
            { term: 'Satisfaction', text: 'Questionnaire after the test, e.g. the System Usability Scale (SUS) with ten statements. Scores above about 68 are considered above average.' },
          ],
        },
        {
          title: 'Helpful phrases for moderating',
          items: [
            { term: 'At the start', text: '“We are testing the app, not you. You can’t do anything wrong.”' },
            { term: 'Encourage thinking aloud', text: '“What’s going through your mind right now?”' },
            { term: 'Return questions', text: '“What would you expect?” instead of giving away the answer.' },
            { term: 'When stuck', text: '“If you were at home, what would you do now?”' },
          ],
        },
      ],
      dos: [
        'Several small test rounds instead of one big one',
        'Ask neutral, open questions',
        'Record observations and opinions separately',
      ],
      donts: [
        'Lead participants to the solution when they struggle',
        'Only let colleagues test',
        'Count questions like “Do you like it?” as results',
      ],
      sources: [
        'Krug, S. (2010): Rocket Surgery Made Easy. New Riders.',
        'Nielsen, J. (2000): Why You Only Need to Test with 5 Users. Nielsen Norman Group.',
        'Brooke, J. (1996): SUS – A Quick and Dirty Usability Scale. In: Jordan, P. W. et al. (eds.): Usability Evaluation in Industry. Taylor & Francis.',
        'DIN EN ISO 9241-11:2018: Ergonomics of human-system interaction – Usability: definitions and concepts.',
      ],
      example: {
        title: 'Example: “Find and save a recipe”',
        scenario: 'Usability test for a cooking app.',
        details: [
          'Task: “Find a vegetarian lasagne recipe and save it to your favourites.”',
          'Observation: 3 out of 5 users look in vain for the “Save” button at the top right, but it is at the bottom of the image.',
          'Insight: the button is outside the expected field of view (mental model).',
          'Action: adapt the button position to common standards.'
        ]
      }
    }
  ];

  return (
    <div className="space-y-16 animate-fade-in pb-20">
      {/* Header */}
      <div className="max-w-3xl">
        <h2 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-2">
          Methodology
        </h2>
        <h1 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600 mb-6">
          Design Methods
        </h1>
        <p className="text-xl text-stone-600 leading-relaxed">
          An overview of the most important tools and techniques in the user experience design process.
          These methods help to make user-centred decisions and minimise risks.
        </p>
      </div>

      {/* Methods List */}
      <div className="space-y-24">
        {methods.map((method, index) => {
          const isEven = index % 2 === 0;
          const isExpanded = expandedId === method.id;

          return (
            <div key={method.id} className="scroll-mt-24" id={`method-${method.id}`}>
              <div className={`flex flex-col md:flex-row gap-12 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}>

                {/* Image Section */}
                <div className="w-full md:w-1/2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100 shadow-xl group">
                    <img
                      src={method.imageUrl}
                      alt={method.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[20%] hover:grayscale-0"
                    />
                    {isKiImage(method.imageUrl) && <KiBadge />}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-sm">
                      <method.icon size={24} className="text-stone-900" />
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="w-full md:w-1/2 space-y-6">
                  <div className="flex items-baseline gap-4">
                    <span className="text-6xl font-black text-stone-400 select-none" aria-hidden="true">
                      0{method.id}
                    </span>
                    <h3 className="text-3xl font-bold text-stone-900 tracking-tight">
                      {method.title}
                    </h3>
                  </div>

                  <p className="text-lg text-stone-600 leading-relaxed border-l-4 border-stone-200 pl-6">
                    {method.description}
                  </p>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-3">
                      Key Benefits
                    </h4>
                    <ul className="grid grid-cols-1 gap-2">
                      {method.key_benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-stone-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(method.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`method-details-${method.id}`}
                    className="flex items-center gap-2 text-stone-900 font-bold uppercase tracking-wider text-sm hover:text-orange-600 transition-colors mt-4"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp size={20} />
                        Show less
                      </>
                    ) : (
                      <>
                        <ChevronDown size={20} />
                        Details & examples
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
              <div id={`method-details-${method.id}`} className="mt-12 bg-stone-50 rounded-2xl p-6 md:p-12 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                  {/* Basics Column */}
                  <div className="space-y-6">
                    <h4 className="flex items-center gap-3 text-xl font-bold text-stone-900">
                      <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-stone-600">
                        <span className="text-sm">i</span>
                      </div>
                      {method.basics.title}
                    </h4>
                    <div className="space-y-3 text-stone-600 leading-relaxed">
                      {method.basics.content.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                    {method.basics.more && (
                      <aside className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-orange-700">{method.basics.more.label}</p>
                        <p className="mt-2 text-stone-700 leading-relaxed">{method.basics.more.text}</p>
                        <a href={method.basics.more.href} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Go to learning module 12 →</a>
                      </aside>
                    )}

                    {/* Conditional Visual Example for Wireframing etc */}
                    {method.visualExampleUrl && (
                      <div className="mt-8">
                        <h5 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-3">Visual example</h5>
                        <div
                          className="rounded-lg overflow-hidden border border-stone-200 shadow-sm cursor-zoom-in relative group"
                          onClick={() => setSelectedImage(method.visualExampleUrl!)}
                        >
                          <img
                            src={method.visualExampleUrl}
                            alt="Visual Example"
                            className="w-full h-auto object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-300"
                          />
                          <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors flex items-center justify-center">
                            <div className="bg-white/90 backdrop-blur-sm text-stone-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 flex items-center gap-2">
                              <Maximize2 size={14} />
                              Enlarge
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Example & Do's/Don'ts */}
                  <div className="space-y-8">
                    {/* Example Box */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-3 text-xl font-bold text-stone-900">
                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                          <span className="text-sm">Ex</span>
                        </div>
                        {method.example.title}
                      </h4>
                      <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                        <p className="font-medium text-stone-900 mb-3 italic">
                          “{method.example.scenario}”
                        </p>
                        <ul className="space-y-2">
                          {method.example.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-stone-600">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-stone-300 shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Do's and Don'ts if available */}
                    {(method.dos || method.donts) && (
                      <div className="grid grid-cols-1 gap-6 pt-4">
                        {method.dos && (
                          <div>
                            <h5 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-green-700 mb-3">
                              <CheckCircle size={16} />
                              Do's
                            </h5>
                            <ul className="space-y-2">
                              {method.dos.map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                                  <span className="mt-1.5 w-1 h-1 rounded-full bg-green-500 shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {method.donts && (
                          <div>
                            <h5 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-red-700 mb-3">
                              <XCircle size={16} />
                              Don'ts
                            </h5>
                            <ul className="space-y-2">
                              {method.donts.map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                                  <span className="mt-1.5 w-1 h-1 rounded-full bg-red-500 shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Anschauliches Beispiel (Persona-Steckbrief, Journey Map) */}
                {method.visual && (
                  <div className="mt-12">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-4">{method.visualTitle}</h4>
                    {React.createElement(VISUALS[method.visual])}
                  </div>
                )}

                {/* Vertiefende Abschnitte */}
                {method.sections && (
                  <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {method.sections.map((section) => (
                      <section key={section.title} className={`rounded-xl border border-stone-200 p-6 ${section.visual ? 'bg-stone-100/60' : 'bg-white'} ${section.steps || section.wide || section.visual || section.items.length > 5 ? 'lg:col-span-2' : ''}`}>
                        <h4 className="text-lg font-bold text-stone-900 mb-4">{section.title}</h4>
                        {section.intro && <p className="text-stone-600 mb-4">{section.intro}</p>}
                        {section.items.length === 0 ? null : section.steps ? (
                          <ol className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {section.items.map((item, i) => (
                              <li key={i} className="flex gap-3">
                                <span className="shrink-0 w-8 h-8 rounded-full bg-orange-600 text-white grid place-items-center text-sm font-bold" aria-hidden="true">{i + 1}</span>
                                <div className="text-sm text-stone-600 leading-relaxed">
                                  <span className="block font-bold text-stone-900">{item.term}</span>
                                  {item.text}
                                </div>
                              </li>
                            ))}
                          </ol>
                        ) : (
                          <dl className={`grid grid-cols-1 ${section.items.length > 5 ? 'md:grid-cols-2' : ''} gap-x-8 gap-y-4`}>
                            {section.items.map((item, i) => (
                              <div key={i} className="border-l-2 border-orange-200 pl-4">
                                {item.term && <dt className="font-bold text-stone-900 text-sm">{item.term}</dt>}
                                <dd className="text-sm text-stone-600 leading-relaxed">{item.text}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {section.visual && (
                          <div className={section.items.length ? 'mt-6' : ''}>{React.createElement(VISUALS[section.visual])}</div>
                        )}
                      </section>
                    ))}
                  </div>
                )}

                {/* Quellen */}
                {method.sources && (
                  <div className="mt-10 pt-6 border-t border-stone-200">
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-stone-900 mb-3">
                      <BookOpen size={16} aria-hidden="true" /> Further reading
                    </h4>
                    <ul className="space-y-1 text-sm text-stone-600">
                      {method.sources.map((src, i) => <li key={i}>{src}</li>)}
                    </ul>
                  </div>
                )}
              </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/90 backdrop-blur-sm p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-black/20 hover:bg-black/40 rounded-full p-2"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={selectedImage}
            alt="Enlarged View"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
