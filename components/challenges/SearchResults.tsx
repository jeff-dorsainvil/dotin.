"use client";

import React from 'react';
import { Challenge } from '@/types/challenge';
import { Search, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface SearchResultsProps {
  loading: boolean;
  filteredChallenges: Challenge[];
  searchQuery: string;
  clearSearch: () => void;
}

export const ChallengeCard = ({ challenge, index }: Readonly<{ challenge: Challenge, index: number }>) => {
  return (
    <Link href={`/challenges/${challenge.id}`} className="block h-full">
      <div className="bg-slate-800/60 rounded-xl border border-slate-700/50 p-6 hover:border-slate-600/50 transition-all duration-300 hover:shadow-lg h-full">
        <div className="mb-2">
          {challenge.category && (
            <span className="inline-block px-2.5 py-1 text-xs font-medium rounded-full bg-pink-500/30 text-pink-200">
              {challenge.category}
            </span>
          )}
        </div>
        
        <h3 className="text-lg font-semibold text-white mb-2">{challenge.title}</h3>
        
        {challenge.description && (
          <p className="text-sm text-slate-400 mb-4 line-clamp-2">{challenge.description}</p>
        )}
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <Users className="h-3.5 w-3.5" />
              <span>{challenge.participant_count || 0}</span>
            </div>
          </div>
          
          <Button variant="outline" size="sm" className="text-xs">
            View Challenge
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default function SearchResults({ loading, filteredChallenges, searchQuery, clearSearch }: Readonly<SearchResultsProps>) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin"></div>
          <p className="mt-4 text-sm text-muted-foreground">Searching challenges...</p>
        </div>
      </div>
    );
  }
  
  if (filteredChallenges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="rounded-full bg-slate-800/60 p-3 mb-4">
          <Search className="h-6 w-6 text-slate-400" />
        </div>
        <h3 className="text-lg font-medium text-white mb-2">No challenges found</h3>
        <p className="text-sm text-slate-400 max-w-md">
          We couldn't find any challenges matching "{searchQuery}". Try different keywords or browse all challenges.
        </p>
        <Button 
          variant="outline" 
          className="mt-6"
          onClick={clearSearch}
        >
          View all challenges
        </Button>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {filteredChallenges.map((challenge, index) => (
        <ChallengeCard key={challenge.id} challenge={challenge} index={index} />
      ))}
    </div>
  );
} 