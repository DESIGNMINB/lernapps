import React from 'react';
import { Download } from 'lucide-react';
import { 
  UX_LAWS_DATA, 
  GLOSSARY_TERMS, 
  GESTALT_PRINCIPLES, 
  ISO_PRINCIPLES, 
  NIELSEN_HEURISTICS, 
  LITERATURE_ITEMS, 
  LEARNING_GUIDE_2026 
} from '../constants';

export const ContentDownload: React.FC = () => {
  const generateText = () => {
    let text = "UX LEARNING PLATFORM - FULL CONTENT\n";
    text += "=======================================\n\n";
    text += "Generated on: " + new Date().toLocaleDateString('en-GB') + "\n\n";

    // --- NAVIGATION STRUCTURE ---
    text += "STRUCTURE OF THE WEBSITE\n";
    text += "---------------------\n";
    text += "1. HOME (start page)\n";
    text += "2. THEORY & STANDARDS\n";
    text += "   - Fundamentals (usability vs UX)\n";
    text += "   - Heuristics (Nielsen)\n";
    text += "   - Gestalt laws\n";
    text += "   - UX principles (laws)\n";
    text += "   - Perception (psychology)\n";
    text += "   - ISO standards (9241)\n";
    text += "   - Accessibility\n";
    text += "3. PRACTICE & METHODS\n";
    text += "   - Design methods\n";
    text += "   - Evaluation\n";
    text += "   - UX & AI\n";
    text += "4. CAMPUS & INTERACTIVE\n";
    text += "   - Bad UI Lab\n";
    text += "   - Quiz\n";
    text += "   - Literature\n";
    text += "   - Glossary\n\n";

    text += "=======================================\n";
    text += "DETAILED CONTENT\n";
    text += "=======================================\n\n";

    // --- HOME ---
    text += "PAGE: HOME\n";
    text += "-----------\n";
    text += "Headline: Learning UX design - accessibility & UX\n";
    text += "Subtext: Learning module 09\n\n";

    // --- GRUNDLAGEN ---
    text += "PAGE: FUNDAMENTALS\n";
    text += "-----------------\n";
    text += "Headline: Fundamentals of usability & UX\n";
    text += "Intro: Before we go into depth, we need to clarify the terms. What makes a product usable? And what makes it an experience?\n\n";
    
    text += "1. Usability vs. User Experience\n";
    text += "   Usability: the objective, functional part. Refers to how effectively, efficiently and satisfactorily specified users can achieve specified goals in a specified context of use (ISO 9241-11). Question: “Does it work? Can I operate it?”\n";
    text += "   User experience (UX): the subjective, emotional part. Covers all aspects of the users’ experience when interacting with a product, service or system, including emotions, beliefs, preferences and physical reactions (ISO 9241-210). Question: “How does it feel? Is it fun?”\n\n";
    
    text += "2. The 4 pillars (visual)\n";
    text += "   - Usefulness: meets needs & solves problems\n";
    text += "   - Aesthetics: visual design & appeal\n";
    text += "   - Trust: credibility & security\n";
    text += "   - Usability: operability, accessibility, clarity, error tolerance\n\n";
    
    text += "3. Inner factors\n";
    text += "   - Context: time, place, device, environment\n";
    text += "   - Content: relevance, quality, comprehensibility\n";
    text += "   - Emotions: joy, curiosity, anticipation\n\n";

    text += "4. The 5 components of usability (according to Nielsen)\n";
    text += "   - Learnability: how easily can users accomplish basic tasks the first time they encounter the design?\n";
    text += "   - Efficiency: once users have learned the design, how quickly can they perform tasks?\n";
    text += "   - Memorability: when users return after a break, how easily can they find their way again?\n";
    text += "   - Errors: how many errors do users make, how severe are they and how easily can they recover?\n";
    text += "   - Satisfaction: how pleasant is it to use the design?\n\n";

    text += "5. The time factor\n";
    text += "   - Before use (anticipated UX): expectations, brand image.\n";
    text += "   - During use (momentary UX): effective operation, flow.\n";
    text += "   - After use (episodic UX): reflection, memory.\n\n";

    // --- HEURISTIKEN ---
    text += "PAGE: HEURISTICS (NIELSEN'S 10 PRINCIPLES)\n";
    text += "--------------------------------------------\n";
    NIELSEN_HEURISTICS.forEach(h => {
      text += `Nr. ${h.id}: ${h.title}\n`;
      text += `Description: ${h.description}\n`;
      text += `Example: ${h.example}\n\n`;
    });

    // --- GESTALTGESETZE ---
    text += "PAGE: GESTALT LAWS\n";
    text += "---------------------\n";
    GESTALT_PRINCIPLES.forEach(g => {
      text += `Law: ${g.name}\n`;
      text += `Description: ${g.detailedDescription}\n`;
      text += "Examples:\n";
      g.examples.forEach(ex => {
        text += `  - ${ex.context}: ${ex.title} (${ex.description})\n`;
      });
      text += "\n";
    });

    // --- UX LAWS ---
    text += "PAGE: UX PRINCIPLES\n";
    text += "--------------------\n";
    UX_LAWS_DATA.forEach(law => {
      text += `Law: ${law.name} (${law.category})\n`;
      text += `Description: ${law.description}\n`;
      text += `Takeaway: ${law.takeaway}\n\n`;
    });

    // --- ISO NORMEN ---
    text += "PAGE: ISO STANDARDS (DIN EN ISO 9241)\n";
    text += "-----------------------------------\n";
    text += "Part 11: definition of usability (ISO 9241-11)\n\n";
    text += "Part 110: interaction principles (ISO 9241-110)\n";
    ISO_PRINCIPLES.forEach(iso => {
      text += `Principle ${iso.id}: ${iso.title} (German: ${iso.englishTitle})\n`;
      text += `Description: ${iso.description}\n`;
      text += `Example: ${iso.example}\n\n`;
    });

    // --- GLOSSAR ---
    text += "PAGE: GLOSSARY\n";
    text += "--------------\n";
    const sortedGlossary = [...GLOSSARY_TERMS].sort((a, b) => a.term.localeCompare(b.term));
    sortedGlossary.forEach(term => {
      text += `${term.term} [${term.category}]: ${term.definition}\n`;
    });
    text += "\n";

    // --- LITERATUR ---
    text += "PAGE: LITERATURE & SOURCES\n";
    text += "--------------------------\n";
    LITERATURE_ITEMS.forEach(book => {
      text += `Title: ${book.title}\n`;
      text += `Written by: ${book.author} (${book.year})\n`;
      text += `Description: ${book.description}\n`;
      text += `Category: ${book.category}\n\n`;
    });
    
    text += "ONLINE GUIDES 2026\n";
    LEARNING_GUIDE_2026.forEach(section => {
      text += `Phase: ${section.title}\n`;
      text += `Info: ${section.description}\n`;
      section.resources.forEach(res => {
         text += `  - ${res.title}: ${res.description} (${res.url})\n`;
      });
      text += "\n";
    });

    return text;
  };

  const handleDownload = () => {
    const text = generateText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ux-learning-platform-content.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 text-[10px] text-stone-500 hover:text-orange-500 transition-colors mt-2"
      title="Download all content as text"
    >
      <Download size={12} />
      <span>Export content (.txt)</span>
    </button>
  );
};
