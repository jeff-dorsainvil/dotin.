import { useState, useEffect, useCallback } from 'react';
import { ChallengeData, ChallengeVisibility } from '@/types/challenge';
import { useChallenge } from './useChallenge';
import { Tables } from '@/lib/database.types';

// Define a type for the filter
export type FilterType = 'active' | 'completed' | 'created';

interface CreatorData {
  id: string;
  username: string;
  profile_picture_url: string | null;
}

interface LoadingStates {
  challenges: boolean;
  creators: boolean;
}

export function useChallenges(userId: string) {
  const [challenges, setChallenges] = useState<ChallengeData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingStates, setLoadingStates] = useState<LoadingStates>({
    challenges: true,
    creators: false
  });
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('active');
  
  // Get challenge hook functions
  const { 
    getUserChallenges,
    getCreatedChallenges,
    getUserById
  } = useChallenge();

  // Helper to update loading states
  const updateLoadingState = useCallback((key: keyof LoadingStates, value: boolean) => {
    setLoadingStates(prev => {
      const newState = { ...prev, [key]: value };
      // Update global loading state based on any loading operation
      setLoading(Object.values(newState).some(state => state === true));
      return newState;
    });
  }, []);

  // Transform Supabase challenge to ChallengeData format
  const mapToChallengeData = useCallback((
    challenge: Tables<'challenges'>, 
    isCreator: boolean,
    creatorData?: CreatorData
  ): ChallengeData => {
    // Validate visibility to match our types
    const visibility = validateVisibility(challenge.visibility);
    
    // Create creator object - ensure id is never null
    const creator = {
      id: (creatorData?.id ?? challenge.creator_id) ?? '',
      username: creatorData?.username ?? 'Unknown',
      profile_picture_url: creatorData?.profile_picture_url ?? null
    };
    
    return {
      id: challenge.id,
      title: challenge.title,
      description: challenge.description,
      visibility: visibility,
      creator: creator,
      created_at: challenge.created_at ?? new Date().toISOString(),
      updated_at: challenge.created_at ?? new Date().toISOString(),
      start_date: challenge.start_date,
      end_date: challenge.end_date,
      category: null, // The database schema doesn't have category in challenges table
      joined: !isCreator || (challenge.creator_id === userId),
      isCreator: challenge.creator_id === userId
    };
  }, [userId]);

  useEffect(() => {
    const fetchChallenges = async () => {
      // Reset loading and error states
      updateLoadingState('challenges', true);
      setError(null);
      
      try {
        if (filter === 'created') {
          // Get challenges created by user - use Supabase through useChallenge
          const createdChallenges = await getCreatedChallenges(userId);
          
          // Transform challenges to match our ChallengeData interface
          const transformedChallenges = createdChallenges.map(challenge => 
            mapToChallengeData(challenge, true)
          );
          
          setChallenges(transformedChallenges);
        } else {
          // Get challenges the user has joined
          const userChallenges = await getUserChallenges(
            userId, 
            filter === 'active' ? 'active' : 'completed'
          );
          
          // First update with challenge data without complete creator info
          const initialChallenges = userChallenges.map(({ challenge }) => 
            mapToChallengeData(challenge, false)
          );
          
          setChallenges(initialChallenges);
          
          // If we have challenges, fetch creator details
          if (userChallenges.length > 0) {
            updateLoadingState('creators', true);
            
            // Transform challenges to match our ChallengeData interface
            const transformedChallenges = await Promise.all(
              userChallenges.map(async ({ challenge }) => {
                // Get creator details if needed
                let creatorInfo: CreatorData | undefined = undefined;
                
                if (challenge.creator_id) {
                  try {
                    const userData = await getUserById(challenge.creator_id);
                    
                    if (userData && userData.id && userData.username) {
                      creatorInfo = {
                        id: userData.id,
                        username: userData.username,
                        profile_picture_url: userData.profile_picture_url
                      };
                    }
                  } catch (error) {
                    console.error('Error fetching creator data:', error);
                  }
                }
                
                return mapToChallengeData(challenge, false, creatorInfo);
              })
            );
            
            setChallenges(transformedChallenges);
            updateLoadingState('creators', false);
          }
        }
      } catch (err) {
        console.error('Error fetching challenges:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch challenges');
      } finally {
        updateLoadingState('challenges', false);
      }
    };

    // Only fetch if we have a userId
    if (userId) {
      fetchChallenges();
    } else {
      setLoading(false);
      setChallenges([]);
    }
  }, [userId, filter, getUserChallenges, getCreatedChallenges, getUserById, mapToChallengeData, updateLoadingState]);

  return { 
    challenges, 
    loading, 
    loadingStates,
    error, 
    filter, 
    setFilter 
  };
}

// Validate visibility to ensure it matches our type
function validateVisibility(visibility: string | null): ChallengeVisibility {
  if (visibility === 'public' || visibility === 'private' || visibility === 'unlisted') {
    return visibility;
  }
  return 'private'; // Default fallback
} 