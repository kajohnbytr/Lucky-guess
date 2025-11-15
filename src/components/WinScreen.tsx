import { useEffect, useState } from 'react';
import PixelButton from './PixelButton';
import { soundEffects } from '../utils/soundEffects';

interface WinScreenProps {
  secretNumber: number;
  score: number;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export default function WinScreen({ 
  secretNumber, 
  score, 
  onPlayAgain, 
  onBackToMenu 
}: WinScreenProps) {
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; y: number; color: string; delay: number }>>([]);

  useEffect(() => {
    // Play win sound
    soundEffects.playCoin();
    
    // Generate confetti particles
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      color: ['#FFD700', '#FF4F4F', '#4FFF4F', '#4F9FFF'][Math.floor(Math.random() * 4)],
      delay: Math.random() * 2
    }));
    setConfetti(particles);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 py-8 overflow-hidden">
      {/* Confetti */}
      {confetti.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 animate-[fall_3s_linear_infinite]"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}s`,
            boxShadow: '1px 1px 0 black'
          }}
        />
      ))}

      {/* Score display */}
      <div 
        className="absolute top-8 right-8 bg-white border-4 border-black px-6 py-3 shadow-[4px_4px_0_#000] flex items-center gap-2"
        style={{ imageRendering: 'pixelated' }}
      >
        <span>SCORE:</span>
        <svg width="32" height="32" viewBox="0 0 16 16" className="inline-block">
          <rect x="4" y="0" width="8" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
          <rect x="2" y="2" width="12" height="12" fill="#FFD700" stroke="black" strokeWidth="1"/>
          <circle cx="8" cy="8" r="3" fill="#FFA500" />
        </svg>
        <span className="text-xl">{score}</span>
      </div>

      {/* Stars */}
      <div className="flex gap-8 mb-8 animate-[bounce_1s_ease-in-out_infinite]">
        <svg width="64" height="64" viewBox="0 0 16 16" className="animate-[spin_2s_linear_infinite]">
          <polygon points="8,1 10,6 15,7 11,11 12,15 8,13 4,15 5,11 1,7 6,6" fill="#FFD700" stroke="black" strokeWidth="1"/>
        </svg>
        <svg width="64" height="64" viewBox="0 0 16 16" className="animate-[spin_2s_linear_infinite_reverse]">
          <polygon points="8,1 10,6 15,7 11,11 12,15 8,13 4,15 5,11 1,7 6,6" fill="#FFD700" stroke="black" strokeWidth="1"/>
        </svg>
      </div>

      {/* Win message */}
      <h1 
        className="text-[56px] md:text-[80px] tracking-wider text-[#FFD700] mb-8 animate-[bounce_1s_ease-in-out_infinite]"
        style={{
          textShadow: `
            4px 4px 0 #FF4F4F,
            6px 6px 0 #000
          `,
          imageRendering: 'pixelated'
        }}
      >
        YOU GOT IT!
      </h1>

      {/* Spinning coins */}
      <div className="flex gap-4 mb-12">
        {Array.from({ length: 5 }).map((_, i) => (
          <div 
            key={i}
            className="animate-[spin_1.5s_linear_infinite]"
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            <svg width="48" height="48" viewBox="0 0 16 16">
              <rect x="4" y="0" width="8" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
              <rect x="2" y="2" width="12" height="12" fill="#FFD700" stroke="black" strokeWidth="1"/>
              <circle cx="8" cy="8" r="3" fill="#FFA500" />
            </svg>
          </div>
        ))}
      </div>

      {/* Number reveal */}
      <div 
        className="bg-white border-4 border-black px-8 py-6 shadow-[4px_4px_0_#000] mb-8"
        style={{ imageRendering: 'pixelated' }}
      >
        <p className="text-2xl">
          THE NUMBER WAS: <span className="text-[#FF4F4F] text-4xl">{secretNumber}</span>
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl">
        <PixelButton onClick={onPlayAgain} className="flex-1">
          PLAY AGAIN
        </PixelButton>
        <PixelButton onClick={onBackToMenu} variant="secondary" className="flex-1">
          BACK TO MENU
        </PixelButton>
      </div>
    </div>
  );
}