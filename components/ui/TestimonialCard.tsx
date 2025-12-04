import React from 'react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  delay?: string;
}

export const TestimonialCard = ({
  quote,
  name,
  title,
  delay = '0s'
}: TestimonialCardProps) => {
  const initial = name.charAt(0);
  
  return (
    <div className="backdrop-blur-sm bg-background-light/10 border border-white/10 rounded-xl p-6 transition-all hover:bg-background-light/15 hover:border-white/15 animate-fade-in" style={{ animationDelay: delay }}>
      <p className="text-muted-foreground italic mb-4">"{quote}"</p>
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
          {initial}
        </div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-muted-foreground">{title}</p>
        </div>
      </div>
    </div>
  );
}; 