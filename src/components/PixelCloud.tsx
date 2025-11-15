interface PixelCloudProps {
  delay?: number;
  duration?: number;
  yPosition?: string;
}

export default function PixelCloud({ 
  delay = 0, 
  duration = 20, 
  yPosition = '20%' 
}: PixelCloudProps) {
  return (
    <div
      className="absolute w-32 h-16 opacity-80"
      style={{
        top: yPosition,
        animation: `floatCloud ${duration}s linear infinite`,
        animationDelay: `${delay}s`,
        imageRendering: 'pixelated'
      }}
    >
      <svg viewBox="0 0 64 32" className="w-full h-full">
        <rect x="16" y="12" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="24" y="8" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="32" y="4" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="40" y="8" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="48" y="12" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="8" y="16" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="16" y="20" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="24" y="16" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="32" y="12" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="40" y="16" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="48" y="20" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="56" y="16" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="24" y="24" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="32" y="24" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
        <rect x="40" y="24" width="8" height="8" fill="white" stroke="black" strokeWidth="1"/>
      </svg>
    </div>
  );
}