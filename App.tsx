import React, { useState, useEffect } from 'react';
import NeuralBackground from './components/NeuralBackground';
import Navigation from './components/Navigation';
import PromptPlayground from './components/PromptPlayground';
import { COURSE_CONTENT } from './constants';
import { PromptExample } from './types';
import { Menu, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  // Flatten contents to find active index comfortably
  const allSections = COURSE_CONTENT.flatMap(c => c.sections);
  const [activeSectionId, setActiveSectionId] = useState(allSections[0].id);
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Find active content
  const activeSection = allSections.find(s => s.id === activeSectionId) || allSections[0];
  const activeChapter = COURSE_CONTENT.find(c => c.sections.some(s => s.id === activeSectionId));
  
  // Navigation handlers
  const activeIndex = allSections.findIndex(s => s.id === activeSectionId);
  const nextSection = allSections[activeIndex + 1];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSectionId]);

  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <NeuralBackground />

      <div className="flex md:flex-row flex-col">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-black/60 backdrop-blur-md sticky top-0 z-40">
           <span className="font-bold text-white tracking-tight">PROMPT ENGINEER</span>
           <button onClick={() => setIsNavOpen(true)} className="p-2 text-gray-300">
             <Menu size={24} />
           </button>
        </div>

        <Navigation 
          chapters={COURSE_CONTENT} 
          activeSection={activeSectionId} 
          onSelectSection={setActiveSectionId}
          isOpen={isNavOpen}
          toggleOpen={() => setIsNavOpen(!isNavOpen)}
        />

        <main className="flex-1 max-w-5xl mx-auto w-full">
          <div className="px-6 py-12 md:px-12 md:py-20">
            
            {/* Breadcrumb */}
            <div className="mb-8 flex items-center gap-2 text-sm font-mono text-cyan-500/80">
              <span className="uppercase tracking-widest">{activeChapter?.title}</span>
              <span>/</span>
              <span className="text-cyan-300">{activeSection.title}</span>
            </div>

            {/* Title */}
            <header className="mb-12 border-b border-white/10 pb-12">
              <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500 mb-6">
                {activeSection.title}
              </h1>
              <div className="h-1 w-20 bg-cyan-500 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.8)]"></div>
            </header>

            {/* Content Renderer */}
            <div className="space-y-8">
              {activeSection.content.map((block, idx) => {
                if (typeof block === 'string') {
                  return (
                    <p key={idx} className="text-lg text-gray-300 leading-relaxed max-w-3xl">
                      {block}
                    </p>
                  );
                } else if ('type' in block && block.type === 'list') {
                   // List renderer
                   const listBlock = block as { type: 'list', items: string[] };
                   return (
                     <ul key={idx} className="space-y-4 my-8 pl-6 border-l-2 border-cyan-900/50">
                        {listBlock.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-300">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                            <span className="text-lg leading-relaxed">{item}</span>
                          </li>
                        ))}
                     </ul>
                   );
                } else {
                  // Playground Renderer
                  return <PromptPlayground key={idx} data={block as PromptExample} />;
                }
              })}
            </div>

            {/* Next Section Navigation */}
            {nextSection && (
              <div className="mt-24 pt-12 border-t border-white/5">
                <button 
                  onClick={() => setActiveSectionId(nextSection.id)}
                  className="group flex items-center justify-between w-full p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="text-left">
                    <span className="text-xs text-gray-500 uppercase tracking-widest block mb-2">Up Next</span>
                    <span className="text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {nextSection.title}
                    </span>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-cyan-900/20 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                    <ArrowRight size={20} />
                  </div>
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;