"use client";

import { createClient } from "@/lib/supabase";
import { User, UserInterest, AuthStep } from "@/lib/types";
import { createContext, useContext, useEffect, useState, ReactNode, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Session, User as SupabaseUser } from "@supabase/supabase-js";

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  interests: UserInterest[];
  authStep: AuthStep;
  signIn: (email: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  setUsername: (username: string) => Promise<boolean>;
  setProfilePicture: (pictureUrl: string | null) => Promise<boolean>;
  setUserInterests: (interestIds: string[]) => Promise<boolean>;
  completeProfile: () => Promise<void>;
  getAvailableInterests: () => Promise<UserInterest[]>;
  loadingInterests: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [interests, setInterests] = useState<UserInterest[]>([]);
  const [authStep, setAuthStep] = useState<AuthStep>('email');
  const [loadingInterests, setLoadingInterests] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const fetchUserProfile = useCallback(async (supabaseUser: SupabaseUser) => {
    try {
      // Fetch the user profile data
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("*")
        .eq("id", supabaseUser.id)
        .single();

      if (userError) {
        console.error("Error fetching user data:", userError);
        // If no user data, they need to set up their profile
        setAuthStep('username');
        setLoading(false);
        return;
      }

      // Fetch user interests
      const { data: userInterestsData, error: interestsError } = await supabase
        .from("user_interests")
        .select("interest_id")
        .eq("user_id", supabaseUser.id);

      if (interestsError) {
        console.error("Error fetching user interests:", interestsError);
      }

      const interestIds = userInterestsData?.map(i => i.interest_id) || [];
      
      if (interestIds.length > 0) {
        // Fetch the actual interest details
        const { data: interestDetailsData, error: detailsError } = await supabase
          .from("interests")
          .select("*")
          .in("id", interestIds);

        if (detailsError) {
          console.error("Error fetching interest details:", detailsError);
        } else {
          setInterests(interestDetailsData as UserInterest[]);
        }
      }

      // Set user state first before determining auth step
      setUser({
        ...userData,
        interests: interestIds,
      } as User);

      let nextAuthStep: AuthStep = 'complete'; 
      
      if (!userData.username) {
        nextAuthStep = 'username';
      } else if (!userData.profile_picture_url) {
        nextAuthStep = 'profile-picture';
      } else if (!userData.profile_complete) {
        nextAuthStep = 'complete';
      }
      
      if (nextAuthStep !== authStep) {
        setAuthStep(nextAuthStep);
      }
      
      setLoading(false);
    } catch (error) {
      console.error("Error in fetchUserProfile:", error);
      setLoading(false);
    }
  }, [authStep, supabase]);


  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchUserProfile(session.user);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) {
          fetchUserProfile(session.user);
        } else {
          setUser(null);
          setAuthStep('email');
          setLoading(false);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [fetchUserProfile, supabase.auth]);



  const signIn = useCallback(async (email: string) => {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
    } catch (error) {
      console.error("Error signing in:", error);
      throw error;
    }
  }, [supabase.auth]);

  const signInWithGoogle = useCallback(async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });
      if (error) throw error;
    } catch (error) {
      console.error("Error signing in with Google:", error);
      throw error;
    }
  }, [supabase.auth]);

  const signOut = useCallback(async () => {
    try {
      await supabase.auth.signOut();
      router.push('/auth');
    } catch (error) {
      console.error("Error signing out:", error);
    }
  }, [supabase.auth, router]);

  const setUsername = useCallback(async (username: string): Promise<boolean> => {
    if (!session?.user.id) return false;

    try {
      // Check if username is already taken
      const { data: existingUser } = await supabase
        .from("users")
        .select("id")
        .eq("username", username)
        .not("id", "eq", session.user.id)
        .single();

      if (existingUser) {
        return false; // Username already taken
      }

      // Create or update the user record
      const { error: updateError } = await supabase
        .from("users")
        .upsert({
          id: session.user.id,
          username,
          email: session.user.email ?? '',
          created_at: new Date().toISOString(),
          profile_complete: false,
        });

      if (updateError) throw updateError;

      setUser(prev => prev ? { ...prev, username } : null);
      setAuthStep('profile-picture');
      return true;
    } catch (error) {
      console.error("Error setting username:", error);
      return false;
    }
  }, [session, supabase]);

  const setProfilePicture = useCallback(async (pictureUrl: string | null): Promise<boolean> => {
    if (!session?.user.id || !user?.id) return false;

    try {
      // Update the user record with profile picture URL
      const { error: updateError } = await supabase
        .from("users")
        .update({ profile_picture_url: pictureUrl })
        .eq("id", user.id);

      if (updateError) throw updateError;

      // Update local user state
      setUser(prev => prev ? { ...prev, profile_picture_url: pictureUrl } : null);
      
      // Move to the next step
      setAuthStep('complete');
      return true;
    } catch (error) {
      console.error("Error setting profile picture:", error);
      return false;
    }
  }, [session, user, supabase]);

  const setUserInterests = useCallback(async (interestIds: string[]): Promise<boolean> => {
    if (!user?.id || !session?.user.id) return false;

    try {
      if (interestIds.length > 0) {
        const interestEntries = interestIds.map(interestId => ({
          user_id: user.id,
          interest_id: interestId,
          created_at: new Date().toISOString(),
        }));

        const { error } = await supabase
          .from("user_interests")
          .insert(interestEntries);

        if (error) throw error;
      }

      const skipStatus = !!interestIds.length;

      await supabase
        .from("users")
        .update({ skipped_interests: skipStatus })
        .eq("id", user.id);

      setUser(prev => prev ? { ...prev, interests: interestIds } : null);
      
      // Always go to complete step regardless of current step
      setAuthStep('complete');
      
      return true;
    } catch (error) {
      console.error("Error setting user interests:", error);
      return false;
    }
  }, [user, session, supabase]);

  const completeProfile = useCallback(async () => {
    if (!user?.id) return;
    
    try {
      const { error } = await supabase
        .from("users")
        .update({ profile_complete: true })
        .eq("id", user.id);
        
      if (error) throw error;
      
      setUser(prev => prev ? { ...prev, profile_complete: true } : null);
    } catch (error) {
      console.error("Error completing profile:", error);
    }
  }, [user, supabase]);

  const getAvailableInterests = useCallback(async (): Promise<UserInterest[]> => {
    try {
      setLoadingInterests(true);
      const { data, error } = await supabase
        .from("interests")
        .select("*")
        .order("name");
      
      if (error) throw error;
      setLoadingInterests(false);
      return data as UserInterest[] || [];
    } catch (error) {
      console.error("Error getting available interests:", error);
      setLoadingInterests(false);
      return [];
    }
  }, [supabase, setLoadingInterests]);

  const contextValue = useMemo(() => ({
    session,
    user,
    loading,
    interests,
    authStep,
    signIn,
    signInWithGoogle,
    signOut,
    setUsername,
    setProfilePicture,
    setUserInterests,
    completeProfile,
    getAvailableInterests,
    loadingInterests,
  }), [session, user, loading, interests, authStep, signIn, signInWithGoogle, signOut, setUsername, setProfilePicture, setUserInterests, completeProfile, getAvailableInterests, loadingInterests]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
} 