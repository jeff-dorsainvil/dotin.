import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import { differenceInDays, parseISO } from 'date-fns';

export function useProgressTracking(challengeId: string, userId: string | null, challenge: any) {
  const [daysWithEntries, setDaysWithEntries] = useState<string[]>([]);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  
  const calculateProgress = useCallback((entryDates: string[]) => {
    if (!challenge?.start_date) return;
    
    // Calculate progress percentage based on challenge duration
    const startDate = new Date(challenge.start_date);
    const endDate = challenge?.end_date ? new Date(challenge.end_date) : new Date();
    const totalDays = Math.max(1, differenceInDays(endDate, startDate) + 1);
    const completedDays = new Set(entryDates).size;
    
    const progress = Math.min(100, Math.round((completedDays / totalDays) * 100));
    setProgressPercentage(progress);
    
    // Calculate current streak
    if (entryDates.length === 0) {
      setCurrentStreak(0);
      return;
    }
    
    // Sort dates in descending order
    const sortedDates = [...entryDates].sort((a, b) => 
      new Date(b).getTime() - new Date(a).getTime()
    );
    
    let streak = 1;
    const today = new Date();
    let currentDate = parseISO(sortedDates[0]);
    
    // If the most recent entry is not from today or yesterday, streak is broken
    if (differenceInDays(today, currentDate) > 1) {
      setCurrentStreak(0);
      return;
    }
    
    // Count consecutive days
    for (let i = 1; i < sortedDates.length; i++) {
      const prevDate = currentDate;
      currentDate = parseISO(sortedDates[i]);
      
      if (differenceInDays(prevDate, currentDate) === 1) {
        streak++;
      } else {
        break;
      }
    }
    
    setCurrentStreak(streak);
  }, [challenge?.end_date, challenge?.start_date]);
  
  useEffect(() => {
    // Fetch days with entries
    async function fetchEntryDays() {
      if (!userId) return;
      
      try {
        const supabase = createClient();
        
        const { data, error } = await supabase
          .from('progress_entries')
          .select('entry_date')
          .eq('challenge_id', challengeId)
          .eq('user_id', userId);
          
        if (error) throw error;
        
        if (data) {
          const entryDates = data.map(entry => entry.entry_date);
          setDaysWithEntries(entryDates);
          
          // Calculate streak and progress
          calculateProgress(entryDates);
        }
      } catch (err) {
        console.error('Error fetching entry days:', err);
      }
    }
    
    fetchEntryDays();
  }, [calculateProgress, challengeId, userId]);
  

  return {
    daysWithEntries,
    progressPercentage,
    currentStreak
  };
} 