import { useState, useMemo } from 'react';
import { ChallengeData } from '@/types/challenge';

export function useSearchFilter(challenges: ChallengeData[]) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredChallenges = useMemo(() => {
    if (!searchQuery.trim()) {
      return challenges;
    }
    
    const lowerQuery = searchQuery.toLowerCase();
    return challenges.filter(challenge => 
      challenge.title.toLowerCase().includes(lowerQuery) || 
      (challenge.description && challenge.description.toLowerCase().includes(lowerQuery))
    );
  }, [challenges, searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    filteredChallenges
  };
} 