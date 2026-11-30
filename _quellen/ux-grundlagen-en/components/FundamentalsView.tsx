import { MousePointerClick, Lightbulb, Heart, ShieldCheck, Smile, MapPin, FileText } from 'lucide-react';

export const FundamentalsView: React.FC = () => {
  return (
    <div className="space-y-20 animate-fade-in max-w-6xl mx-auto pb-20">
      <header className="border-b border-stone-200 pb-8">
         <span className="inline-block px-3 py-1 rounded-full border border-stone-300 text-xs font-bold uppercase tracking-widest text-stone-600 mb-4">
          Introduction
        </span>
        <h2 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600">Fundamentals of Usability & UX</h2>
        <p className="text-stone-600 mt-4 text-lg font-light max-w-3xl">
          Before we go into depth, we need to clarify the terms. What makes a product usable? And what makes it an experience?
        </p>
      </header>

      {/* Section 1: Definitions & The Big Picture */}
      <section className="space-y-12">
        <div>
          <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">Usability vs. user experience</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg border-l-4 border-stone-900 shadow-sm">
              <h4 className="font-bold text-lg mb-2">Usability</h4>
              <p className="text-sm text-stone-600 italic mb-3">The objective, functional part.</p>
              <p className="text-stone-700 leading-relaxed">
                Refers to how effectively, efficiently and satisfactorily specified users can achieve specified goals in a specified context of use (ISO 9241-11).
                <br/><br/>
                <strong>Question:</strong> “Does it work? Can I operate it?”
              </p>
            </div>
            
            <div className="bg-white border border-stone-200 text-stone-800 p-6 rounded-lg border-l-4 border-orange-500 shadow-lg">
              <h4 className="font-bold text-lg mb-2">User Experience (UX)</h4>
              <p className="text-sm text-stone-500 italic mb-3">The subjective, emotional part.</p>
              <p className="text-stone-600 leading-relaxed">
                Covers all aspects of the users’ experience when interacting with a product, service or system. This includes emotions, beliefs, preferences and physical reactions – before, during and after use.
                <br/><br/>
                <span className="text-stone-500 text-xs">(ISO 9241-210)</span>
                <br/>
                <strong>Question:</strong> “How does it feel? Is it fun?”
              </p>
            </div>
          </div>
        </div>

        {/* Visual: New Mind Map based on user request */}
        <div className="relative grid grid-cols-6 gap-3 xl:block xl:h-[600px] w-full bg-stone-50 rounded-xl border border-stone-200 p-4 md:p-8 overflow-hidden">
           <div className="absolute inset-0 bg-[radial-gradient(#e7e5e4_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
           
           {/* Connecting Lines (SVG) - Enhanced Network */}
           <svg aria-hidden="true" className="hidden xl:block absolute inset-0 w-full h-full pointer-events-none z-0">
              {/* Outer Nodes to Center */}
              <line x1="50%" y1="50%" x2="20%" y2="20%" className="stroke-stone-300 stroke-2" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="80%" y2="20%" className="stroke-stone-300 stroke-2" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="80%" y2="80%" className="stroke-stone-300 stroke-2" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="20%" y2="80%" className="stroke-stone-300 stroke-2" strokeDasharray="4 4" />
              
              {/* Inner Factors to Center (Solid, thinner lines) */}
              <line x1="50%" y1="50%" x2="50%" y2="15%" className="stroke-orange-200 stroke-1" />
              <line x1="50%" y1="50%" x2="10%" y2="50%" className="stroke-orange-200 stroke-1" />
              <line x1="50%" y1="50%" x2="90%" y2="50%" className="stroke-orange-200 stroke-1" />
           </svg>

           {/* CENTER NODE: UX (ohne animate-fade-in: deren Endzustand hebt die Zentrierung per transform auf) */}
           <div className="relative col-span-full justify-self-center my-2 xl:my-0 xl:absolute xl:top-1/2 xl:left-1/2 xl:-translate-x-1/2 xl:-translate-y-1/2 z-30 text-center w-40 h-40 flex flex-col items-center justify-center rounded-full bg-orange-500 text-white shadow-xl ring-4 ring-orange-100">
             <span className="font-serif font-bold text-xl leading-none">User<br/>Experience</span>
             <span className="text-[10px] uppercase tracking-widest mt-1 opacity-90">(UX)</span>
             <span className="text-[10px] mt-2 font-medium bg-orange-600 px-2 py-0.5 rounded-full">The user experience</span>
           </div>

           {/* --- OUTER NODES (The 4 Pillars) --- */}

           {/* NODE 4: Usability (Detailed) - Bottom Left */}
           <div className="relative col-span-full xl:absolute xl:bottom-[5%] xl:left-[10%] z-20 xl:w-48 bg-white p-4 rounded-xl border-l-4 border-stone-900 shadow-lg group hover:scale-105 transition-transform">
              <div className="flex items-center gap-2 mb-2 border-b border-stone-100 pb-2">
                <div className="w-6 h-6 bg-stone-900 rounded flex items-center justify-center text-white">
                  <MousePointerClick size={14} />
                </div>
                <div>
                  <h5 className="font-bold text-stone-900 text-sm">Usability</h5>
                  <p className="text-[11px] xl:text-[9px] text-stone-400 uppercase tracking-wider">Fitness for use</p>
                </div>
              </div>
              <ul className="space-y-1.5">
                {[
                  { label: 'Operability', icon: '✓' },
                  { label: 'Accessibility', icon: '✓' },
                  { label: 'Clarity', icon: '✓' },
                  { label: 'Error tolerance', icon: '✓' }
                ].map((item, i) => (
                   <li key={i} className="text-xs text-stone-600 flex items-center gap-2">
                     <span className="text-green-700 font-bold text-[10px]">{item.icon}</span>
                     {item.label}
                   </li>
                ))}
              </ul>
           </div>

           {/* NODE 1: Utility (Usefulness) - Top Left */}
           <div className="relative col-span-3 sm:max-md:col-span-2 lg:col-span-2 xl:absolute xl:top-[10%] xl:left-[15%] z-20 xl:w-40 bg-white p-4 rounded-xl border border-stone-200 shadow-md text-center group hover:scale-105 transition-transform">
              <div className="w-8 h-8 mx-auto bg-stone-100 rounded-full flex items-center justify-center mb-2 text-stone-600 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                <Lightbulb size={16} />
              </div>
              <h5 className="font-bold text-stone-900 text-sm">Usefulness</h5>
              <p className="text-xs xl:text-[10px] text-stone-500 leading-tight mt-1">Meets needs & solves problems</p>
           </div>

           {/* NODE 2: Aesthetics (Aesthetics) - Top Right */}
           <div className="relative col-span-3 sm:max-md:col-span-2 lg:col-span-2 xl:absolute xl:top-[10%] xl:right-[15%] z-20 xl:w-40 bg-white p-4 rounded-xl border border-stone-200 shadow-md text-center group hover:scale-105 transition-transform">
              <div className="w-8 h-8 mx-auto bg-stone-100 rounded-full flex items-center justify-center mb-2 text-stone-600 group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors">
                <Heart size={16} />
              </div>
              <h5 className="font-bold text-stone-900 text-sm">Aesthetics</h5>
              <p className="text-xs xl:text-[10px] text-stone-500 leading-tight mt-1">Visual design & appeal</p>
           </div>

            {/* NODE 3: Trust (Trust) - Bottom Right */}
           <div className="relative col-span-full sm:max-md:col-span-2 lg:col-span-2 xl:absolute xl:bottom-[10%] xl:right-[15%] z-20 xl:w-40 bg-white p-4 rounded-xl border border-stone-200 shadow-md text-center group hover:scale-105 transition-transform">
              <div className="w-8 h-8 mx-auto bg-stone-100 rounded-full flex items-center justify-center mb-2 text-stone-600 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                <ShieldCheck size={16} />
              </div>
              <h5 className="font-bold text-stone-900 text-sm">Trust</h5>
              <p className="text-xs xl:text-[10px] text-stone-500 leading-tight mt-1">Credibility & security</p>
           </div>

           {/* --- INNER FACTORS (Detailed) --- */}

           {/* FACTOR 1: Context (Top Center) */}
           <div className="relative col-span-full sm:max-md:col-span-2 lg:col-span-2 xl:absolute xl:top-[8%] xl:left-1/2 xl:-translate-x-1/2 z-10 xl:w-36 bg-orange-50/80 backdrop-blur-sm p-3 rounded-lg border border-orange-100 text-center animate-slide-up hover:bg-white hover:shadow-sm transition-all">
             <div className="flex justify-center mb-1 text-orange-500"><MapPin size={14} /></div>
             <h6 className="font-bold text-xs text-stone-800 uppercase tracking-wide mb-1">Context</h6>
             <p className="text-xs xl:text-[9px] text-stone-500 leading-tight">Time, place, device, <br className="hidden sm:block"/>environment</p>
           </div>

           {/* FACTOR 2: Content (Left Center) */}
           <div className="relative col-span-full sm:max-md:col-span-2 lg:col-span-2 xl:absolute xl:top-1/2 xl:left-[5%] xl:-translate-y-1/2 z-10 xl:w-32 bg-orange-50/80 backdrop-blur-sm p-3 rounded-lg border border-orange-100 text-center animate-slide-up hover:bg-white hover:shadow-sm transition-all">
             <div className="flex justify-center mb-1 text-orange-500"><FileText size={14} /></div>
             <h6 className="font-bold text-xs text-stone-800 uppercase tracking-wide mb-1">Content</h6>
             <p className="text-xs xl:text-[9px] text-stone-500 leading-tight">Relevance, quality, <br className="hidden sm:block"/>comprehensibility</p>
           </div>

           {/* FACTOR 3: Emotions (Right Center) */}
           <div className="relative col-span-full sm:max-md:col-span-2 lg:col-span-2 xl:absolute xl:top-1/2 xl:right-[5%] xl:-translate-y-1/2 z-10 xl:w-32 bg-orange-50/80 backdrop-blur-sm p-3 rounded-lg border border-orange-100 text-center animate-slide-up hover:bg-white hover:shadow-sm transition-all">
             <div className="flex justify-center mb-1 text-orange-500"><Smile size={14} /></div>
             <h6 className="font-bold text-xs text-stone-800 uppercase tracking-wide mb-1">Emotions</h6>
             <p className="text-xs xl:text-[9px] text-stone-500 leading-tight">Joy, curiosity, <br className="hidden sm:block"/>anticipation</p>
           </div>

        </div>
      </section>

      {/* Section 2: Subfields of Usability (Nielsen) */}
      <section>
        <h3 className="text-3xl font-serif font-bold text-stone-900 mb-10 text-center">The 5 components of usability</h3>
        <p className="text-center text-stone-600 max-w-2xl mx-auto mb-12">
          According to Jakob Nielsen, usability can be divided into five central quality components. A system is “usable” if it meets these criteria.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
           {/* Component 1 */}
           <div className="bg-white border border-stone-200 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group">
             <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-stone-900 group-hover:text-white transition-colors">
               🚀
             </div>
             <h4 className="font-bold text-stone-900 mb-2">Learnability</h4>
             <p className="text-xs text-stone-600 leading-relaxed">
               How easily can users accomplish basic tasks the first time they encounter the design?
             </p>
           </div>

           {/* Component 2 */}
           <div className="bg-white border border-stone-200 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group">
             <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-stone-900 group-hover:text-white transition-colors">
               ⚡
             </div>
             <h4 className="font-bold text-stone-900 mb-2">Efficiency</h4>
             <p className="text-xs text-stone-600 leading-relaxed">
               Once users have learned the design, how quickly can they perform tasks?
             </p>
           </div>

           {/* Component 3 */}
           <div className="bg-white border border-stone-200 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group">
             <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-stone-900 group-hover:text-white transition-colors">
               🧠
             </div>
             <h4 className="font-bold text-stone-900 mb-2">Memorability</h4>
             <p className="text-xs text-stone-600 leading-relaxed">
               When users return after a break, how easily can they find their way again?
             </p>
           </div>

           {/* Component 4 */}
           <div className="bg-white border border-stone-200 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group">
             <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-stone-900 group-hover:text-white transition-colors">
               🛡️
             </div>
             <h4 className="font-bold text-stone-900 mb-2">Errors</h4>
             <p className="text-xs text-stone-600 leading-relaxed">
               How many errors do users make, how severe are they and how easily can they recover?
             </p>
           </div>

           {/* Component 5 */}
           <div className="bg-white border border-stone-200 p-6 rounded-xl hover:shadow-lg transition-all hover:-translate-y-1 group">
             <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-stone-900 group-hover:text-white transition-colors">
               ❤️
             </div>
             <h4 className="font-bold text-stone-900 mb-2">Satisfaction</h4>
             <p className="text-xs text-stone-600 leading-relaxed">
               How pleasant is it to use the design? (The most subjective part of usability.)
             </p>
           </div>
        </div>
      </section>

      {/* Interactive Time-Context Visual */}
      <section className="bg-white border border-stone-200 rounded-2xl p-8 text-stone-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 bg-orange-600/10 rounded-full blur-3xl"></div>
        
        <h3 className="text-2xl font-serif font-bold mb-8 relative z-10">The time factor</h3>
        
        <div className="flex flex-col md:flex-row gap-4 relative z-10">
          <div className="flex-1 p-6 border border-stone-200 rounded-lg bg-stone-50 hover:bg-stone-100 transition-colors">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-widest block mb-2">Before use</span>
            <h4 className="text-xl font-bold text-stone-800 mb-2">Anticipated UX</h4>
            <p className="text-sm text-stone-500">
              Expectations, brand image, anticipation or scepticism.
              <br/><em className="text-stone-500">“That looks complicated …”</em>
            </p>
          </div>

          <div className="flex items-center justify-center text-stone-500 transform rotate-90 md:rotate-0">
             ➜
          </div>

          <div className="flex-1 p-6 border-2 border-orange-500/50 rounded-lg bg-stone-50 shadow-sm transform md:scale-105">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest block mb-2">During use</span>
            <h4 className="text-xl font-bold text-stone-800 mb-2">Momentary UX</h4>
            <p className="text-sm text-stone-600">
              This is where <strong>usability</strong> happens. Effective operation, flow or frustration.
              <br/><em className="text-stone-500">“Wow, that was quick!”</em>
            </p>
          </div>

          <div className="flex items-center justify-center text-stone-500 transform rotate-90 md:rotate-0">
             ➜
          </div>

          <div className="flex-1 p-6 border border-stone-200 rounded-lg bg-stone-50 hover:bg-stone-100 transition-colors">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-widest block mb-2">After use</span>
            <h4 className="text-xl font-bold text-stone-800 mb-2">Episodic UX</h4>
            <p className="text-sm text-stone-500">
              Reflection, memory, recommendation.
              <br/><em className="text-stone-500">“I would use that again.”</em>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
