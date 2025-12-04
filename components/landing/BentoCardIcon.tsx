import React from 'react';
import { LucideIcon } from 'lucide-react';

interface BentoCardIconProps {
  IconComponent: LucideIcon;
  colorClasses: {
    glow: string;
    icon: string;
  };
  rgbValue: string;
  colorAccent: string;
}

const BentoCardIcon: React.FC<BentoCardIconProps> = ({
  IconComponent,
  colorClasses,
  rgbValue,
  colorAccent
}) => {
  return (
    <div className="relative mb-6 group-hover:animate-float-small transition-all duration-500">
      <div 
        className={`w-20 h-20 rounded-2xl relative bg-[#0c0c10] flex items-center justify-center overflow-hidden transition-all duration-500`}
        style={{ 
          boxShadow: `0 0 10px 2px rgba(${rgbValue}, 0.15)`,
        }}
      >
        {/* Background illumination */}
        <div className="absolute w-24 h-24 rounded-full bg-gradient-radial from-transparent to-black opacity-70" />
        
        {/* Glow effect behind icon */}
        <div className={`absolute inset-[4px] bg-gradient-to-br ${colorClasses.glow} rounded-xl opacity-40`} />
        
        {/* Icon */}
        <IconComponent 
          className={`h-10 w-10 ${colorClasses.icon} relative z-10 drop-shadow-[0_0_4px_rgba(255,255,255,0.4)]`}
        />
        
        {/* Light beam effect */}
        <div className="absolute -inset-3 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-0.5 bg-${colorAccent}-500/40 rotate-45 blur-sm`}></div>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-0.5 bg-${colorAccent}-500/40 -rotate-45 blur-sm`}></div>
        </div>
      </div>

      {/* Group hover glow intensification */}
      <div 
        className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500"
        style={{
          boxShadow: `0 0 10px 2px rgba(${rgbValue}, 0.3)`,
        }}
      />
    </div>
  );
};

export default BentoCardIcon; 