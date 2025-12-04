import { useState, useCallback } from 'react';

interface UseCommentsProps {
  initialCommentsCount: number;
  hasContent: boolean;
}

export const useComments = ({ initialCommentsCount, hasContent }: UseCommentsProps) => {
  const [showComments, setShowComments] = useState(false);
  const [commentsCount, setCommentsCount] = useState(initialCommentsCount);

  const toggleComments = useCallback(() => {
    if (hasContent) {
      setShowComments(prev => !prev);
    }
  }, [hasContent]);

  const incrementCommentsCount = useCallback(() => {
    setCommentsCount(prev => prev + 1);
  }, []);

  const decrementCommentsCount = useCallback(() => {
    setCommentsCount(prev => Math.max(0, prev - 1));
  }, []);

  return {
    showComments,
    commentsCount,
    toggleComments,
    incrementCommentsCount,
    decrementCommentsCount,
    setCommentsCount,
  };
}; 