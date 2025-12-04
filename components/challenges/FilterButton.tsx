import React from 'react';
import { Button } from "@/components/ui/button";

interface FilterButtonProps {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  activeColor: string;
}

export const FilterButton: React.FC<FilterButtonProps> = ({ 
  children, 
  active, 
  onClick,
  activeColor
}) => (
  <Button 
    variant="ghost" 
    size="sm" 
    className={`text-xs ${active 
      ? `bg-white/10 text-white font-medium border-b ${activeColor}` 
      : 'text-muted-foreground hover:text-white hover:bg-white/5'} 
      px-3 py-1 h-auto rounded-full transition-all duration-200`}
    onClick={onClick}
  >
    {children}
  </Button>
); 