import React, { useState } from 'react';
import { ViewState, GameConfig } from './types';
import PlanGenerator from './components/PlanGenerator';
import AssetGenerator from './components/AssetGenerator';
import CodeGenerator from './components/CodeGenerator';
import { CpuChipIcon, PaintBrushIcon, BookOpenIcon } from '@heroicons/react/24/outline';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.PLAN);
  const [gameConfig, setGameConfig] = useState<GameConfig>({
    title: "NeonEco: Grid Defenders",
    topic: "Climate Awareness & Environmental Science",
    audience: "5-8 year old children",
    visualStyle: "Tron-inspired (Neon, Digital Grid, Glowing Lines)",
    genre: "2D Side-Scroller / Platformer"
  });

  const NavItem = ({ viewState, label, icon: Icon }: { viewState: ViewState, label: string, icon: any }) => (
    <button
      onClick={() => setView(viewState)}
      className={`
        flex items-center px-6 py-4 text-sm font-bold tracking-widest uppercase transition-all duration-300 border-b-2
        ${view === viewState 
          ? 'border-neon-cyan text-neon-cyan bg-cyan-950/30' 
          : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'
        }
      `}
    >
      <Icon className="w-5 h-5 mr-2" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-neon-dark relative font-sans selection:bg-neon-cyan selection:text-black">
      {/* Background Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-grid opacity-30 z-0"></div>
      
      {/* Header */}
      <header className="relative z-10 border-b border-gray-800 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-neon-cyan rounded-full shadow-[0_0_15px_#00f3ff] mr-4 animate-pulse-slow"></div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-widest">
                  NEON<span className="text-neon-cyan">ECO</span>
                </h1>
                <p className="text-xs text-gray-500 tracking-[0.2em]">FLUTTER GAME ARCHITECT</p>
              </div>
            </div>
            
            {/* API Key Warning */}
            {!process.env.API_KEY && (
               <div className="text-red-500 text-xs border border-red-900 p-2 bg-red-950/50 rounded">
                 WARNING: API_KEY MISSING
               </div>
            )}
          </div>
        </div>
        
        {/* Navigation */}
        <div className="border-t border-gray-800 bg-black/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-4 overflow-x-auto">
            <NavItem viewState={ViewState.PLAN} label="Master Plan" icon={BookOpenIcon} />
            <NavItem viewState={ViewState.ASSETS} label="Asset Forge" icon={PaintBrushIcon} />
            <NavItem viewState={ViewState.CODE} label="Core Logic" icon={CpuChipIcon} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="min-h-[70vh]">
           {view === ViewState.PLAN && (
             <PlanGenerator config={gameConfig} onUpdateConfig={setGameConfig} />
           )}
           {view === ViewState.ASSETS && (
             <AssetGenerator config={gameConfig} />
           )}
           {view === ViewState.CODE && (
             <CodeGenerator config={gameConfig} />
           )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800 bg-black py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 text-xs font-mono">
          <p>SYSTEM STATUS: ONLINE // POWERED BY GEMINI 2.5 // FLAME ENGINE COMPATIBLE</p>
        </div>
      </footer>
    </div>
  );
};

export default App;