import PixelButton from './PixelButton';

interface HowToPlayScreenProps {
  onBack: () => void;
}

export default function HowToPlayScreen({ onBack }: HowToPlayScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* Title */}
      <h1 
        className="text-[40px] md:text-[56px] tracking-wider text-[#FFD700] mb-8"
        style={{
          textShadow: `
            3px 3px 0 #FF4F4F,
            5px 5px 0 #000
          `,
          imageRendering: 'pixelated'
        }}
      >
        HOW TO PLAY
      </h1>

      {/* Instructions container */}
      <div className="w-full max-w-2xl space-y-6 mb-8">
        {/* Rule 1 */}
        <div 
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0_#000]"
          style={{ imageRendering: 'pixelated' }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <svg width="48" height="48" viewBox="0 0 16 16">
                <rect width="16" height="16" fill="#FFD700" stroke="black" strokeWidth="1"/>
                <text x="8" y="12" textAnchor="middle" fontSize="10" fill="black">?</text>
              </svg>
            </div>
            <div>
              <h3 className="text-xl mb-2">THE GAME SELECTS A RANDOM NUMBER</h3>
              <p>The computer picks a secret number within your chosen range (default: 0-100).</p>
            </div>
          </div>
        </div>

        {/* Rule 2 */}
        <div 
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0_#000]"
          style={{ imageRendering: 'pixelated' }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <svg width="48" height="48" viewBox="0 0 16 16">
                <rect width="16" height="16" fill="#FF4F4F" stroke="black" strokeWidth="1"/>
                <text x="8" y="12" textAnchor="middle" fontSize="10" fill="white">!</text>
              </svg>
            </div>
            <div>
              <h3 className="text-xl mb-2">YOU HAVE LIMITED GUESSES</h3>
              <p>Make your guesses before the guess counter reaches 0. Difficulty determines how many guesses you get.</p>
            </div>
          </div>
        </div>

        {/* Rule 3 */}
        <div 
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0_#000]"
          style={{ imageRendering: 'pixelated' }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 space-y-2">
              <div className="flex items-center gap-2">
                <svg width="32" height="32" viewBox="0 0 16 16">
                  <polygon points="8,2 14,8 8,14" fill="#FF4F4F" stroke="black" strokeWidth="1"/>
                </svg>
                <span>TOO HIGH</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="32" height="32" viewBox="0 0 16 16">
                  <polygon points="8,14 14,8 8,2" fill="#4F9FFF" stroke="black" strokeWidth="1"/>
                </svg>
                <span>TOO LOW</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="32" height="32" viewBox="0 0 16 16">
                  <circle cx="8" cy="8" r="6" fill="#4FFF4F" stroke="black" strokeWidth="1"/>
                  <text x="8" y="11" textAnchor="middle" fontSize="8">✓</text>
                </svg>
                <span>CORRECT!</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl mb-2">GET FEEDBACK</h3>
              <p>After each guess, you'll get hints to help you find the secret number.</p>
            </div>
          </div>
        </div>

        {/* Rule 4 */}
        <div 
          className="bg-white border-4 border-black p-6 shadow-[4px_4px_0_#000]"
          style={{ imageRendering: 'pixelated' }}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <svg width="48" height="48" viewBox="0 0 16 16">
                <polygon points="8,2 10,6 14,7 11,10 12,14 8,12 4,14 5,10 2,7 6,6" fill="#FFD700" stroke="black" strokeWidth="1"/>
              </svg>
            </div>
            <div>
              <h3 className="text-xl mb-2">SCORE POINTS</h3>
              <p>Your score is calculated by: Remaining Guesses × 10. The faster you guess, the higher your score!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Back button */}
      <div className="w-full max-w-md">
        <PixelButton onClick={onBack} variant="secondary" className="w-full">
          BACK TO MENU
        </PixelButton>
      </div>
    </div>
  );
}
