import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onContinue: () => void;
}

export default function SplashScreen({ onContinue }: SplashScreenProps) {
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(prev => !prev);
    }, 500);

    const handleKeyPress = () => {
      onContinue();
    };

    window.addEventListener('keydown', handleKeyPress);
    window.addEventListener('click', handleKeyPress);

    return () => {
      clearInterval(blinkInterval);
      window.removeEventListener('keydown', handleKeyPress);
      window.removeEventListener('click', handleKeyPress);
    };
  }, [onContinue]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {/* Logo with floating animation */}
      <div className="animate-[float_3s_ease-in-out_infinite] mb-16">
        <h1 
          className="text-[80px] tracking-wider text-[#FFD700] drop-shadow-[6px_6px_0_#000]"
          style={{
            textShadow: `
              4px 4px 0 #FF4F4F,
              6px 6px 0 #000
            `,
            imageRendering: 'pixelated'
          }}
        >
          LUCKY
        </h1>
        <h1 
          className="text-[80px] tracking-wider text-[#FFD700] drop-shadow-[6px_6px_0_#000]"
          style={{
            textShadow: `
              4px 4px 0 #FF4F4F,
              6px 6px 0 #000
            `,
            imageRendering: 'pixelated'
          }}
        >
          GUESS
        </h1>
      </div>

      {/* Pixel coins */}
      <div className="flex gap-8 mb-12">
        <div className="animate-[spin_2s_linear_infinite]">
          <svg width="40" height="40" viewBox="0 0 16 16">
            <rect x="4" y="0" width="8" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <rect x="2" y="2" width="12" height="12" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <rect x="6" y="4" width="4" height="8" fill="#FFA500" />
          </svg>
        </div>
        <div className="animate-[spin_2s_linear_infinite_0.5s]">
          <svg width="40" height="40" viewBox="0 0 16 16">
            <rect x="4" y="0" width="8" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <rect x="2" y="2" width="12" height="12" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <rect x="6" y="4" width="4" height="8" fill="#FFA500" />
          </svg>
        </div>
      </div>

      {/* Press any key text */}
      <div className={`transition-opacity duration-300 ${blink ? 'opacity-100' : 'opacity-0'}`}>
        <p className="text-white text-2xl drop-shadow-[2px_2px_0_#000]">
          PRESS ANY KEY
        </p>
      </div>
    </div>
  );
}