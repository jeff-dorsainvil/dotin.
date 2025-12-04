import { useMemo } from 'react';

interface UseEntryContentProps {
  notes: string | null;
}

export const useEntryContent = ({ notes }: UseEntryContentProps) => {
  const hasTextContent = useMemo(() => {
    return Boolean(notes && notes.trim().length > 0);
  }, [notes]);

  const formattedText = useMemo(() => {
    if (!hasTextContent) return '';
    
    // Could add more text formatting logic here if needed
    return notes || '';
  }, [notes, hasTextContent]);

  return {
    hasTextContent,
    formattedText,
    isEmpty: !hasTextContent,
  };
}; 