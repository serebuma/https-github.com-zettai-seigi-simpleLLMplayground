import React, { useState } from 'react';
import { PromptExample } from '../types';
import { Terminal, Play, CheckCircle2, Copy } from 'lucide-react';

interface Props {
  data: PromptExample;
}

const PromptPlayground: React.FC<Props> = ({ data }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setHasRun(false);
    
    // Simulate API Latency
    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);
    }, 1200);
  };

  return (
    <div className="my-8 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl overflow-hidden group hover:border-cyan-500/30 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-white/5">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-cyan-400" />
          <span className="text-sm font-mono text-cyan-200 uppercase tracking-widest">{data.type} Playground</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
        
        {/* Input Section */}
        <div className="p-6 flex flex-col h-full relative">
          <h4 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Prompt Input</h4>
          
          <div className="relative flex-grow">
            <textarea 
              readOnly 
              value={data.input} 
              className="w-full h-full min-h-[240px] bg-transparent text-gray-300 font-mono text-sm leading-relaxed focus:outline-none resize-y"
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-gray-600 font-mono">Tokens: {Math.ceil(data.input.length / 4)} approx</span>
            <button 
              onClick={handleRun}
              disabled={isRunning}
              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-900 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-[0_0_15px_rgba(8,145,178,0.3)] hover:shadow-[0_0_25px_rgba(8,145,178,0.5)]"
            >
              {isRunning ? (
                <>
                  <div className="animate-spin h-4 w-4 border-2 border-white/20 border-t-white rounded-full"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Play size={16} fill="currentColor" />
                  Generate
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="p-6 bg-black/20 relative flex flex-col">
          <h4 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider flex justify-between items-center">
            <span>Model Output</span>
            {hasRun && <CheckCircle2 size={14} className="text-green-500" />}
          </h4>
          
          <div className={`
            font-mono text-sm leading-relaxed rounded-lg flex-grow p-4 border border-white/5 overflow-x-auto
            ${hasRun ? 'text-green-300 bg-green-900/10 border-green-500/20' : 'text-gray-600 italic'}
            transition-all duration-500
          `}>
             {isRunning ? (
               <span className="animate-pulse">_</span>
             ) : hasRun ? (
               <div className="whitespace-pre-wrap">{data.output}</div>
             ) : (
               "Run the prompt to see the output..."
             )}
          </div>
          
          {hasRun && (
             <div className="absolute bottom-6 right-6">
                <button className="text-gray-500 hover:text-white transition-colors" title="Copy Output">
                  <Copy size={16} />
                </button>
             </div>
          )}
        </div>
      </div>

      {(data.title || data.description) && (
        <div className="px-6 py-4 bg-white/5 border-t border-white/10">
           {data.title && <h3 className="text-lg font-semibold text-white mb-1">{data.title}</h3>}
           {data.description && <p className="text-sm text-gray-400">{data.description}</p>}
        </div>
      )}
    </div>
  );
};

export default PromptPlayground;