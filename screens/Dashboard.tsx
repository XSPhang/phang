
import React from 'react';
import { Child, Assignment } from '../types';

const CHILDREN: Child[] = [
  { id: '1', name: 'Leo', avatar: 'https://picsum.photos/id/64/150/150', assignmentCount: 4 },
  { id: '2', name: 'Mia', avatar: 'https://picsum.photos/id/65/150/150', assignmentCount: 2 },
];

const ASSIGNMENTS: Assignment[] = [
  { id: '1', title: 'Advanced Geometry P.42', due: 'Due Today • 4:00 PM', status: 'TODO', type: 'MATH' },
  { id: '2', title: 'English Essay: Moby Dick', due: 'Submitted 2h ago', status: 'CHECKING', type: 'ENGLISH', aiVerified: true },
  { id: '3', title: 'History Flashcards', due: 'Grade: A+', status: 'COMPLETED', type: 'HISTORY' },
];

interface DashboardProps {
  onScan: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onScan }) => {
  return (
    <div className="flex-1 pb-32 overflow-y-auto">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex size-12 items-center">
            <div 
              className="w-10 h-10 bg-center bg-no-repeat bg-cover rounded-full border-2 border-primary/20" 
              style={{ backgroundImage: `url('https://picsum.photos/id/66/100/100')` }}
            />
          </div>
          <div className="flex-1 px-2">
            <p className="text-xs text-[#66857a] font-medium">Welcome back,</p>
            <h2 className="text-[#121715] dark:text-white text-lg font-bold leading-tight">Sarah Jenkins</h2>
          </div>
          <button className="relative flex size-10 items-center justify-center rounded-xl bg-white dark:bg-slate-800 shadow-sm">
            <span className="material-symbols-outlined text-[#121715] dark:text-white">notifications</span>
            <span className="absolute top-2.5 right-2.5 flex h-2 w-2 rounded-full bg-accent-coral"></span>
          </button>
        </div>
      </header>

      {/* Profile Switcher */}
      <section className="mt-4">
        <div className="flex w-full overflow-x-auto no-scrollbar px-4 py-3 gap-5">
          {CHILDREN.map((child, idx) => (
            <div key={child.id} className={`flex flex-col items-center gap-2 min-w-[72px] ${idx > 0 ? 'opacity-60' : ''}`}>
              <div className={`relative p-1 rounded-full border-2 ${idx === 0 ? 'border-primary' : 'border-transparent'}`}>
                <div 
                  className="w-14 h-14 bg-center bg-no-repeat bg-cover rounded-full" 
                  style={{ backgroundImage: `url('${child.avatar}')` }}
                />
                <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-background-light">
                  {child.assignmentCount}
                </div>
              </div>
              <p className={`text-[#121715] dark:text-white text-[13px] font-semibold ${idx === 0 ? 'active-dot relative' : ''}`}>
                {child.name}
              </p>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2 min-w-[72px]">
            <button className="w-14 h-14 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
              <span className="material-symbols-outlined">add</span>
            </button>
            <p className="text-[#66857a] text-[13px] font-medium">Add</p>
          </div>
        </div>
      </section>

      {/* Focus Module */}
      <section className="px-4 mt-6">
        <div className="bg-primary/10 dark:bg-primary/20 rounded-xl p-5 border border-primary/20">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="bg-primary/20 text-primary text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded">Next Priority</span>
              <h3 className="text-[#121715] dark:text-white text-xl font-bold mt-2">Finish Science Lab</h3>
            </div>
            <div className="bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm">
              <span className="material-symbols-outlined text-primary">biotech</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#66857a] mb-4">
            <span className="material-symbols-outlined text-sm">schedule</span>
            <span>Due today by 6:00 PM</span>
          </div>
          <button className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]">
            <span className="material-symbols-outlined">auto_fix_high</span>
            Get AI Help
          </button>
        </div>
      </section>

      {/* Assignments Section */}
      <section className="mt-8">
        <div className="flex items-center justify-between px-4 pb-1">
          <h2 className="text-[#121715] dark:text-white text-[22px] font-bold">Leo's Assignments</h2>
          <button className="text-primary text-sm font-semibold">See all</button>
        </div>
        <div className="flex gap-3 px-4 py-3 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-primary text-white px-5 text-sm font-bold">All (4)</button>
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 px-5 text-sm font-medium">To Do</button>
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 px-5 text-sm font-medium">Checking</button>
        </div>
      </section>

      {/* Assignment Cards */}
      <section className="px-4 space-y-4 pb-8">
        {ASSIGNMENTS.map((item) => (
          <div 
            key={item.id} 
            className={`flex items-stretch justify-between gap-4 rounded-xl bg-white dark:bg-slate-800 p-4 shadow-sm border border-gray-50 dark:border-slate-700 ${item.status === 'COMPLETED' ? 'opacity-80' : ''}`}
          >
            <div className="flex flex-[2_2_0px] flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {item.status === 'TODO' && <span className="px-2 py-0.5 rounded-md bg-accent-coral/10 text-accent-coral text-[10px] font-bold">TO DO</span>}
                  {item.status === 'CHECKING' && <span className="px-2 py-0.5 rounded-md bg-accent-blue/10 text-accent-blue text-[10px] font-bold">CHECKING</span>}
                  {item.status === 'COMPLETED' && <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-bold">COMPLETED</span>}
                  
                  {item.aiVerified && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-primary">
                      <span className="material-symbols-outlined text-[12px]">verified</span> AI Verified
                    </span>
                  )}
                </div>
                <p className={`text-[#121715] dark:text-white text-base font-bold leading-tight ${item.status === 'COMPLETED' ? 'line-through decoration-primary/30' : ''}`}>
                  {item.title}
                </p>
                <p className="text-[#66857a] text-xs font-medium leading-normal mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">calendar_today</span> {item.due}
                </p>
              </div>
              
              {item.status === 'TODO' && (
                <button className="mt-4 flex h-8 items-center justify-center rounded-lg bg-background-light dark:bg-slate-700 px-4 text-[#121715] dark:text-white text-xs font-bold w-fit">
                  View Details
                </button>
              )}
              {item.status === 'CHECKING' && (
                <button className="mt-4 flex h-8 items-center justify-center rounded-lg bg-primary text-white px-4 text-xs font-bold w-fit">
                  Review Feedback
                </button>
              )}
              {item.status === 'COMPLETED' && (
                <div className="mt-4 flex items-center text-primary text-xs font-bold">
                  <span className="material-symbols-outlined text-sm mr-1">check_circle</span> Well done!
                </div>
              )}
            </div>
            
            <div 
              className={`w-24 h-24 rounded-xl flex items-center justify-center ${
                item.type === 'MATH' ? 'bg-orange-50' : 
                item.type === 'ENGLISH' ? 'bg-blue-50' : 
                'bg-green-50'
              }`}
            >
              <span className={`material-symbols-outlined text-4xl ${
                item.type === 'MATH' ? 'text-orange-400' : 
                item.type === 'ENGLISH' ? 'text-blue-400' : 
                'text-primary'
              }`}>
                {item.type === 'MATH' ? 'calculate' : item.type === 'ENGLISH' ? 'menu_book' : 'account_balance'}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* FAB */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30">
        <button 
          onClick={onScan}
          className="bg-primary text-white flex items-center gap-3 px-6 py-4 rounded-full shadow-2xl shadow-primary/40 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined font-bold">center_focus_strong</span>
          <span className="font-bold text-base whitespace-nowrap">Scan Homework</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
