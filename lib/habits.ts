import { createClient } from "./supabase";
import type { Habit } from "./types";

export async function getHabits(userId: string): Promise<Habit[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("habits")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching habits:", error);
    return [];
  }

  return data as Habit[];
}

export async function addHabit(
  userId: string,
  name: string,
  frequency: "daily" | "weekly"
): Promise<Habit | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("habits")
    .insert({ user_id: userId, name, frequency })
    .select()
    .single();

  if (error) {
    console.error("Error adding habit:", error);
    return null;
  }

  return data as Habit;
}

export async function logHabit(
  userId: string,
  habitId: string,
  date: string
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from("habit_logs")
    .insert({ user_id: userId, habit_id: habitId, completed_at: date })
    .select();

  if (error) {
    console.error("Error logging habit:", error);
  }
}

export async function removeHabitLog(
  userId: string,
  habitId: string,
  date: string
): Promise<void> {
  const supabase = createClient();
  
  // Parse the date to get year, month, day
  const targetDate = new Date(date);
  const startOfDay = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
    0, 0, 0
  ).toISOString();
  
  const endOfDay = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
    23, 59, 59
  ).toISOString();
  
  // Delete all logs for this habit on this day
  const { error } = await supabase
    .from("habit_logs")
    .delete()
    .eq("user_id", userId)
    .eq("habit_id", habitId)
    .gte("completed_at", startOfDay)
    .lte("completed_at", endOfDay);

  if (error) {
    console.error("Error removing habit log:", error);
  }
}

export async function getHabitLogs(
  userId: string,
  habitId: string,
  startDate: string,
  endDate: string
): Promise<any[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("habit_logs")
    .select("id, completed_at")
    .eq("user_id", userId)
    .eq("habit_id", habitId)
    .gte("completed_at", startDate)
    .lte("completed_at", endDate);

  if (error) {
    console.error("Error fetching habit logs:", error);
    return [];
  }

  return data;
}

export async function removeHabitLogById(
  logId: string
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from("habit_logs")
    .delete()
    .eq("id", logId);

  if (error) {
    console.error("Error removing habit log:", error);
  }
}

export async function updateHabit(
  habitId: string, 
  updatedData: {
    name: string;
    frequency: "daily" | "weekly";
    userId: string;
  }
): Promise<boolean> {
  const supabase = createClient();
  const { error } = await supabase
    .from("habits")
    .update({ 
      name: updatedData.name,
      frequency: updatedData.frequency
    })
    .eq("id", habitId)
    .eq("user_id", updatedData.userId); // Ensure the user owns this habit

  if (error) {
    console.error("Error updating habit:", error);
    return false;
  }

  return true;
}

export async function getHabit(habitId: string): Promise<Habit | null> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("habits")
    .select("*")
    .eq("id", habitId)
    .single();

  if (error) {
    console.error("Error getting habit:", error);
    return null;
  }

  return data as Habit;
}

export async function removeAllHabitLogsForDay(
  userId: string,
  habitId: string,
  dateString: string // Format: yyyy-MM-dd
): Promise<void> {
  const supabase = createClient();
  
  // Create start and end timestamps for the day
  const startTime = `${dateString}T00:00:00`;
  const endTime = `${dateString}T23:59:59`;
  
  const { error } = await supabase
    .from("habit_logs")
    .delete()
    .eq("user_id", userId)
    .eq("habit_id", habitId)
    .gte("completed_at", startTime)
    .lte("completed_at", endTime);

  if (error) {
    console.error("Error removing habit logs for day:", error);
  }
}
