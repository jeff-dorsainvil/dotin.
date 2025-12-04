"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useProfilePicture } from "@/hooks/useProfilePicture";
import { useAuth } from "@/lib/contexts/AuthContext";
import { User, Upload, Camera, Loader2, X, Check } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import ReactCrop, { Crop, PixelCrop, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

interface ProfilePictureFormProps {
  onSubmit: (pictureUrl: string | null) => Promise<boolean>;
  onSkip: () => void;
}

// This function generates a centered crop with a specific aspect ratio
function centerAspectCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect: number,
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  )
}

// Creates a canvas with the cropped image
function getCroppedImg(image: HTMLImageElement, crop: PixelCrop): Promise<Blob> {
  const canvas = document.createElement('canvas');
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;
  canvas.width = crop.width;
  canvas.height = crop.height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('No 2d context');
  }

  ctx.drawImage(
    image,
    crop.x * scaleX,
    crop.y * scaleY,
    crop.width * scaleX,
    crop.height * scaleY,
    0,
    0,
    crop.width,
    crop.height,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Canvas is empty'));
        return;
      }
      resolve(blob);
    }, 'image/jpeg', 0.95);
  });
}

export default function ProfilePictureForm({ onSubmit, onSkip }: Readonly<ProfilePictureFormProps>) {
  const { user, session } = useAuth();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { uploadProfilePicture, getGoogleProfilePicture, isLoading: uploadLoading } = useProfilePicture();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Image cropping state
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [isCropping, setIsCropping] = useState(false);
  const [imgSrc, setImgSrc] = useState('');
  const imgRef = useRef<HTMLImageElement>(null);

  // Try to fetch Google profile picture on component mount
  useEffect(() => {
    async function getGoogleAvatar() {
      if (session?.provider_token) {
        try {
          const googlePictureUrl = await getGoogleProfilePicture();
          if (googlePictureUrl) {
            setPreviewUrl(googlePictureUrl);
          }
        } catch (err) {
          console.error("Failed to fetch Google profile picture:", err);
        }
      }
    }
    
    getGoogleAvatar();
  }, [session, getGoogleProfilePicture]);

  // When image loads in the crop component
  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    const { width, height } = e.currentTarget;
    const cropInit = centerAspectCrop(width, height, 1); // 1:1 aspect ratio
    setCrop(cropInit);
    
    // We need to convert the percent crop to pixel crop
    if (cropInit.width && cropInit.height) {
      setCompletedCrop({
        unit: 'px',
        x: (cropInit.x / 100) * width,
        y: (cropInit.y / 100) * height,
        width: (cropInit.width / 100) * width,
        height: (cropInit.height / 100) * height
      });
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }
    
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setImgSrc(objectUrl);
    setIsCropping(true);
    
    // Clean up the preview URL when component unmounts
    return () => URL.revokeObjectURL(objectUrl);
  };

  const handleCompleteCrop = async () => {
    if (!imgRef.current || !completedCrop) return;
    
    try {
      const croppedImageBlob = await getCroppedImg(imgRef.current, completedCrop);
      const croppedImageUrl = URL.createObjectURL(croppedImageBlob);
      
      // Create a new File from the blob
      const croppedFile = new File([croppedImageBlob], selectedFile?.name || 'cropped_image.jpg', {
        type: 'image/jpeg',
      });
      
      setPreviewUrl(croppedImageUrl);
      setSelectedFile(croppedFile);
      setIsCropping(false);
    } catch (err) {
      setError('Failed to crop image');
      console.error(err);
    }
  };

  const handleCancelCrop = () => {
    setIsCropping(false);
    setImgSrc('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      let pictureUrl = previewUrl;
      
      // Only upload if a new file was selected
      if (selectedFile) {
        pictureUrl = await uploadProfilePicture(selectedFile);
        if (!pictureUrl) {
          throw new Error('Failed to upload profile picture');
        }
      }
      
      const success = await onSubmit(pictureUrl);
      if (!success) {
        throw new Error('Failed to update profile picture');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveImage = () => {
    setPreviewUrl(null);
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm text-text-secondary">
          Add a profile picture to personalize your account.
        </p>

        {isCropping ? (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-full max-w-xs">
              <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={1}
                circularCrop
              >
                <img
                  ref={imgRef}
                  alt="Crop me"
                  src={imgSrc}
                  onLoad={onImageLoad}
                  className="max-w-full"
                />
              </ReactCrop>
            </div>
            <div className="flex space-x-3">
              <Button 
                type="button" 
                onClick={handleCancelCrop} 
                variant="outline"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                type="button" 
                onClick={handleCompleteCrop}
                disabled={!completedCrop}
              >
                <Check className="h-4 w-4 mr-2" />
                Apply
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className={cn(
                "h-32 w-32 rounded-full flex items-center justify-center overflow-hidden border-2",
                previewUrl ? "border-primary" : "border-white/10 bg-background/30"
              )}>
                {previewUrl ? (
                  <>
                    <Image 
                      src={previewUrl} 
                      alt="Profile picture preview" 
                      width={128}
                      height={128}
                      style={{ objectFit: "cover" }}
                    />
                    <button 
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-0 right-0 bg-red-500 rounded-full p-1 transform translate-x-1/4 -translate-y-1/4"
                    >
                      <X className="h-4 w-4 text-white" />
                    </button>
                  </>
                ) : (
                  <User className="h-16 w-16 text-text-secondary/50" />
                )}
              </div>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            <div className="flex space-x-3">
              <Button
                type="button"
                onClick={handleSelectFileClick}
                variant="outline"
                className="h-10"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Photo
              </Button>
            </div>

            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </div>
        )}
      </div>

      {!isCropping && (
        <div className="flex flex-col space-y-3">
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-background-main h-12 text-base font-medium"
            type="submit"
            disabled={loading || uploadLoading}
          >
            {loading || uploadLoading ? (
              <div className="flex items-center gap-3">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Uploading...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Save & Continue</span>
              </div>
            )}
          </Button>
          
          <Button
            type="button"
            variant="ghost"
            onClick={onSkip}
            className="text-text-secondary hover:text-text-primary"
            disabled={loading || uploadLoading}
          >
            Skip for now
          </Button>
        </div>
      )}
    </form>
  );
} 