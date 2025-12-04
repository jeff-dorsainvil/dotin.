import React from 'react';
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import AISuggestedChallenges from "@/components/challenges/AISuggestedChallenges";

export default function AISuggestedView() {
  return (
    <div className="backdrop-blur-sm rounded-2xl transition-all duration-300 relative overflow-hidden group">
      <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-indigo-950/40 to-violet-950/40 p-6">
        <div className="absolute top-0 right-0 w-48 h-24 bg-indigo-500/10 blur-3xl -rotate-12 opacity-70"></div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-indigo-500/20 to-violet-500/20 p-2 rounded-full shadow-lg ring-1 ring-indigo-500/30">
              <Zap className="h-5 w-5 text-indigo-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">AI Suggested Challenges</h3>
          </div>
          
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white hover:bg-white/10 px-3 py-1 h-auto rounded-full">
              For You
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white hover:bg-white/10 px-3 py-1 h-auto rounded-full">
              New
            </Button>
          </div>
        </div>
        <p className="text-muted-foreground text-sm mt-2 ml-10">Personalized recommendations based on your interests and goals</p>
      </div>
      
      <div>
        <AISuggestedChallenges />
      </div>
    </div>
  );
} 