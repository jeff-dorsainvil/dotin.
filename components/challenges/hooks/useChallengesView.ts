"use client";

import React, { useState, useMemo } from 'react';
import { Challenge } from '@/types/challenge';
import { useChallenges } from './useChallenges';
import { useFilters } from './useFilters';
import { useSearchParams } from 'next/navigation';
import { format, differenceInDays } from 'date-fns';

export const useChallengesView = () => {
  const searchParams = useSearchParams();
  const filterParam = searchParams.get('filter');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortOption, setSortOption] = useState<string>('popularity');
  
  // Use existing challenges and filters hooks
  const { 
    challenges, 
    loading, 
    error, 
    filter, 
    setFilter, 
    joinedCount,
    handleJoinChallenge 
  } = useChallenges(filterParam);
  
  const {
    searchTerm, 
    setSearchTerm, 
    selectedCategory, 
    setSelectedCategory, 
    filteredChallenges,
    resetFilters,
    CATEGORIES
  } = useFilters(challenges);
  
  // Sort the filtered challenges based on the selected sort option
  const sortedChallenges = useMemo(() => {
    return [...filteredChallenges].sort((a, b) => {
      if (sortOption === 'newest') {
        return new Date(b.created_at || '').getTime() - new Date(a.created_at || '').getTime();
      } else if (sortOption === 'most-participants') {
        return (b.participant_count || 0) - (a.participant_count || 0);
      } else {
        // Default: popularity (participant count + random factor to simulate engagement)
        return (b.participant_count || 0) - (a.participant_count || 0);
      }
    });
  }, [filteredChallenges, sortOption]);
  
  // Helper function to determine time info for a challenge
  const getTimeInfo = (challenge: Challenge) => {
    const now = new Date();
    const startDate = challenge.start_date ? new Date(challenge.start_date) : null;
    const endDate = challenge.end_date ? new Date(challenge.end_date) : null;
    
    let text = '';
    let bgColor = '';
    let formattedStartDate = startDate ? format(startDate, 'MMM d') : 'Flexible';
    
    if (!startDate) {
      text = 'Flexible';
      bgColor = 'bg-slate-700/50';
    } else if (startDate > now) {
      const daysToStart = differenceInDays(startDate, now);
      if (daysToStart <= 7) {
        text = `Starts in ${daysToStart} day${daysToStart === 1 ? '' : 's'}`;
        bgColor = 'bg-amber-500/20 text-amber-300';
      } else {
        text = `Starts ${formattedStartDate}`;
        bgColor = 'bg-slate-700/50';
      }
    } else if (!endDate || endDate > now) {
      text = 'Active';
      bgColor = 'bg-green-500/20 text-green-300';
    } else {
      text = 'Completed';
      bgColor = 'bg-slate-700/50';
    }
    
    return { text, bgColor, formattedStartDate };
  };
  
  // Handle tab change
  const handleTabChange = (value: string) => {
    setFilter(value as any);
  };
  
  // Handle sort change
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(e.target.value);
  };
  
  // Check if we need to show empty state
  const shouldShowEmptyState = !loading && !error && sortedChallenges.length === 0;
  
  return {
    viewMode,
    setViewMode,
    sortOption,
    setSortOption,
    challenges,
    loading,
    error,
    filter,
    setFilter,
    joinedCount,
    handleJoinChallenge,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    filteredChallenges,
    resetFilters,
    CATEGORIES,
    sortedChallenges,
    getTimeInfo,
    handleTabChange,
    handleSortChange,
    shouldShowEmptyState
  };
}; 