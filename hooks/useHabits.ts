import { useState, useEffect } from "react";
import { getHabits, getHabitLogs, logHabit, removeAllHabitLogsForDay } from "@/lib/habits";
import type { Habit } from "@/lib/types";
import { format, startOfDay, endOfDay, subDays } from "date-fns";

export interface EnhancedHabit extends Habit {
  isCompleted: boolean;
  completedAt: string | null;
  streak: number;
}

export function useHabits(userId: string) {
  const [habits, setHabits] = useState<EnhancedHabit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadHabits() {
      if (!userId) return;
      
      try {
        setIsLoading(true);
        setError(null);
        
        const habitsData = await getHabits(userId);
        
        const enhancedHabits = await Promise.all(
          habitsData.map(async (habit) => {
            const today = new Date();
            
            // Get logs for today
            const todayLogs = await getHabitLogs(
              userId,
              habit.id,
              format(startOfDay(today), "yyyy-MM-dd'T'HH:mm:ss"),
              format(endOfDay(today), "yyyy-MM-dd'T'HH:mm:ss")
            );
            
            const isCompleted = todayLogs.length > 0;
            const completedAt = isCompleted && todayLogs.length > 0 ? todayLogs[0].completed_at : null;
            
            // Calculate streak
            let streak = 0;
            let checkDate = subDays(today, 1);
            let streakBroken = false;
            
            while (!streakBroken && streak < 30) {
              const logs = await getHabitLogs(
                userId,
                habit.id,
                format(startOfDay(checkDate), "yyyy-MM-dd'T'HH:mm:ss"),
                format(endOfDay(checkDate), "yyyy-MM-dd'T'HH:mm:ss")
              );
              
              if (logs.length > 0) {
                streak++;
                checkDate = subDays(checkDate, 1);
              } else {
                streakBroken = true;
              }
            }
            
            if (isCompleted) {
              streak += 1;
            }
            
            return {
              ...habit,
              isCompleted,
              completedAt,
              streak
            };
          })
        );
        
        setHabits(enhancedHabits);
      } catch (err) {
        setError("Failed to load habits. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }
    
    loadHabits();
  }, [userId]);

  const toggleHabitCompletion = async (habit: EnhancedHabit) => {
    if (!userId) return;
    
    try {
      const now = new Date();
      const todaySimple = format(now, "yyyy-MM-dd");
      const currentTime = format(now, "yyyy-MM-dd'T'HH:mm:ss");
      
      // Update UI optimistically
      const updatedHabits = habits.map(h => {
        if (h.id === habit.id) {
          const newIsCompleted = !h.isCompleted;
          return {
            ...h,
            isCompleted: newIsCompleted,
            completedAt: newIsCompleted ? currentTime : null,
            streak: newIsCompleted ? h.streak + 1 : Math.max(0, h.streak - 1)
          };
        }
        return h;
      });
      
      setHabits(updatedHabits);
      
      // Update database
      if (habit.isCompleted) {
        // Remove all logs for this habit today
        await removeAllHabitLogsForDay(userId, habit.id, todaySimple);
      } else {
        // Log with current time
        await logHabit(userId, habit.id, currentTime);
      }
    } catch (err) {
      console.error("Error toggling habit:", err);
    }
  };

  return {
    habits,
    isLoading,
    error,
    toggleHabitCompletion
  };
} 