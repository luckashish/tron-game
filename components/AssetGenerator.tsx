import React, { useState } from 'react';
import { generateAssetConcept } from '../services/gemini';
import TronCard from './TronCard';
import { PhotoIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { GeneratedAsset, GameConfig } from '../types';

interface AssetGeneratorProps {
  config: GameConfig;
}

const AssetGenerator: React.FC<AssetGeneratorProps> = ({ config }) => {
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [customPrompt, setCustomPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const PRESETS = [
    `Hero Character (${config.genre})`,
    `Enemy Unit`,
    `Environment Tile`,
    `Collectible Item`,
    `Background Layer`
  ];

  const handleGenerate = async (prompt: string) => {
    if (!prompt) return;
    setLoading(true);
    const imageUrl = await generateAssetConcept(prompt, config.visualStyle);
    
    if (imageUrl) {
      const newAsset: GeneratedAsset = {
        id: Date.now().toString(),
        name: prompt,
        imageUrl,
        prompt
      };
      setAssets(prev => [newAsset, ...prev]);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-4">
        <h2 className="text-3xl font-bold text-white tracking-widest">HOLOGRAPHIC ASSETS</h2>
        <p className="text-gray-400">Generate assets based on style: <span className="text-neon-pink">{config.visualStyle}</span></p>
      </div>

      <TronCard borderColor="pink" title="Input Parameters">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-neon-pink text-sm font-bold mb-2">QUICK GEN</label>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map(preset => (
                <button
                  key={preset}
                  onClick={() => handleGenerate(preset)}
                  disabled={loading}
                  className="px-3 py-1 border border-gray-600 text-xs text-gray-300 hover:border-neon-pink hover:text-neon-pink transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-neon-pink text-sm font-bold mb-2">CUSTOM PROMPT</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="e.g., Glowing green recycling bin..."
                className="flex-1 bg-black border border-gray-700 p-2 text-white focus:border-neon-pink focus:outline-none"
              />
              <button
                onClick={() => handleGenerate(customPrompt)}
                disabled={loading || !customPrompt}
                className="px-4 py-2 bg-neon-pink text-black font-bold disabled:opacity-50"
              >
                <SparklesIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </TronCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading && (
          <div className="aspect-square flex items-center justify-center border border-neon-pink border-dashed rounded-lg animate-pulse bg-pink-900/20">
            <p className="text-neon-pink">RENDERING...</p>
          </div>
        )}
        {assets.map((asset) => (
          <div key={asset.id} className="group relative aspect-square rounded-lg overflow-hidden border border-gray-700 hover:border-neon-pink transition-all">
            <img 
              src={asset.imageUrl} 
              alt={asset.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-2 translate-y-full group-hover:translate-y-0 transition-transform">
              <p className="text-xs text-neon-pink font-mono">{asset.name}</p>
            </div>
          </div>
        ))}
        {assets.length === 0 && !loading && (
            <div className="col-span-full h-64 flex items-center justify-center text-gray-600 italic">
                No assets generated yet. Access the matrix above.
            </div>
        )}
      </div>
    </div>
  );
};

export default AssetGenerator;