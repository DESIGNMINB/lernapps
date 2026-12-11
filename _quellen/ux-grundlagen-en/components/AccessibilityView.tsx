import React, { useState } from 'react';
import { Eye, MousePointer, Ear, ShieldCheck, CheckCircle2, AlertCircle, ExternalLink, BookOpen, Scale, Globe, FileText, Flag, Landmark } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const AccessibilityView: React.FC = () => {
  // --- State for Interactive Challenges ---
  
  // 1. Contrast Challenge
  const [textLightness, setTextLightness] = useState(90); // 90% lightness (very light grey)
  const getContrastColor = (l: number) => `hsl(0, 0%, ${l}%)`;
  const isContrastPass = textLightness <= 40; // Roughly passes visual check for dark on light
  
  // Helper to calculate estimated contrast ratio (White background vs Grey text)
  // Formula for relative luminance of grey: L = (lightness / 100)^2.2 (approx)
  // Contrast = (L1 + 0.05) / (L2 + 0.05)
  // White L1 = 1.0. Text L2 varies.
  const getContrastRatio = (l: number) => {
    // Simplified luminance approximation for greyscale
    // sRGB component = l / 100
    // Linearizing (approximate for demo)
    const val = l / 100;
    // Relative luminance of the text (on black-white scale)
    const L_text = val > 0.03928 ? Math.pow((val + 0.055) / 1.055, 2.4) : val / 12.92;
    
    // Background is White (L=1)
    const ratio = 1.05 / (L_text + 0.05);
    return ratio.toFixed(2);
  };
  
  const getHexCode = (l: number) => {
    const v = Math.round((l / 100) * 255).toString(16).padStart(2, '0');
    return `#${v}${v}${v}`;
  };

  // 2. Touch Target Challenge
  const [buttonSize, setButtonSize] = useState(24); // 24px (too small)
  const isTouchTargetPass = buttonSize >= 44; // 44px is standard min size

  // 3. Alt Text Challenge
  const defaultAltText = "Describe the image here …";
  const [altText, setAltText] = useState(defaultAltText);
  const isAltTextPass = altText.length > 15 && altText !== defaultAltText; // Simple heuristic for descriptive text

  return (
    <div className="max-w-5xl mx-auto pb-24 animate-fade-in pr-2">
      
      {/* Header */}
      <div className="mb-10 border-b border-stone-200 pb-6">
        <h2 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-2">
          Design for all
        </h2>
        <h1 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600 mb-4">
          Accessibility
        </h1>
        <div className="space-y-4 text-lg text-stone-600 max-w-4xl leading-relaxed">
          <p>
            Accessibility (“a11y” for short) means designing products, services and environments so that people with different abilities can use them without restriction. This includes people with visual, auditory, motor and cognitive impairments.
          </p>
          <p>
            Accessible design is not an optional feature but a basic requirement of modern web design. It improves the user experience (UX) for all users – including those without permanent impairments (e.g. in bright sunlight or in noisy environments). It is also required by law in many countries (e.g. by the Accessibility Strengthening Act in Germany).
          </p>
        </div>
      </div>

      {/* Legal Framework Visual */}
      <section className="mb-20 relative bg-stone-50 rounded-2xl border border-stone-200 p-8 overflow-hidden">
         <div className="absolute inset-0 bg-[radial-gradient(#e7e5e4_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
         <h3 className="text-xl font-bold text-stone-900 mb-8 relative z-10 text-center">Legal foundations & standards</h3>
         
         <div className="relative h-[700px] w-full max-w-4xl mx-auto hidden xl:block">
            {/* SVG Connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
               <defs>
                 <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                   <polygon points="0 0, 10 3.5, 0 7" fill="#a8a29e" />
                 </marker>
               </defs>
               
               {/* Center to Top (BFSG) */}
               <path d="M448 300 Q 448 200 448 160" fill="none" stroke="#d6d3d1" strokeWidth="2" markerEnd="url(#arrowhead)" />
               
               {/* Center to Top-Right (BITV) */}
               <path d="M500 320 Q 600 300 700 80" fill="none" stroke="#d6d3d1" strokeWidth="2" markerEnd="url(#arrowhead)" />
               
               {/* Center to Bottom-Right (BGG) */}
               <path d="M500 380 Q 600 400 700 500" fill="none" stroke="#d6d3d1" strokeWidth="2" markerEnd="url(#arrowhead)" />
               
               {/* Center to Bottom-Left (WCAG/EU) */}
               <path d="M350 380 Q 250 450 200 520" fill="none" stroke="#d6d3d1" strokeWidth="2" markerEnd="url(#arrowhead)" />
               
               {/* Circular Dependencies */}
               {/* EU to DIN */}
               <path d="M150 500 Q 100 400 150 250" fill="none" stroke="#a8a29e" strokeWidth="1" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
               
               {/* DIN to BFSG */}
               <path d="M250 180 Q 300 100 400 100" fill="none" stroke="#a8a29e" strokeWidth="1" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />

               {/* W3C/WCAG to Norms */}
               <path d="M650 550 Q 500 650 350 500" fill="none" stroke="#a8a29e" strokeWidth="1" strokeDasharray="5,5" />
            </svg>

            {/* CENTER: digital accessibility */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-white border-4 border-stone-900 shadow-xl flex items-center justify-center z-20">
               <div className="text-center p-4">
                 <h4 className="text-lg font-serif font-bold text-stone-900 leading-tight">Digital<br/>accessi-<br/>bility</h4>
               </div>
            </div>

            {/* TOP CENTER: BFSG */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-56 bg-white p-4 rounded-xl border border-stone-300 shadow-md z-10">
               <div className="flex items-start gap-3">
                 <div className="bg-stone-100 p-2 rounded text-stone-600 font-serif font-bold text-xl">§</div>
                 <div>
                   <h5 className="font-bold text-stone-900 text-sm">BFSG</h5>
                   <p className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 leading-tight break-words hyphens-auto">Accessibility<br/>Strengthening Act</p>
                   <p className="text-[10px] text-stone-600 leading-tight">
                     Applies since 28 June 2025.<br/>For certain products & consumer services.
                   </p>
                 </div>
               </div>
            </div>

            {/* TOP RIGHT: BITV 2.0 */}
            <div className="absolute top-10 right-0 w-56 bg-white p-4 rounded-xl border border-stone-300 shadow-md z-10">
               <div className="flex items-start gap-3">
                 <div className="bg-stone-100 p-2 rounded text-stone-600 font-serif font-bold text-xl">§</div>
                 <div>
                   <h5 className="font-bold text-stone-900 text-sm">BITV 2.0</h5>
                   <p className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 leading-tight">Accessible IT Ordinance (BITV)</p>
                   <p className="text-[10px] text-stone-600 leading-tight">
                     Ordinance for federal public bodies.
                   </p>
                 </div>
               </div>
            </div>



            {/* BOTTOM RIGHT: BGG */}
            <div className="absolute bottom-1/4 right-0 w-56 bg-white p-4 rounded-xl border border-stone-300 shadow-md z-10">
               <div className="flex items-start gap-3">
                 <div className="bg-stone-100 p-2 rounded text-stone-600 font-serif font-bold text-xl">§</div>
                 <div>
                   <h5 className="font-bold text-stone-900 text-sm">BGG</h5>
                   <p className="text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 leading-tight break-words hyphens-auto">Disability Equality<br/>Act</p>
                   <p className="text-[10px] text-stone-600 leading-tight">
                     Aim: eliminate discrimination.
                   </p>
                 </div>
               </div>
            </div>

            {/* BOTTOM CENTER/RIGHT: WCAG & W3C */}
            <div className="absolute bottom-5 right-1/4 w-80 bg-white p-5 rounded-xl border-l-4 border-stone-900 shadow-lg z-10 flex gap-4">
               <div>
                 <Globe className="text-stone-800 mb-2" />
                 <h5 className="font-bold text-stone-900 text-lg">W3C</h5>
                 <p className="text-[10px] text-stone-500">World Wide Web Consortium</p>
               </div>
               <div className="border-l border-stone-100 pl-4">
                 <h5 className="font-bold text-stone-900">WCAG</h5>
                 <p className="text-xs text-stone-600 leading-tight mb-2">Web Content Accessibility Guidelines</p>
                 <div className="bg-stone-100 rounded px-2 py-1 inline-block text-[10px] font-mono">ARIA Standards</div>
               </div>
            </div>

            {/* BOTTOM LEFT: EU */}
            <div className="absolute bottom-10 left-10 w-56 bg-white p-4 rounded-xl border border-blue-100 shadow-md z-10">
               <div className="flex items-center gap-3 mb-2">
                 <div className="relative w-12 h-12 flex items-center justify-center">
                    {/* Simplified EU Stars */}
                    <div className="absolute inset-0 rounded-full border-2 border-blue-600 border-dashed animate-spin-slow opacity-20"></div>
                    <span className="font-bold text-blue-800">EU</span>
                 </div>
                 <h5 className="font-bold text-stone-900">European Accessibility Act</h5>
               </div>
               <p className="text-xs text-stone-600">EU directive harmonising legislation.</p>
            </div>

            {/* TOP LEFT: DIN Norms */}
            <div className="absolute top-20 left-10 w-56 bg-stone-100 p-4 rounded-md border border-stone-300 shadow-inner z-10 font-mono">
               <div className="flex justify-between items-start mb-2 border-b border-stone-300 pb-2">
                 <span className="font-bold text-stone-900">DIN EN 301549</span>
                 <FileText size={16} className="text-stone-500"/>
               </div>
               <p className="text-xs text-stone-700">
                 European standard for digital accessibility.
               </p>
               <div className="mt-2 text-[10px] text-stone-500">
                 References WCAG 2.1 AA
               </div>
            </div>

            {/* DIN Logo/Institute */}
            <div className="absolute top-5 left-5">
               <div className="border-2 border-stone-900 p-1 inline-block">
                 <span className="font-bold text-xl block leading-none">DIN</span>
               </div>
            </div>

         </div>

         {/* Mobile Fallback (List View) */}
         <div className="xl:hidden space-y-6">
            <div className="bg-white p-4 rounded-xl border-l-4 border-stone-900 shadow-sm">
               <h4 className="font-bold text-stone-900">BFSG (private sector)</h4>
               <p className="text-sm text-stone-600 mt-1">German Accessibility Strengthening Act. Applies since 28 June 2025 to certain products and consumer services, such as e-commerce and banking; micro-enterprises providing services are exempt.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border-l-4 border-stone-400 shadow-sm">
               <h4 className="font-bold text-stone-900">BITV 2.0 (public authorities)</h4>
               <p className="text-sm text-stone-600 mt-1">Ordinance for federal public bodies; refers to harmonised standards such as EN 301 549 (WCAG criteria up to AA). State law applies to the Länder and municipalities.</p>
            </div>
             <div className="bg-white p-4 rounded-xl border-l-4 border-blue-500 shadow-sm">
               <h4 className="font-bold text-stone-900">DIN EN 301549 & WCAG</h4>
               <p className="text-sm text-stone-600 mt-1">The technical standards that define HOW accessibility is implemented.</p>
            </div>
         </div>

      </section>

      {/* The 4 Principles (POUR) */}
      <section className="mb-16">
        <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-3">
            <span className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
            The 4 principles of WCAG (POUR)
        </h2>
        <p className="text-stone-600 mb-6 max-w-3xl">
            The Web Content Accessibility Guidelines (WCAG) are based on four basic principles that ensure content is accessible to everyone.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-stone-900"><Eye size={20} /></div>
                    <h3 className="font-bold text-lg text-stone-900">1. Perceivable</h3>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">
                    Information and user interface components must be presented to users in ways they can perceive. Nothing may be “invisible” to their senses.
                    <br/><br/>
                    <strong>Examples:</strong> Alternative texts for images, subtitles for videos, sufficient contrast, adjustable text sizes.
                </p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-stone-900"><MousePointer size={20} /></div>
                    <h3 className="font-bold text-lg text-stone-900">2. Operable</h3>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">
                   User interface components and navigation must be operable. The interaction must not require abilities that users do not have.
                    <br/><br/>
                    <strong>Examples:</strong> Full keyboard operability, enough time for input, no content that can cause seizures (flashing).
                </p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-stone-900"><Ear size={20} /></div>
                    <h3 className="font-bold text-lg text-stone-900">3. Understandable</h3>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">
                    Information and the operation of the user interface must be understandable. Users must be able to understand how the interface works.
                    <br/><br/>
                    <strong>Examples:</strong> Readable language, predictability (consistency), input assistance, error prevention.
                </p>
            </div>
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-100">
                <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-stone-900"><ShieldCheck size={20} /></div>
                    <h3 className="font-bold text-lg text-stone-900">4. Robust</h3>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">
                    Content must be robust enough to be interpreted reliably by a wide variety of user agents (browsers, screen readers, braille displays).
                    <br/><br/>
                    <strong>Examples:</strong> Valid HTML code, correct use of ARIA attributes, compatibility with future technologies.
                </p>
            </div>
        </div>
      </section>

      {/* Interactive Lab Section */}
      <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-3">
        <span className="bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
        Accessibility Lab: Fix the UX
      </h2>
      
      <div className="space-y-12 mb-16">
        
        {/* Challenge 1: Contrast */}
        <div className="border border-stone-200 rounded-xl overflow-hidden shadow-sm bg-white">
          <div className="p-4 bg-stone-100 border-b border-stone-200 flex justify-between items-center">
            <h3 className="font-bold text-stone-800">Challenge 1: legibility & contrast</h3>
            {isContrastPass ? 
              <span className="flex items-center gap-1 text-emerald-600 text-sm font-bold bg-emerald-50 px-3 py-1 rounded-full"><CheckCircle2 size={16}/> WCAG AA met</span> :
              <span className="flex items-center gap-1 text-rose-700 text-sm font-bold bg-rose-50 px-3 py-1 rounded-full"><AlertCircle size={16}/> Contrast too low</span>
            }
          </div>
          <div className="p-8 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-sm text-stone-500">
                Text with low contrast is illegible for people with visual impairments or on a display in sunlight. Increase the contrast until the text is easy to read.
              </p>
              <div>
                <label htmlFor="a11y-text-lightness" className="text-xs font-bold uppercase tracking-widest text-stone-500 block mb-2">Adjust text lightness</label>
                <input 
                  id="a11y-text-lightness"
                  type="range" 
                  min="0" 
                  max="95" 
                  value={textLightness} 
                  aria-valuetext={`${textLightness} % lightness, contrast ${getContrastRatio(textLightness)} : 1`}
                  onChange={(e) => setTextLightness(parseInt(e.target.value))}
                  className="w-full accent-stone-900 cursor-pointer h-2 bg-stone-200 rounded-lg appearance-none"
                />
              </div>
            </div>
            
            <div className="h-40 flex flex-col items-center justify-center rounded-lg border border-stone-200 bg-white shadow-inner text-center p-6">
              <p 
                className="text-2xl font-serif font-bold transition-colors duration-300"
                style={{ color: getContrastColor(textLightness) }}
              >
                “Make it legible.”
              </p>
              <p className="mt-2 text-xs text-stone-400 font-mono" aria-live="polite">
                Hex: {getHexCode(textLightness)} | Ratio: {getContrastRatio(textLightness)}:1
              </p>
            </div>
          </div>
        </div>

        {/* Challenge 2: Touch Targets */}
        <div className="border border-stone-200 rounded-xl overflow-hidden shadow-sm bg-white">
          <div className="p-4 bg-stone-100 border-b border-stone-200 flex justify-between items-center">
            <h3 className="font-bold text-stone-800">Challenge 2: touch targets (Fitts's law)</h3>
            {isTouchTargetPass ? 
              <span className="flex items-center gap-1 text-emerald-600 text-sm font-bold bg-emerald-50 px-3 py-1 rounded-full"><CheckCircle2 size={16}/> Touch-Friendly ({buttonSize}px)</span> :
              <span className="flex items-center gap-1 text-rose-700 text-sm font-bold bg-rose-50 px-3 py-1 rounded-full"><AlertCircle size={16}/> Zu klein ({buttonSize}px)</span>
            }
          </div>
          <div className="p-8 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-sm text-stone-500">
                Small buttons frustrate users on mobile devices (“fat finger problem”). Apple recommends at least 44 × 44 pt, Google 48 × 48 dp. WCAG 2.2 requires at least 24 × 24 CSS pixels at level AA.
              </p>
              <div>
                <label htmlFor="a11y-button-size" className="text-xs font-bold uppercase tracking-widest text-stone-500 block mb-2">Scale button size</label>
                <input 
                  id="a11y-button-size"
                  type="range" 
                  min="20" 
                  max="64" 
                  value={buttonSize} 
                  aria-valuetext={`${buttonSize} px, ${isTouchTargetPass ? 'touch-friendly' : 'too small'}`}
                  onChange={(e) => setButtonSize(parseInt(e.target.value))}
                  className="w-full accent-stone-900 cursor-pointer h-2 bg-stone-200 rounded-lg appearance-none"
                />
              </div>
            </div>
            
            <div className="h-40 flex items-center justify-center rounded-lg border border-stone-200 bg-stone-50 shadow-inner p-6 relative">
               {/* Reference Grid */}
               <div className="absolute inset-0 grid grid-cols-[repeat(auto-fill,10px)] grid-rows-[repeat(auto-fill,10px)] opacity-10 pointer-events-none">
                  {Array.from({ length: 100 }).map((_, i) => <div key={i} className="border-r border-b border-stone-900"></div>)}
               </div>

               <div className="flex gap-4 items-center">
                  <button 
                    className="bg-cta text-white rounded shadow-lg transition-all flex items-center justify-center hover:bg-cta-hover"
                    style={{ width: `${buttonSize}px`, height: `${buttonSize}px` }}
                    aria-label="Demo Button"
                  >
                    Tap
                  </button>
                  <button 
                    className="border border-stone-300 bg-white text-stone-900 rounded shadow-sm transition-all flex items-center justify-center hover:bg-stone-50"
                    style={{ width: `${buttonSize}px`, height: `${buttonSize}px` }}
                    aria-label="Demo button secondary"
                  >
                    Tap
                  </button>
               </div>
            </div>
          </div>
        </div>

        {/* Challenge 3: Alt Text */}
        <div className="border border-stone-200 rounded-xl overflow-hidden shadow-sm bg-white">
          <div className="p-4 bg-stone-100 border-b border-stone-200 flex justify-between items-center">
            <h3 className="font-bold text-stone-800">Challenge 3: screen reader context</h3>
            {isAltTextPass ? 
              <span className="flex items-center gap-1 text-emerald-600 text-sm font-bold bg-emerald-50 px-3 py-1 rounded-full"><CheckCircle2 size={16}/> Helpful</span> :
              <span className="flex items-center gap-1 text-rose-700 text-sm font-bold bg-rose-50 px-3 py-1 rounded-full"><AlertCircle size={16}/> Not meaningful</span>
            }
          </div>
          <div className="p-8 grid md:grid-cols-2 gap-8">
            <div className="flex flex-col justify-center">
               <div className="rounded-lg overflow-hidden border border-stone-200 shadow-md relative group h-64 w-full bg-stone-100">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1656332694386-3dd2734e63c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1vZGVybiUyMGFydCUyMHNjdWxwdHVyZXxlbnwxfHx8fDE3NzAwMjU4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt={altText}
                    className="w-full h-full object-cover"
                  />
                  {/* Screenreader Simulation Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm text-white p-3 transform translate-y-full group-hover:translate-y-0 transition-transform">
                     <p className="text-xs font-mono text-emerald-400 mb-1">Screen reader output:</p>
                     <p className="font-mono text-sm">
                       “Image: {altText || 'Filename_IMG_2094.jpg'}”
                     </p>
                  </div>
               </div>
               <p className="text-xs text-stone-400 text-center mt-2">Hover over the image for a screen reader preview</p>
            </div>
            
            <div className="space-y-4 flex flex-col justify-center">
              <p className="text-sm text-stone-500">
                Blind people rely on the “alt text”. An empty or poor text (“Image”) does not help. Describe what can be seen in the image and what mood it conveys.
              </p>
              
              <div className="space-y-2">
                <label htmlFor="a11y-alt-text" className="text-xs font-bold uppercase tracking-widest text-stone-500">Enter alt text</label>
                <textarea
                  id="a11y-alt-text"
                  value={altText}
                  onFocus={() => {
                    if (altText === defaultAltText) setAltText("");
                  }}
                  onBlur={() => {
                    if (altText === "") setAltText(defaultAltText);
                  }}
                  onChange={(e) => setAltText(e.target.value)}
                  className={`w-full border rounded-lg p-3 text-sm focus:ring-2 focus:outline-none transition-all ${isAltTextPass ? 'border-emerald-500 focus:ring-emerald-200' : 'border-rose-300 focus:ring-rose-200'}`}
                  rows={3}
                />
                <div className="flex justify-between text-xs">
                   <span className={altText.length === 0 || altText === defaultAltText ? "text-stone-400" : isAltTextPass ? "text-emerald-600 font-bold" : "text-rose-500"}>
                     {altText.length === 0 || altText === defaultAltText ? "No text yet" : isAltTextPass ? "Good description!" : "Zu kurz / unspezifisch"}
                   </span>
                </div>
              </div>
              
              <div className="bg-stone-50 p-3 rounded text-xs text-stone-500 italic">
                Tip: "An abstract, organic sculpture of light stone in front of a soft, beige background. The shape is reminiscent of flowing water."
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Further Links Section */}
      <section className="bg-stone-100 rounded-xl p-8 border border-stone-200">
        <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-2">
            <BookOpen className="text-stone-700" />
            Further resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="https://www.w3.org/WAI/WCAG21/quickref/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 p-4 bg-white rounded-lg border border-stone-200 hover:border-stone-400 hover:shadow-md transition-all">
                <div className="mt-1 bg-stone-100 p-2 rounded text-stone-600 group-hover:bg-stone-900 group-hover:text-white transition-colors">
                    <ExternalLink size={18} />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900 group-hover:underline">WCAG Quick Reference</h3>
                    <p className="text-sm text-stone-600 mt-1">The official W3C quick reference for the Web Content Accessibility Guidelines. An indispensable tool.</p>
                </div>
            </a>
            <a href="https://www.a11yproject.com/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 p-4 bg-white rounded-lg border border-stone-200 hover:border-stone-400 hover:shadow-md transition-all">
                <div className="mt-1 bg-stone-100 p-2 rounded text-stone-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                    <ExternalLink size={18} />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900 group-hover:underline">The A11Y Project</h3>
                    <p className="text-sm text-stone-600 mt-1">A community-driven initiative to make web accessibility easier and more understandable.</p>
                </div>
            </a>
            <a href="https://webaim.org/resources/contrastchecker/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 p-4 bg-white rounded-lg border border-stone-200 hover:border-stone-400 hover:shadow-md transition-all">
                <div className="mt-1 bg-stone-100 p-2 rounded text-stone-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ExternalLink size={18} />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900 group-hover:underline">WebAIM Contrast Checker</h3>
                    <p className="text-sm text-stone-600 mt-1">The standard tool for checking colour contrast according to WCAG AA and AAA.</p>
                </div>
            </a>
             <a href="https://bitvtest.de/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 p-4 bg-white rounded-lg border border-stone-200 hover:border-stone-400 hover:shadow-md transition-all">
                <div className="mt-1 bg-stone-100 p-2 rounded text-stone-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ExternalLink size={18} />
                </div>
                <div>
                    <h3 className="font-bold text-stone-900 group-hover:underline">BITV test</h3>
                    <p className="text-sm text-stone-600 mt-1">Procedure for testing the accessibility of web offerings based on the German Accessible Information Technology Ordinance.</p>
                </div>
            </a>
        </div>
      </section>

      {/* Verweis auf das vertiefende Lernmodul */}
      <aside className="rounded-xl border border-orange-200 bg-orange-50 p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Explore further</p>
        <p className="mt-2 text-stone-700 leading-relaxed">Accessibility for individual design areas: legibility and type in Typography, contrast and colour vision deficiency in Colour Design, screen readers, target sizes and accessibility law for apps in UX &amp; Evaluation.</p>
        <div className="mt-4 flex flex-wrap gap-3"><a href="../typografie/exercise-09.html" className="inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Typography →</a><a href="../farbgestaltung/#barrierefreiheit" className="inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Colour Design →</a><a href="../ux-evaluation/#zugang" className="inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">UX &amp; Evaluation →</a></div>
      </aside>

    </div>
  );
};
