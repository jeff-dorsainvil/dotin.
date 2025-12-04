import { useState } from 'react';
import { useChallenges, FilterType } from '@/hooks/useChallenges';
import { useSearchFilter } from '@/hooks/useSearchFilter';
import { useUser } from '@/hooks/useUser';

export function useMyChallengesView() {
  const { user } = useUser();
  const { 
    challenges, 
    loading, 
    loadingStates,
    error, 
    filter, 
    setFilter 
  } = useChallenges(user?.id ?? '');
  
  const { 
    searchQuery, 
    setSearchQuery, 
    filteredChallenges 
  } = useSearchFilter(challenges);

  return {
    user,
    challenges,
    loading,
    loadingStates,
    error,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    filteredChallenges
  };
}

// Helper function to get section title based on filter
export const getSectionTitle = (filter: FilterType): string => {
  switch (filter) {
    case 'active':
      return "Your Active Challenges";
    case 'completed':
      return "Your Achievements";
    case 'created':
      return "Challenges You Created";
    default:
      return "Your Challenges";
  }
}; 