import React from 'react';
import { useMemo } from 'react';

interface BentoCardBackgroundProps {
  rgbValue: string;
  colorAccent: string;
}

// Define fixed particle positions and properties to ensure consistent rendering
const PARTICLE_CONFIGS = [
  { top: 1.28768, left: 63.70284, size: 2.11027, duration: 12.79006, delay: 4.13760 },
  { top: 33.84295, left: 53.25011, size: 2.98103, duration: 11.21845, delay: 2.12364 },
  { top: 0.60249, left: 73.95560, size: 1.88094, duration: 15.02507, delay: 2.07422 },
  { top: 98.32294, left: 36.15663, size: 1.83314, duration: 19.90387, delay: 2.43079 },
  { top: 72.77310, left: 10.34320, size: 1.33509, duration: 13.99267, delay: 4.43018 }
];

const BentoCardBackground: React.FC<BentoCardBackgroundProps> = ({ rgbValue, colorAccent }) => {
  const renderParticles = useMemo(() => {
    return PARTICLE_CONFIGS.map((config, index) => {
      return (
        <div 
          key={index}
          className="absolute rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
          style={{
            top: `${config.top}%`,
            left: `${config.left}%`,
            width: `${config.size}px`,
            height: `${config.size}px`,
            backgroundColor: `rgba(${rgbValue}, 0.8)`,
            animation: `float ${config.duration}s infinite ease-in-out`,
            animationDelay: `${config.delay}s`
          }}
        />
      );
    });
  }, [rgbValue]);

  return (
    <>
      {/* Card glow effect that appears on hover */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{
          boxShadow: `0 0 15px 2px rgba(${rgbValue}, 0.25), 0 0 25px 5px rgba(${rgbValue}, 0.15)`,
          zIndex: -1
        }}
      />
      
      {/* Subtle dot pattern background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
      
      {/* Enhanced background gradient with subtle color */}
      <div 
        className="absolute inset-0 opacity-30 group-hover:opacity-60 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(${rgbValue}, 0.15) 0%, transparent 70%)`
        }}
      />
      
      {/* Additional subtle gradient overlay */}
      <div 
        className="absolute inset-0 opacity-40 group-hover:opacity-70 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, rgba(${rgbValue}, 0.05) 0%, transparent 100%)`
        }}
      />
      
      {/* Floating particles */}
      {renderParticles}
    </>
  );
};

export default BentoCardBackground; 