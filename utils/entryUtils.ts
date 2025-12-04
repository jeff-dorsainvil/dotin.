import type { Entry, EntryWithLikes } from '@/types/entry';

/**
 * Get initials from a name
 */
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();
};

/**
 * Format entries with likes and comments counts
 */
export const formatEntries = (
  entriesData: EntryWithLikes[] | null,
  likeCounts: Map<string, number>,
  commentCounts: Map<string, number>,
  userLikedEntries: Set<string>,
  currentUserId?: string | null
): Entry[] => {
  return (entriesData || []).map(entry => ({
    ...entry,
    media_urls: Array.isArray(entry.media_urls) 
      ? entry.media_urls.filter(url => typeof url === 'string') as string[]
      : [],
    likes_count: likeCounts.get(entry.id) || 0,
    comments_count: commentCounts.get(entry.id) || 0,
    is_liked: currentUserId ? userLikedEntries.has(entry.id) : false,
    is_bookmarked: false, // Default value
    user: entry.user || {
      username: 'Anonymous',
      display_name: 'Anonymous User',
      profile_picture_url: null
    }
  }));
};

/**
 * Simple toast notification function
 */
export const showToast = (title: string, message: string, type: 'success' | 'error' = 'success'): void => {
  // In a real implementation, this would use a proper toast component
  console.log(`[${type.toUpperCase()}] ${title}: ${message}`);
  alert(`${title}: ${message}`);
}; 