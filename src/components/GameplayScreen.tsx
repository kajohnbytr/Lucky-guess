import { useState, useEffect } from 'react';
import PixelButton from './PixelButton';
import { GameSettings, GameState } from '../App';
import { soundEffects } from '../utils/soundEffects';

interface GameplayScreenProps {
  settings: GameSettings;
  gameState: GameState;
  onGuess: (guess: number) => void;
  onBackToMenu: () => void;
}

type FeedbackType = 'none' | 'high' | 'low' | 'invalid';

export default function GameplayScreen({ 
  settings, 
  gameState, 
  onGuess,
  onBackToMenu 
}: GameplayScreenProps) {
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<FeedbackType>('none');
  const [shake, setShake] = useState(false);
  const [bounce, setBounce] = useState(false);

  const lastGuess = gameState.guessHistory[gameState.guessHistory.length - 1];

  useEffect(() => {
    if (lastGuess !== undefined && lastGuess !== gameState.secretNumber) {
      if (lastGuess > gameState.secretNumber) {
        setFeedback('high');
        setShake(true);
        soundEffects.playError();
        setTimeout(() => setShake(false), 500);
      } else {
        setFeedback('low');
        setBounce(true);
        soundEffects.playError();
        setTimeout(() => setBounce(false), 500);
      }
    }
  }, [lastGuess, gameState.secretNumber]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const guess = parseInt(inputValue);
    
    if (isNaN(guess)) {
      setFeedback('invalid');
      soundEffects.playError();
      return;
    }

    if (guess < settings.minNumber || guess > settings.maxNumber) {
      setFeedback('invalid');
      soundEffects.playError();
      return;
    }

    onGuess(guess);
    setInputValue('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* Top bar - Score and Guesses */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8">
        <div 
          className="bg-white border-4 border-black px-6 py-3 shadow-[4px_4px_0_#000] flex items-center gap-2"
          style={{ imageRendering: 'pixelated' }}
        >
          <span>SCORE:</span>
          <svg width="32" height="32" viewBox="0 0 16 16" className="inline-block">
            <rect x="4" y="0" width="8" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <rect x="2" y="2" width="12" height="12" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <circle cx="8" cy="8" r="3" fill="#FFA500" />
          </svg>
        </div>

        <div 
          className="bg-white border-4 border-black px-6 py-3 shadow-[4px_4px_0_#000]"
          style={{ imageRendering: 'pixelated' }}
        >
          <span className="text-xl">{gameState.guessesRemaining}</span>
        </div>
      </div>

      {/* Question block with wiggle */}
      <div className={`mb-8 ${gameState.guessesRemaining <= 3 ? 'animate-[wiggle_0.5s_ease-in-out_infinite]' : ''}`}>
        <svg width="96" height="96" viewBox="0 0 32 32">
          <rect width="32" height="32" fill="#FFD700" stroke="black" strokeWidth="2"/>
          <rect x="2" y="2" width="28" height="28" fill="#FFD700" stroke="black" strokeWidth="1"/>
          <rect x="4" y="4" width="8" height="8" fill="#FFA500"/>
          <rect x="20" y="4" width="8" height="8" fill="#FFA500"/>
          <rect x="4" y="20" width="8" height="8" fill="#FFA500"/>
          <rect x="20" y="20" width="8" height="8" fill="#FFA500"/>
          <text x="16" y="24" textAnchor="middle" fontSize="18" fill="black">?</text>
        </svg>
      </div>

      {/* Guess remaining hearts */}
      <div className="flex gap-2 mb-8">
        {Array.from({ length: settings.maxGuesses }).map((_, i) => (
          <svg 
            key={i} 
            width="32" 
            height="32" 
            viewBox="0 0 16 16"
            className={i < gameState.guessesRemaining ? '' : 'opacity-30'}
          >
            <path 
              d="M8,14 L2,8 L2,5 L5,2 L8,5 L11,2 L14,5 L14,8 Z" 
              fill={i < gameState.guessesRemaining ? "#FF4F4F" : "#666"} 
              stroke="black" 
              strokeWidth="1"
            />
          </svg>
        ))}
      </div>

      {/* Feedback area */}
      <div className="h-32 flex items-center justify-center mb-8">
        {feedback === 'high' && (
          <div className={`flex flex-col items-center gap-4 ${shake ? 'animate-[shake_0.5s]' : ''}`}>
            <svg width="64" height="64" viewBox="0 0 16 16" className="animate-[bounce_1s_ease-in-out_infinite]">
              <polygon points="8,2 14,14 2,14" fill="#FF4F4F" stroke="black" strokeWidth="1"/>
            </svg>
            <p 
              className="text-4xl text-[#FF4F4F]"
              style={{ textShadow: '3px 3px 0 #000' }}
            >
              TOO HIGH!
            </p>
          </div>
        )}

        {feedback === 'low' && (
          <div className={`flex flex-col items-center gap-4 ${bounce ? 'animate-[bounce_0.5s]' : ''}`}>
            <svg width="64" height="64" viewBox="0 0 16 16" className="animate-[bounce_1s_ease-in-out_infinite]">
              <polygon points="8,14 14,2 2,2" fill="#4F9FFF" stroke="black" strokeWidth="1"/>
            </svg>
            <p 
              className="text-4xl text-[#4F9FFF]"
              style={{ textShadow: '3px 3px 0 #000' }}
            >
              TOO LOW!
            </p>
          </div>
        )}

        {feedback === 'invalid' && (
          <p 
            className="text-3xl text-[#FF4F4F] animate-[shake_0.5s]"
            style={{ textShadow: '3px 3px 0 #000' }}
          >
            INVALID INPUT!
          </p>
        )}

        {feedback === 'none' && gameState.guessHistory.length === 0 && (
          <p 
            className="text-2xl text-white"
            style={{ textShadow: '2px 2px 0 #000' }}
          >
            GUESS A NUMBER BETWEEN {settings.minNumber} AND {settings.maxNumber}
          </p>
        )}
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="w-full max-w-md mb-8">
        <div className="flex flex-col gap-4">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`${settings.minNumber} - ${settings.maxNumber}`}
            className="w-full px-6 py-4 text-2xl text-center border-4 border-black shadow-[4px_4px_0_#000]"
            style={{ imageRendering: 'pixelated' }}
            autoFocus
          />
          <PixelButton type="submit" className="w-full">
            SUBMIT GUESS
          </PixelButton>
        </div>
      </form>

      {/* Previous guesses */}
      {gameState.guessHistory.length > 0 && (
        <div 
          className="bg-white/80 border-4 border-black p-4 shadow-[4px_4px_0_#000] mb-8"
          style={{ imageRendering: 'pixelated' }}
        >
          <p className="mb-2">PREVIOUS GUESSES:</p>
          <div className="flex flex-wrap gap-2">
            {gameState.guessHistory.map((guess, i) => (
              <span 
                key={i} 
                className="px-3 py-1 bg-gray-200 border-2 border-black"
              >
                {guess}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Back button */}
      <PixelButton onClick={onBackToMenu} variant="secondary">
        BACK TO MENU
      </PixelButton>
    </div>
  );
}