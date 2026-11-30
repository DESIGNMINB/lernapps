import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Eye, Brain, Zap, Layers, RefreshCw, CheckCircle2 } from 'lucide-react';

export const PerceptionView = () => {
  return (
    <div className="space-y-20 animate-fade-in max-w-6xl mx-auto pb-20">
      {/* Header */}
      <header className="border-b border-stone-200 pb-8">
        <span className="inline-block px-3 py-1 rounded-full border border-stone-300 text-xs font-bold uppercase tracking-widest text-stone-600 mb-4">
          Theory
        </span>
        <h1 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600">
          Perception & UX
        </h1>
        <p className="text-stone-600 mt-4 text-lg font-light max-w-3xl">
          Design does not happen on the screen but in the users’ brains. 
          How we take in, filter and process information determines the quality of the user experience.
        </p>
      </header>

      {/* Section 1: Sensation vs Perception */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6 flex items-center gap-3">
            <Eye className="text-stone-400" />
            Seeing is construction
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            Our eyes are not cameras that store an objective image of reality. 
            Instead, our brain filters massively. We see what we <strong>expect</strong> to see (mental models) and what attracts our attention (salience).
          </p>
          <ul className="space-y-3 mt-6">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center shrink-0 mt-0.5 text-stone-600 text-xs font-bold">1</div>
              <p className="text-sm text-stone-600"><strong>Bottom-up process:</strong> Stimulus-driven. A red warning colour automatically attracts the eye.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center shrink-0 mt-0.5 text-stone-600 text-xs font-bold">2</div>
              <p className="text-sm text-stone-600"><strong>Top-down process:</strong> Knowledge-driven. We look for the “shopping cart” at the top right because that is how we learned it.</p>
            </li>
          </ul>
        </div>
        <div className="bg-stone-100 rounded-xl p-8 flex items-center justify-center aspect-square md:aspect-auto h-full relative overflow-hidden">
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
           <div className="relative text-center">
             <div className="inline-flex gap-4 mb-4">
                <div className="w-16 h-16 bg-stone-900 rounded-full animate-pulse"></div>
                <div className="w-16 h-16 bg-stone-300 rounded-full"></div>
             </div>
             <p className="text-xs font-mono uppercase tracking-widest text-stone-500">Figure–ground perception</p>
           </div>
        </div>
      </section>

      {/* Section 2: Interactive Stroop Test */}
      <section className="bg-white border border-stone-200 rounded-2xl p-8 md:p-12 text-stone-800 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-2xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-serif font-bold mb-4">System 1 vs. System 2</h3>
          <p className="text-stone-500 mb-6">
            Daniel Kahneman distinguishes two kinds of thinking. <strong>System 1</strong> is fast, intuitive and automatic. <strong>System 2</strong> is slow, effortful and logical. Good UX should mostly address System 1.
          </p>
          <div className="inline-block bg-stone-50 rounded-lg px-4 py-2 text-sm text-orange-600 border border-stone-200">
            Experiment: the Stroop effect
          </div>
        </div>

        <StroopTest />
      </section>

      {/* Section 3: Visual Hierarchy & Squint Test */}
      <section>
        <div className="max-w-3xl mb-10">
          <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4 flex items-center gap-3">
            <Layers className="text-stone-400" />
            Visual hierarchy & scanning
          </h2>
          <p className="text-stone-700 leading-relaxed">
            Users don’t read web pages, they scan them. Depending on the layout, typical patterns emerge such as the <strong>F-Pattern</strong> (with lots of text) or the <strong>Z-Pattern</strong> (with structured landing pages).
            To test whether the hierarchy works, design teams often use the “squint test”.
          </p>
        </div>

        <SquintTestSimulator />
      </section>
    </div>
  );
};

// --- Sub-Components ---

const StroopTest = () => {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const [currentWord, setCurrentWord] = useState({ text: '', color: '' });
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [timeLeft, setTimeLeft] = useState(10);
  
  const colors = [
    { name: 'RED', value: 'text-red-400' },
    { name: 'BLUE', value: 'text-blue-400' },
    { name: 'GREEN', value: 'text-green-400' },
    { name: 'YELLOW', value: 'text-yellow-400' },
  ];

  const generateRound = () => {
    const textIndex = Math.floor(Math.random() * colors.length);
    let colorIndex = Math.floor(Math.random() * colors.length);
    // Ensure cognitive dissonance mostly (80% chance), but sometimes match
    if (Math.random() > 0.3) {
        while (colorIndex === textIndex) {
            colorIndex = Math.floor(Math.random() * colors.length);
        }
    }
    setCurrentWord({
        text: colors[textIndex].name,
        color: colors[colorIndex].value
    });
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing') {
        if (timeLeft > 0) {
            timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
        } else {
            setGameState('result');
        }
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameState]);

  const startGame = () => {
    setScore({ correct: 0, total: 0 });
    setTimeLeft(10);
    generateRound();
    setGameState('playing');
  };

  const handleAnswer = (selectedColorClass: string) => {
    // Check if the selected color class matches the current word's COLOR (not text)
    const isCorrect = selectedColorClass === currentWord.color;
    setScore(prev => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1
    }));
    generateRound();
  };

  if (gameState === 'intro') {
      return (
          <div className="bg-stone-50 rounded-xl p-8 text-center max-w-lg mx-auto border border-stone-200 shadow-xl">
              <Brain className="w-12 h-12 text-stone-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-stone-800 mb-2">How well does your System 2 work?</h4>
              <p className="text-stone-500 mb-6 text-sm">
                  Click on the <strong>COLOUR</strong> of the word, not on what it says.<br/>
                  (If it says <span className="text-blue-700 font-bold">RED</span>, click on “Blue”).
              </p>
              <button 
                onClick={startGame}
                className="bg-cta hover:bg-cta-hover text-white font-bold py-3 px-8 rounded-full transition-colors flex items-center gap-2 mx-auto"
              >
                  <Zap size={18} /> Start test (10 s)
              </button>
          </div>
      );
  }

  if (gameState === 'result') {
      return (
        <div className="bg-stone-50 rounded-xl p-8 text-center max-w-lg mx-auto border border-stone-200 shadow-xl animate-fade-in">
             <div className="mb-4">
                <div className="text-6xl font-black text-stone-800 mb-2">{score.correct}</div>
                <div className="text-stone-500 text-sm uppercase tracking-widest">Correct answers</div>
             </div>
             <p className="text-stone-500 mb-6 text-sm px-4">
                {score.correct > 8 ? "Very good! Your brain is good at blocking out interference." : "That is the Stroop effect: your brain reads the word automatically faster (System 1) than it can name the colour (System 2)."}
             </p>
             <button 
                onClick={startGame}
                className="text-stone-800 hover:text-orange-600 font-bold underline underline-offset-4 transition-colors flex items-center gap-2 mx-auto"
              >
                  <RefreshCw size={16} /> Try again
              </button>
        </div>
      );
  }

  return (
    <div className="bg-stone-50 rounded-xl p-8 text-center max-w-2xl mx-auto border border-stone-200 shadow-xl">
        <div className="flex justify-between items-center mb-8 text-xs font-mono text-stone-500">
            <span>ZEIT: {timeLeft}s</span>
            <span>SCORE: {score.correct}</span>
        </div>

        <div className="h-32 flex items-center justify-center mb-8 bg-stone-900 rounded-lg border border-stone-800">
            <span className={`text-6xl font-black tracking-wider ${currentWord.color}`}>
                {currentWord.text}
            </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {colors.map((c) => (
                <button
                    key={c.name}
                    onClick={() => handleAnswer(c.value)}
                    className="bg-cta hover:bg-cta-hover active:bg-cta-hover text-white py-4 rounded-lg font-bold transition-all border-b-4 border-black/20 active:border-b-0 active:translate-y-1"
                >
                    {c.name}
                </button>
            ))}
        </div>
    </div>
  );
};

const SquintTestSimulator = () => {
    const [blurLevel, setBlurLevel] = useState(0);

    return (
        <div className="bg-stone-100 p-1 rounded-xl border border-stone-200">
            {/* Controls */}
            <div className="bg-white p-4 rounded-t-lg border-b border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h4 className="font-bold text-stone-900 text-sm">The “squint test”</h4>
                    <p className="text-xs text-stone-500">Increase the blur to see which elements remain dominant.</p>
                </div>
                <div className="flex items-center gap-4 bg-stone-50 px-4 py-2 rounded-full border border-stone-200">
                    <span className="text-xs font-bold text-stone-400">KLAR</span>
                    <input 
                        type="range" 
                        min="0" 
                        max="10" 
                        step="0.5"
                        value={blurLevel}
                        onChange={(e) => setBlurLevel(parseFloat(e.target.value))}
                        className="w-32 accent-orange-600 cursor-pointer"
                    />
                    <span className="text-xs font-bold text-stone-400">UNSCHARF</span>
                </div>
            </div>

            {/* Mock Interface */}
            <div className="p-8 overflow-hidden bg-stone-50 min-h-[400px] relative rounded-b-lg">
                <motion.div 
                    className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border border-stone-200"
                    animate={{ filter: `blur(${blurLevel}px)` }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                    {/* Mock Nav */}
                    <div className="h-16 border-b border-stone-100 flex items-center justify-between px-8">
                        <div className="w-8 h-8 bg-black rounded-full"></div>
                        <div className="hidden md:flex gap-6">
                            <div className="w-16 h-2 bg-stone-200 rounded"></div>
                            <div className="w-16 h-2 bg-stone-200 rounded"></div>
                            <div className="w-16 h-2 bg-stone-200 rounded"></div>
                        </div>
                        <div className="w-24 h-8 bg-stone-100 rounded-full"></div>
                    </div>

                    {/* Mock Hero */}
                    <div className="p-12 md:p-20 text-center">
                         {/* Primary Heading - Should stay visible longest */}
                        <div className="h-12 w-3/4 mx-auto bg-stone-900 mb-6 rounded-lg"></div>
                        
                        {/* Subline */}
                        <div className="h-4 w-1/2 mx-auto bg-stone-300 mb-12 rounded"></div>

                        {/* CTA - Should pop */}
                        <div className="inline-block h-14 w-48 bg-cta rounded-full shadow-lg shadow-[#CC4E00]/30 mb-16"></div>

                        {/* Secondary Elements */}
                        <div className="grid grid-cols-3 gap-8 text-left">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="space-y-3">
                                    <div className="w-10 h-10 bg-stone-100 rounded-lg mb-2"></div>
                                    <div className="w-2/3 h-4 bg-stone-800 rounded"></div>
                                    <div className="w-full h-2 bg-stone-200 rounded"></div>
                                    <div className="w-full h-2 bg-stone-200 rounded"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
                
                {/* Analysis Overlay (appears when blurry) */}
                <div 
                    className={`absolute inset-0 pointer-events-none flex flex-col items-center justify-center transition-opacity duration-500 ${blurLevel > 5 ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="bg-stone-900/90 text-white px-6 py-4 rounded-xl backdrop-blur-md max-w-md text-center shadow-2xl transform translate-y-[-50px]">
                        <div className="flex justify-center mb-2 text-green-400"><CheckCircle2 /></div>
                        <p className="font-bold mb-1">Hierarchy check</p>
                        <p className="text-sm text-stone-300">
                            Can you still see the <span className="text-[#FFB27A] font-bold">orange button</span> and the <span className="text-white font-bold">dark heading</span>? 
                            These are the elements with the highest visual weight.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
