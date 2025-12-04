import type { Json } from '@/lib/database.types';

export type Entry = {
  id: string;
  user_id: string;
  challenge_id: string;
  entry_date: string;
  created_at: string;
  notes: string;
  media_urls: string[];
  privacy: string;
  user: {
    username: string;
    display_name: string | null;
    profile_picture_url: string | null;
  };
  likes_count: number;
  comments_count: number;
  is_liked: boolean;
  is_bookmarked: boolean;
};

export type Comment = {
  id: string;
  user_id: string;
  entry_id: string;
  content: string;
  created_at: string;
  user: {
    username: string;
    display_name: string | null;
    profile_picture_url: string | null;
  };
};

export type EntryFeedProps = {
  challengeId: string;
  userId?: string | null;
  currentUserId?: string | null;
  filter?: 'all' | 'photos' | 'mine' | 'recent';
  limit?: number;
};

export type EntryWithLikes = {
  id: string;
  user_id: string;
  challenge_id: string;
  entry_date: string;
  created_at: string;
  notes: string;
  media_urls: Json;
  privacy: string;
  user: {
    id: string;
    username: string;
    display_name: string | null;
    profile_picture_url: string | null;
  };
  likes: { id: string }[];
  user_like?: { id: string }[];
}; 