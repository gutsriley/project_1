import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Sun, 
  Moon, 
  Plus,
  Layers, 
  SlidersHorizontal, 
  BarChart3,
  Cpu,
  Sparkles,
  Activity
} from 'lucide-react';
import { playClickSound } from '../services/soundEffects';

/**
 * Pretty Luminous Frosted Navbar with Reactive Sound & Live Telemetry
 */
export default function Navbar({ 
  activeTab = 'orders', 
  setActiveTab, 
  onUploadClick 
}) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('uncart-theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('uncart-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('uncart-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    playClickSound();
    setIsDark(prev => !prev);
  };

  const handleTabClick = (tabId) => {
    playClickSound();
    setActiveTab && setActiveTab(tabId);
  };

  const navTabs = [
    { id: 'orders', label: 'Orders Radar', icon: Layers },
    { id: 'simulator', label: 'Live Simulator', icon: SlidersHorizontal },
    { id: 'analytics', label: 'Model Analytics', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl transition-colors duration-200 bg-white/85 border-b border-slate-200/80 dark:bg-[#0f172a]/85 dark:border-slate-800/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* LEFT: Pretty Glowing Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-9.5 h-9.5 rounded-xl bg-gradient-to-br from-sky-400 via-sapphire-500 to-indigo-600 shadow-lg shadow-sky-500/25 text-white ring-1 ring-white/30">
              <ShoppingBag className="w-5 h-5 text-white" strokeWidth={2.2} />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white dark:border-[#0f172a]" />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                UN<span className="bg-gradient-to-r from-sky-400 via-sapphire-500 to-indigo-400 bg-clip-text text-transparent">Cart</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/20 shadow-xs">
                <Sparkles className="w-2.5 h-2.5 text-sky-400" />
                Intelligence · ML_29
              </span>
            </div>
          </div>

          {/* CENTER: Pretty Frosted Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-slate-100/90 border border-slate-200/80 dark:bg-slate-850 dark:border-slate-700/80 shadow-inner">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-white text-sky-600 shadow-sm border border-slate-200/80 dark:bg-slate-750 dark:text-sky-300 dark:border-sky-500/30 font-bold shadow-glow-sky'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sky-500 dark:text-sky-400 animate-pulse' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Model Telemetry & Actions */}
          <div className="flex items-center gap-2.5">
            
            {/* Active Model Pill */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-850 border border-slate-200 dark:border-slate-700/80 text-xs font-mono text-slate-600 dark:text-slate-300 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
              <span className="font-semibold text-slate-800 dark:text-slate-200">Logistic Regression</span>
              <span className="text-slate-400 dark:text-slate-600">·</span>
              <span className="text-sky-500 dark:text-sky-400 font-bold">80.9% AUC</span>
            </div>

            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex items-center justify-center w-8.5 h-8.5 rounded-lg text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 dark:text-slate-300 dark:hover:text-white dark:bg-slate-850 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700/80 transition-colors"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* + Upload CSV Button */}
            <button
              onClick={onUploadClick}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-sky-500 via-sapphire-600 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-sm shadow-sky-500/25 active:scale-95 transition-all"
            >
              <Plus className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
              <span>Upload CSV</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}
