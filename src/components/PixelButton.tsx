import { ButtonHTMLAttributes } from 'react';
import { soundEffects } from '../utils/soundEffects';

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export default function PixelButton({ 
  variant = 'primary', 
  children, 
  className = '',
  onClick,
  ...props 
}: PixelButtonProps) {
  const baseStyles = "relative px-8 py-4 transition-all duration-100 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantStyles = variant === 'primary' 
    ? "bg-[#FF4F4F] text-white hover:bg-[#FF6F6F] shadow-[0_6px_0_#992F2F]"
    : "bg-white text-black hover:bg-gray-100 shadow-[0_6px_0_#666]";

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    soundEffects.playClick();
    if (onClick) onClick(e);
  };

  return (
    <button 
      className={`${baseStyles} ${variantStyles} ${className}`}
      style={{
        imageRendering: 'pixelated',
        border: '4px solid black',
        boxShadow: variant === 'primary' 
          ? '0 6px 0 #992F2F, inset 0 0 0 2px rgba(255,255,255,0.3)'
          : '0 6px 0 #666, inset 0 0 0 2px rgba(0,0,0,0.1)'
      }}
      onClick={handleClick}
      {...props}
    >
      {/* Brick pattern overlay */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 19px,
              black 19px,
              black 21px
            ),
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 9px,
              black 9px,
              black 11px
            )
          `
        }}
      />
      <span className="relative z-10 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]">
        {children}
      </span>
    </button>
  );
}