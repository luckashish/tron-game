import React, { useState } from 'react';
import { generateGamePlan } from '../services/gemini';
import TronCard from './TronCard';
import { ArrowPathIcon, DocumentTextIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import { GameConfig } from '../types';

interface PlanGeneratorProps {
  config: GameConfig;
  onUpdateConfig: (config: GameConfig) => void;
}

const PlanGenerator: React.FC<PlanGeneratorProps> = ({ config, onUpdateConfig }) => {
  const [plan, setPlan] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateGamePlan(config);
    setPlan(result);
    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onUpdateConfig({ ...config, [name]: value });
  };

  // Simple Markdown-ish parser for display
  const renderPlan = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h1 key={i} className="text-2xl text-neon-cyan font-bold mt-8 mb-4 border-b border-neon-cyan/30 pb-2">{line.replace('# ', '')}</h1>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl text-neon-pink font-bold mt-6 mb-3">{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-lg text-neon-green font-bold mt-4 mb-2">{line.replace('### ', '')}</h3>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 text-gray-300 mb-1 list-disc list-outside">{line.replace('- ', '')}</li>;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="text-gray-300 mb-2 leading-relaxed">{line}</p>;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-3xl font-bold text-white tracking-widest">SYSTEM ARCHITECTURE</h2>
           <p className="text-gray-400 text-sm mt-1">Define the parameters of your digital world.</p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center px-4 py-3 border border-gray-600 text-gray-300 font-bold hover:border-white hover:text-white transition-all"
          >
            <AdjustmentsHorizontalIcon className="w-5 h-5 mr-2" />
            CONFIG
          </button>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`
              flex items-center px-6 py-3 bg-neon-cyan/10 border-2 border-neon-cyan text-neon-cyan font-bold uppercase tracking-wider
              hover:bg-neon-cyan hover:text-black transition-all duration-300
              ${loading ? 'opacity-50 cursor-not-allowed animate-pulse' : ''}
            `}
          >
            {loading ? (
              <><ArrowPathIcon className="w-5 h-5 mr-2 animate-spin" /> Processing...</>
            ) : (
              <><DocumentTextIcon className="w-5 h-5 mr-2" /> Generate G.D.D.</>
            )}
          </button>
        </div>
      </div>

      {showSettings && (
        <TronCard borderColor="pink" title="Game Configuration Matrix" className="animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 uppercase">Game Title</label>
              <input 
                type="text" name="title" value={config.title} onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-2 text-white focus:border-neon-pink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 uppercase">Theme / Topic</label>
              <input 
                type="text" name="topic" value={config.topic} onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-2 text-white focus:border-neon-pink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 uppercase">Target Audience</label>
              <input 
                type="text" name="audience" value={config.audience} onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-2 text-white focus:border-neon-pink focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 uppercase">Visual Style</label>
              <input 
                type="text" name="visualStyle" value={config.visualStyle} onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-2 text-white focus:border-neon-pink focus:outline-none"
              />
            </div>
             <div>
              <label className="block text-gray-400 text-xs font-bold mb-2 uppercase">Genre</label>
              <input 
                type="text" name="genre" value={config.genre} onChange={handleChange}
                className="w-full bg-black border border-gray-700 p-2 text-white focus:border-neon-pink focus:outline-none"
              />
            </div>
          </div>
        </TronCard>
      )}

      {plan ? (
        <TronCard borderColor="cyan" className="animate-fade-in min-h-[60vh]">
          <div className="prose prose-invert max-w-none">
            {renderPlan(plan)}
          </div>
        </TronCard>
      ) : (
        <div className="flex flex-col items-center justify-center h-96 border border-dashed border-gray-700 rounded-lg bg-black/20">
          <p className="text-gray-500 text-lg text-center max-w-md">
            System Ready. <br/> 
            Configure parameters and initialize the Game Design Document generator.
          </p>
        </div>
      )}
    </div>
  );
};

export default PlanGenerator;