import { useState } from 'react';

interface UseLikesProps {
  initialIsLiked: boolean;
  initialLikesCount: number;
  onLike: (id: string) => Promise<void>;
  id: string;
}

export const useLikes = ({ 
  initialIsLiked, 
  initialLikesCount, 
  onLike, 
  id 
}: UseLikesProps) => {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [isLiking, setIsLiking] = useState(false);

  const handleLike = async () => {
    if (isLiking) return;
    
    // Optimistic update
    const wasLiked = isLiked;
    setIsLiked(!wasLiked);
    setLikesCount(prev => wasLiked ? prev - 1 : prev + 1);
    
    try {
      setIsLiking(true);
      await onLike(id);
    } catch (error) {
      // Revert on error
      console.error('Error liking entry:', error);
      setIsLiked(wasLiked);
      setLikesCount(prev => wasLiked ? prev + 1 : prev - 1);
    } finally {
      setIsLiking(false);
    }
  };

  return {
    isLiked,
    likesCount,
    isLiking,
    handleLike,
  };
}; 