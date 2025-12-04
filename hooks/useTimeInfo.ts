import { useMemo } from 'react';
import { ChallengeData } from '@/types/challenge';

export function useTimeInfo(challenge: ChallengeData) {
  const timeInfo = useMemo(() => {
    const now = new Date();
    
    // Default values
    let text = 'Ongoing';
    let bgColor = 'bg-indigo-500/20 text-indigo-300';
    let formattedStartDate = 'Flexible';
    
    if (challenge.start_date) {
      const startDate = new Date(challenge.start_date);
      const endDate = challenge.end_date ? new Date(challenge.end_date) : null;
      
      // Format the start date
      formattedStartDate = startDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
      
      // Calculate days remaining
      if (endDate) {
        const daysLeft = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysLeft > 0) {
          text = `${daysLeft} days left`;
          bgColor = 'bg-green-500/20 text-green-300';
        } else {
          text = 'Completed';
          bgColor = 'bg-blue-500/20 text-blue-300';
        }
      }
    }
    
    return { text, bgColor, formattedStartDate };
  }, [challenge.start_date, challenge.end_date]);

  return timeInfo;
} 