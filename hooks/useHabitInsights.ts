import { useState, useEffect } from "react";
import { format, startOfWeek, endOfWeek, eachDayOfInterval, parseISO, isWithinInterval } from 'date-fns';
import { EnhancedHabit } from "./useHabits";
import { getHabitLogs } from "@/lib/habits";

export interface DayCompletionRate {
  day: string;
  completionRate: number;
  totalHabits: number;
  completedHabits: number;
}

export interface HabitConsistency {
  habitId: string;
  habitName: string; 
  consistencyRate: number;
  daysCompleted: number;
}

export interface HabitInsights {
  bestPerformingDay: DayCompletionRate | null;
  worstPerformingDay: DayCompletionRate | null;
  dailyCompletionRates: DayCompletionRate[];
  mostConsistentHabits: HabitConsistency[];
  recommendedPairings: { primary: string; secondary: string }[];
  isLoading: boolean;
  error: string | null;
}

export function useHabitInsights(userId: string, habits: EnhancedHabit[]) {
  const [insights, setInsights] = useState<HabitInsights>({
    bestPerformingDay: null,
    worstPerformingDay: null,
    dailyCompletionRates: [],
    mostConsistentHabits: [],
    recommendedPairings: [],
    isLoading: true,
    error: null
  });

  useEffect(() => {
    async function analyzeHabits() {
      if (!userId || habits.length === 0) {
        setInsights(prev => ({ ...prev, isLoading: false }));
        return;
      }

      try {
        // Get current week's date range
        const today = new Date();
        const weekStart = startOfWeek(today);
        const weekEnd = endOfWeek(today);
        const daysInWeek = eachDayOfInterval({ start: weekStart, end: weekEnd });
        
        // Initialize data structures
        const dailyCompletionMap: Record<string, { completed: number, total: number }> = {};
        const habitCompletionMap: Record<string, { completed: number, name: string }> = {};
        
        // Initialize for each day of the week
        daysInWeek.forEach(day => {
          const dayStr = format(day, 'EEEE'); // Full day name
          dailyCompletionMap[dayStr] = { completed: 0, total: 0 };
        });
        
        // Initialize for each habit
        habits.forEach(habit => {
          habitCompletionMap[habit.id] = { completed: 0, name: habit.name };
        });
        
        // Collect data for each habit and day
        await Promise.all(habits.map(async (habit) => {
          const weekLogs = await getHabitLogs(
            userId,
            habit.id,
            format(weekStart, "yyyy-MM-dd'T'HH:mm:ss"),
            format(weekEnd, "yyyy-MM-dd'T'HH:mm:ss")
          );
          
          // Count completions per day
          daysInWeek.forEach(day => {
            const dayStr = format(day, 'EEEE');
            dailyCompletionMap[dayStr].total++;
            
            const dayStart = startOfWeek(day);
            const dayEnd = endOfWeek(day);
            
            const completedThisDay = weekLogs.some(log => {
              const logDate = parseISO(log.completed_at);
              return isWithinInterval(logDate, { start: dayStart, end: dayEnd });
            });
            
            if (completedThisDay) {
              dailyCompletionMap[dayStr].completed++;
              habitCompletionMap[habit.id].completed++;
            }
          });
        }));
        
        // Calculate daily completion rates
        const dailyCompletionRates: DayCompletionRate[] = Object.entries(dailyCompletionMap).map(([day, data]) => ({
          day,
          completionRate: data.total > 0 ? (data.completed / data.total) * 100 : 0,
          totalHabits: data.total,
          completedHabits: data.completed
        }));
        
        // Sort for best/worst days
        const sortedDays = [...dailyCompletionRates].sort((a, b) => b.completionRate - a.completionRate);
        
        // Calculate habit consistency
        const habitConsistency: HabitConsistency[] = Object.entries(habitCompletionMap).map(([habitId, data]) => ({
          habitId,
          habitName: data.name,
          consistencyRate: (data.completed / 7) * 100, // 7 days in a week
          daysCompleted: data.completed
        })).sort((a, b) => b.consistencyRate - a.consistencyRate);
        
        // Simple algorithm for habit pairing recommendations
        // Recommend pairing less consistent habits with more consistent ones
        const recommendedPairings = [];
        if (habitConsistency.length >= 2) {
          // Get top consistent habits
          const topHabits = habitConsistency.slice(0, Math.min(2, habitConsistency.length));
          
          // Get least consistent habits
          const bottomHabits = [...habitConsistency]
            .sort((a, b) => a.consistencyRate - b.consistencyRate)
            .slice(0, Math.min(2, habitConsistency.length));
            
          // Create pairings
          for (let i = 0; i < Math.min(topHabits.length, bottomHabits.length); i++) {
            if (topHabits[i].habitId !== bottomHabits[i].habitId) {
              recommendedPairings.push({
                primary: topHabits[i].habitName,
                secondary: bottomHabits[i].habitName
              });
            }
          }
        }
        
        setInsights({
          bestPerformingDay: sortedDays[0] || null,
          worstPerformingDay: sortedDays[sortedDays.length - 1] || null,
          dailyCompletionRates,
          mostConsistentHabits: habitConsistency.slice(0, 3), // Top 3 most consistent
          recommendedPairings,
          isLoading: false,
          error: null
        });
      } catch (err) {
        setInsights({
          bestPerformingDay: null,
          worstPerformingDay: null,
          dailyCompletionRates: [],
          mostConsistentHabits: [],
          recommendedPairings: [],
          isLoading: false,
          error: err instanceof Error ? err.message : 'Failed to analyze habits'
        });
      }
    }

    analyzeHabits();
  }, [userId, habits]);

  return insights;
} 