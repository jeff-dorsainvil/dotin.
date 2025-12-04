"use client";

import { useState, useEffect } from 'react';
import { Challenge } from '@/types/challenge';

// Mock data for recommended challenges
const mockRecommendedChallenges: Challenge[] = [
  {
    id: 'rec-1',
    title: 'Morning Reading Habit',
    description: 'Read for 20 minutes every morning before checking your phone',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 128,
    visibility: 'public',
    creator: {
      username: 'book_lover',
      display_name: 'Book Enthusiast',
      avatar_url: '/avatars/reader.png'
    },
    status: 'active',
    category: 'reading',
    // match_score: 95
  },
  {
    id: 'rec-2',
    title: 'Healthy Snack Alternatives',
    description: 'Replace unhealthy snacks with nutritious alternatives for one month',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 87,
    visibility: 'public',
    creator: {
      username: 'nutritionist',
      display_name: 'Nutrition Expert',
      avatar_url: '/avatars/nutrition.png'
    },
    status: 'active',
    category: 'health',
    // match_score: 92
  },
  {
    id: 'rec-3',
    title: '15-Minute Daily Walk',
    description: 'Take a short walk every day to improve your well-being',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 156,
    visibility: 'public',
    creator: {
      username: 'fitness_pro',
      display_name: 'Fitness Pro',
      avatar_url: '/avatars/fitness.png'
    },
    status: 'active',
    category: 'fitness',
    // match_score: 88
  },
  {
    id: 'rec-4',
    title: 'Daily Mindfulness Practice',
    description: 'Spend 5 minutes each day practicing mindfulness techniques',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 104,
    visibility: 'public',
    creator: {
      username: 'meditation_teacher',
      display_name: 'Meditation Teacher',
      avatar_url: '/avatars/meditation.png'
    },
    status: 'active',
    category: 'mindfulness',
    // match_score: 84
  }
];

export function useRecommendedChallenges() {
  const [recommendedChallenges, setRecommendedChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call
    const fetchRecommendedChallenges = async () => {
      try {
        // In a real implementation, this would fetch personalized recommendations
        // For example:
        // const supabase = createClient();
        // const { data: { session } } = await supabase.auth.getSession();
        // if (!session?.user?.id) return;
        //
        // const { data, error } = await supabase.rpc('get_recommended_challenges', {
        //   user_id: session.user.id,
        //   limit: 4
        // });
        // if (error) throw error;
        
        // Using mock data for now
        setTimeout(() => {
          setRecommendedChallenges(mockRecommendedChallenges);
          setLoading(false);
        }, 600);
      } catch (err) {
        console.error('Error fetching recommended challenges:', err);
        setError('Failed to load recommended challenges');
        setLoading(false);
      }
    };

    fetchRecommendedChallenges();
  }, []);

  return {
    recommendedChallenges,
    loading,
    error
  };
} 