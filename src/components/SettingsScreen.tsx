import { useState } from 'react';
import PixelButton from './PixelButton';
import { GameSettings, Difficulty } from '../App';

interface SettingsScreenProps {
  settings: GameSettings;
  onSave: (settings: GameSettings) => void;
  onBack: () => void;
}

export default function SettingsScreen({ settings, onSave, onBack }: SettingsScreenProps) {
  const [localSettings, setLocalSettings] = useState<GameSettings>(settings);

  const handleDifficultyChange = (difficulty: Difficulty) => {
    let maxGuesses = 7;
    switch (difficulty) {
      case 'easy':
        maxGuesses = 10;
        break;
      case 'normal':
        maxGuesses = 7;
        break;
      case 'hard':
        maxGuesses = 5;
        break;
      case 'custom':
        maxGuesses = localSettings.maxGuesses;
        break;
    }
    setLocalSettings({ ...localSettings, difficulty, maxGuesses });
  };

  const handleSave = () => {
    onSave(localSettings);
    onBack();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* Title */}
      <h1 
        className="text-[48px] md:text-[64px] tracking-wider text-[#FFD700] mb-12"
        style={{
          textShadow: `
            3px 3px 0 #FF4F4F,
            5px 5px 0 #000
          `,
          imageRendering: 'pixelated'
        }}
      >
        SETTINGS
      </h1>

      {/* Settings container */}
      <div className="w-full max-w-3xl space-y-6">
        {/* Number range */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
          <div 
            className="bg-white border-4 border-black p-4 shadow-[4px_4px_0_#000]"
            style={{ imageRendering: 'pixelated' }}
          >
            <label className="block mb-2">NUMBER RANGE</label>
            <div className="flex items-center gap-2">
              <span>MIN:</span>
              <input
                type="number"
                value={localSettings.minNumber}
                onChange={(e) => setLocalSettings({ ...localSettings, minNumber: parseInt(e.target.value) || 0 })}
                className="w-20 border-2 border-black px-2 py-1"
              />
            </div>
          </div>

          <div 
            className="bg-white border-4 border-black p-4 shadow-[4px_4px_0_#000]"
            style={{ imageRendering: 'pixelated' }}
          >
            <div className="flex items-center gap-2">
              <span>MAX:</span>
              <input
                type="number"
                value={localSettings.maxNumber}
                onChange={(e) => setLocalSettings({ ...localSettings, maxNumber: parseInt(e.target.value) || 100 })}
                className="w-20 border-2 border-black px-2 py-1"
              />
            </div>
          </div>
        </div>

        {/* Difficulty */}
        <div 
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0_#000] w-full"
          style={{ imageRendering: 'pixelated' }}
        >
          <h2 className="text-2xl mb-4">DIFFICULTY</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              onClick={() => handleDifficultyChange('easy')}
              className={`p-3 border-4 border-black transition-all ${
                localSettings.difficulty === 'easy' 
                  ? 'bg-[#FF4F4F] text-white' 
                  : 'bg-white'
              }`}
            >
              <span className="block">EASY (10 GUESSES)</span>
            </button>
            
            <button
              onClick={() => handleDifficultyChange('normal')}
              className={`p-3 border-4 border-black transition-all ${
                localSettings.difficulty === 'normal' 
                  ? 'bg-[#FF4F4F] text-white' 
                  : 'bg-white'
              }`}
            >
              <span className="block">NORMAL (7 GUESSES)</span>
            </button>
            
            <button
              onClick={() => handleDifficultyChange('hard')}
              className={`p-3 border-4 border-black transition-all ${
                localSettings.difficulty === 'hard' 
                  ? 'bg-[#FF4F4F] text-white' 
                  : 'bg-white'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                HARD
                <svg width="20" height="20" viewBox="0 0 16 16" className="inline-block">
                  <polygon points="8,2 10,6 14,7 11,10 12,14 8,12 4,14 5,10 2,7 6,6" fill="#FFD700" stroke="black" strokeWidth="1"/>
                </svg>
              </span>
            </button>
            
            <button
              onClick={() => handleDifficultyChange('custom')}
              className={`p-3 border-4 border-black transition-all ${
                localSettings.difficulty === 'custom' 
                  ? 'bg-[#FF4F4F] text-white' 
                  : 'bg-white'
              }`}
            >
              <span className="block">CUSTOM</span>
            </button>
          </div>

          {localSettings.difficulty === 'custom' && (
            <div className="mt-4 p-3 border-2 border-black">
              <label className="block mb-2">CUSTOM GUESSES:</label>
              <input
                type="number"
                min="1"
                max="99"
                value={localSettings.maxGuesses}
                onChange={(e) => setLocalSettings({ ...localSettings, maxGuesses: parseInt(e.target.value) || 1 })}
                className="w-24 border-2 border-black px-2 py-1"
              />
            </div>
          )}
        </div>

        {/* Current settings display */}
        <div 
          className="bg-white border-4 border-black p-4 shadow-[4px_4px_0_#000] text-center"
          style={{ imageRendering: 'pixelated' }}
        >
          <p>
            <span className="block">CURRENT SETTINGS:</span>
            <span className="block mt-1">
              {localSettings.minNumber}-{localSettings.maxNumber}, {localSettings.difficulty.toUpperCase()}
            </span>
            <span className="block">
              {localSettings.maxGuesses} GUESSES
            </span>
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col md:flex-row gap-4">
          <PixelButton onClick={handleSave} className="flex-1">
            SAVE SETTINGS
          </PixelButton>
          <PixelButton onClick={onBack} variant="secondary" className="flex-1">
            BACK
          </PixelButton>
        </div>
      </div>
    </div>
  );
}
