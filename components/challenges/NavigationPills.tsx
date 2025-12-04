import React from 'react';
import { Trophy, Zap, TrendingUp, UserCircle } from "lucide-react";
import { NavigationOption } from './hooks/useNavigation';

interface NavigationPillsProps {
  activeNav: NavigationOption;
  onNavClick: (nav: NavigationOption) => void;
}

export default function NavigationPills({ activeNav, onNavClick }: NavigationPillsProps) {
  return (
    <div className="flex items-center justify-start space-x-2 mt-8 overflow-x-auto pb-2 px-4">
      <button 
        onClick={() => onNavClick("all")}
        className={`px-4 py-2 rounded-full text-sm font-medium flex items-center transition-all duration-300 ${
          activeNav === "all" 
            ? "bg-primary/20 backdrop-blur-sm text-white shadow-md" 
            : "hover:bg-white/5 text-white/70 hover:text-white"
        }`}
      >
        <Trophy className="h-4 w-4 mr-2" />
        All Challenges
      </button>
      
      <button 
        onClick={() => onNavClick("ai-suggested")}
        className={`px-4 py-2 rounded-full text-sm font-medium flex items-center transition-all duration-300 ${
          activeNav === "ai-suggested" 
            ? "bg-indigo-500/20 backdrop-blur-sm text-white shadow-md" 
            : "hover:bg-white/5 text-white/70 hover:text-white"
        }`}
      >
        <Zap className="h-4 w-4 mr-2" />
        AI-Suggested
      </button>
      
      <button 
        onClick={() => onNavClick("popular")}
        className={`px-4 py-2 rounded-full text-sm font-medium flex items-center transition-all duration-300 ${
          activeNav === "popular" 
            ? "bg-orange-500/20 backdrop-blur-sm text-white shadow-md" 
            : "hover:bg-white/5 text-white/70 hover:text-white"
        }`}
      >
        <TrendingUp className="h-4 w-4 mr-2" />
        Popular
      </button>
      
      <button 
        onClick={() => onNavClick("my-challenges")}
        className={`px-4 py-2 rounded-full text-sm font-medium flex items-center transition-all duration-300 ${
          activeNav === "my-challenges" 
            ? "bg-rose-500/20 backdrop-blur-sm text-white shadow-md" 
            : "hover:bg-white/5 text-white/70 hover:text-white"
        }`}
      >
        <UserCircle className="h-4 w-4 mr-2" />
        My Challenges
      </button>
    </div>
  );
} 