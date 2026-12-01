
import React, { useState } from 'react';
import { KiBadge } from './KiBadge';

interface EvaluationMethod {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  output: string;
  pros: string[];
  cons: string[];
}

const EVALUATION_METHODS: EvaluationMethod[] = [
  {
    id: 'thinking-aloud',
    title: 'Thinking Aloud',
    icon: '🗣️',
    shortDesc: 'The classic in usability testing. Users work on tasks in the system and say out loud what they are thinking.',
    fullDesc: 'The think-aloud method is the most valuable qualitative method in usability engineering. Participants are asked to verbalise their thoughts continuously while using the product. This opens a “black box” – we learn not only THAT an error happens but WHY it happens (misunderstanding, overlooking, wrong expectation).',
    output: '“I’m looking for the cart … ah, the icon looked like a bag.”',
    pros: [
      'Cheap and easy to carry out',
      'Provides insights into cognitive processes and emotional states',
      'A few participants are often enough (5–8) to find 80% of the problems'
    ],
    cons: [
      'The situation is artificial (you rarely talk to the computer on your own)',
      'Can increase cognitive load and slow down behaviour',
      'Hard to analyse quantitatively'
    ]
  },
  {
    id: 'heuristic',
    title: 'Heuristic evaluation',
    icon: '🔍',
    shortDesc: 'Not a user test but an inspection by experts. UX professionals check the interface against recognised rules.',
    fullDesc: 'In a heuristic evaluation, 3–5 usability experts independently check the interface against a set of recognised design rules (heuristics, e.g. according to Nielsen). They go through typical task paths and note every violation of these rules together with its severity.',
    output: 'Violation of heuristic #4 (consistency) on page 3: the “Save” button is red here instead of green.',
    pros: [
      'Very fast and comparatively inexpensive (no recruitment of participants)',
      'Identifies many “small” problems and inconsistencies',
      'Can be used well in early development phases'
    ],
    cons: [
      'Often finds “false positives” (problems that do not bother real users at all)',
      'Depends heavily on the expertise of the evaluators',
      'No “real” user data or moments of surprise'
    ]
  },
  {
    id: 'focus-group',
    title: 'Focus groups',
    icon: '👥',
    shortDesc: 'Moderated group discussion (5–10 people) about attitudes, wishes and opinions on a concept.',
    fullDesc: 'Focus groups are a qualitative method used primarily in early phases (requirements engineering). A moderator leads a discussion to understand the attitudes, needs and vocabulary of the target group. Important: focus groups are NOT a usability test. People often say one thing but do another.',
    output: '“The participants agreed that data protection is more important than convenience features.”',
    pros: [
      'Synergy effects: one person’s statements stimulate others',
      'Quick overview of users’ opinions and language',
      'Helps to understand social norms and acceptance'
    ],
    cons: [
      'Groupthink: dominant personalities influence the group’s opinion',
      'Not suitable for usability tests (behaviour is not observed)',
      'Results are hard to generalise (not representative)'
    ]
  },
  {
    id: 'diary-study',
    title: 'Diary study',
    icon: '📓',
    shortDesc: 'Users log their interactions over a longer period (days/weeks) in their natural environment.',
    fullDesc: 'In a diary study, participants document their experiences with a product in everyday life, often supported by photos or voice notes. This method is ideal for researching usage habits, long-term effects and the influence of context (e.g. use on the bus vs. at home), which would be impossible in the lab.',
    output: '“Day 3: I wanted to use the app, but in bright sunlight the display was unreadable.”',
    pros: [
      'Captures the real context of use and long-term effects',
      'Minimises the influence of the researcher (observer effect)',
      'Shows how habits form (onboarding vs. expert use)'
    ],
    cons: [
      'High dropout rate among participants (high effort)',
      'Data analysis is very time-consuming',
      'Recall bias if entries are not made immediately'
    ]
  },
  {
    id: 'survey',
    title: 'Quantitativee surveys',
    icon: '📝',
    shortDesc: 'Standardised questionnaires (e.g. SUS, UEQ) for measuring satisfaction and subjective perception.',
    fullDesc: 'Quantitativee surveys use validated questionnaires such as the System Usability Scale (SUS) or the User Experience Questionnaire (UEQ). They are often used after a usability test or online to obtain a measurable value (score). These scores are ideal for benchmarking (before/after comparison).',
    output: 'SUS score: 78/100 (grade B). The hedonic value has risen by 15% compared with the previous version.',
    pros: [
      'Large samples can be reached at low cost (statistical significance)',
      'Standardised scores allow comparability (benchmarking)',
      'Quick analysis possible with tools'
    ],
    cons: [
      'Provides no explanations for poor values (“why?” is missing)',
      'Self-reporting is often inaccurate (subjective perception ≠ objective performance)',
      'Risk of misleading wording in your own questions'
    ]
  },
  {
    id: 'card-sorting',
    title: 'Card Sorting',
    icon: '🃏',
    shortDesc: 'Users sort terms into categories. Essential for building an intuitive information architecture (menus).',
    fullDesc: 'In card sorting, users receive cards with terms (e.g. product names) and are asked to sort them into groups that make sense to them. In “open card sorting” they name the categories themselves, in “closed card sorting” the categories are given. The result helps to develop menu structures that match the users’ mental model.',
    output: '85% of users look for “Returns” under “Customer service”, not under “My account”.',
    pros: [
      'Helps to build the information architecture (IA) in a user-centred way',
      'Uncovers misunderstandings in labels (wording)',
      'Simple and inexpensive to carry out'
    ],
    cons: [
      'Only looks at the structure, not the interaction or the design',
      'Results can vary widely and be hard to unify',
      'Time-consuming analysis without digital tools'
    ]
  },
  {
    id: 'ab-testing',
    title: 'A/B Testing',
    icon: '⚖️',
    shortDesc: 'Two variants (A and B) are served live. What is measured is which variant converts better.',
    fullDesc: 'A/B testing (split testing) is a quantitative method in which user traffic is randomly split between two (or more) versions of a page. Version A is usually the original (control group), version B contains a change (e.g. a different button text). Statistical analysis determines which version better meets the business goal (conversion, click rate).',
    output: 'Variant B (red button) achieved a 15% higher sign-up rate than variant A (blue button).',
    pros: [
      'Measures actual behaviour, not opinions',
      'Delivers statistically significant, “hard” figures for management',
      'Low risk, since changes are only shown to some of the users'
    ],
    cons: [
      'Does not explain the “why” (only the “what”)',
      'Needs a lot of traffic for significant results',
      'Only ever tests isolated changes (local maximum), not complete redesigns'
    ]
  },
  {
    id: 'eye-tracking',
    title: 'Eye Tracking',
    icon: '👀',
    shortDesc: 'Special cameras record where users look (fixations) and how the gaze moves (saccades).',
    fullDesc: 'Eye tracking measures physiological eye movements. It shows objectively which elements attract attention and which are overlooked. Results are often visualised as “heatmaps” (hot zones = much attention) or “gaze plots” (order of glances). It distinguishes between fixations (taking in information) and saccades (rapid eye movements).',
    output: 'Heatmap shows: 90% of users look at the model’s face, but nobody reads the headline next to it.',
    pros: [
      'Objective data about unconscious attention',
      'Reveals when elements are ignored (banner blindness)',
      'Impressive visualisations (heatmaps)'
    ],
    cons: [
      'Expensive equipment and laborious analysis',
      'Direction of gaze does not always mean understanding (you can also stare “blankly”)',
      'Calibration can be difficult for people who wear glasses'
    ]
  }
];

export const EvaluationView: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<EvaluationMethod | null>(null);
  const [comparisonList, setComparisonList] = useState<string[]>([]);

  const toggleComparison = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setComparisonList(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const comparedMethods = EVALUATION_METHODS.filter(m => comparisonList.includes(m.id));
  const remainingSlots = 3 - comparisonList.length;

  return (
    <div className="space-y-20 animate-fade-in max-w-6xl mx-auto pb-20">
      <style>{`
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up {
          animation: scaleUp 0.3s ease-out forwards;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.4s ease-out forwards;
        }
      `}</style>
      <header className="border-b border-stone-200 pb-8">
        <span className="inline-block px-3 py-1 rounded-full border border-stone-300 text-xs font-bold uppercase tracking-widest text-stone-600 mb-4">
          Phase 4
        </span>
        <h2 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600">Evaluation & Methods</h2>
        <p className="text-stone-600 mt-4 text-lg font-light max-w-3xl">
          “When you cannot measure, your knowledge is of a meager and unsatisfactory kind.” — Lord Kelvin (1883)
        </p>
      </header>
      <aside aria-labelledby="ev-deeper-title" className="grid md:grid-cols-[1.1fr_1fr] overflow-hidden rounded-2xl border border-orange-200 bg-orange-50">
        <div className="p-7 md:p-9 flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Explore further · learning module 09</p>
          <h3 id="ev-deeper-title" className="mt-2 text-2xl md:text-3xl font-bold text-stone-900 leading-tight">UX &amp; Evaluation of Mobile Apps</h3>
          <p className="mt-3 text-stone-700 leading-relaxed">
            This page gives an overview of the methods. How to evaluate your own app step by step is shown in learning module 09: heuristic evaluation in a team, usability tests with a smartphone, analysing SUS and UEQ, prioritising findings and creating a test plan. With questionnaire templates to download and a tool for your own test data.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="../ux-evaluation/" className="inline-flex items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-sm font-bold text-white hover:bg-cta-hover transition-colors">
              Go to learning module 09 <span aria-hidden="true">→</span>
            </a>
            <a href="../ux-evaluation/#messen" className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-stone-800 hover:border-stone-500 transition-colors">
              Questionnaires and templates
            </a>
          </div>
        </div>
        <div className="relative hidden md:block h-full">
          <KiBadge />
          <img src="../../ux-evaluation/media/tile-testen.jpg" alt="" width="800" height="600" loading="lazy" className="block h-full w-full object-cover" />
        </div>
      </aside>

      {/* Intro Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <div>
          <h3 className="text-2xl font-serif font-bold text-stone-900 mb-4">Why do we evaluate?</h3>
          <p className="text-stone-600 leading-relaxed mb-6">
            Evaluation is the critical moment of truth in the user-centred design process. This is where the “accurate prototype” is tested by participants using it.
          </p>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded border border-stone-200 shadow-sm">
              <span className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">Validation of</span>
              <ul className="list-disc list-inside text-stone-800 font-medium space-y-1">
                <li>products</li>
                <li>ideas & visions</li>
                <li>hypotheses</li>
              </ul>
            </div>
            <div className="bg-stone-100 p-6 rounded border border-stone-200">
               <span className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-1">Generating knowledge about</span>
               <ul className="list-disc list-inside text-stone-700 space-y-1">
                <li>design principles</li>
                <li>theories of human behaviour</li>
               </ul>
            </div>
          </div>
        </div>
        
        {/* Quote Block or Key Visual */}
        <div className="flex flex-col justify-center h-full bg-stone-50 border-l-4 border-stone-900 p-8">
            <p className="text-xl font-serif italic text-stone-800 mb-4">
              “You are not the user.”
            </p>
            <p className="text-stone-600 text-sm leading-relaxed">
              This mantra is the most important reason for evaluation. As designers and developers, we know too much about our own system (operational blindness). Only real users reveal the true problems.
            </p>
        </div>
      </section>

      {/* NEW: Types of Evaluation */}
      <section>
        <h3 className="text-3xl font-serif font-bold text-stone-900 mb-8 pb-4 border-b border-stone-200">
          Types of evaluation
        </h3>
        
        {/* Formative vs Summative */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-stone-50 border border-stone-200 p-8 rounded-xl relative overflow-hidden group hover:shadow-md transition-all">
             <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl group-hover:scale-110 transition-transform">🌱</div>
             <h4 className="text-xl font-bold text-stone-900 mb-2">Formative evaluation</h4>
             <p className="text-stone-500 font-bold text-xs uppercase tracking-widest mb-4">“During design”</p>
             <p className="text-stone-700 mb-4 leading-relaxed">
               Takes place <strong>alongside</strong> the design process. The aim is to find problems early and improve the design iteratively.
             </p>
             <div className="bg-white p-3 rounded text-sm text-stone-900 border border-stone-100">
               <span className="font-bold">Example:</span> Testing paper sketches (low fidelity) to check navigation concepts.
             </div>
          </div>

          <div className="bg-stone-100 border border-stone-200 p-8 rounded-xl relative overflow-hidden group hover:shadow-md transition-all">
             <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl group-hover:scale-110 transition-transform">🏁</div>
             <h4 className="text-xl font-bold text-stone-900 mb-2">Summative evaluation</h4>
             <p className="text-stone-500 font-bold text-xs uppercase tracking-widest mb-4">“At the end of development”</p>
             <p className="text-stone-700 mb-4 leading-relaxed">
               Takes place <strong>at the end</strong>. The aim is to assess overall quality or to compare with competing products (benchmarking).
             </p>
             <div className="bg-white p-3 rounded text-sm text-stone-900 border border-stone-100">
               <span className="font-bold">Example:</span> Final acceptance test before the release of the app in the App Store.
             </div>
          </div>
        </div>

        {/* Qual vs Quant */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-stone-200 rounded-lg overflow-hidden">
           <div className="p-8 bg-white border-b md:border-b-0 md:border-r border-stone-200">
              <h4 className="font-serif font-bold text-2xl text-stone-900 mb-2">Qualitative</h4>
              <p className="text-stone-500 italic mb-6">“Why does this happen?”</p>
              <ul className="space-y-3 text-stone-700">
                <li className="flex items-start gap-3">
                  <span className="text-stone-400">➢</span>
                  <span>Focus on insights, motivations and backgrounds.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-stone-400">➢</span>
                  <span>Small sample (e.g. 5–8 participants).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-stone-400">➢</span>
                  <span>Result: quotations, problem descriptions.</span>
                </li>
              </ul>
           </div>
           <div className="p-8 bg-stone-50">
              <h4 className="font-serif font-bold text-2xl text-stone-900 mb-2">Quantitative</h4>
              <p className="text-stone-500 italic mb-6">“How many / how often?”</p>
              <ul className="space-y-3 text-stone-700">
                <li className="flex items-start gap-3">
                  <span className="text-stone-400">➢</span>
                  <span>Focus on measurable figures and statistics.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-stone-400">➢</span>
                  <span>Large sample (e.g. &gt;30 participants).</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-stone-400">➢</span>
                  <span>Result: success rates, time measurement (time on task).</span>
                </li>
              </ul>
           </div>
        </div>
      </section>

      {/* NEW: Methods Toolbox (Interactive) */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 pb-4 border-b border-stone-200 gap-4">
            <div>
              <h3 className="text-3xl font-serif font-bold text-stone-900">
                Method toolbox
              </h3>
              <p className="text-stone-600 mt-2">
                {comparisonList.length === 0 
                  ? "Select up to 3 methods for a direct comparison." 
                  : comparisonList.length === 3 
                    ? "Maximum reached. Remove a method to select another one."
                    : `You can select ${remainingSlots} more method${remainingSlots !== 1 ? 's' : ''}.`
                }
              </p>
            </div>
            
            {/* Visual Counter */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3].map(slot => (
                   <div 
                     key={slot} 
                     className={`w-3 h-3 rounded-full transition-all ${
                       slot <= comparisonList.length ? 'bg-stone-900 scale-110' : 'bg-stone-200'
                     }`}
                     aria-hidden="true"
                   />
                ))}
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 ml-2">
                {comparisonList.length} / 3 selected
              </span>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EVALUATION_METHODS.map((method) => {
            const isSelected = comparisonList.includes(method.id);
            const isDisabled = !isSelected && comparisonList.length >= 3;

            return (
              <div
                key={method.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedMethod(method)}
                className={`
                  relative text-left border p-6 rounded-lg transition-all duration-300 group focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:outline-none cursor-pointer
                  ${isSelected 
                     ? 'border-stone-900 bg-stone-50 shadow-md ring-1 ring-stone-900' 
                     : 'border-stone-200 bg-white hover:border-stone-900 hover:shadow-lg'
                  }
                  ${isDisabled ? 'opacity-60 grayscale-[0.5]' : ''} 
                `}
                aria-label={`Open details on ${method.title}`}
              >
                {/* Comparison Toggle */}
                <div className="absolute top-4 right-4 z-10">
                  <button 
                    onClick={(e) => toggleComparison(method.id, e)}
                    disabled={isDisabled}
                    className={`
                      px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border transition-all
                      ${isSelected 
                        ? 'bg-cta text-white border-cta hover:bg-cta-hover' 
                        : isDisabled
                          ? 'bg-stone-100 text-stone-500 border-stone-200 cursor-not-allowed'
                          : 'bg-white text-stone-500 border-stone-200 hover:border-stone-400 hover:text-stone-900'}
                    `}
                  >
                    {isSelected ? 'Compare ✓' : 'Compare +'}
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-4 mt-7">
                  <div className={`
                    w-10 h-10 shrink-0 rounded-full flex items-center justify-center text-xl transition-colors
                    ${isSelected ? 'bg-white border border-stone-200' : 'bg-stone-100 group-hover:bg-stone-900 group-hover:text-white'}
                  `}>
                    {method.icon}
                  </div>
                  <h4 className="font-bold text-lg text-stone-900 group-hover:underline decoration-2 underline-offset-4">{method.title}</h4>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed mb-4">
                  {method.shortDesc}
                </p>
                <div className={`text-xs border p-2 rounded font-mono flex justify-between items-center transition-colors
                   ${isSelected 
                     ? 'bg-white border-stone-200 text-stone-800'
                     : 'bg-stone-50 border-stone-100 text-stone-500 group-hover:bg-stone-100 group-hover:text-stone-800'
                   }
                `}>
                   <span>View details</span>
                   <span>→</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* COMPARISON VIEW */}
      {comparisonList.length > 0 && (
        <section className="bg-stone-50 border border-stone-200 rounded-xl p-6 md:p-8 animate-slide-up scroll-mt-24" id="comparison-view">
           <div className="flex justify-between items-center mb-8 border-b border-stone-200 pb-4">
             <h3 className="text-2xl font-serif font-bold text-stone-900">Method comparison</h3>
             <button 
               onClick={() => setComparisonList([])}
               className="text-xs font-bold text-stone-400 hover:text-red-500 uppercase tracking-widest transition-colors"
             >
               Clear selection
             </button>
           </div>
           
           <div className={`grid grid-cols-1 md:grid-cols-${Math.max(2, comparedMethods.length)} gap-8`}>
             {comparedMethods.map(method => (
               <div key={method.id} className="bg-white p-6 rounded-lg shadow-sm border border-stone-100 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                     <span className="text-2xl">{method.icon}</span>
                     <h4 className="font-bold text-lg text-stone-900">{method.title}</h4>
                  </div>
                  <p className="text-sm text-stone-600 mb-6 italic border-b border-stone-100 pb-4">
                    {method.shortDesc}
                  </p>
                  
                  <div className="space-y-6 flex-1">
                    <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-2">Advantages</h5>
                      <ul className="space-y-1">
                        {method.pros.slice(0, 2).map((p, i) => (
                          <li key={i} className="text-xs text-stone-700 flex items-start gap-1">
                            <span>•</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-rose-600 mb-2">Disadvantages</h5>
                      <ul className="space-y-1">
                        {method.cons.slice(0, 2).map((p, i) => (
                          <li key={i} className="text-xs text-stone-700 flex items-start gap-1">
                            <span>•</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                       <h5 className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-2">Example output</h5>
                       <p className="text-xs font-serif italic text-stone-800 bg-stone-50 p-2 rounded">
                         {method.output}
                       </p>
                    </div>
                  </div>
               </div>
             ))}
           </div>
        </section>
      )}

      {/* Modal Overlay */}
      {selectedMethod && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setSelectedMethod(null)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl animate-scale-up border border-stone-200 flex flex-col">
            
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-stone-100 p-6 flex justify-between items-center z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-stone-900 text-white rounded-full flex items-center justify-center text-2xl">
                  {selectedMethod.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-stone-900">{selectedMethod.title}</h3>
                </div>
              </div>
              <button 
                onClick={() => setSelectedMethod(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-stone-100 transition-colors text-stone-500 hover:text-stone-900"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8 space-y-8">
              
              <div>
                <p className="text-lg leading-relaxed text-stone-700">
                  {selectedMethod.fullDesc}
                </p>
              </div>

              {/* Example Box */}
              <div className="bg-stone-50 p-6 rounded-lg border-l-4 border-stone-900">
                <h5 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Typical output</h5>
                <p className="font-serif italic text-stone-800 text-lg">
                  {selectedMethod.output}
                </p>
              </div>

              {/* Pros & Cons Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                   <h5 className="flex items-center gap-2 font-bold text-emerald-700 mb-4 border-b border-emerald-100 pb-2">
                     <span className="text-emerald-500">✚</span> Advantages
                   </h5>
                   <ul className="space-y-2">
                     {selectedMethod.pros.map((pro, i) => (
                       <li key={i} className="text-sm text-stone-700 flex items-start gap-2">
                         <span className="text-emerald-500 mt-1">•</span>
                         {pro}
                       </li>
                     ))}
                   </ul>
                </div>
                <div>
                   <h5 className="flex items-center gap-2 font-bold text-rose-700 mb-4 border-b border-rose-100 pb-2">
                     <span className="text-rose-500">−</span> Disadvantages
                   </h5>
                   <ul className="space-y-2">
                     {selectedMethod.cons.map((con, i) => (
                       <li key={i} className="text-sm text-stone-700 flex items-start gap-2">
                         <span className="text-rose-500 mt-1">•</span>
                         {con}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Correlation vs Causality (Existing) */}
      <section className="pt-8 border-t border-stone-200">
        <h3 className="text-3xl font-serif font-bold text-stone-900 mb-8">Data analysis: beware of fallacies</h3>
        <div className="bg-white border border-stone-200 text-stone-800 p-8 md:p-10 rounded-xl relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">⚠️</span>
              <h3 className="text-xl font-bold uppercase tracking-wider">Correlation ≠ causation</h3>
            </div>
            
            <p className="text-stone-600 mb-6 leading-relaxed">
              Just because two curves look similar does not mean they are necessarily related.
            </p>

            <div className="bg-stone-50 p-4 rounded mb-6 border border-stone-200">
              <p className="text-xs text-stone-600 uppercase tracking-widest mb-2">Spurious correlation example</p>
              <div className="space-y-2 font-mono text-sm">
                 <div className="flex justify-between items-center text-blue-700">
                   <span>Internet Explorer market share</span>
                   <span className="h-[2px] w-12 bg-blue-500 inline-block"></span>
                   <span>📉 sinkend</span>
                 </div>
                 <div className="flex justify-between items-center text-red-700">
                   <span>Murder rate in the USA</span>
                   <span className="h-[2px] w-12 bg-red-500 inline-block"></span>
                   <span>📉 sinkend</span>
                 </div>
              </div>
              <p className="mt-3 text-xs text-stone-600 italic">
                Does IE cause murders? No. (Source: chrisblattman.com)
              </p>
            </div>

            <p className="text-sm text-stone-500 border-l-2 border-yellow-500 pl-4">
              <strong className="text-stone-800">Causality</strong> means that one event was actually <span className="underline decoration-yellow-500 underline-offset-4">caused</span> by another event.
            </p>
          </div>
           {/* Decorative Chart Background */}
           <div className="absolute -bottom-10 -right-10 opacity-10 w-64 h-40">
              <svg viewBox="0 0 100 50" className="w-full h-full stroke-white fill-none stroke-2">
                <path d="M0,50 Q25,10 50,30 T100,0" />
                <path d="M0,45 Q25,5 50,25 T100,5" className="stroke-dashed opacity-50" />
              </svg>
           </div>
        </div>
      </section>

      {/* Bradford Hill Criteria */}
      <section>
        <h3 className="text-2xl font-serif font-bold text-stone-900 mb-8 pb-4 border-b border-stone-200">
          The Bradford Hill criteria
          <span className="block text-sm font-sans font-normal text-stone-500 mt-1">9 principles for establishing causality</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {[
             { title: "Strength of association", desc: "How large is the effect? (e.g. strong relative risk in smoking)." },
             { title: "Consistency", desc: "Is the result reproducible? Does it occur in different studies?" },
             { title: "Specificity", desc: "Does the cause lead *only* to this result? (Often hard to meet.)" },
             { title: "Temporality", desc: "Does the cause (exposure) necessarily come *before* the effect?" },
             { title: "Biological gradient (dose–response)", desc: "Does more exposure lead to a stronger result?" },
             { title: "Plausibility", desc: "Does the connection make biological or logical sense?" },
             { title: "Coherence", desc: "Does it fit with general scientific knowledge?" },
             { title: "Experimental evidence", desc: "Can it be confirmed by controlled experiments?" },
             { title: "Analogy", desc: "Are there similar connections in other areas?" }
           ].map((item, idx) => (
             <div key={idx} className="p-6 border border-stone-200 hover:border-stone-400 transition-all bg-white group">
                <span className="text-xs font-bold text-stone-400 group-hover:text-stone-900 mb-2 block font-mono">0{idx + 1}</span>
                <h4 className="font-bold text-stone-900 mb-2">{item.title}</h4>
                <p className="text-sm text-stone-600">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Survivorship Bias */}
      <section className="bg-stone-100 rounded-2xl p-8 md:p-16 text-center relative overflow-hidden">
         <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl font-serif font-bold text-stone-900 mb-4">Survivorship Bias</h3>
            <p className="text-lg text-stone-700 mb-8 leading-relaxed">
              A logical error in which you concentrate on the people or things that have “survived” a process and overlook those that did not.
            </p>
            
            {/* Plane Visualization using CSS grid */}
            <div className="bg-white p-8 rounded-xl shadow-lg inline-block mb-8 relative">
                <div className="w-48 h-48 mx-auto relative opacity-80" aria-label="Graphic of an aircraft with red dots on the wings and fuselage but not on the engines or cockpit.">
                  {/* Abstract Plane SVG */}
                  <svg viewBox="0 0 200 200" className="w-full h-full fill-stone-200 stroke-stone-400 stroke-2">
                     <path d="M100,20 L120,60 L190,80 L120,100 L120,160 L150,180 L50,180 L80,160 L80,100 L10,80 L80,60 Z" />
                  </svg>
                  {/* Red Dots (Hits on returning planes) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-full h-full relative">
                        {/* Wing hits */}
                        <span className="absolute top-[40%] left-[10%] w-2 h-2 bg-red-500 rounded-full"></span>
                        <span className="absolute top-[42%] left-[15%] w-2 h-2 bg-red-500 rounded-full"></span>
                        <span className="absolute top-[38%] left-[20%] w-2 h-2 bg-red-500 rounded-full"></span>
                        <span className="absolute top-[40%] right-[10%] w-2 h-2 bg-red-500 rounded-full"></span>
                        <span className="absolute top-[42%] right-[15%] w-2 h-2 bg-red-500 rounded-full"></span>
                        {/* Tail hits */}
                        <span className="absolute bottom-[10%] left-[45%] w-2 h-2 bg-red-500 rounded-full"></span>
                        <span className="absolute bottom-[12%] right-[45%] w-2 h-2 bg-red-500 rounded-full"></span>
                        {/* Center Body hits */}
                        <span className="absolute top-[50%] left-[48%] w-2 h-2 bg-red-500 rounded-full"></span>
                        <span className="absolute top-[60%] left-[52%] w-2 h-2 bg-red-500 rounded-full"></span>
                     </div>
                  </div>
                </div>
                <p className="text-xs text-stone-500 mt-4 font-mono uppercase tracking-widest">
                  Fallacy: “We need to reinforce the wings!” <br/>
                  Reality: the planes hit in the cockpit/engine never came back.
                </p>
            </div>
         </div>
      </section>

      <aside className="rounded-2xl border border-stone-200 bg-white p-7 flex flex-col md:flex-row md:items-center gap-5 justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Next step</p>
          <p className="mt-1 text-lg font-bold text-stone-900">Evaluate your own app: learning module 09 · UX &amp; Evaluation</p>
          <p className="mt-1 text-stone-600">Seven exercises from the thumb zone check to the finished test plan, including navigation patterns for apps and websites.</p>
        </div>
        <a href="../ux-evaluation/" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-sm font-bold text-white hover:bg-cta-hover transition-colors">
          Open module <span aria-hidden="true">→</span>
        </a>
      </aside>
    </div>
  );
};
