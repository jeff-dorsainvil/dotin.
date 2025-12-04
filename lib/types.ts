export interface Habit {
  id: string;
  user_id: string;
  name: string;
  frequency: "daily" | "weekly";
  created_at: string;
  status?: "active" | "inactive";
  lastCompletedAt?: string;
}

export interface HabitLog {
  completed_at: string;
  habit_id: string;
  user_id: string;
}

export interface Friend {
  id: string;
  username: string;
  points: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  created_at: string;
  last_login?: string;
  interests: string[];
  profile_complete: boolean;
  skipped_interests?: boolean;
  profile_picture_url?: string | null;
}

export interface UserInterest {
  id: string;
  name: string;
  category: 'skill' | 'goal' | 'hobby';
  description?: string;
}

export type AuthStep = 'email' | 'username' | 'profile-picture' | 'interests' | 'complete';
