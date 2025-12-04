"use client";

import { useState, useMemo } from 'react';
import { Challenge } from '@/types/challenge';

// Categories for challenges
export const CATEGORIES = [
  'fitness', 'health', 'productivity', 'education', 
  'creativity', 'mindfulness', 'social', 'other'
];

export function useFilters(challenges: Challenge[]) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Filter challenges by search term and category
  const filteredChallenges = useMemo(() => {
    return challenges.filter(challenge => {
      const matchesSearch = !searchTerm || 
        challenge.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (challenge.description && challenge.description.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = !selectedCategory || challenge.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [challenges, searchTerm, selectedCategory]);

  // Handler to reset filters
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory(null);
  };
  
  return {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    filteredChallenges,
    resetFilters,
    CATEGORIES
  };
} 