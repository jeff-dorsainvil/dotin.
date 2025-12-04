import React from 'react';
import { TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import TrendingChallenges from "@/components/challenges/TrendingChallenges";

export default function PopularChallengesView() {
  return (
    <div className="backdrop-blur-sm rounded-2xl transition-all duration-300 relative overflow-hidden group">
      <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-r from-slate-800/80 to-slate-700/80 p-6">
        <div className="absolute top-0 right-0 w-48 h-24 bg-slate-600/10 blur-3xl -rotate-12 opacity-70"></div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-slate-600/20 to-slate-500/20 p-2 rounded-full shadow-lg ring-1 ring-slate-500/30">
              <TrendingUp className="h-5 w-5 text-slate-300" />
            </div>
            <h3 className="text-lg font-semibold text-white">Popular Challenges</h3>
          </div>
          
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white hover:bg-white/10 px-3 py-1 h-auto rounded-full">
              Today
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white hover:bg-white/10 px-3 py-1 h-auto rounded-full">
              This Week
            </Button>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white hover:bg-white/10 px-3 py-1 h-auto rounded-full">
              All Time
            </Button>
          </div>
        </div>
        <p className="text-muted-foreground text-sm mt-2 ml-10">Top challenges trending in the community right now</p>
      </div>
      
      <div>
        <TrendingChallenges />
      </div>
    </div>
  );
} 