import { useState, useEffect } from "react";
import { useHabits } from "./useHabits";
import { useMyChallenges } from "./useMyChallenges";
import { Suggestion } from "@/types/suggestions";

export function useAiSuggestions(userId: string) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { habits } = useHabits(userId);
  const { challenges } = useMyChallenges(userId);

  useEffect(() => {
    const generateSuggestions = async () => {
      if (!userId) {
        setSuggestions([]);
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        // In a real app, you'd fetch suggestions from an AI-powered API
        // For now, we'll generate suggestions based on the user's habits and challenges
        
        // Wait for habits and challenges to load
        if (habits.length === 0 && challenges.length === 0) {
          // New user suggestions
          const newUserSuggestions: Suggestion[] = [
            {
              id: '1',
              title: 'Start your first habit',
              description: 'Building consistent habits is the foundation of personal growth. Create your first habit to begin your journey.',
              type: 'habit',
              actionUrl: '/habits/create',
              actionLabel: 'Create habit'
            },
            {
              id: '2',
              title: 'Join a challenge',
              description: 'Challenges help you stay motivated through community and competition. Find a challenge that matches your goals.',
              type: 'challenge',
              actionUrl: '/challenges',
              actionLabel: 'Browse challenges'
            }
          ];
          setSuggestions(newUserSuggestions);
        } else {
          // Generate suggestions based on existing habits and challenges
          const generatedSuggestions: Suggestion[] = [];
          
          // Check for habits without streaks
          const habitsWithoutStreak = habits.filter(h => !h.streak || h.streak === 0);
          if (habitsWithoutStreak.length > 0 && habitsWithoutStreak.length < habits.length) {
            generatedSuggestions.push({
              id: 'habit-streak',
              title: 'Build your streak',
              description: `You have ${habitsWithoutStreak.length} habits without an active streak. Focus on consistency to build momentum.`,
              type: 'insight',
              actionUrl: '/habits',
              actionLabel: 'View habits'
            });
          }
          
          // Suggest challenge if user has habits but no challenges
          if (habits.length > 0 && challenges.length === 0) {
            generatedSuggestions.push({
              id: 'join-challenge',
              title: 'Challenge yourself',
              description: 'You\'re building great habits! Take the next step by joining a challenge to accelerate your progress.',
              type: 'challenge',
              actionUrl: '/challenges',
              actionLabel: 'Find a challenge'
            });
          }
          
          // Suggest creating a complementary habit
          if (habits.length > 0 && habits.length < 5) {
            generatedSuggestions.push({
              id: 'complementary-habit',
              title: 'Balance your habits',
              description: 'Creating complementary habits can lead to more balanced growth. Consider adding a habit that supports your current ones.',
              type: 'habit',
              actionUrl: '/habits/create',
              actionLabel: 'Add habit'
            });
          }
          
          // If no custom suggestions were generated, add default ones
          if (generatedSuggestions.length === 0) {
            generatedSuggestions.push({
              id: 'default-1',
              title: 'Analyze your patterns',
              description: 'Review your habit completion patterns to identify opportunities for improvement.',
              type: 'insight',
              actionUrl: '/dashboard?view=stats',
              actionLabel: 'View stats'
            });
          }
          
          setSuggestions(generatedSuggestions);
        }
        
        setIsLoading(false);
      } catch (err) {
        setError('Failed to generate suggestions');
        setIsLoading(false);
        console.error('Error generating AI suggestions:', err);
      }
    };

    generateSuggestions();
  }, [userId, habits, challenges]);

  return {
    suggestions,
    isLoading,
    error
  };
} 