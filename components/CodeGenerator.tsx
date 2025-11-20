import React, { useState } from 'react';
import { generateFlutterCode } from '../services/gemini';
import TronCard from './TronCard';
import { CodeBracketIcon, ClipboardIcon } from '@heroicons/react/24/outline';
import { GameConfig } from '../types';

interface CodeGeneratorProps {
  config: GameConfig;
}

const CodeGenerator: React.FC<CodeGeneratorProps> = ({ config }) => {
  const [code, setCode] = useState<string>("// Select a component to generate Flutter/Flame code...");
  const [loading, setLoading] = useState(false);
  const [selectedComp, setSelectedComp] = useState("");

  const COMPONENTS = [
    "PlayerComponent",
    "EnemyComponent",
    "CollectibleItem",
    "LevelLoader",
    "HUDOverlay",
    "GameClass (Main)",
  ];

  const handleGenerate = async (component: string) => {
    setSelectedComp(component);
    setLoading(true);
    setCode("// Accessing Mainframe... Generating logic matrix...");
    const result = await generateFlutterCode(component, config);
    setCode(result);
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        <h2 className="text-3xl font-bold text-white tracking-widest">CORE LOGIC [FLUTTER]</h2>
        <p className="text-gray-400">Generate Flame Engine components tailored for: <span className="text-neon-green">{config.title}</span></p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <TronCard borderColor="green" title="Modules">
            <div className="space-y-2">
              {COMPONENTS.map((comp) => (
                <button
                  key={comp}
                  onClick={() => handleGenerate(comp)}
                  className={`w-full text-left px-4 py-3 border transition-all duration-200 ${
                    selectedComp === comp 
                    ? 'bg-neon-green/20 border-neon-green text-neon-green' 
                    : 'border-gray-700 text-gray-400 hover:border-neon-green hover:text-white'
                  }`}
                >
                  {comp}
                </button>
              ))}
            </div>
          </TronCard>
        </div>

        <div className="lg:col-span-2">
          <TronCard borderColor="green" title="Source Code" className="h-full min-h-[500px] relative flex flex-col">
             <button 
                onClick={copyToClipboard}
                className="absolute top-4 right-4 p-2 text-neon-green hover:bg-neon-green/20 rounded"
                title="Copy to Clipboard"
             >
                <ClipboardIcon className="w-5 h-5" />
             </button>
             
             <div className="flex-1 bg-black p-4 rounded border border-gray-800 overflow-auto font-mono text-sm">
               {loading ? (
                 <div className="flex flex-col items-center justify-center h-full text-neon-green animate-pulse">
                   <CodeBracketIcon className="w-12 h-12 mb-4" />
                   <p>COMPILING FLAME COMPONENT...</p>
                 </div>
               ) : (
                 <pre className="text-green-400 whitespace-pre-wrap break-words">
                    {code}
                 </pre>
               )}
             </div>
          </TronCard>
        </div>
      </div>
    </div>
  );
};

export default CodeGenerator;