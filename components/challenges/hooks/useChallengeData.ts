import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export function useChallengeData(challengeId: string) {
  const router = useRouter();
  const [challenge, setChallenge] = useState<any>(null);
  const [isParticipant, setIsParticipant] = useState(false);
  const [isCreator, setIsCreator] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);
  
  useEffect(() => {
    async function fetchChallenge() {
      try {
        setLoading(true);
        setError(null);
        
        const supabase = createClient();
        
        // Get the current user
        const { data: { session } } = await supabase.auth.getSession();
        const currentUserId = session?.user?.id || null;
        setUserId(currentUserId);
        
        // Fetch the challenge details
        const { data: challengeData, error: challengeError } = await supabase
          .from('challenges')
          .select(`
            *,
            creator:creator_id(
              id, 
              username, 
              display_name
            )
          `)
          .eq('id', challengeId)
          .single();
        
        if (challengeError) throw challengeError;
        
        if (!challengeData) {
          setError('Challenge not found');
          return;
        }
        
        setChallenge(challengeData);
        
        // Check if the current user created the challenge
        setIsCreator(currentUserId === challengeData.creator_id);
        
        // Check if the current user is a participant
        if (currentUserId) {
          const { data: participationData } = await supabase
            .from('user_challenges')
            .select('*')
            .eq('user_id', currentUserId)
            .eq('challenge_id', challengeId)
            .single();
          
          setIsParticipant(!!participationData);
        }
        
      } catch (err: any) {
        console.error('Error fetching challenge:', err);
        setError(err.message || 'Failed to load challenge details');
      } finally {
        setLoading(false);
      }
    }
    
    fetchChallenge();
  }, [challengeId]);

  const handleJoinChallenge = async () => {
    if (!userId) {
      // Redirect to login if user is not authenticated
      router.push('/auth/signin?redirect=/challenges/' + challengeId);
      return;
    }
    
    try {
      setJoining(true);
      setError(null);
      
      const supabase = createClient();
      
      // Add user as participant
      const { error } = await supabase
        .from('user_challenges')
        .insert({
          user_id: userId,
          challenge_id: challengeId,
          status: 'active'
        });
      
      if (error) throw error;
      
      // Update participant count
      await supabase
        .from('challenges')
        .update({ 
          participant_count: (challenge.participant_count || 0) + 1 
        })
        .eq('id', challengeId);
      
      // Update the UI
      setIsParticipant(true);
      setChallenge({
        ...challenge,
        participant_count: (challenge.participant_count || 0) + 1
      });
      
    } catch (err: any) {
      console.error('Error joining challenge:', err);
      setError(err.message || 'Failed to join challenge');
    } finally {
      setJoining(false);
    }
  };

  return {
    challenge,
    isParticipant,
    isCreator,
    loading,
    error,
    userId,
    handleJoinChallenge,
    joining
  };
} 