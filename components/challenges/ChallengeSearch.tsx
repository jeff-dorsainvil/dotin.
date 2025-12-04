import React from 'react';
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface ChallengeSearchProps {
  searchQuery: string;
  setSearchQuery: (term: string) => void;
}

export const ChallengeSearch: React.FC<ChallengeSearchProps> = ({ 
  searchQuery, 
  setSearchQuery 
}) => (
  <div className="mb-6">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400/70" />
      <Input 
        placeholder="Search in your challenges..." 
        className="pl-9 bg-slate-800/40 border-slate-700/40 focus:border-blue-500/30 focus:ring-1 focus:ring-blue-500/20 rounded-lg h-10 text-slate-300 placeholder:text-slate-500 transition-all duration-200"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  </div>
); 