"use client";

import React, { RefObject } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SearchBarProps {
  isExpanded: boolean;
  searchQuery: string;
  searchInputRef: RefObject<HTMLInputElement>;
  onQueryChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExpand: () => void;
  onClose: () => void;
}

export default function SearchBar({
  isExpanded,
  searchQuery,
  searchInputRef,
  onQueryChange,
  onExpand,
  onClose
}: Readonly<SearchBarProps>) {
  if (!isExpanded) {
    return (
      <Button 
        variant="ghost" 
        size="icon" 
        className="rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300"
        onClick={onExpand}
      >
        <Search className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <div className="relative flex items-center">
      <Input
        ref={searchInputRef}
        placeholder="Search challenges..."
        className="pl-9 pr-9 h-10 w-64 sm:w-80 bg-slate-800/50 border-slate-700 rounded-full"
        value={searchQuery}
        onChange={onQueryChange}
      />
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
      <Button 
        variant="ghost" 
        size="icon"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 rounded-full text-slate-400 hover:text-slate-300 hover:bg-slate-700"
        onClick={onClose}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
} 