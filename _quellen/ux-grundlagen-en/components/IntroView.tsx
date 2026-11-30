import React from 'react';

/* Introduction des Moduls – Aufbau wie in den Lern-Apps Logo- und Farbgestaltung */

const AREAS = [
  {
    title: 'Understand',
    sub: 'How people perceive and think',
    text: 'Gestalt laws, perceptual psychology and the laws of UX explain why some interfaces seem effortless and others fail.',
    q: 'Key question: “Why do you understand this immediately?”',
  },
  {
    title: 'Evaluate',
    sub: 'Standards for good interfaces',
    text: 'Nielsen’s heuristics, the interaction principles of ISO 9241 and the WCAG provide testable criteria for usability and accessibility.',
    q: 'Key question: “How can I tell that it is good?”',
  },
  {
    title: 'Design',
    sub: 'Methods for the process',
    text: 'Personas, journey maps, wireframes, prototypes and usability tests bring users into every step. On top of that comes the question of what AI changes in the process.',
    q: 'Key question: “How do I find out what people need?”',
  },
];

const GOALS = [
  'distinguish usability and user experience,',
  'evaluate interfaces with Nielsen’s ten heuristics,',
  'use Gestalt laws and laws of UX deliberately in layouts,',
  'take perception and cognitive biases into account in design and analysis,',
  'explain the interaction principles of DIN EN ISO 9241-110,',
  'check designs for accessibility according to WCAG,',
  'apply personas, journey maps, wireframes, prototypes and usability tests,',
  'use AI tools responsibly in the UX process.',
];

const STEPS = [
  { label: '1 · Read', text: 'Chapters 01–10 build on each other. Technical terms are explained in the glossary.' },
  { label: '2 · Practise', text: 'In the bad UI lab you analyse flawed interfaces. There are also exercises in the chapters, for example on personas and journey maps.' },
  { label: '3 · Check', text: 'The quiz sums up the module. Visited chapters are saved in this browser.' },
];

export const IntroView: React.FC = () => (
  <div className="animate-fade-in max-w-[1024px] mx-auto pb-8">
    <p className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-2">Introduction</p>
    <h1 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600">
      Why design the user experience?
    </h1>
    <p className="mt-6 max-w-[64ch] text-[19px] leading-relaxed text-stone-600">
      Every interface is a conversation between people and a system. Whether someone completes a task quickly, gives up uncertainly or
      cannot find their way in the first place is decided by many small design questions. UX design makes these questions visible and
      answers them with knowledge about people instead of assumptions.
    </p>
    <hr className="my-8 border-stone-200" />

    <figure className="mb-10">
      <img
        src="../../ux-grundlagen/img/einleitung.webp"
        alt="A woman tries out an app on her smartphone in a café while a designer next to her observes and takes notes in a sketchbook with screen designs"
        width={1600}
        height={893}
        className="block w-full h-auto aspect-video object-cover rounded-2xl bg-stone-100"
      />
      <figcaption className="mt-2.5 text-[13px] text-stone-500">
        Good design starts with observation: how do people really use a product? AI-generated with Magnific.
      </figcaption>
    </figure>

    <h2 className="text-2xl font-bold text-stone-900 mt-11 mb-4">What to expect in this module</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {AREAS.map((a) => (
        <div key={a.title} className="rounded-2xl border border-stone-200 bg-white p-6 text-[15px] leading-relaxed text-stone-600">
          <h3 className="text-lg font-bold text-orange-600">{a.title}</h3>
          <p className="text-[13px] text-stone-500">{a.sub}</p>
          <p className="mt-3">{a.text}</p>
          <p className="mt-3 font-semibold text-stone-900">{a.q}</p>
        </div>
      ))}
    </div>

    <h2 className="text-2xl font-bold text-stone-900 mt-11 mb-4">Learning objectives</h2>
    <p className="text-stone-600 mb-2">After working through the module you can …</p>
    <ul className="list-disc pl-5 space-y-1.5 text-stone-600 leading-relaxed marker:text-orange-500">
      {GOALS.map((g) => <li key={g}>{g}</li>)}
    </ul>

    <h2 className="text-2xl font-bold text-stone-900 mt-11 mb-4">How to work with the module</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {STEPS.map((s) => (
        <div key={s.label} className="rounded-2xl bg-stone-100 p-6 text-[15px] leading-relaxed text-stone-600">
          <p className="text-xs font-bold uppercase tracking-widest text-stone-900">{s.label}</p>
          <p className="mt-2.5">{s.text}</p>
        </div>
      ))}
    </div>
    <div className="mt-6 flex items-start gap-3 rounded-xl bg-orange-50 px-5 py-4 text-[15px] leading-relaxed text-stone-800">
      <span className="flex-none w-[22px] h-[22px] rounded-full bg-orange-600 text-white grid place-items-center text-xs font-bold" aria-hidden="true">i</span>
      <p><strong>Time required:</strong> about 5–6 hours for all chapters and exercises. The chapters also work individually, for example as preparation for a seminar session.</p>
    </div>
  </div>
);
