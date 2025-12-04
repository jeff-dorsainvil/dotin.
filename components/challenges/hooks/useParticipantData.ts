import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';

export function useParticipantData(challengeId: string) {
  const [participants, setParticipants] = useState<any[]>([]);
  const [participantsCount, setParticipantsCount] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  
  useEffect(() => {
    // Fetch participants count and top performers
    async function fetchParticipantsInfo() {
      if (!challengeId) return;
      
      try {
        const supabase = createClient();
        
        // Get total participants count
        const { count, error: countError } = await supabase
          .from('user_challenges')
          .select('*', { count: 'exact', head: true })
          .eq('challenge_id', challengeId);
          
        if (countError) throw countError;
        
        setParticipantsCount(count || 0);
        
        // Get top 3 participants by streak
        const { data: topParticipants, error: participantsError } = await supabase
          .from('user_challenges')
          .select(`
            user_id,
            current_streak,
            total_check_ins,
            joined_at,
            user:user_id(
              id,
              username,
              display_name,
              profile_picture_url
            )
          `)
          .eq('challenge_id', challengeId)
          .order('current_streak', { ascending: false })
          .limit(3);
          
        if (participantsError) throw participantsError;
        
        setParticipants(topParticipants || []);
        
        // Find the longest streak in the challenge
        if (topParticipants && topParticipants.length > 0) {
          setLongestStreak(topParticipants[0].current_streak || 0);
        }
        
      } catch (err) {
        console.error('Error fetching participants info:', err);
      }
    }
    
    fetchParticipantsInfo();
  }, [challengeId]);

  return {
    participants,
    participantsCount,
    longestStreak
  };
} 