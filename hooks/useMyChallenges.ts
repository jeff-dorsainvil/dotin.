import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';

export interface Challenge {
  id: string;
  title: string;
  tasks_count: number;
  completed_tasks: number;
  progress_percentage: number;
  participants_count: number;
  color?: string;
}

export function useMyChallenges(userId: string) {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchChallenges() {
      if (!userId) return;

      try {
        setIsLoading(true);
        setError(null);
        
        const supabase = createClient();
        
        // Fetch user's joined challenges
        const { data: userChallenges, error: joinError } = await supabase
          .from('user_challenges')
          .select(`
            challenge:challenge_id(
              id,
              title,
              participant_count
            ),
            status
          `)
          .eq('user_id', userId)
          .eq('status', 'active');
          
        if (joinError) throw joinError;
        
        // Extract challenges from join results and format them
        const formattedChallenges = userChallenges
          .filter(item => item.challenge !== null)
          .map((item, index) => {
            // Create a color based on the index for variety
            const colors = ['#B68CE1', '#40C4FF', '#FF6BA9', '#FF9E40'];
            const color = colors[index % colors.length];
            
            // Generate random task counts and completion for demo purposes
            const tasks_count = Math.floor(Math.random() * 10) + 1;
            const completed_tasks = Math.floor(Math.random() * (tasks_count + 1));
            const progress_percentage = Math.round((completed_tasks / tasks_count) * 100);
            
            return {
              id: item.challenge.id,
              title: item.challenge.title,
              tasks_count,
              completed_tasks,
              progress_percentage,
              participants_count: item.challenge.participant_count || 0,
              color
            };
          });
        
        setChallenges(formattedChallenges);
      } catch (err) {
        console.error('Error fetching user challenges:', err);
        setError('Failed to load challenges');
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchChallenges();
  }, [userId]);

  return {
    challenges,
    isLoading,
    error
  };
} 