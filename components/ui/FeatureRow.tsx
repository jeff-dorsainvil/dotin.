import React from 'react';
import { LucideIcon } from 'lucide-react';

interface FeatureRowProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: string;
}

export const FeatureRow = ({
  icon: Icon,
  title,
  description,
  delay = '0s',
}: FeatureRowProps) => {
  return (
    <div className="backdrop-blur-sm bg-background-light/10 border border-white/10 rounded-xl p-6 transition-all hover:bg-background-light/15 hover:border-white/15 animate-fade-in" style={{ animationDelay: delay }}>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-full">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
}; 