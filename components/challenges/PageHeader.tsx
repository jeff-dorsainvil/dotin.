import React from 'react';
import { Trophy, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import SearchBar from "@/components/challenges/SearchBar";

interface PageHeaderProps {
  searchQuery: string;
  isSearchExpanded: boolean;
  searchInputRef: React.RefObject<HTMLInputElement>;
  onQueryChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExpandSearch: () => void;
  onCloseSearch: () => void;
}

export default function PageHeader({
  searchQuery,
  isSearchExpanded,
  searchInputRef,
  onQueryChange,
  onExpandSearch,
  onCloseSearch
}: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <div className="bg-gradient-to-br from-primary/20 to-primary/10 p-2 rounded-full shadow-sm">
            <Trophy className="h-5 w-5 text-primary" />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Challenges</span>
        </h2>
        <p className="text-muted-foreground mt-2 ml-12">
          Join, create, and track challenges with others to build better habits together
        </p>
      </div>
      
      <div className="flex items-center gap-3">
        <SearchBar
          isExpanded={isSearchExpanded}
          searchQuery={searchQuery}
          searchInputRef={searchInputRef}
          onQueryChange={onQueryChange}
          onExpand={onExpandSearch}
          onClose={onCloseSearch}
        />
        
        <Link href="/challenges/create">
          <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-md shadow-indigo-600/20 transition-all hover:shadow-lg hover:shadow-indigo-600/30 hover:scale-[1.02]">
            <Plus className="h-4 w-4 mr-2" />
            Create Challenge
          </Button>
        </Link>
      </div>
    </div>
  );
} 