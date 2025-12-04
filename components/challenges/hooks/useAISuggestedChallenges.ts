import { useState, useEffect } from 'react';
import { Challenge } from '@/types/challenge';

// Mock data for now, can be replaced with actual API call later
const mockSuggestions: Challenge[] = [
  {
    id: 'ai-1',
    title: '30 Days of Meditation',
    description: 'Daily meditation practice to improve focus and mindfulness',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 42,
    visibility: 'public',
    creator: {
      username: 'ai_assistant',
      display_name: 'AI Assistant',
      avatar_url: '/ai-avatar.png'
    },
    status: 'active',
    category: 'mindfulness'
  },
  {
    id: 'ai-2',
    title: 'Daily Coding Challenge',
    description: 'Solve one programming problem every day to improve your skills',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 156,
    visibility: 'public',
    creator: {
      username: 'ai_assistant',
      display_name: 'AI Assistant',
      avatar_url: '/ai-avatar.png'
    },
    status: 'active',
    category: 'learning'
  },
  {
    id: 'ai-3',
    title: 'Morning Workout Routine',
    description: 'Start your day with a 15-minute exercise routine',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 78,
    visibility: 'public',
    creator: {
      username: 'ai_assistant',
      display_name: 'AI Assistant',
      avatar_url: '/ai-avatar.png'
    },
    status: 'active',
    category: 'fitness'
  },
  {
    id: 'ai-4',
    title: 'Read 10 Pages Daily',
    description: 'Build a reading habit by reading at least 10 pages every day',
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 63,
    visibility: 'public',
    creator: {
      username: 'ai_assistant',
      display_name: 'AI Assistant',
      avatar_url: '/ai-avatar.png'
    },
    status: 'active',
    category: 'reading'
  },
  {
    id: 'ai-5',
    title: 'Gratitude Journal',
    description: "Write down three things you're grateful for every day",
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    participant_count: 91,
    visibility: 'public',
    creator: {
      username: 'ai_assistant',
      display_name: 'AI Assistant',
      avatar_url: '/ai-avatar.png'
    },
    status: 'active',
    category: 'mindfulness'
  }
];

export function useAISuggestedChallenges() {
  const [suggestions, setSuggestions] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call
    const fetchSuggestions = async () => {
      try {
        // In a real implementation, this would be an API call
        // const response = await fetch('/api/challenges/suggestions');
        // const data = await response.json();
        
        // Using mock data for now
        setTimeout(() => {
          setSuggestions(mockSuggestions);
          setLoading(false);
        }, 500);
      } catch (err) {
        setError('Failed to load suggested challenges');
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  return {
    suggestions,
    loading,
    error
  };
} 