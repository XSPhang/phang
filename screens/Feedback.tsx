
import React from 'react';

interface FeedbackProps {
  onBack: () => void;
}

const Feedback: React.FC<FeedbackProps> = ({ onBack }) => {
  return (
    <div className="flex-1 pb-32 overflow-y-auto bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="size-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
          </button>
          <div>
            <h1 className="text-base font-bold leading-tight">Leo's Math Homework</h1>
            <p className="text-xs text-[#66857a] font-medium">Oct 24 • Fractions & Decimals</p>
          </div>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
          <span className="material-symbols-outlined text-2xl">ios_share</span>
        </button>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Homework Canvas Overlay Simulation */}
        <div className="relative">
          <div className="relative bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ38b4DA8d16nHzNQ0xRu6Z5pVx8rtKwSLHGqySUI0MfgFVZj7gEvsrraisUp2kJBk7tRWieB1lW6wCDmKdlZ9oSoRNoBJBsx2BEACWb-1c8Psn-wPxWyIiyS-nS2iMIopWVN0B1SPkvPVrlQ6zoN3om4Jy1H0ejYNyTup5YZb56SHcsDZjqfQZGz0FXHh55k4Ut2zq2m-vGa6QZvcqIll7r_CNSHHr0g4jjntfNEEYJJBzIMDw39fErevY7XzXowVrmL0JnKWRKo" 
              className="w-full aspect-[3/4] object-cover opacity-90 grayscale-[20%]"
              alt="Homework"
            />
            {/* Visual Overlays */}
            <div className="absolute top-[15%] left-[20%] w-[30%] h-[8%] bg-primary/15 border-2 border-primary rounded-md flex items-center justify-end px-2">
              <span className="material-symbols-outlined text-primary text-sm font-bold bg-white rounded-full">check_circle</span>
            </div>
            <div className="absolute top-[32%] left-[18%] w-[35%] h-[8%] bg-error-soft/15 border-2 border-error-soft rounded-md flex items-center justify-end px-2">
              <span className="material-symbols-outlined text-error-soft text-sm font-bold bg-white rounded-full">error</span>
            </div>
            <div className="absolute top-[50%] left-[22%] w-[28%] h-[8%] bg-primary/15 border-2 border-primary rounded-md flex items-center justify-end px-2">
              <span className="material-symbols-outlined text-primary text-sm font-bold bg-white rounded-full">check_circle</span>
            </div>
            
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">zoom_in</span>
              Tap to inspect
            </div>
          </div>
          
          {/* Badge */}
          <div className="absolute -top-3 -right-2 bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-2 border-2 border-primary/20 flex items-center gap-2 transform rotate-3">
            <div className="size-8 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">auto_awesome</span>
            </div>
            <span className="text-xs font-bold pr-2">Great Progress!</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3">
          <div className="flex-1 bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <p className="text-[10px] uppercase tracking-wider font-bold text-[#66857a] mb-1">Accuracy</p>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-extrabold text-primary">8/10</span>
              <span className="text-xs font-medium text-[#66857a] pb-1">Correct</span>
            </div>
          </div>
          <div className="flex-1 bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <p className="text-[10px] uppercase tracking-wider font-bold text-[#66857a] mb-1">Focus Area</p>
            <span className="text-lg font-bold">Simplifying</span>
          </div>
        </div>

        {/* Insights */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold tracking-tight">AI Insights</h2>
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">2 CORRECTIONS</span>
          </div>
          
          <div className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="size-8 rounded-lg bg-error-soft/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-error-soft">lightbulb</span>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-bold">The "Common Denominator" Trap</p>
                <p className="text-sm text-[#66857a] leading-relaxed">
                  In question #4, Leo added the denominators instead of finding a common one. 
                  <span className="font-bold text-[#121715] dark:text-white italic"> 1/2 + 1/3 is not 2/5.</span>
                </p>
                <button className="inline-flex items-center text-xs font-bold text-primary gap-1 pt-1">
                  SHOW HOW TO EXPLAIN <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>

          {/* Suggested Practice */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-primary">Suggested Practice</h3>
              <span className="material-symbols-outlined text-primary">school</span>
            </div>
            <p className="text-sm text-[#66857a]">Practice 3 similar denominator problems to reinforce the concept.</p>
            <button className="w-full bg-primary text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-md shadow-primary/20">
              <span className="material-symbols-outlined text-sm">play_circle</span>
              Start Mini-Quiz
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-4 flex flex-col gap-3">
              <div className="size-8 rounded-full bg-info-soft/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-info-soft text-lg">menu_book</span>
              </div>
              <p className="text-xs font-bold">Ref. Page 42</p>
              <p className="text-[10px] text-[#66857a]">Textbook Section 3.2: Fraction Rules</p>
            </div>
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-4 flex flex-col gap-3">
              <div className="size-8 rounded-full bg-amber-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-amber-500 text-lg">timer</span>
              </div>
              <p className="text-xs font-bold">Est. 5 mins</p>
              <p className="text-[10px] text-[#66857a]">Quick review time for mastery</p>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light via-background-light/95 to-transparent dark:from-background-dark dark:via-background-dark/95 z-40 max-w-md mx-auto">
        <div className="flex items-center gap-3">
          <button className="flex-1 bg-primary text-white font-bold h-14 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-[0.98]">
            <span className="material-symbols-outlined">save</span>
            Save to Portfolio
          </button>
          <button className="size-14 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-[#121715] dark:text-white">
            <span className="material-symbols-outlined">print</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
