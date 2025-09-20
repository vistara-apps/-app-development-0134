import React from 'react';
import { Music, BarChart3, DollarSign, TrendingUp, Users, Menu } from 'lucide-react';

const NavigationBar = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'music', label: 'Music', icon: Music },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'competitor', label: 'Benchmark', icon: TrendingUp },
    { id: 'validation', label: 'Validation', icon: Users },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden sm:block border-b border-surface/50 mb-xl">
        <div className="flex items-center justify-between py-lg">
          <div className="flex items-center space-x-lg">
            <div className="flex items-center space-x-sm">
              <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-text-primary">TuneSphere</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-md">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`flex items-center space-x-xs px-lg py-sm rounded-lg transition-all duration-150 ${
                    activeView === item.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-sm">
            <div className="w-8 h-8 bg-surface rounded-full overflow-hidden">
              <img src="/api/placeholder/32/32" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-surface/50 z-50">
        <div className="flex items-center justify-around py-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex flex-col items-center space-y-1 px-sm py-xs rounded-lg transition-all duration-150 ${
                  activeView === item.id
                    ? 'text-primary'
                    : 'text-text-secondary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Header */}
      <div className="sm:hidden flex items-center justify-between py-lg border-b border-surface/50 mb-lg">
        <div className="flex items-center space-x-sm">
          <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
            <Music className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-text-primary">TuneSphere</h1>
        </div>
        
        <div className="w-8 h-8 bg-surface rounded-full overflow-hidden">
          <img src="/api/placeholder/32/32" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </>
  );
};

export default NavigationBar;