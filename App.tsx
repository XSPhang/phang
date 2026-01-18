
import React, { useState } from 'react';
import Dashboard from './screens/Dashboard';
import Scanner from './screens/Scanner';
import Feedback from './screens/Feedback';
import Navigation from './components/Navigation';
import { AppScreen } from './types';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.DASHBOARD);
  
  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.DASHBOARD:
        return <Dashboard onScan={() => setCurrentScreen(AppScreen.SCANNER)} />;
      case AppScreen.SCANNER:
        return (
          <Scanner 
            onBack={() => setCurrentScreen(AppScreen.DASHBOARD)} 
            onCapture={() => setCurrentScreen(AppScreen.FEEDBACK)}
          />
        );
      case AppScreen.FEEDBACK:
        return <Feedback onBack={() => setCurrentScreen(AppScreen.DASHBOARD)} />;
      default:
        return <Dashboard onScan={() => setCurrentScreen(AppScreen.SCANNER)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative shadow-2xl bg-white dark:bg-background-dark">
      {renderScreen()}
      
      {currentScreen !== AppScreen.SCANNER && (
        <Navigation 
          activeScreen={currentScreen} 
          onNavigate={setCurrentScreen} 
        />
      )}
    </div>
  );
};

export default App;
