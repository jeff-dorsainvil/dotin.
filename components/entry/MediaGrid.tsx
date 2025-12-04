import React from 'react';
import Image from 'next/image';

interface MediaGridProps {
  mediaUrls: string[];
}

export function MediaGrid({ mediaUrls }: MediaGridProps) {
  return (
    <div className={`grid gap-2 mb-4 ${
      mediaUrls.length === 1 ? 'grid-cols-1' :
      mediaUrls.length === 2 ? 'grid-cols-2' :
      mediaUrls.length === 3 ? 'grid-cols-3' :
      'grid-cols-2 md:grid-cols-4'
    }`}>
      {mediaUrls.map((url, index) => {
        const isFirstWithThree = mediaUrls.length === 3 && index === 0;
        return (
          <div
            key={url}
            className={`relative aspect-square rounded-lg overflow-hidden border border-border/20 bg-muted/10 ${
              isFirstWithThree ? 'col-span-2 row-span-2' : ''
            }`}
          >
            <Image
              src={url}
              alt={`Entry media ${index + 1}`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        );
      })}
    </div>
  );
} 