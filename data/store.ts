import type { Habit, HabitLog, Friend } from "../lib/types";

// In-memory storage
let habits: Habit[] = [
  {
    id: "1",
    user_id: "dev",
    name: "Learn TypeScript",
    created_at: "2024-02-17T00:00:00Z",
    frequency: "daily",
  },
  {
    id: "2",
    user_id: "dev",
    name: "Exercise",
    created_at: "2024-02-17T00:00:00Z",
    frequency: "daily",
  },
  {
    id: "3",
    user_id: "dev",
    name: "Read Books",
    created_at: "2024-02-17T00:00:00Z",
    frequency: "weekly",
  },
  {
    id: "4",
    user_id: "dev",
    name: "Accelarate",
    created_at: "2024-02-17T00:00:00Z",
    frequency: "daily",
  },
  {
    id: "5",
    user_id: "dev",
    name: "Get better",
    created_at: "2024-02-17T00:00:00Z",
    frequency: "daily",
  },
  {
    id: "6",
    user_id: "dev",
    name: "Read the Bible",
    created_at: "2024-02-17T00:00:00Z",
    frequency: "weekly",
  },
];

let habitLogs: HabitLog[] = [];

let friends: Friend[] = [];

let points: { [key: string]: number } = { dev: 0 };

let feedback: { user_id: string; content: string }[] = [];

// Helper functions to manipulate data
export const store = {
  getHabits: (userId: string) => habits.filter((h) => h.user_id === userId),
  addHabit: (userId: string, name: string, frequency: "daily" | "weekly") => {
    const habit: Habit = {
      id: String(habits.length + 1),
      user_id: userId,
      name,
      frequency,
      created_at: new Date().toISOString(),
    };
    habits.push(habit);
    return habit;
  },
  logHabit: (userId: string, habitId: string, date: string) => {
    const log = {
      completed_at: date,
      habit_id: habitId,
      user_id: userId,
    };
    habitLogs.push(log);
    return log;
  },
  getHabitLogs: (
    userId: string,
    habitId: string,
    startDate: string,
    endDate: string
  ) => {
    return habitLogs.filter(
      (log) => log.completed_at >= startDate && log.completed_at <= endDate
    );
  },
  getUser: (email: string) => {
    if (email === "dev@hab.com") {
      return {
        id: "dev",
        email: "dev@hab.com",
        user_metadata: { username: "Developer" },
      };
    }
    return null;
  },
  getFriends: (userId: string) => friends.filter((f) => f.username === userId),
  addFriend: (userId: string, friendId: string) => {
    const friend: Friend = {
      id: String(friends.length + 1),
      username: friendId,
      points: 0,
    };
    friends.push(friend);
    return friend;
  },
  getPoints: (userId: string) => points[userId] || 0,
  addPoints: (userId: string, amount: number) => {
    points[userId] = (points[userId] || 0) + amount;
    return points[userId];
  },
  addFeedback: (userId: string, content: string) => {
    feedback.push({ user_id: userId, content });
    return true;
  },
  reset: () => {
    habits = [];
    habitLogs = [];
    friends = [];
    points = {};
    feedback = [];
  },
};
