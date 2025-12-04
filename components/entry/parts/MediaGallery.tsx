import Image from 'next/image';
import { useMedia } from './hooks';

interface MediaGalleryProps {
  mediaUrls: string[];
  hasTextContent: boolean;
}

export const MediaGallery = ({ mediaUrls, hasTextContent }: MediaGalleryProps) => {
  const { hasMedia, previewUrls, isSingleImage } = useMedia({ mediaUrls });
  
  if (!hasMedia) {
    return null;
  }

  return (
    <div className={hasTextContent ? "mb-3" : "mb-0"}>
      {isSingleImage ? (
        <div className="relative w-full aspect-video">
          <Image 
            src={previewUrls[0]} 
            alt="Post attachment" 
            fill
            className="object-contain" 
            sizes="(max-width: 768px) 100vw, 600px"
          />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-1">
          {previewUrls.map((url, index) => (
            <div key={index} className="relative h-40">
              <Image 
                src={url}
                alt={`Attachment ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 300px"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}; 