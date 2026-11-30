import React, { useState } from 'react';
import { Quote, Target, Frown, Smartphone, MapPin, Clock, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

/* ============================================================
   Beispiel-Persona als Steckbrief (fiktiv, für Lernzwecke)
   ============================================================ */
const Meter = ({ label, value }: { label: string; value: number }) => (
  <div>
    <div className="flex justify-between text-xs text-stone-600 mb-1">
      <span>{label}</span>
      <span className="font-mono text-stone-500">{value} %</span>
    </div>
    <div
      className="h-2 rounded-full bg-stone-200 overflow-hidden"
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full bg-orange-600 rounded-full" style={{ width: `${value}%` }} />
    </div>
  </div>
);

export const PersonaCard = () => (
  <figure className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
      {/* Linke Spalte: Identität */}
      <div className="bg-orange-50 p-6 md:p-8 flex flex-col gap-5 border-b lg:border-b-0 lg:border-r border-stone-200">
        <div className="flex items-center gap-4">
          <img
            src="../../ux-grundlagen/img/persona-anna.webp"
            alt="Portrait of Anna Becker: woman in her mid-thirties with glasses and a scarf on the platform"
            width={96}
            height={96}
            className="w-20 h-20 shrink-0 rounded-full object-cover object-[50%_35%] ring-4 ring-white shadow-md"
          />
          <div>
            <p className="text-xl font-bold text-stone-900 leading-tight">Anna Becker</p>
            <p className="text-sm text-stone-600">The efficient commuter</p>
          </div>
        </div>
        <ul className="space-y-2 text-sm text-stone-700">
          <li className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-orange-600" aria-hidden="true" />34 years old, full-time architect</li>
          <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-orange-600" aria-hidden="true" />Lives in Ettlingen, works in Karlsruhe</li>
          <li className="flex gap-2"><Smartphone size={16} className="mt-0.5 shrink-0 text-orange-600" aria-hidden="true" />iPhone, uses apps mainly on the go and one-handed</li>
        </ul>
        <blockquote className="relative bg-white rounded-xl p-4 text-sm italic text-stone-700 border border-stone-200">
          <Quote size={16} className="absolute -top-2 -left-2 text-orange-600 bg-white rounded-full" aria-hidden="true" />
          “I don’t want to have to think in the morning. The app should tell me when I need to leave.”
        </blockquote>
        <div className="space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-widest text-stone-600">Skills & attitude</p>
          <Meter label="Using smartphone apps" value={90} />
          <Meter label="Knowledge of the fare system" value={35} />
          <Meter label="Patience with disruptions" value={20} />
        </div>
      </div>

      {/* Rechte Spalte: Goals, Frustrations, Verhalten, Scenario */}
      <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-stone-900 mb-3">
            <Target size={16} className="text-orange-600" aria-hidden="true" />Goals
          </p>
          <ul className="space-y-2 text-sm text-stone-600 list-disc pl-5 marker:text-orange-600">
            <li>Be in the office on time at 8:30 without having to plan a 20-minute buffer</li>
            <li>Use the travel time productively (emails, podcasts)</li>
            <li>Keep an eye on costs: is the Deutschlandticket worth it?</li>
          </ul>
        </div>
        <div>
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-stone-900 mb-3">
            <Frown size={16} className="text-orange-600" aria-hidden="true" />Frustrations
          </p>
          <ul className="space-y-2 text-sm text-stone-600 list-disc pl-5 marker:text-orange-600">
            <li>She only learns about delays on the platform</li>
            <li>Buying a ticket takes many steps while the train is already arriving</li>
            <li>Contradictory information in the app and on the departure board</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-3">Behaviour & context</p>
          <ul className="space-y-2 text-sm text-stone-600 list-disc pl-5 marker:text-orange-600">
            <li>Checks the connection twice: at breakfast and on the way to the stop</li>
            <li>Often operates the phone one-handed, with coffee or a bag in the other hand</li>
            <li>Hardly reads text, reacts to push notifications</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-3">Scenario</p>
          <p className="text-sm text-stone-600 leading-relaxed">
            Tuesday, 7:40 a.m.: Anna is standing in the kitchen. Her S-Bahn is 12 minutes late. She wants to know in good time whether
            she should take the bus instead, and buy the ticket with one tap before leaving the house.
          </p>
        </div>
        <div className="md:col-span-2 bg-stone-50 border border-stone-200 rounded-xl p-4">
          <p className="text-sm font-bold text-stone-900 mb-1">What does this mean for the design?</p>
          <p className="text-sm text-stone-600 leading-relaxed">
            Proactive push notification about delays with an alternative, ticket purchase in one step, important actions in the
            thumb zone at the bottom, large type for departure times.
          </p>
        </div>
      </div>
    </div>
    <figcaption className="px-6 py-3 text-xs text-stone-500 border-t border-stone-200 bg-stone-50">
      Fictional example persona for a mobility app, portrait AI-generated. A real persona is based on interviews and data, not on assumptions.
    </figcaption>
  </figure>
);

/* ============================================================
   Empathy Map zu Anna
   ============================================================ */
const EMPATHY: { title: string; hint: string; items: string[] }[] = [
  { title: 'Says', hint: 'Quotes from interviews', items: ['“I don’t want to have to think in the morning.”', '“I trust the departure board more than the app.”'] },
  { title: 'Thinks', hint: 'What occupies her but she doesn’t necessarily say', items: ['Will I still make the 8:30 appointment?', 'Is the Deutschlandticket worth it for me?'] },
  { title: 'Tut', hint: 'Observed behaviour', items: ['Checks the connection at breakfast and at the front door', 'Often only buys the ticket on the platform'] },
  { title: 'Feels', hint: 'Emotions and moods', items: ['Stressed when information is missing', 'Relieved when she can use her time on the train productively'] },
];

export const EmpathyMap = () => (
  <figure className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
    <div className="relative grid grid-cols-1 sm:grid-cols-2">
      {EMPATHY.map((q, i) => (
        <div key={q.title} className={`p-5 border-stone-200 ${i % 2 === 0 ? 'sm:border-r' : ''} ${i < 2 ? 'border-b' : i === 2 ? 'border-b sm:border-b-0' : ''}`}>
          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">{q.title}</p>
          <p className="text-xs text-stone-500 mb-3">{q.hint}</p>
          <ul className="space-y-1.5 text-sm text-stone-700">
            {q.items.map((it) => <li key={it} className="bg-orange-50 rounded-md px-3 py-1.5">{it}</li>)}
          </ul>
        </div>
      ))}
      <div className="hidden sm:grid absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-orange-600 text-white place-items-center text-center text-sm font-bold shadow-md" aria-hidden="true">
        Anna
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-stone-200 text-sm">
      <div className="p-5 sm:border-r border-stone-200">
        <p className="font-bold text-stone-900 mb-1">Pains</p>
        <p className="text-stone-600">Late information about delays, cumbersome ticket purchase, contradictory information</p>
      </div>
      <div className="p-5 border-t sm:border-t-0 border-stone-200">
        <p className="font-bold text-stone-900 mb-1">Gains</p>
        <p className="text-stone-600">Predictability, time gained, cost control</p>
      </div>
    </div>
    <figcaption className="px-5 py-3 text-xs text-stone-500 border-t border-stone-200 bg-stone-50">
      The empathy map records what research shows about a person. It is an intermediate step: the persona emerges from several empathy maps.
    </figcaption>
  </figure>
);

/* ============================================================
   Verhaltensvariablen: Interviewte auf Skalen, Cluster werden Personas
   ============================================================ */
type Cluster = 'A' | 'B' | null;
const PARTICIPANTS: { id: number; cluster: Cluster }[] = [
  { id: 1, cluster: 'A' }, { id: 2, cluster: 'B' }, { id: 3, cluster: 'A' }, { id: 4, cluster: null },
  { id: 5, cluster: 'B' }, { id: 6, cluster: 'A' }, { id: 7, cluster: null }, { id: 8, cluster: 'B' },
];
const VARIABLES: { left: string; right: string; pos: number[] }[] = [
  { left: 'travels daily', right: 'travels rarely', pos: [8, 82, 14, 45, 76, 20, 60, 88] },
  { left: 'plant voraus', right: 'spontan', pos: [70, 12, 78, 40, 20, 84, 55, 8] },
  { left: 'time matters more', right: 'price matters more', pos: [12, 70, 20, 50, 80, 8, 35, 74] },
  { left: 'App-erfahren', right: 'reluctant to use apps', pos: [10, 60, 16, 30, 72, 22, 48, 66] },
];
const clusterClass = (c: Cluster) =>
  c === 'A' ? 'bg-orange-600 text-white' : c === 'B' ? 'bg-cta text-white' : 'bg-white text-stone-700 border-2 border-stone-400';

export const BehaviorVariables = () => (
  <figure className="bg-white rounded-2xl border border-stone-200 p-5 md:p-6">
    <div className="space-y-7">
      {VARIABLES.map((v) => {
        const label = `${v.left} bis ${v.right}: ` + PARTICIPANTS.map((p, i) => `P${p.id} bei ${v.pos[i]} %`).join(', ');
        // Nahe beieinanderliegende Punkte in Reihen stapeln, damit sie auch auf schmalen Bildschirmen lesbar bleiben
        const order = PARTICIPANTS.map((p, i) => ({ p, pos: Math.min(96, Math.max(4, v.pos[i])) })).sort((a, b) => a.pos - b.pos);
        const lastInRow: number[] = [];
        const placed = order.map((o) => {
          let row = lastInRow.findIndex((last) => o.pos - last >= 11);
          if (row === -1) { row = lastInRow.length; lastInRow.push(o.pos); } else lastInRow[row] = o.pos;
          return { ...o, row };
        });
        const rows = Math.max(1, lastInRow.length);
        return (
          <div key={v.left}>
            <div className="flex justify-between text-xs font-semibold text-stone-700 mb-2">
              <span>{v.left}</span><span>{v.right}</span>
            </div>
            <div className="relative" style={{ height: rows * 32 }} role="img" aria-label={label}>
              <div className="absolute left-0 right-0 h-0.5 bg-stone-300" style={{ top: 15 }} />
              {placed.map(({ p, pos, row }) => (
                <span
                  key={p.id}
                  className={`absolute -translate-x-1/2 w-7 h-7 rounded-full grid place-items-center text-[11px] font-bold shadow-sm ${clusterClass(p.cluster)}`}
                  style={{ left: `${pos}%`, top: row * 32 + 2 }}
                  aria-hidden="true"
                >
                  {p.id}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-stone-700">
      <li className="flex items-center gap-2"><span className="shrink-0 w-4 h-4 rounded-full bg-orange-600" aria-hidden="true" />P1, P3, P6 → persona “Anna, the efficient commuter”</li>
      <li className="flex items-center gap-2"><span className="shrink-0 w-4 h-4 rounded-full bg-cta" aria-hidden="true" />P2, P5, P8 → persona “Günter, the occasional traveller”</li>
      <li className="flex items-center gap-2"><span className="shrink-0 w-4 h-4 rounded-full border-2 border-stone-400" aria-hidden="true" />P4, P7 → no clear pattern, keep observing</li>
    </ul>
    <figcaption className="mt-4 text-xs text-stone-500">
      Fictional data from eight interviews (P1–P8). Those who repeatedly lie close together on several scales form a behavioural pattern.
      It is not age or profession that decides the group but behaviour.
    </figcaption>
  </figure>
);

/* ============================================================
   Persona-Set: primär, sekundär, Anti-Persona
   ============================================================ */
const PERSONA_SET = [
  {
    role: 'Primary persona', name: 'Anna Becker, 34', tag: 'The efficient commuter', tone: 'bg-orange-600 text-white',
    text: 'Travels daily, wants to decide quickly and operate one-handed. The app is optimised for her.',
    need: 'Push notification about delays, ticket with one tap',
  },
  {
    role: 'Secondary persona', name: 'Günter Yilmaz, 67', tag: 'The occasional traveller', tone: 'bg-cta text-white',
    text: 'Travels to appointments twice a week, plans the evening before, uses a rollator.',
    need: 'Additionally: information on lifts and step-free access',
  },
  {
    role: 'Anti-Persona', name: 'Kai Brandt, 41', tag: 'The transport planner', tone: 'bg-stone-700 text-white',
    text: 'Wants raw data, occupancy statistics and timetable exports.',
    need: 'Not in the app: the open data interface is there for that',
  },
];

export const PersonaSet = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {PERSONA_SET.map((p) => (
      <article key={p.name} className="bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col">
        <p className={`px-4 py-2 text-[11px] font-bold uppercase tracking-widest ${p.tone}`}>{p.role}</p>
        <div className="p-4 flex-1 flex flex-col gap-2">
          <p className="font-bold text-stone-900 leading-tight">{p.name}<span className="block text-sm font-normal text-stone-600">{p.tag}</span></p>
          <p className="text-sm text-stone-600">{p.text}</p>
          <p className="mt-auto text-sm text-stone-900 bg-stone-50 rounded-md px-3 py-2"><span className="font-semibold">Need: </span>{p.need}</p>
        </div>
      </article>
    ))}
  </div>
);

/* ============================================================
   Übung: Gehört das in die Persona?
   ============================================================ */
const PERSONA_STATEMENTS: { text: string; keep: boolean; why: string }[] = [
  { text: 'Checks the departure twice: at breakfast and at the front door.', keep: true, why: 'Observed behaviour with a direct link to the app (time, context).' },
  { text: 'Favourite colour: green.', keep: false, why: 'No link to the product. Such details distract and only seem lively.' },
  { text: 'Says: “I trust the departure board more than the app.”', keep: true, why: 'A real quotation shows an attitude (lack of trust) to which the design must respond.' },
  { text: 'Women between 30 and 40 like commuting by train.', keep: false, why: 'A generalisation about a target group, not observed behaviour. Risk of stereotypes.' },
  { text: 'Usually buys tickets at the last moment, often on the platform.', keep: true, why: 'Explains a pain point (time pressure) and justifies buying a ticket in one step.' },
  { text: 'Has a dog called Bruno.', keep: false, why: 'Irrelevant – unless research shows that she regularly travels with her dog and needs a dog ticket.' },
];

export const PersonaExercise = () => {
  const [answers, setAnswers] = useState<(boolean | null)[]>(PERSONA_STATEMENTS.map(() => null));
  const correct = answers.filter((a, i) => a !== null && a === PERSONA_STATEMENTS[i].keep).length;
  const done = answers.filter((a) => a !== null).length;
  const choose = (i: number, v: boolean) => setAnswers((prev) => prev.map((a, j) => (j === i ? v : a)));
  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-5 md:p-6">
      <ol className="space-y-4">
        {PERSONA_STATEMENTS.map((s, i) => {
          const a = answers[i];
          const ok = a !== null && a === s.keep;
          return (
            <li key={i} className="border-b border-stone-100 pb-4 last:border-0 last:pb-0">
              <p className="text-stone-900 font-medium mb-2">{s.text}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={`Rate statement ${i + 1}`}>
                {[{ v: true, l: 'Belongs in' }, { v: false, l: 'Leave out' }].map((b) => (
                  <button
                    key={b.l}
                    type="button"
                    aria-pressed={a === b.v}
                    onClick={() => choose(i, b.v)}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold border transition-colors ${a === b.v ? 'bg-cta border-cta text-white hover:bg-cta-hover' : 'bg-white border-stone-300 text-stone-700 hover:border-stone-500'}`}
                  >
                    {b.l}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {a !== null && (
                  <p className={`mt-2 flex gap-2 text-sm ${ok ? 'text-green-800' : 'text-red-800'}`}>
                    {ok ? <CheckCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> : <XCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />}
                    <span><strong>{ok ? 'Correct.' : 'Not quite.'}</strong> {s.why}</span>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm">
        <p className="text-stone-700" aria-live="polite">{done} von {PERSONA_STATEMENTS.length} bewertet, {correct} richtig</p>
        {done > 0 && (
          <button type="button" onClick={() => setAnswers(PERSONA_STATEMENTS.map(() => null))} className="flex items-center gap-1.5 font-semibold text-stone-700 hover:text-orange-600">
            <RotateCcw size={14} aria-hidden="true" /> Reset
          </button>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   Beispiel-Journey-Map mit Emotionskurve, Ist- und Soll-Zustand
   ============================================================ */
const PHASES = ['Trigger', 'Research', 'Selection', 'Purchase', 'Delivery', 'Use'];
type Row = { label: string; cells: string[]; kind?: 'thought' | 'pain' | 'chance' };
const ROWS_CURRENT: Row[] = [
  {
    label: 'Actions',
    cells: [
      'Notices knee pain after a run, old shoes are worn out',
      'Googles “running shoe pronation”, reads reviews, asks at the running club',
      'Compares three models in the shop, looks for the right size',
      'Puts the shoe in the cart, pays',
      'Tracks the parcel',
      'Tries the shoes, goes for the first run',
    ],
  },
  { label: 'Touchpoints', cells: ['Own body, running app', 'Google, test reports, club mates', 'Online shop, size chart, reviews', 'Cart, checkout', 'Shipping email, tracking page', 'Parcel, return slip'] },
  {
    label: 'Thoughts', kind: 'thought',
    cells: [
      '“I can’t keep running like this.”',
      '“Neutral or stability shoe? I can’t make sense of it.”',
      '“Does it run small? Every review says something different.”',
      '“Why do I have to create an account now?”',
      '“Already here tomorrow, great!”',
      '“Fits. But I’ll only know after two runs whether it really fits.”',
    ],
  },
  { label: 'Pain Points', kind: 'pain', cells: ['Uncertainty whether it is the shoe', 'Technical terms without explanation', 'Inconsistent sizes, no comparison with the old shoe', 'Forced registration before paying', '–', 'Returns only unworn and within 14 days'] },
  { label: 'Opportunities', kind: 'chance', cells: ['Guide “When do I need new running shoes?”', 'Running shoe finder with a few questions', 'Size finder: “I wear model X in 43”', 'Offer guest checkout', 'Keep proactive delivery information', 'Allow 30 days of test running'] },
];
const ROWS_FUTURE: Row[] = [
  {
    label: 'Actions',
    cells: [
      'Running app reports: “Your shoes have 700 km. Time for new ones?”',
      'Answers five questions about running style and distance in the running shoe finder',
      'Enters his old model in the size finder and gets a clear recommendation',
      'Orders as a guest with Apple Pay',
      'Tracks the parcel',
      'Test-runs for two weeks, keeps the shoes',
    ],
  },
  { label: 'Touchpoints', cells: ['Running app (partnership)', 'Running shoe finder in the shop', 'Size finder on the product page', 'Checkout without an account', 'Shipping email, tracking page', 'Parcel, reminder at the end of the test period'] },
  {
    label: 'Thoughts', kind: 'thought',
    cells: [
      '“Good that someone reminds me.”',
      '“Finally I understand what I need.”',
      '“43 as before – that fits.”',
      '“Two clicks, done.”',
      '“Already here tomorrow, great!”',
      '“I could really test them. I’ll shop here again next time.”',
    ],
  },
  { label: 'Pain Points', kind: 'pain', cells: ['The hint could come across as advertising', '–', 'Only for models with enough data', '–', '–', '–'] },
  { label: 'Metric', kind: 'chance', cells: ['Clicks on the hint', 'Completion rate of the finder', 'Returns due to wrong size', 'Checkout abandonment rate', 'Enquiries about delivery status', 'Repurchase rate after 12 months'] },
];
// Emotion je Phase von -2 (sehr negativ) bis +2 (sehr positiv)
const EMOTIONS_CURRENT = [-1, -1, -2, -1, 2, 0];
const EMOTIONS_FUTURE = [0, 1, 1, 2, 2, 2];
const EMOTION_WORDS: Record<number, string> = { [-2]: 'annoyed', [-1]: 'unsure', 0: 'neutral', 1: 'satisfied', 2: 'delighted' };

const EmotionCurve = ({ data, compare }: { data: number[]; compare?: number[] }) => {
  const w = 600, h = 140, pad = 30;
  // Punkte mittig unter den Phasen-Spalten (Tabelle hat gleich breite Spalten)
  const x = (i: number) => ((i + 0.5) * w) / data.length;
  const y = (v: number) => h / 2 - (v * (h / 2 - pad)) / 2;
  const path = (arr: number[]) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');
  const summary = data.map((v, i) => `${PHASES[i]}: ${EMOTION_WORDS[v]}`).join(', ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto block" preserveAspectRatio="none" role="img" aria-label={`Emotion curve: ${summary}`}>
      <line x1={0} x2={w} y1={h / 2} y2={h / 2} stroke="#D1D5DB" strokeDasharray="4 4" />
      {compare && <path d={path(compare)} fill="none" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="6 5" strokeLinejoin="round" />}
      <path d={path(data)} fill="none" stroke="#64378C" strokeWidth="3" strokeLinejoin="round" />
      {data.map((v, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(v)} r="7" fill={v < 0 ? '#CC4E00' : '#64378C'} stroke="#fff" strokeWidth="2" />
          <text x={x(i)} y={v < 0 ? y(v) + 22 : y(v) - 12} textAnchor="middle" fontSize="11" fill="currentColor" className="text-stone-700">{EMOTION_WORDS[v]}</text>
        </g>
      ))}
    </svg>
  );
};

export const JourneyMap = () => {
  const [future, setFuture] = useState(false);
  const rows = future ? ROWS_FUTURE : ROWS_CURRENT;
  const cellClass = (kind?: Row['kind']) =>
    kind === 'pain' ? 'text-[#A33E00]' : kind === 'chance' ? 'text-orange-700 font-medium' : kind === 'thought' ? 'text-stone-600 italic' : 'text-stone-600';
  const renderRow = (row: Row) => (
    <tr key={row.label} className="border-t border-stone-200 align-top">
      <th scope="row" className="p-3 text-left text-[11px] font-bold uppercase tracking-widest text-stone-600 bg-stone-50">{row.label}</th>
      {row.cells.map((c, i) => (
        <td key={i} className={`p-3 border-l border-stone-100 ${cellClass(row.kind)}`}>{c}</td>
      ))}
    </tr>
  );
  return (
    <figure className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
          <p><span className="font-bold text-stone-900">Persona:</span> <span className="text-stone-600">Jonas, 27, hobby runner</span></p>
          <p><span className="font-bold text-stone-900">Scenario:</span> <span className="text-stone-600">buys new running shoes online</span></p>
          <p><span className="font-bold text-stone-900">Expectation:</span> <span className="text-stone-600">the right shoe without a bad buy</span></p>
        </div>
        <div className="inline-flex rounded-full border border-stone-300 p-1" role="group" aria-label="State of the journey map">
          {[{ v: false, l: 'Current state' }, { v: true, l: 'Target state' }].map((b) => (
            <button
              key={b.l}
              type="button"
              aria-pressed={future === b.v}
              onClick={() => setFuture(b.v)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${future === b.v ? 'bg-cta text-white hover:bg-cta-hover' : 'text-stone-700 hover:text-stone-900'}`}
            >
              {b.l}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto" aria-live="polite">
        <table className="w-full min-w-[860px] table-fixed text-sm border-collapse">
          <caption className="sr-only">{future ? 'Target state' : 'Current state'} of a user journey map for buying running shoes</caption>
          <thead>
            <tr>
              <th scope="col" className="w-32 p-3 text-left text-[11px] font-bold uppercase tracking-widest text-stone-500 bg-stone-50">Phase</th>
              {PHASES.map((p, i) => (
                <th key={p} scope="col" className="p-3 text-left bg-orange-600 text-white font-bold border-l border-white/20">
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-orange-100">{String(i + 1).padStart(2, '0')}</span>
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 3).map(renderRow)}
            <tr className="border-t border-stone-200">
              <th scope="row" className="p-3 text-left text-[11px] font-bold uppercase tracking-widest text-stone-600 bg-stone-50">
                Emotion
                {future && <span className="block mt-1 normal-case tracking-normal font-normal text-stone-600">dashed: current</span>}
              </th>
              <td colSpan={PHASES.length} className="px-0 py-2">
                <EmotionCurve data={future ? EMOTIONS_FUTURE : EMOTIONS_CURRENT} compare={future ? EMOTIONS_CURRENT : undefined} />
              </td>
            </tr>
            {rows.slice(3).map(renderRow)}
          </tbody>
        </table>
      </div>
      <figcaption className="px-6 py-3 text-xs text-stone-500 border-t border-stone-200 bg-stone-50">
        {future
          ? 'The target state implements the opportunities from the current map. Instead of opportunities, metrics are listed here: how do we recognise whether the change works?'
          : 'Fictional example. The low point of the curve (selection) shows where an investment pays off most: here a size finder.'}
        {' '}On small screens the table can be scrolled sideways.
      </figcaption>
    </figure>
  );
};

/* ============================================================
   Opportunities priorisieren: Nutzen-Aufwand-Matrix
   ============================================================ */
const QUADRANTS: { title: string; hint: string; items: string[]; strong?: boolean }[] = [
  { title: 'Quick wins', hint: 'high benefit, low effort – implement first', items: ['Offer guest checkout', 'Guide “When do I need new running shoes?”'], strong: true },
  { title: 'Major projects', hint: 'high benefit, high effort – plan', items: ['Size finder', 'Laufschuh-Finder'] },
  { title: 'Minor tasks', hint: 'low benefit, low effort – on the side', items: ['Keep proactive delivery information'] },
  { title: 'Check critically', hint: 'low benefit, high effort – collect data first', items: ['30 days of test running (clarify costs of returns)'] },
];

export const OpportunityMatrix = () => (
  <figure className="bg-white rounded-2xl border border-stone-200 p-5 md:p-6">
    <div className="grid grid-cols-[auto_1fr] gap-3">
      <div className="flex items-center justify-center">
        <span className="text-[11px] font-bold uppercase tracking-widest text-stone-600 [writing-mode:vertical-rl] rotate-180">Benefit for Jonas ↑</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {QUADRANTS.map((q) => (
          <section key={q.title} className={`rounded-xl p-4 border ${q.strong ? 'bg-orange-50 border-orange-200' : 'bg-stone-50 border-stone-200'}`}>
            <h5 className="font-bold text-stone-900">{q.title}</h5>
            <p className="text-xs text-stone-600 mb-3">{q.hint}</p>
            <ul className="flex flex-wrap gap-2">
              {q.items.map((it) => <li key={it} className="bg-white border border-stone-300 rounded-md px-2.5 py-1 text-sm text-stone-800 shadow-sm">{it}</li>)}
            </ul>
          </section>
        ))}
      </div>
      <span />
      <p className="text-center text-[11px] font-bold uppercase tracking-widest text-stone-600">Effort for the team →</p>
    </div>
    <figcaption className="mt-4 text-xs text-stone-500">
      The opportunities from the journey map are ranked together with development and the specialist department. Top row: high benefit. Left column: low effort.
    </figcaption>
  </figure>
);

/* ============================================================
   Übung: Aussagen den Zeilen einer Journey Map zuordnen
   ============================================================ */
const MAP_ROWS = ['Action', 'Touchpoint', 'Thought', 'Pain Point', 'Opportunity'] as const;
type MapRow = typeof MAP_ROWS[number];
const SORT_ITEMS: { text: string; row: MapRow; why: string }[] = [
  { text: 'Compares three hotels on a booking portal.', row: 'Action', why: 'Describes what the person does.' },
  { text: 'Confirmation email after booking', row: 'Touchpoint', why: 'A point of contact between the person and the offering.' },
  { text: '“Is breakfast included in the price?”', row: 'Thought', why: 'A question the person asks themselves – ideally as a verbatim quotation.' },
  { text: 'Cancellation terms only found after three clicks', row: 'Pain Point', why: 'A hurdle that causes uncertainty or annoyance.' },
  { text: 'Show cancellation terms right next to the price', row: 'Opportunity', why: 'A concrete idea for improving a pain point.' },
  { text: 'Reception at check-in', row: 'Touchpoint', why: 'Analogue contacts also belong in the map, not just screens.' },
];

export const JourneySortExercise = () => {
  const [answers, setAnswers] = useState<(MapRow | null)[]>(SORT_ITEMS.map(() => null));
  const done = answers.filter(Boolean).length;
  const correct = answers.filter((a, i) => a === SORT_ITEMS[i].row).length;
  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-5 md:p-6">
      <p className="text-sm text-stone-600 mb-4">Scenario: a person books a hotel for a weekend. Which row of the journey map does the statement belong to?</p>
      <ol className="space-y-4">
        {SORT_ITEMS.map((it, i) => {
          const a = answers[i];
          const ok = a === it.row;
          return (
            <li key={i} className="border-b border-stone-100 pb-4 last:border-0 last:pb-0">
              <p className="text-stone-900 font-medium mb-2">{it.text}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={`Choose row for statement ${i + 1}`}>
                {MAP_ROWS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={a === r}
                    onClick={() => setAnswers((prev) => prev.map((x, j) => (j === i ? r : x)))}
                    className={`px-3 py-1.5 rounded-full text-sm font-semibold border transition-colors ${a === r ? 'bg-cta border-cta text-white hover:bg-cta-hover' : 'bg-white border-stone-300 text-stone-700 hover:border-stone-500'}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {a && (
                  <p className={`mt-2 flex gap-2 text-sm ${ok ? 'text-green-800' : 'text-red-800'}`}>
                    {ok ? <CheckCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> : <XCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />}
                    <span><strong>{ok ? 'Correct.' : `Not quite – the answer is “${it.row}”.`}</strong> {it.why}</span>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm">
        <p className="text-stone-700" aria-live="polite">{done} von {SORT_ITEMS.length} zugeordnet, {correct} richtig</p>
        {done > 0 && (
          <button type="button" onClick={() => setAnswers(SORT_ITEMS.map(() => null))} className="flex items-center gap-1.5 font-semibold text-stone-700 hover:text-orange-600">
            <RotateCcw size={14} aria-hidden="true" /> Reset
          </button>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   Wireframing: drei Fidelity-Stufen desselben Screens
   ============================================================ */
const Bar = ({ w, h = 'h-2', c = 'bg-stone-300' }: { w: string; h?: string; c?: string }) => <div className={`${h} ${w} ${c} rounded`} />;

export const WireframeFidelity = () => (
  <figure className="bg-white rounded-2xl border border-stone-200 p-5 md:p-6">
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {/* Skizze */}
      <div>
        <p className="text-sm font-bold text-stone-900 mb-2">1 · Sketch</p>
        <div className="aspect-[9/16] max-w-[200px] mx-auto rounded-2xl border-2 border-dashed border-stone-500 p-3 flex flex-col gap-3 font-[cursive] text-stone-700 text-xs" aria-hidden="true">
          <div className="border-2 border-stone-500 rounded-lg p-2 text-center">Balance<br />€ €€€</div>
          <div className="space-y-2 flex-1">
            <div className="border-b-2 border-stone-400">~~~~ €</div>
            <div className="border-b-2 border-stone-400">~~~ €</div>
            <div className="border-b-2 border-stone-400">~~~~~ €</div>
          </div>
          <div className="self-end w-9 h-9 rounded-full border-2 border-stone-500 grid place-items-center">+</div>
        </div>
      </div>
      {/* Low-Fi */}
      <div>
        <p className="text-sm font-bold text-stone-900 mb-2">2 · Low fidelity</p>
        <div className="aspect-[9/16] max-w-[200px] mx-auto rounded-2xl border border-stone-300 bg-stone-50 p-3 flex flex-col gap-3" aria-hidden="true">
          <div className="h-16 rounded-lg bg-stone-300" />
          <div className="space-y-2 flex-1">
            {[0, 1, 2, 3].map((i) => <div key={i} className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-stone-300" /><Bar w="flex-1" /></div>)}
          </div>
          <div className="self-end w-9 h-9 rounded-full bg-stone-400" />
        </div>
      </div>
      {/* Mid-Fi */}
      <div>
        <p className="text-sm font-bold text-stone-900 mb-2">3 · Mid fidelity</p>
        <div className="aspect-[9/16] max-w-[200px] mx-auto rounded-2xl border border-stone-300 bg-white p-3 flex flex-col gap-3 text-[11px] text-stone-800" aria-hidden="true">
          <div className="rounded-lg border border-stone-300 p-2">
            <p className="text-stone-600">Spending in May</p>
            <p className="text-lg font-bold">1.284 €</p>
            <p className="text-stone-600">Balance €3,912</p>
          </div>
          <div className="flex-1 divide-y divide-stone-200">
            {[['Supermarket', '−42,10'], ['Rent', '−780,00'], ['Salary', '+2.450,00'], ['Bakery', '−4,80']].map(([a, b]) => (
              <div key={a} className="flex justify-between py-1.5"><span>{a}</span><span className="font-mono">{b}</span></div>
            ))}
          </div>
          <div className="self-end rounded-full border border-stone-500 px-3 py-1.5 font-semibold">Send money</div>
        </div>
      </div>
    </div>
    <figcaption className="mt-5 text-xs text-stone-500">
      The same dashboard screen in three stages. In the mid-fidelity wireframe, the feedback from the review has already been implemented: spending comes before the balance.
    </figcaption>
  </figure>
);
