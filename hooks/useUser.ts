import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';

interface User {
  id: string;
  email?: string;
  username?: string;
  profile_picture_url?: string | null;
}

const supabase = createClient();

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          throw sessionError;
        }
        
        if (!session) {
          setUser(null);
          return;
        }
        
        // Get additional user profile data
        const { data: profile, error: profileError } = await supabase
          .from('users')
          .select('username, profile_picture_url')
          .eq('id', session.user.id)
          .single();
        
        if (profileError && profileError.code !== 'PGRST116') {
          throw profileError;
        }
        
        setUser({
          id: session.user.id,
          email: session.user.email,
          ...profile
        });
      } catch (err) {
        console.error('Error fetching user:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch user');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUser();
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          // Update user state when signed in or token refreshed
          if (session) {
            // Get additional user profile data
            const { data: profile } = await supabase
              .from('users')
              .select('username, profile_picture_url')
              .eq('id', session.user.id)
              .single();
            
            setUser({
              id: session.user.id,
              email: session.user.email,
              ...profile
            });
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
        }
      }
    );
    
    return () => {
      subscription.unsubscribe();
    };
  }, []);
  
  return { user, loading, error };
} 