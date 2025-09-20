import React, { useState } from 'react';
import NavigationBar from './components/NavigationBar';
import Dashboard from './components/Dashboard';
import MusicPlayer from './components/MusicPlayer';
import PricingEngine from './components/PricingEngine';
import CompetitorBenchmark from './components/CompetitorBenchmark';
import ValidationSuite from './components/ValidationSuite';
import { AppProvider } from './context/AppContext';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'music':
        return <MusicPlayer />;
      case 'pricing':
        return <PricingEngine />;
      case 'competitor':
        return <CompetitorBenchmark />;
      case 'validation':
        return <ValidationSuite />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <NavigationBar activeView={activeView} setActiveView={setActiveView} />
          
          <main className="pb-20 sm:pb-0">
            {renderActiveView()}
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;