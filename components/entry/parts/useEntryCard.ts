import { useState } from 'react';
import type { Entry } from '@/types/entry';

export const useEntryCard = (entry: Entry, onLike: (entryId: string) => Promise<void>) => {
  const [showComments, setShowComments] = useState(false);
  const hasTextContent = entry.notes && entry.notes.trim().length > 0;
  
  const toggleComments = () => {
    if (hasTextContent) {
      setShowComments(prev => !prev);
    }
  };
  
  const handleLike = async () => {
    await onLike(entry.id);
  };

  return {
    showComments,
    hasTextContent,
    toggleComments,
    handleLike
  };
}; 