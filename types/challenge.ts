// export type ChallengeVisibility = 'public' | 'private' | 'unlisted';
export type ChallengeVisibility = 'public' | 'private' | 'unlisted';

export interface Creator {
  id: string;
  username: string;
  profile_picture_url: string | null;
}

export interface ChallengeData {
  id: string;
  title: string;
  description: string | null;
  visibility: ChallengeVisibility;
  creator: Creator;
  created_at: string;
  updated_at: string;
  start_date: string | null;
  end_date: string | null;
  category: string | null;
  joined: boolean;
  isCreator: boolean;
}

export type DbChallenge = {
  id: string;
  title: string;
  description: string | null;
  visibility: string | null;
  creator_id: string | null;
  created_at: string | null;
  challenge_type: string | null;
  start_date: string | null;
  end_date: string | null;
  category: string | null;
  status: string | null;
  users?: {
    id: string;
    username: string;
    profile_picture_url: string | null;
  } | null;
};

export type ChallengeCreator = {
  id?: string;
  username: string;
  display_name: string;
  avatar_url?: string;
};

export type Challenge = {
  id: string;
  title: string;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  participant_count: number | null;
  visibility: ('public' | 'private' | 'friends_only') | null;
  creator: ChallengeCreator | null;
  creator_id?: string;
  status: 'active' | 'completed' | 'cancelled' | null;
  category?: string;
  created_at?: string;
  joined?: boolean;
  isCreator?: boolean;
};

export interface Participant {
  user_id: string;
  current_streak: number;
  total_check_ins: number;
  joined_at: string;
  user: {
    id: string;
    username: string;
    display_name: string | null;
    profile_picture_url: string | null;
  };
} 