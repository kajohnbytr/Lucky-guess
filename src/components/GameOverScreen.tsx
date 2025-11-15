import PixelButton from './PixelButton';
import { useEffect } from 'react';
import { soundEffects } from '../utils/soundEffects';

interface GameOverScreenProps {
  secretNumber: number;
  onTryAgain: () => void;
  onBackToMenu: () => void;
}

export default function GameOverScreen({ 
  secretNumber, 
  onTryAgain, 
  onBackToMenu 
}: GameOverScreenProps) {
  useEffect(() => {
    soundEffects.playGameOver();
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* Darkened overlay effect */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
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
          <span className="text-xl">0</span>
        </div>

        {/* Explosion/burst effect */}
        <div className="relative mb-8">
          {/* Burst shards */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30) * (Math.PI / 180);
            const distance = 80;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            return (
              <div
                key={i}
                className="absolute w-4 h-4 bg-[#FF4F4F] border-2 border-black animate-[burst_0.5s_ease-out_forwards]"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%)`,
                  animationDelay: `${i * 0.05}s`,
                  '--burst-x': `${x}px`,
                  '--burst-y': `${y}px`
                } as React.CSSProperties}
              />
            );
          })}
          
          {/* Game Over text */}
          <div className="relative animate-[scaleIn_0.5s_ease-out]">
            <svg width="400" height="200" viewBox="0 0 200 100" className="w-full max-w-md">
              {/* Burst background */}
              <polygon 
                points="100,10 115,25 130,15 125,35 145,40 130,50 140,70 120,60 110,80 100,60 90,80 80,60 60,70 70,50 55,40 75,35 70,15 85,25" 
                fill="#992F2F" 
                stroke="black" 
                strokeWidth="3"
              />
              <polygon 
                points="100,20 110,30 120,25 117,38 130,42 120,48 125,62 113,56 108,70 100,56 92,70 87,56 75,62 80,48 70,42 83,38 80,25 90,30" 
                fill="#CC3F3F" 
                stroke="black" 
                strokeWidth="2"
              />
            </svg>
            
            <h1 
              className="absolute inset-0 flex items-center justify-center text-[48px] tracking-wider text-white"
              style={{
                textShadow: `
                  3px 3px 0 #000,
                  -1px -1px 0 #000,
                  1px -1px 0 #000,
                  -1px 1px 0 #000,
                  1px 1px 0 #000
                `,
                imageRendering: 'pixelated'
              }}
            >
              GAME<br/>OVER!
            </h1>
          </div>
        </div>

        {/* Number reveal */}
        <div 
          className="bg-white border-4 border-black px-8 py-6 shadow-[4px_4px_0_#000] mb-8 animate-[slideUp_0.5s_ease-out_0.3s_both]"
          style={{ imageRendering: 'pixelated' }}
        >
          <p className="text-2xl">
            THE NUMBER WAS: <span className="text-[#FF4F4F] text-4xl">{secretNumber}</span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl animate-[slideUp_0.5s_ease-out_0.5s_both]">
          <PixelButton onClick={onTryAgain} className="flex-1">
            TRY AGAIN
          </PixelButton>
          <PixelButton onClick={onBackToMenu} variant="secondary" className="flex-1">
            BACK TO MENU
          </PixelButton>
        </div>
      </div>
    </div>
  );
}