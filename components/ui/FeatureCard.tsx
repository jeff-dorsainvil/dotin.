import React, { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: string;
  className?: string;
}

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
  delay = '0s',
  className = '',
}: FeatureCardProps) => {
  return (
    <div 
      className={`backdrop-blur-sm bg-background-light/10 border border-white/10 rounded-xl p-6 transition-all hover:bg-background-light/15 hover:border-white/15 animate-fade-in ${className}`}
      style={{ animationDelay: delay }}
    >
      <div className="bg-primary/10 p-3 rounded-full w-fit mb-4">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}; 