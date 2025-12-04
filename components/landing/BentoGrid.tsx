import React, { RefObject } from 'react';
import { useBentoFeatures } from '@/hooks/useBentoFeatures';
import BentoFeatureCard from '@/components/landing/BentoFeatureCard';

interface BentoGridProps {
  className?: string;
  animationRef?: RefObject<HTMLDivElement>;
  isVisible?: boolean;
}

/**
 * BentoGrid component that displays feature cards in a bento box grid layout
 */
const BentoGrid: React.FC<BentoGridProps> = ({ 
  className = '', 
  animationRef, 
  isVisible = true 
}) => {
  const { features } = useBentoFeatures();

  return (
    <div 
      id="features"
      ref={animationRef}
      className={`
        w-full px-3 lg:px-5
        transition-all duration-1000 ease-out delay-300 
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        ${className}
      `}
    >
      {/* Background gradient for the entire section */}
      <div className="absolute inset-0 -z-10" />
      
      {/* Custom grid layout similar to the reference image */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-3 md:gap-4 max-w-7xl mx-auto">
        {features.map((feature, index) => {
          // Define custom span classes for specific feature cards to create asymmetric layout
          let customSpan = '';
          
          switch(feature.id) {
            case 'habit-tracking':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'ai-suggestions':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-3';
              break;
            case 'challenge-system':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'detailed-analytics':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'streaks':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'privacy-controls':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'notifications':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'friends':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'leaderboards':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            case 'progress-tracking':
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
            default:
              customSpan = 'col-span-2 sm:col-span-2 lg:col-span-4 row-span-2';
              break;
          }
          
          return (
            <BentoFeatureCard
              key={feature.id}
              feature={feature}
              className={`${customSpan} transform transition-all duration-700 ease-out animate-fade-in-up`}
              style={{ 
                animationDelay: `${index * 100}ms`,
                minHeight: feature.size === 'sm' ? '110px' : feature.size === 'md' ? '180px' : feature.size === 'lg' ? '250px' : '220px'
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default BentoGrid; 