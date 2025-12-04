import type { Entry } from '@/types/entry';
import { useLikes } from './useLikes';
import { useComments } from './useComments';
import { useMedia } from './useMedia';
import { useEntryContent } from './useEntryContent';

interface UseEntryCardComposedProps {
  entry: Entry;
  onLike: (entryId: string) => Promise<void>;
}

export const useEntryCardComposed = ({ entry, onLike }: UseEntryCardComposedProps) => {
  const { hasTextContent, formattedText, isEmpty } = useEntryContent({ 
    notes: entry.notes 
  });
  
  const { isLiked, likesCount, handleLike } = useLikes({
    initialIsLiked: entry.is_liked,
    initialLikesCount: entry.likes_count,
    onLike,
    id: entry.id,
  });
  
  const { 
    showComments, 
    commentsCount, 
    toggleComments,
    incrementCommentsCount,
    decrementCommentsCount 
  } = useComments({
    initialCommentsCount: entry.comments_count,
    hasContent: hasTextContent,
  });
  
  const { 
    hasMedia, 
    previewUrls, 
    isSingleImage 
  } = useMedia({
    mediaUrls: entry.media_urls
  });
  
  return {
    // Content
    hasTextContent,
    formattedText,
    isEmpty,
    
    // Likes
    isLiked,
    likesCount,
    handleLike,
    
    // Comments
    showComments,
    commentsCount,
    toggleComments,
    incrementCommentsCount,
    decrementCommentsCount,
    
    // Media
    hasMedia,
    previewUrls,
    isSingleImage,
  };
}; 