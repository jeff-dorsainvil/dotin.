"use client";

import { useState, useRef, useEffect } from 'react';
import { Challenge } from '@/types/challenge';

export function useSearchChallenges(challenges: Challenge[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  
  const isSearchActive = searchQuery.trim().length > 0;
  
  const filteredChallenges = isSearchActive 
    ? challenges.filter(challenge => 
        challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (challenge.description && challenge.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];
    
  const handleExpandSearch = () => {
    setIsSearchExpanded(true);
    setTimeout(() => searchInputRef.current?.focus(), 50);
  };
  
  const handleCloseSearch = () => {
    setIsSearchExpanded(false);
    setSearchQuery("");
  };

  const clearSearch = () => {
    setSearchQuery("");
  };
  
  return {
    searchQuery,
    setSearchQuery,
    isSearchExpanded,
    isSearchActive,
    filteredChallenges,
    searchInputRef,
    handleExpandSearch,
    handleCloseSearch,
    clearSearch
  };
} 