import PixelButton from './PixelButton';

interface MainMenuProps {
  onStartGame: () => void;
  onSettings: () => void;
  onHowToPlay: () => void;
  onExit: () => void;
}

export default function MainMenu({ 
  onStartGame, 
  onSettings, 
  onHowToPlay, 
  onExit 
}: MainMenuProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      {/* Logo */}
      <div className="animate-[float_3s_ease-in-out_infinite] mb-12">
        <h1 
          className="text-[64px] md:text-[80px] tracking-wider text-[#FFD700] text-center"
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
          className="text-[64px] md:text-[80px] tracking-wider text-[#FFD700] text-center"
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

      {/* Floating coins */}
      <div className="flex gap-12 mb-16">
        <div className="animate-[spin_2s_linear_infinite]">
          <svg width="48" height="48" viewBox="0 0 16 16">
            <rect x="4" y="0" width="8" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <rect x="2" y="2" width="12" height="12" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <circle cx="8" cy="8" r="3" fill="#FFA500" />
          </svg>
        </div>
        <div className="animate-[spin_2s_linear_infinite_1s]">
          <svg width="48" height="48" viewBox="0 0 16 16">
            <rect x="4" y="0" width="8" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <rect x="2" y="2" width="12" height="12" fill="#FFD700" stroke="black" strokeWidth="1"/>
            <circle cx="8" cy="8" r="3" fill="#FFA500" />
          </svg>
        </div>
      </div>

      {/* Menu buttons */}
      <div className="flex flex-col gap-4 w-full max-w-md">
        <PixelButton onClick={onStartGame}>
          START GAME
        </PixelButton>
        
        <PixelButton onClick={onSettings}>
          SETTINGS
        </PixelButton>
        
        <PixelButton onClick={onHowToPlay}>
          HOW TO PLAY
        </PixelButton>
        
        <PixelButton onClick={onExit}>
          EXIT
        </PixelButton>
      </div>
    </div>
  );
}