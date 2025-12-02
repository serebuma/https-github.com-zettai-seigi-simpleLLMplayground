import React from 'react';
import { Chapter } from '../types';
import { ChevronRight, Cpu } from 'lucide-react';

interface Props {
  chapters: Chapter[];
  activeSection: string;
  onSelectSection: (id: string) => void;
  isOpen: boolean;
  toggleOpen: () => void;
}

const Navigation: React.FC<Props> = ({ chapters, activeSection, onSelectSection, isOpen, toggleOpen }) => {
  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleOpen}
      />

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-72 bg-[#0a0a0a] border-r border-white/10 z-50
        transform transition-transform duration-300 ease-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:sticky md:top-0 md:h-screen overflow-y-auto
      `}>
        <div className="p-8 border-b border-white/10">
           <div className="flex items-center gap-3 text-cyan-400 mb-2">
             <div className="p-2 bg-cyan-900/20 rounded-lg">
               <Cpu size={24} />
             </div>
             <span className="font-bold tracking-tighter text-xl text-white">PROMPT<br/>ENGINEER</span>
           </div>
           <p className="text-xs text-gray-500 uppercase tracking-widest mt-2">Interactive Masterclass</p>
        </div>

        <nav className="p-6 space-y-8">
          {chapters.map((chapter) => (
            <div key={chapter.id}>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 pl-3">{chapter.title}</h3>
              <ul className="space-y-1">
                {chapter.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => {
                        onSelectSection(section.id);
                        if (window.innerWidth < 768) toggleOpen();
                      }}
                      className={`
                        w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all duration-200 group
                        ${activeSection === section.id 
                          ? 'bg-cyan-900/20 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.1)] border border-cyan-500/10' 
                          : 'text-gray-400 hover:text-white hover:bg-white/5'}
                      `}
                    >
                      <span>{section.title}</span>
                      {activeSection === section.id && <ChevronRight size={14} />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        
        <div className="p-8 mt-auto border-t border-white/10">
          <div className="text-xs text-gray-600">
            v1.0.0 • Based on <br/>Prompt Engineering Guidelines
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navigation;