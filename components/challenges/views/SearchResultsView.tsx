import React from 'react';
import { Search, Plus } from "lucide-react";
import Link from "next/link";
import SearchResults from "@/components/challenges/SearchResults";

interface SearchResultsViewProps {
  loading: boolean;
  filteredChallenges: any[]; // Update the type based on your Challenge model
  searchQuery: string;
  clearSearch: () => void;
}

export default function SearchResultsView({ 
  loading,
  filteredChallenges,
  searchQuery,
  clearSearch
}: SearchResultsViewProps) {
  return (
    <div className="space-y-6 mt-6 animate-fade-in backdrop-blur-sm bg-background-light/10 border border-white/10 shadow-xl rounded-2xl p-6 transition-all duration-300 hover:border-white/15 relative overflow-hidden">
      {/* Subtle glow effect */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="flex items-center relative">
        <div className="p-2 rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/10 mr-3 shadow-inner">
          <Search className="h-4 w-4 text-blue-400" />
        </div>
        <h3 className="text-lg font-medium text-white">
          Search Results {filteredChallenges.length > 0 && <span className="text-muted-foreground ml-2">({filteredChallenges.length})</span>}
        </h3>
      </div>
      
      <div className="pt-4">
        <SearchResults 
          loading={loading}
          filteredChallenges={filteredChallenges}
          searchQuery={searchQuery}
          clearSearch={clearSearch}
        />
      </div>
      
      {/* Helpful prompt */}
      <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-muted-foreground">
        <span>Can't find what you're looking for?</span>
        <Link href="/challenges/create" className="text-primary hover:underline flex items-center">
          Create a challenge <Plus className="h-3 w-3 ml-1" />
        </Link>
      </div>
    </div>
  );
} 