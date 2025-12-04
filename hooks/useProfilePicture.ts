import { useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import { v4 as uuidv4 } from 'uuid';

interface ProfilePictureHook {
  uploadProfilePicture: (file: File) => Promise<string | null>;
  getGoogleProfilePicture: () => Promise<string | null>;
  isLoading: boolean;
  error: string | null;
}

export function useProfilePicture(): ProfilePictureHook {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const uploadProfilePicture = useCallback(async (file: File): Promise<string | null> => {
    try {
      setIsLoading(true);
      setError(null);

      if (!file) {
        throw new Error('No file selected');
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        throw new Error('File must be an image');
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        throw new Error('File size must be less than 5MB');
      }

      const { data: { session }, error: sessionError } = await supabase.auth.getSession();

      if (sessionError) {
        throw sessionError;
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${uuidv4()}.${fileExt}`;
      const filePath = `${session?.user?.id}/${fileName}`;

      // Upload file to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      return urlData.publicUrl;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Error uploading profile picture');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  const getGoogleProfilePicture = useCallback(async (): Promise<string | null> => {
    try {
      setIsLoading(true);
      setError(null);

      // Get the current user's session safely
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        return null;
      }
      
      // For Google auth, we can access the avatar URL directly from the user's identity data
      // This is safe to do on the client side as it's the user's own data
      const provider = session.user?.app_metadata?.provider;
      
      // Check if user signed in with Google
      if (provider === 'google') {
        // Try to get avatar URL from identity data if available
        const identities = session.user?.identities || [];
        const googleIdentity = identities.find(identity => identity.provider === 'google');
        
        if (googleIdentity?.identity_data?.avatar_url) {
          return googleIdentity.identity_data.avatar_url;
        }
      }

      return null;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Error getting Google profile picture');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  return {
    uploadProfilePicture,
    getGoogleProfilePicture,
    isLoading,
    error,
  };
} 