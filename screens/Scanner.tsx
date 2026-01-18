
import React, { useEffect, useState } from 'react';

interface ScannerProps {
  onBack: () => void;
  onCapture: () => void;
}

const Scanner: React.FC<ScannerProps> = ({ onBack, onCapture }) => {
  const [mode, setMode] = useState<'single' | 'multi' | 'writing'>('single');
  
  // Simulate scanning line animation
  const [linePos, setLinePos] = useState(50);
  useEffect(() => {
    const interval = setInterval(() => {
      setLinePos(prev => (prev > 100 ? 0 : prev + 1));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-full flex flex-col overflow-hidden bg-black z-50">
      {/* Simulated Camera Feed */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2000&auto=format&fit=crop')` }}
      >
        {/* Viewfinder */}
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="relative h-full w-full border-2 border-white/30 rounded-xl overflow-hidden">
            {/* Corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl"></div>

            {/* Scanning Line */}
            <div 
              className="absolute w-full h-[2px] bg-primary shadow-[0_0_15px_#24a87c] opacity-60"
              style={{ top: `${linePos}%` }}
            />

            {/* AI HUD Elements */}
            <div className="absolute top-1/4 left-1/4 bg-primary/30 border border-primary/50 backdrop-blur-md px-2 py-1 rounded text-[10px] text-white flex items-center gap-1 animate-pulse">
              <span className="material-symbols-outlined text-[12px]">calculate</span> 
              EQ: 2x + 5 = 15
            </div>
            <div className="absolute top-1/3 right-1/4 bg-primary/30 border border-primary/50 backdrop-blur-md px-2 py-1 rounded text-[10px] text-white flex items-center gap-1 animate-pulse" style={{ animationDelay: '0.5s' }}>
              <span className="material-symbols-outlined text-[12px]">spellcheck</span> 
              Grammar Check
            </div>
          </div>
        </div>
      </div>

      {/* Top Nav */}
      <div className="relative z-10 flex items-center p-4 pt-8 justify-between bg-gradient-to-b from-black/80 to-transparent">
        <button 
          onClick={onBack}
          className="flex size-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-white text-lg font-bold">Scan Homework</h2>
        <button className="flex size-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white">
          <span className="material-symbols-outlined">help</span>
        </button>
      </div>

      {/* AI Chips */}
      <div className="relative z-10 flex gap-2 p-4 overflow-x-auto no-scrollbar justify-center">
        {['AI Detecting Math', 'Text Found', 'Lighting: Good'].map((text, i) => (
          <div key={text} className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 px-3">
            <span className="material-symbols-outlined text-primary text-[18px]">
              {i === 0 ? 'center_focus_strong' : i === 1 ? 'description' : 'light_mode'}
            </span>
            <p className="text-white text-xs font-medium">{text}</p>
          </div>
        ))}
      </div>

      {/* Bottom Panel */}
      <div className="mt-auto relative z-10 p-4 space-y-4">
        <div className="flex flex-col items-center mb-2">
          <div className="bg-black/60 backdrop-blur-sm rounded-full px-4 py-1.5 border border-white/10">
            <p className="text-white text-xs font-semibold tracking-wide uppercase">Align homework within the frame</p>
          </div>
        </div>

        <div className="bg-white dark:bg-background-dark rounded-3xl p-4 shadow-2xl flex flex-col gap-4">
          {/* Mode Switcher */}
          <div className="flex h-10 w-full items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5 p-1">
            {(['SINGLE', 'MULTI', 'WRITING'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m.toLowerCase() as any)}
                className={`flex-1 h-full rounded-lg text-xs font-bold transition-all ${
                  mode === m.toLowerCase() ? 'bg-white dark:bg-background-dark shadow-sm text-primary' : 'text-gray-500'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Shutter Controls */}
          <div className="flex items-center justify-between px-4 py-2">
            <button className="flex flex-col items-center gap-1 group">
              <div className="flex size-11 items-center justify-center rounded-full bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined">image</span>
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase">Album</span>
            </button>

            <button 
              onClick={onCapture}
              className="relative flex size-20 items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse" />
              <div className="flex size-16 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 active:scale-90 transition-transform">
                <span className="material-symbols-outlined text-[32px] fill-current" style={{ fontVariationSettings: "'FILL' 1" }}>camera</span>
              </div>
            </button>

            <button className="flex flex-col items-center gap-1 group">
              <div className="flex size-11 items-center justify-center rounded-full bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined">flash_auto</span>
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase">Flash</span>
            </button>
          </div>
        </div>
        
        {/* Pagination dots */}
        <div className="flex justify-center gap-1.5 pb-2">
          <div className="size-1.5 rounded-full bg-white"></div>
          <div className="size-1.5 rounded-full bg-white/40"></div>
          <div className="size-1.5 rounded-full bg-white/40"></div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
