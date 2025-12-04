import { EnhancedHabit } from "@/hooks/useHabits";
import { format, differenceInDays } from "date-fns";

export interface StatCalculations {
  totalHabits: number;
  completedHabitsToday: number;
  totalCompletion: number;
  longestStreak: number;
  habitWithLongestStreak: EnhancedHabit | undefined;
  daysTracking: number;
  oldestHabit: EnhancedHabit | null;
  formattedStartDate: string;
}

export function useStatsCalculation(habits: EnhancedHabit[]): StatCalculations {
  const totalHabits = habits.length;
  const completedHabitsToday = habits.filter(habit => habit.isCompleted).length;
  
  const totalCompletion = habits.length > 0 
    ? Math.round((completedHabitsToday / habits.length) * 100) 
    : 0;
  
  // Find the longest streak
  const longestStreak = habits.length > 0 
    ? Math.max(...habits.map(habit => habit.streak), 0) 
    : 0;
    
  // Find which habit has the longest streak
  const habitWithLongestStreak = habits.find(habit => habit.streak === longestStreak);
  
  // Calculate consistency score (ratio of completed days to total days since first habit)
  const oldestHabit = habits.length > 0 
    ? habits.reduce((oldest, habit) => {
        if (!oldest) return habit;
        const habitDate = new Date(habit.created_at);
        const oldestDate = new Date(oldest.created_at);
        return habitDate < oldestDate ? habit : oldest;
      }, habits[0])
    : null;
  
  const daysTracking = oldestHabit 
    ? differenceInDays(new Date(), new Date(oldestHabit.created_at)) + 1
    : 1;

  const formattedStartDate = oldestHabit 
    ? format(new Date(oldestHabit.created_at), "MMM d, yyyy") 
    : "N/A";
    
  return {
    totalHabits,
    completedHabitsToday,
    totalCompletion,
    longestStreak,
    habitWithLongestStreak,
    daysTracking,
    oldestHabit,
    formattedStartDate
  };
} 