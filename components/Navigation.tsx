
import React from 'react';
import { AppScreen } from '../types';

interface NavigationProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeScreen, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-gray-100 dark:border-slate-800 px-6 pt-3 pb-8 z-50">
      <div className="flex justify-between items-center">
        <button 
          onClick={() => onNavigate(AppScreen.DASHBOARD)}
          className={`flex flex-col items-center gap-1 ${activeScreen === AppScreen.DASHBOARD ? 'text-primary' : 'text-gray-400'}`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeScreen === AppScreen.DASHBOARD ? "'FILL' 1" : "'FILL' 0" }}>grid_view</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        
        <button 
          onClick={() => onNavigate(AppScreen.AI_HELPER)}
          className={`flex flex-col items-center gap-1 ${activeScreen === AppScreen.AI_HELPER ? 'text-primary' : 'text-gray-400'}`}
        >
          <span className="material-symbols-outlined">auto_awesome</span>
          <span className="text-[10px] font-medium">AI Helper</span>
        </button>
        
        <div className="w-12"></div> {/* Spacer for FAB */}
        
        <button 
          onClick={() => onNavigate(AppScreen.PROGRESS)}
          className={`flex flex-col items-center gap-1 ${activeScreen === AppScreen.PROGRESS ? 'text-primary' : 'text-gray-400'}`}
        >
          <span className="material-symbols-outlined">leaderboard</span>
          <span className="text-[10px] font-medium">Progress</span>
        </button>
        
        <button 
          onClick={() => onNavigate(AppScreen.PROFILE)}
          className={`flex flex-col items-center gap-1 ${activeScreen === AppScreen.PROFILE ? 'text-primary' : 'text-gray-400'}`}
        >
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
