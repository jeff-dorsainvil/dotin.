import { useState, useMemo } from "react";
import { useHabits, EnhancedHabit } from "./useHabits";
import type { Habit } from "@/lib/types";

export type SortOption = "name" | "createdAt" | "streak" | "lastCompleted";
export type FilterOption = "all" | "active" | "inactive" | "completed" | "incomplete";

interface HabitsPageStats {
  totalHabits: number;
  activeHabits: number;
  completedToday: number;
  longestStreak: number;
  progressPercentage: string;
}

export function useHabitsPage(userId: string) {
  const { habits, isLoading, error, toggleHabitCompletion } = useHabits(userId);
  const [sortBy, setSortBy] = useState<SortOption>("createdAt");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");

  // Calculate stats data
  const statsData = useMemo<HabitsPageStats>(() => {
    // Consider a habit active if it's not explicitly marked inactive
    const activeHabits = habits.filter(habit => habit.status !== "inactive").length;
    const completedToday = habits.filter(habit => habit.isCompleted).length;
    const totalHabits = habits.length;
    const longestStreak = habits.length > 0 
      ? Math.max(...habits.map(habit => habit.streak || 0), 0)
      : 0;
    const progressPercentage = activeHabits > 0 
      ? `${(completedToday / activeHabits) * 100}%` 
      : '0%';

    return {
      totalHabits,
      activeHabits,
      completedToday,
      longestStreak,
      progressPercentage
    };
  }, [habits]);

  // Filter and sort habits
  const filteredAndSortedHabits = useMemo(() => {
    return getFilteredAndSortedHabits(habits, filterBy, sortBy);
  }, [habits, filterBy, sortBy]);

  return {
    habits,
    isLoading,
    error,
    toggleHabitCompletion,
    filteredAndSortedHabits,
    sortBy,
    filterBy,
    setSortBy,
    setFilterBy,
    statsData
  };
}

// Helper function to filter and sort habits
function getFilteredAndSortedHabits(
  habits: EnhancedHabit[], 
  filterBy: FilterOption, 
  sortBy: SortOption
): EnhancedHabit[] {
  // First filter the habits
  let filtered = [...habits];
  
  switch (filterBy) {
    case "active":
      filtered = filtered.filter(habit => habit.status !== "inactive");
      break;
    case "inactive":
      filtered = filtered.filter(habit => habit.status === "inactive");
      break;
    case "completed":
      filtered = filtered.filter(habit => habit.isCompleted);
      break;
    case "incomplete":
      filtered = filtered.filter(habit => !habit.isCompleted && habit.status !== "inactive");
      break;
    // "all" case - no filtering needed
  }
  
  // Then sort the filtered habits
  return filtered.sort((a, b) => {
    switch (sortBy) {
      case "name":
        return (a.name || "").localeCompare(b.name || "");
      case "streak":
        return (b.streak || 0) - (a.streak || 0);
      case "lastCompleted":
        // Assuming lastCompleted is stored as a date string or timestamp
        const dateA = a.lastCompletedAt ? new Date(a.lastCompletedAt).getTime() : 0;
        const dateB = b.lastCompletedAt ? new Date(b.lastCompletedAt).getTime() : 0;
        return dateB - dateA;
      case "createdAt":
      default:
        // Assuming createdAt is stored as created_at in the database
        const createdA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const createdB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return createdB - createdA;
    }
  });
} 