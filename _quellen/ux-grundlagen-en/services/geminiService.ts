import { QuizQuestion } from '../types';

/* Fragen des Prüfungstrainers. Früher wurden Fragen zusätzlich von einem KI-Server erzeugt;
   dieser Dienst existiert nicht mehr. Die Fragen sind deshalb fest hinterlegt und geprüft.
   Begriffe wie in den Kapiteln der App (Heuristiken nach Nielsen, Gestaltgesetze, WCAG 2.2). */
const QUESTIONS: Record<string, QuizQuestion[]> = {
  'Usability Heuristiken': [
    {
      question: 'A person wants to cancel a purchase but cannot find a “Cancel” button. Which heuristic is violated?',
      options: ['Consistency and standards', 'User control and freedom', 'Recognition rather than recall', 'Flexibility and efficiency of use'],
      correctIndex: 1,
      explanation: 'Users need a clearly marked “emergency exit” to leave an unwanted state without detours.',
    },
    {
      question: 'The “Save” icon looks different in the app than on the same provider’s website. Which heuristic is violated?',
      options: ['Aesthetic and minimalist design', 'Error prevention', 'Consistency and standards', 'Visibility of system status'],
      correctIndex: 2,
      explanation: 'Users should not have to wonder whether different words, symbols or actions mean the same thing.',
    },
    {
      question: 'While loading data, an app only shows an empty screen instead of a loading indicator. Which heuristic is violated?',
      options: ['Visibility of system status', 'Help and documentation', 'Help users recognise, diagnose and recover from errors', 'Match between system and the real world'],
      correctIndex: 0,
      explanation: 'The system should always show what is going on within a reasonable time, for example with a progress bar.',
    },
    {
      question: 'A form can only be submitted once all required fields are filled in validly, and it marks missing information while you fill it in. Which heuristic does this implement?',
      options: ['Error prevention', 'Help and documentation', 'Aesthetic and minimalist design', 'Recognition rather than recall'],
      correctIndex: 0,
      explanation: 'Good design prevents errors before they occur. That is better than any good error message.',
    },
    {
      question: 'Experienced users have to open three menu levels every time for a frequent action. There are no keyboard shortcuts. Which heuristic is affected?',
      options: ['Flexibility and efficiency of use', 'Visibility of system status', 'Consistency and standards', 'Help and documentation'],
      correctIndex: 0,
      explanation: 'Accelerators such as keyboard shortcuts or favourites make work faster for experienced users without disturbing novices.',
    },
    {
      question: 'An error message only says “Error 0x80070005”. Which heuristic is violated?',
      options: ['Help users recognise, diagnose and recover from errors', 'Error prevention', 'User control and freedom', 'Consistency and standards'],
      correctIndex: 0,
      explanation: 'Error messages should name the problem in plain language and suggest a solution.',
    },
  ],
  'Gestaltgesetze': [
    {
      question: 'Two lines cross. Why does the eye follow each line past the crossing point in its original direction?',
      options: ['Law of proximity', 'Law of closure', 'Law of continuity', 'Law of similarity'],
      correctIndex: 2,
      explanation: 'According to the law of continuity (good continuation), lines and curves are read on in their direction.',
    },
    {
      question: 'Three buttons stand close together, a fourth stands clearly apart. Why do the three appear as a group?',
      options: ['Law of proximity', 'Law of past experience', 'Law of Prägnanz', 'Figure–ground relationship'],
      correctIndex: 0,
      explanation: 'Elements that are close together are perceived as belonging together.',
    },
    {
      question: 'The IBM logo consists of stripes, yet we read complete letters. Which law is at work here?',
      options: ['Law of closure', 'Law of proximity', 'Law of similarity', 'Law of past experience'],
      correctIndex: 0,
      explanation: 'The brain fills in gaps and perceives closed shapes.',
    },
    {
      question: 'All links on a page are blue and underlined. Why do you immediately recognise them as a group that belongs together?',
      options: ['Law of similarity', 'Law of continuity', 'Law of proximity', 'Figure–ground relationship'],
      correctIndex: 0,
      explanation: 'Elements with the same colour, shape or size are read as belonging together.',
    },
    {
      question: 'A dialog window appears in front of a darkened page. Which Gestalt law ensures that the dialog is immediately in the foreground?',
      options: ['Figure–ground relationship', 'Law of past experience', 'Law of proximity', 'Law of continuity'],
      correctIndex: 0,
      explanation: 'We separate a scene into figure (foreground) and ground. Darkening makes the dialog clearly the figure.',
    },
  ],
  'Accessibility': [
    {
      question: 'Which contrast ratio does WCAG 2.2 require at level AA at least for normal text?',
      options: ['3 : 1', '4.5 : 1', '7 : 1', '2 : 1'],
      correctIndex: 1,
      explanation: 'Level AA requires 4.5 : 1 for normal and 3 : 1 for large text. Level AAA requires 7 : 1.',
    },
    {
      question: 'Which HTML attribute provides screen readers with the description of an image?',
      options: ['title', 'src', 'alt', 'class'],
      correctIndex: 2,
      explanation: 'The alt attribute contains the alternative text. Purely decorative images get an empty alt="".',
    },
    {
      question: 'What does the “P” stand for in the four principles of WCAG (POUR)?',
      options: ['Perceivable', 'Practical', 'Perfect', 'Protected'],
      correctIndex: 0,
      explanation: 'POUR stands for perceivable, operable, understandable and robust.',
    },
    {
      question: 'Which minimum size do Apple and WCAG level AAA recommend for touch targets?',
      options: ['20 × 20 px', '32 × 32 px', '44 × 44 px', '10 × 10 px'],
      correctIndex: 2,
      explanation: '44 × 44 points or pixels are recommended. Level AA of WCAG 2.2 requires at least 24 × 24 px or sufficient spacing.',
    },
    {
      question: 'A form marks errors only with a red border. What problem arises?',
      options: ['Information is conveyed by colour alone', 'Red is not allowed in dark mode', 'The contrast is too high', 'No problem arises'],
      correctIndex: 0,
      explanation: 'People with colour vision deficiency do not recognise the error (WCAG 1.4.1). An icon and error text must supplement the colour.',
    },
  ],
  "Fitts's Law": [
    {
      question: 'What does Fitts’s law essentially state?',
      options: ['Large, nearby targets are quicker to hit', 'Eye-catching targets are clicked more often', 'Red buttons are found faster', 'Targets at the edge of the screen are harder to hit'],
      correctIndex: 0,
      explanation: 'The time to reach a target depends on the distance and the size of the target.',
    },
    {
      question: 'Why are the corners of the screen particularly quick to reach with a mouse?',
      options: ['The pointer stops at the edge, so the target is practically infinitely large', 'They are closer to the eye', 'They are more brightly lit', 'They are read first'],
      correctIndex: 0,
      explanation: 'You cannot overshoot the edge. That is why important menus are often placed at the edge of the screen.',
    },
    {
      question: 'Where should frequently used actions be placed in a smartphone app that is mostly operated with one hand?',
      options: ['In the lower part of the screen, easy to reach with the thumb', 'At the top left', 'As small as possible at the edge', 'In a hidden menu'],
      correctIndex: 0,
      explanation: 'Short distances and large targets in the thumb zone reduce time and operating errors.',
    },
  ],
  'User Centered Design': [
    {
      question: 'What is the first step in the design thinking process?',
      options: ['Ideate', 'Prototype', 'Empathize', 'Test'],
      correctIndex: 2,
      explanation: 'Before developing solutions, you have to understand the users and their problems.',
    },
    {
      question: 'What is a persona?',
      options: ['A real person from the target group', 'A fictional, research-based archetype of a user group', 'The project lead', 'A design style'],
      correctIndex: 1,
      explanation: 'Personas condense patterns from interviews and data. They do not depict a single real person.',
    },
    {
      question: 'Which standard describes the human-centred design process for interactive systems?',
      options: ['DIN EN ISO 9241-210', 'DIN EN ISO 9001', 'DIN 16518', 'ISO 7010'],
      correctIndex: 0,
      explanation: 'ISO 9241-210 describes the iterative process: understand the context of use, specify requirements, design solutions, evaluate.',
    },
    {
      question: 'According to Jakob Nielsen, how many test participants per round already uncover most usability problems?',
      options: ['About 5', 'At least 30', 'About 100', 'Only 1'],
      correctIndex: 0,
      explanation: 'Five people are a guideline for formative, iterative tests with one target group. According to the model 1 − (1 − p)^n, with p = 0.31 they find about 84 % of the problems; rare problems easily remain undetected. Several small rounds therefore usually yield more than one big test.',
    },
  ],
};

let last = '';

// Liefert eine zufällige Frage zum Thema, nie zweimal dieselbe hintereinander
export const generateQuizQuestion = async (topic: string): Promise<QuizQuestion> => {
  const list = QUESTIONS[topic] || QUESTIONS['Usability Heuristiken'];
  let q = list[Math.floor(Math.random() * list.length)];
  if (list.length > 1) while (q.question === last) q = list[Math.floor(Math.random() * list.length)];
  last = q.question;
  // Antworten mischen, damit die richtige nicht immer an derselben Stelle steht
  const order = q.options.map((_, i) => i).sort(() => Math.random() - 0.5);
  return { ...q, options: order.map((i) => q.options[i]), correctIndex: order.indexOf(q.correctIndex) };
};
