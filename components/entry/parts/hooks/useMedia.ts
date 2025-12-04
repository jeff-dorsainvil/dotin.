import { useMemo } from 'react';

interface UseMediaProps {
  mediaUrls: string[];
  maxPreviewImages?: number;
}

export const useMedia = ({ mediaUrls, maxPreviewImages = 4 }: UseMediaProps) => {
  const hasMedia = useMemo(() => {
    return Array.isArray(mediaUrls) && mediaUrls.length > 0;
  }, [mediaUrls]);

  const previewUrls = useMemo(() => {
    if (!hasMedia) return [];
    return mediaUrls.slice(0, maxPreviewImages);
  }, [mediaUrls, hasMedia, maxPreviewImages]);

  const isSingleImage = useMemo(() => {
    return hasMedia && mediaUrls.length === 1;
  }, [hasMedia, mediaUrls]);

  const remainingImages = useMemo(() => {
    return Math.max(0, mediaUrls.length - maxPreviewImages);
  }, [mediaUrls, maxPreviewImages]);

  return {
    hasMedia,
    previewUrls,
    isSingleImage,
    remainingImages,
    totalImages: mediaUrls.length,
  };
}; 