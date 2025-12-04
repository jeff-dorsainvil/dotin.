"use client";

import { useState, useEffect } from 'react';
import { Challenge } from '@/types/challenge';

// Will be replaced with actual API call in the future
const mockTrendingChallenges: (Challenge & { trending_rank: number })[] = [
  {
    id: 'trending-1',
    title: '30-Day Workout Challenge',
    description: 'Daily exercises to improve strength and fitness',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 324,
    visibility: 'public',
    creator: {
      username: 'fitness_guru',
      display_name: 'Fitness Guru',
      avatar_url: '/avatars/fitness-guru.png'
    },
    status: 'active',
    category: 'fitness',
      trending_rank: 1
  },
  {
    id: 'trending-2',
    title: 'Daily Journal Writing',
    description: 'Build a writing habit with daily journaling',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 256,
    visibility: 'public',
    creator: {
      username: 'mindful_writer',
      display_name: 'Mindful Writer',
      avatar_url: '/avatars/writer.png'
    },
    status: 'active',
    category: 'mindfulness',
    trending_rank: 2
  },
  {
    id: 'trending-3',
    title: 'Learn a New Language',
    description: 'Practice a new language for 15 minutes every day',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 189,
    visibility: 'public',
    creator: {
      username: 'polyglot',
      display_name: 'Language Learner',
      avatar_url: '/avatars/language.png'
    },
    status: 'active',
    category: 'learning',
    trending_rank: 3
  },
  {
    id: 'trending-4',
    title: 'Healthy Meal Prep',
    description: 'Prepare nutritious meals and share your progress',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 173,
    visibility: 'public',
    creator: {
      username: 'health_coach',
      display_name: 'Health Coach',
      avatar_url: '/avatars/health.png'
    },
    status: 'active',
    category: 'health',
    trending_rank: 4
  },
  {
    id: 'trending-5',
    title: 'Digital Detox Evening',
    description: 'Spend one hour each evening away from screens',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 142,
    visibility: 'public',
    creator: {
      username: 'mindfulness_guru',
      display_name: 'Mindfulness Guru',
      avatar_url: '/avatars/mindful.png'
    },
    status: 'active',
    category: 'mindfulness',
    trending_rank: 5
  }
];

export function useTrendingChallenges() {
  const [trendingChallenges, setTrendingChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call
    const fetchTrendingChallenges = async () => {
      try {
        // In a real implementation, this would be an API call to fetch trending challenges
        // For example:
        // const supabase = createClient();
        // const { data, error } = await supabase
        //   .from('challenges')
        //   .select('*, creator:creator_id(*)')
        //   .order('participant_count', { ascending: false })
        //   .limit(5);
        // if (error) throw error;
        
        // Using mock data for now
        setTimeout(() => {
          setTrendingChallenges(mockTrendingChallenges);
          setLoading(false);
        }, 500);
      } catch (err) {
        console.error('Error fetching trending challenges:', err);
        setError('Failed to load trending challenges');
        setLoading(false);
      }
    };

    fetchTrendingChallenges();
  }, []);

  return {
    trendingChallenges,
    loading,
    error
  };
} 