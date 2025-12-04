import React from 'react';
import { 
  Calendar, Trophy, Sparkles, Bell, Lock, LineChart, 
  BarChart2, Users, Medal, Flame, LucideIcon
} from 'lucide-react';
import { BentoFeature } from '@/hooks/useBentoFeatures';
import { useBentoCardColors } from '@/hooks/useBentoCardColors';
import BentoCardBackground from './BentoCardBackground';
import BentoCardIcon from './BentoCardIcon';

// Using a map to dynamically load the correct icon based on iconName
const iconMap: Record<string, LucideIcon> = {
  Calendar: Calendar,
  Trophy: Trophy,
  Sparkles: Sparkles,
  Bell: Bell,
  Lock: Lock,
  LineChart: LineChart,
  BarChart2: BarChart2,
  Users: Users,
  Medal: Medal,
  Flame: Flame
};

interface BentoFeatureCardProps {
  feature: BentoFeature;
  className?: string;
  style?: React.CSSProperties;
}

const BentoFeatureCard: React.FC<BentoFeatureCardProps> = ({ 
  feature, 
  className = '',
  style
}) => {
  // Determine grid span classes based on size
  const sizeClasses = {
    sm: 'col-span-1 md:col-span-1 row-span-1',
    md: 'col-span-1 md:col-span-1 row-span-1 md:row-span-2', // Reduced mobile height
    lg: 'col-span-1 md:col-span-2 row-span-2 md:row-span-3', // Reduced mobile height
    xl: 'col-span-2 md:col-span-3 lg:col-span-4 row-span-1 md:row-span-2' // Adjusted for mobile
  };

  // Get color classes based on the feature's color accent
  const { colorClasses, rgbValue } = useBentoCardColors(feature.colorAccent);
  const IconComponent = feature.iconName ? iconMap[feature.iconName] : null;


  return (
    <div 
      className={`
        relative bg-[#05050856] border border-[#1a1a20]
        rounded-2xl overflow-hidden ${sizeClasses[feature.size]} group 
        hover:scale-[1.02] hover:-translate-y-1
        transition-all duration-500 
        backdrop-blur-sm
        ${className}
      `}
      style={{
        ...style,
      }}
    >
      {/* Background effects */}
      <BentoCardBackground rgbValue={rgbValue} colorAccent={feature.colorAccent} />
      
      {/* Desktop layout - unchanged */}
      <div className="hidden sm:flex flex-col items-center justify-center h-full p-4 md:p-6 lg:p-8 text-center relative z-10">
        {/* Icon container */}
        {IconComponent && (
          <div className="mb-6 group-hover:animate-float-small transition-all duration-500">
            <BentoCardIcon
              IconComponent={IconComponent}
              colorClasses={colorClasses}
              rgbValue={rgbValue}
              colorAccent={feature.colorAccent}
            />
          </div>
        )}
        
        {/* Title */}
        <h3 className={`text-xl md:text-2xl font-semibold text-white group-hover:${colorClasses.text} transition-colors duration-300 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)] mb-3`}>
          {feature.title}
        </h3>
        
        {/* Description */}
        <p className="text-white/60 text-sm mt-2 max-w-[90%] opacity-70 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">
          {feature.id === 'habit-tracking' && "Track your daily progress with beautiful calendars"}
          {feature.id === 'ai-suggestions' && "Personalized insights powered by AI"}
          {feature.id === 'challenge-system' && "Compete with friends to stay motivated"}
          {feature.id === 'notifications' && "Stay updated with timely alerts"}
          {feature.id === 'privacy-controls' && "Control who sees your activity"}
          {feature.id === 'detailed-analytics' && "Visualize your progress over time"}
          {feature.id === 'streaks' && "Build consistent habits daily"}
          {feature.id === 'friends' && "Connect and motivate each other"}
          {feature.id === 'leaderboards' && "See who's leading the challenges"}
          {feature.id === 'progress-tracking' && "Track improvements visually"}
        </p>
      </div>
      
      {/* Mobile layout - icon and title on same line, description below */}
      <div className="sm:hidden flex flex-col h-auto p-3 relative z-10">
        <div className="flex items-center mb-1">
          {/* Compact icon for mobile */}
          {IconComponent && (
            <IconComponent 
              className={`h-4 w-4 mr-2 ${colorClasses.icon} relative z-10 drop-shadow-[0_0_4px_rgba(255,255,255,0.4)]`}
            />
          )}
          
          {/* Title */}
          <h3 className={`text-base font-semibold text-white group-hover:${colorClasses.text} transition-colors duration-300 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]`}>
            {feature.title}
          </h3>
        </div>
        
        {/* Description */}
        <p className="text-white/60 text-xs mt-1 opacity-70 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">
          {feature.id === 'habit-tracking' && "Track your daily progress with beautiful calendars"}
          {feature.id === 'ai-suggestions' && "Personalized insights powered by AI"}
          {feature.id === 'challenge-system' && "Compete with friends to stay motivated"}
          {feature.id === 'notifications' && "Stay updated with timely alerts"}
          {feature.id === 'privacy-controls' && "Control who sees your activity"}
          {feature.id === 'detailed-analytics' && "Visualize your progress over time"}
          {feature.id === 'streaks' && "Build consistent habits daily"}
          {feature.id === 'friends' && "Connect and motivate each other"}
          {feature.id === 'leaderboards' && "See who's leading the challenges"}
          {feature.id === 'progress-tracking' && "Track improvements visually"}
        </p>
      </div>
    </div>
  );
};

export default BentoFeatureCard; 