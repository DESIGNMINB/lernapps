
import React, { useState } from 'react';

type Scenario = {
  id: number;
  title: string;
  description: string;
  context: string;
  learningGoal: string;
};

const SCENARIOS: Scenario[] = [
  { 
    id: 0, 
    title: "The Placeholder Trap", 
    description: "Forms without labels. A modern but dangerous pattern.", 
    context: "Login Screen v2.0",
    learningGoal: "Recognise why placeholders are no substitute for permanent labels."
  },
  { 
    id: 1, 
    title: "Icon Roulette", 
    description: "When icons do not match expectations.", 
    context: "Mobile App Toolbar",
    learningGoal: "Understanding semiotics and mental models for icons."
  },
  { 
    id: 2, 
    title: "Flat Design Fail", 
    description: "What is clickable and what is decoration?", 
    context: "Pricing Table",
    learningGoal: "Distinguishing between affordance and signifier."
  },
  { 
    id: 3, 
    title: "The Wall of Text", 
    description: "Lack of visual hierarchy and legibility.", 
    context: "Terms of Service",
    learningGoal: "The importance of white space, line length and typography."
  },
  { 
    id: 4, 
    title: "The Roach Motel", 
    description: "A dark pattern: easy to get in, hard to get out.", 
    context: "Unsubscribe Flow",
    learningGoal: "Identifying manipulative design (confirmshaming, trick questions)."
  },
];

export const BadUiLab: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState(0);
  const [showHints, setShowHints] = useState(false);
  const [feedback, setFeedback] = useState<string>("");

  const handleBadAction = (action: string) => {
    const messages: Record<string, string> = {
      'placeholder': "Memory load: as soon as you type, the hint about what belongs in the field disappears. Users have to remember.",
      'contrast': "Accessibility (WCAG): the contrast between text and background is too low (< 4.5:1).",
      'ghost-button': "Hierarchy: the primary button (login) looks like a secondary or disabled button.",
      'destructive-pos': "Conformity with expectations: 'Delete' is where you expect 'Next' (bottom right).",
      'icon-semantic': "Mental model: an 'X' is almost always interpreted as 'Close' or 'Cancel', not as 'Delete'.",
      'icon-ambiguity': "Semiotics: the floppy disk symbol is often meaningless to Gen Z or only understood abstractly.",
      'false-affordance': "False affordance: the element looks like a button (shadow, border) but is not interactive.",
      'hidden-affordance': "Hidden affordance: a link that looks like body text (no underline, no colour) is overlooked.",
      'center-align': "Legibility: centred text of more than 3 lines makes reading harder because the eye has to search for the start of the line.",
      'line-length': "Legibility: lines that are too long (> 80 characters) tire the eye when jumping to the next line.",
      'confirmshaming': "Dark pattern (confirmshaming): the text manipulates emotionally ('No, I like bad design') to prevent cancellation.",
      'trick-question': "Dark pattern: the question is double negative or confusingly phrased to provoke accidental clicks.",
      'visual-interference': "Visual interference: the desired option (cancel) is visually hidden (small, grey), the undesired one (keep) is prominent.",
    };

    setFeedback(messages[action] || "UX problem identified.");
  };

  // Verbesserter Tooltip mit Animation
  const Tooltip = ({ text }: { text: string }) => (
    <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-[10px] font-bold px-3 py-1.5 rounded shadow-xl z-50 whitespace-nowrap pointer-events-none animate-in fade-in slide-in-from-bottom-2 border border-stone-700">
      {text}
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-stone-900 transform rotate-45"></span>
    </span>
  );

  const highlightClass = showHints 
    ? "ring-2 ring-rose-500 ring-offset-1 bg-rose-50/50 rounded cursor-help z-10 transition-all duration-300 relative" 
    : "transition-all duration-300 relative cursor-pointer";

  const renderScenarioContent = () => {
    switch (activeScenario) {
      case 0: // The Placeholder Trap
        return (
           <div className="w-full max-w-sm bg-white p-8 rounded-xl shadow-2xl border border-stone-100">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl">👤</div>
                <h3 className="text-xl font-bold text-stone-800">Welcome Back</h3>
              </div>
              
              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <div 
                  className={highlightClass}
                  onClick={() => handleBadAction('placeholder')}
                >
                  <input 
                    type="text" 
                    placeholder="E-Mail or Username" 
                    className="w-full p-4 bg-stone-50 border-b-2 border-stone-200 focus:border-blue-500 outline-none transition-colors placeholder:text-stone-400" 
                  />
                  {showHints && <Tooltip text="Disappearing label" />}
                </div>

                <div 
                  className={highlightClass}
                   onClick={() => handleBadAction('placeholder')}
                >
                  <input 
                    type="password" 
                    placeholder="Password (min. 8 chars)" 
                    className="w-full p-4 bg-stone-50 border-b-2 border-stone-200 focus:border-blue-500 outline-none transition-colors placeholder:text-stone-400" 
                  />
                  {showHints && <Tooltip text="Constraints disappear" />}
                </div>

                <div 
                  className={`${highlightClass} flex justify-end`}
                  onClick={() => handleBadAction('contrast')}
                >
                  <a href="#" className="text-xs text-stone-300 hover:text-stone-400">Forgot credentials?</a>
                  {showHints && <Tooltip text="Contrast 2.1:1 (fail)" />}
                </div>

                <div className="flex gap-4 pt-4">
                  <div className={`flex-1 ${highlightClass}`} onClick={() => handleBadAction('destructive-pos')}>
                     <button className="w-full py-3 rounded-lg bg-stone-200 text-stone-600 font-bold hover:bg-stone-300">
                       Reset
                     </button>
                     {showHints && <Tooltip text="Secondary action prominent" />}
                  </div>
                  <div className={`flex-1 ${highlightClass}`} onClick={() => handleBadAction('ghost-button')}>
                     <button className="w-full py-3 rounded-lg border-2 border-blue-500 text-blue-500 font-bold hover:bg-blue-50">
                       Login
                     </button>
                     {showHints && <Tooltip text="Primary button looks passive" />}
                  </div>
                </div>
              </form>
            </div>
        );
      
      case 1: // Icon Roulette
        return (
          <div className="w-full max-w-[300px] bg-white border-4 border-stone-800 rounded-[30px] overflow-hidden shadow-xl mx-auto flex flex-col h-[500px]">
             {/* Header */}
             <div className="bg-stone-800 p-4 flex justify-between items-center text-white">
                <span className="font-bold tracking-wider">APP</span>
                <div className={highlightClass} onClick={() => handleBadAction('icon-semantic')}>
                  <span className="text-xl">⚙️</span>
                  {showHints && <Tooltip text="Navigates to home?" />}
                </div>
             </div>

             {/* Content */}
             <div className="flex-1 p-6 bg-stone-50 flex flex-col justify-center items-center text-center space-y-4">
                <div className="w-24 h-24 bg-stone-200 rounded-full animate-pulse"></div>
                <div className="w-32 h-4 bg-stone-200 rounded"></div>
                <div className="w-20 h-4 bg-stone-200 rounded"></div>
             </div>
             
             {/* The Bad Toolbar */}
             <div className="bg-white border-t border-stone-200 p-2 flex justify-around items-center pb-6">
                
                {/* 1. Floppy for Delete? */}
                <div className={`flex flex-col items-center gap-1 p-2 ${highlightClass}`} onClick={() => handleBadAction('icon-ambiguity')}>
                   <div className="text-2xl text-stone-600">💾</div>
                   <span className="text-[9px] uppercase font-bold text-stone-400">Clear</span>
                   {showHints && <Tooltip text="Wrong metaphor" />}
                </div>

                {/* 2. Trash for Menu? */}
                <div className={`flex flex-col items-center gap-1 p-2 ${highlightClass}`} onClick={() => handleBadAction('icon-semantic')}>
                   <div className="text-2xl text-blue-600">🗑️</div>
                   <span className="text-[9px] uppercase font-bold text-stone-400">Menu</span>
                   {showHints && <Tooltip text="Dangerous association" />}
                </div>

                {/* 3. X for Add? */}
                <div className={`flex flex-col items-center gap-1 p-2 ${highlightClass}`} onClick={() => handleBadAction('icon-semantic')}>
                   <div className="text-2xl text-stone-600 rotate-45">❌</div>
                   <span className="text-[9px] uppercase font-bold text-stone-400">Add</span>
                   {showHints && <Tooltip text="Incoherent rotation" />}
                </div>

             </div>
          </div>
        );

      case 2: // Flat Design Fail
        return (
          <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-xl border border-stone-200 font-sans">
            <h3 className="text-center font-bold text-2xl mb-2 text-stone-800">Choose your plan</h3>
            <p className="text-center text-stone-500 mb-8 text-sm">Transparent prices for everyone.</p>
            
            <div className="flex gap-4">
               {/* Card 1: The False Affordance */}
               <div 
                 className={`flex-1 p-4 rounded-xl border border-stone-200 shadow-lg bg-gradient-to-br from-white to-stone-50 transform hover:-translate-y-1 transition-transform ${highlightClass}`}
                 onClick={() => handleBadAction('false-affordance')}
               >
                  <span className="text-xs font-bold text-blue-500 uppercase">Starter</span>
                  <div className="text-3xl font-bold text-stone-900 mt-2">Free</div>
                  <ul className="mt-4 space-y-2 text-xs text-stone-600">
                    <li>• 1 User</li>
                    <li>• 5 Projects</li>
                  </ul>
                  {/* Looks like button, is not */}
                  <div className="mt-6 py-2 w-full bg-blue-500 text-white text-center rounded text-xs font-bold shadow-md">
                    Popular Choice
                  </div>
                  {showHints && <Tooltip text="Not a button (label)" />}
               </div>

               {/* Card 2: The Hidden Action */}
               <div className="flex-1 p-4 rounded-xl border border-stone-200 bg-white flex flex-col">
                  <span className="text-xs font-bold text-stone-400 uppercase">Pro</span>
                  <div className="text-3xl font-bold text-stone-900 mt-2">$29</div>
                  <ul className="mt-4 space-y-2 text-xs text-stone-600 mb-6">
                    <li>• Unlimited</li>
                    <li>• Priority Support</li>
                  </ul>
                  
                  {/* The actual link looks like text */}
                  <div 
                    className={`mt-auto text-center ${highlightClass}`}
                    onClick={() => handleBadAction('hidden-affordance')}
                  >
                    <span className="text-xs font-bold text-stone-800">
                      Upgrade to Pro Plan
                    </span>
                     {showHints && <Tooltip text="Button looks like text" />}
                  </div>
               </div>
            </div>
          </div>
        );

      case 3: // The Wall of Text
        return (
          <div className="w-full max-w-lg bg-stone-50 p-8 border border-stone-200 text-center shadow-inner">
            <h3 className="font-serif text-3xl mb-6 text-stone-900">General terms and conditions</h3>
            
            <div className={`bg-white p-6 border border-stone-200 text-justify ${highlightClass}`} onClick={() => handleBadAction('line-length')}>
              <p className="text-[10px] text-stone-500 leading-tight font-serif tracking-tight">
                §1 Scope. The business relationship between the provider and the customer is governed exclusively by the following general terms and conditions in the version valid at the time of the order. Deviating conditions of the customer are not recognised unless the provider expressly agrees to their validity in writing. §2 Conclusion of contract. The presentation of the products in the online shop does not constitute a legally binding offer but an invitation to order. Errors excepted. By clicking the button [Buy/order with obligation to pay] you place a binding order for the goods listed on the order page. The purchase contract is concluded when we accept your order by means of an order confirmation by email immediately after receiving your order. §3 Right of withdrawal. You have the right to withdraw from this contract within fourteen days without giving reasons. The withdrawal period is fourteen days from the day on which you or a third party named by you, who is not the carrier, took possession of the goods. To exercise your right of withdrawal, you must inform us of your decision to withdraw from this contract by means of a clear statement (e.g. a letter sent by post, fax or email).
              </p>
               {showHints && <Tooltip text="Lines > 100 characters" />}
            </div>

            <div className={`mt-6 ${highlightClass}`} onClick={() => handleBadAction('center-align')}>
              <p className="text-stone-400 text-xs font-bold uppercase w-full max-w-xs mx-auto leading-relaxed">
                By continuing to use this website you agree that we pass your data on to third parties and that you no longer have any rights to the content you have created.
              </p>
              {showHints && <Tooltip text="Centred body text" />}
            </div>
          </div>
        );

      case 4: // The Roach Motel
        return (
          <div className="w-full max-w-md bg-white p-6 shadow-xl border-t-4 border-stone-900 rounded-b-lg">
             <div className="text-center mb-6">
                <div className="text-4xl mb-2">😢</div>
                <h3 className="text-lg font-bold text-stone-900">Sorry to see you go!</h3>
                <p className="text-sm text-stone-500 mt-2">Are you sure you want to give up your benefits?</p>
             </div>

             <div className="bg-orange-50 p-4 rounded mb-6 border border-orange-100">
               <ul className="text-xs text-orange-800 space-y-2 list-disc list-inside">
                 <li>You will lose access to 12 projects.</li>
                 <li>Your data will be deleted after 30 days.</li>
                 <li>The premium badge will be removed.</li>
               </ul>
             </div>

             <div className="space-y-3">
               {/* Confusing Buttons */}
               <div className={highlightClass} onClick={() => handleBadAction('visual-interference')}>
                  <button className="w-full bg-stone-900 text-white py-3 rounded font-bold shadow-lg transform hover:scale-[1.02] transition-transform">
                    Keep membership
                  </button>
                  {showHints && <Tooltip text="Desired action visually blocked" />}
               </div>

               <div className={highlightClass} onClick={() => handleBadAction('trick-question')}>
                 <div className="flex items-start gap-2 p-2">
                   <input type="checkbox" id="confusing-check" className="mt-1 accent-stone-900" />
                   <label htmlFor="confusing-check" className="text-xs text-stone-500 leading-tight">
                     I do not want my subscription not to be cancelled, and I waive no benefits.
                   </label>
                 </div>
                 {showHints && <Tooltip text="Double negative" />}
               </div>

               <div className={`text-center pt-2 ${highlightClass}`} onClick={() => handleBadAction('confirmshaming')}>
                  <button className="text-xs text-stone-400 hover:text-stone-900 underline decoration-stone-300">
                    No, I like bad design and want to cancel.
                  </button>
                  {showHints && <Tooltip text="Confirmshaming" />}
               </div>
             </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 h-full flex flex-col pb-20">
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.3s ease-out forwards;
        }
      `}</style>
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-stone-200 pb-8 flex-shrink-0 gap-6">
        <div className="max-w-3xl">
           <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-widest mb-4">
              Do not try this at home
           </span>
           <h2 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600 mb-4">Bad UI Laboratory</h2>
           <p className="text-stone-600 text-lg font-light leading-relaxed mb-6">
             In this lab we simulate “hostile patterns” and UX errors. 
             Find out why these interfaces feel “wrong”.
           </p>
        </div>
        
        <button
            onClick={() => {
              setShowHints(!showHints);
              setFeedback("");
            }}
            className={`px-6 py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2 focus-visible:outline-none flex items-center gap-2 ${showHints ? 'bg-cta text-white shadow-lg scale-105' : 'bg-white border-2 border-stone-200 text-stone-900 hover:border-stone-900'}`}
          >
            <span>{showHints ? "Analysis active" : "Start analysis"}</span>
            <span className="text-lg">{showHints ? "🔍" : "👁️"}</span>
          </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 flex-1 min-h-0">
        
        {/* Navigation & Controls */}
        <div className="lg:col-span-3 space-y-4">
           <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-4">Test scenarios</h3>
           <div className="flex flex-col gap-2">
             {SCENARIOS.map((scenario, idx) => (
               <button
                 key={scenario.id}
                 onClick={() => { setActiveScenario(idx); setFeedback(""); }}
                 className={`text-left p-4 rounded-lg transition-all border ${
                   activeScenario === idx 
                     ? 'bg-cta text-white border-cta shadow-md' 
                     : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                 }`}
               >
                 <span className="block text-[10px] uppercase font-bold opacity-70 mb-1">Scenario {idx + 1}</span>
                 <span className="font-serif font-bold text-lg">{scenario.title}</span>
               </button>
             ))}
           </div>
        </div>

        {/* The Bad Interface Container */}
        <div className="lg:col-span-6 flex flex-col" aria-label={`Scenario: ${SCENARIOS[activeScenario].title}`}>
          <div className="bg-stone-200/50 p-4 pb-14 md:p-8 md:pb-14 rounded-xl flex justify-center items-center flex-1 min-h-[500px] relative overflow-hidden transition-all duration-500 border border-stone-200">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            <div className={`transition-all duration-500 transform ${showHints ? 'scale-95 grayscale-[0.1]' : 'scale-100'}`}>
               {renderScenarioContent()}
            </div>
            
            <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded border border-stone-200 text-[10px] font-mono text-stone-500">
               Context: {SCENARIOS[activeScenario].context}
            </div>
          </div>
        </div>

        {/* Feedback Panel */}
        <div className="lg:col-span-3 flex flex-col h-full">
          <div className="bg-white p-6 border border-stone-200 h-full flex flex-col rounded-lg shadow-sm relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-full h-1 transition-colors duration-300 ${showHints ? 'bg-rose-500' : 'bg-stone-900'}`}></div>
            
            <div className="mb-6">
              <h3 className="font-bold text-stone-900">Learning objective</h3>
              <p className="text-sm text-stone-600 mt-2 italic leading-relaxed">
                “{SCENARIOS[activeScenario].learningGoal}”
              </p>
            </div>
            
            <div className="flex-1 flex flex-col">
              {!feedback ? (
                  <div className={`flex-1 flex flex-col justify-center items-center text-center p-4 border-2 border-dashed rounded-lg transition-colors ${showHints ? 'border-rose-200 bg-rose-50 text-rose-500' : 'border-stone-100 bg-stone-50/50 text-stone-400'}`}>
                      <span className="text-3xl mb-3 opacity-50" aria-hidden="true">{showHints ? '👆' : '🔍'}</span>
                      <p className="text-xs font-medium uppercase tracking-widest">
                        {showHints ? 'Click elements for analysis' : 'Start the analysis'}
                      </p>
                  </div>
              ) : (
                <div className="bg-stone-50 p-4 border-l-2 border-rose-500 animate-slide-up shadow-sm rounded-r">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500 mb-2 block">
                    Error analysis
                  </span>
                  <p className="text-stone-800 text-sm leading-relaxed font-medium">{feedback}</p>
                </div>
              )}
            </div>
            
            <div className="mt-6 pt-6 border-t border-stone-100 text-xs text-stone-400">
               <p>Click on areas marked red in “Analysis active” mode to see the explanation.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
