"use client";

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase';
import { Challenge } from '@/types/challenge';

// Categories used for random assignment
const CATEGORIES = [
  'fitness', 'health', 'productivity', 'education', 
  'creativity', 'mindfulness', 'social', 'other'
];

// Custom hook to fetch and manage challenges
export function useChallenges(filterParam: string | null) {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'joined'>(
    filterParam === 'all' || filterParam === 'active' || filterParam === 'completed' || filterParam === 'joined'
      ? filterParam as any
      : 'active'
  );
  const [userId, setUserId] = useState<string | null>(null);
  const [joinedCount, setJoinedCount] = useState(0);
  const [joinedChallenges, setJoinedChallenges] = useState<string[]>([]);
  
  // Fetch challenges based on the current filter
  useEffect(() => {
    async function fetchChallenges() {
      try {
        setLoading(true);
        
        const supabase = createClient();
        
        // Get the current user
        const { data: { session } } = await supabase.auth.getSession();
        const currentUserId = session?.user?.id ?? null;
        setUserId(currentUserId);
        
        let data: any[] = [];
        let userJoinedChallenges: string[] = [];
        
        // Get user's joined challenges regardless of the filter
        if (currentUserId) {
          const { data: joinedData } = await supabase
            .from('user_challenges')
            .select('challenge_id')
            .eq('user_id', currentUserId);
            
          if (joinedData) {
            userJoinedChallenges = joinedData.map(item => item.challenge_id);
            setJoinedChallenges(userJoinedChallenges);
          }
        }
        
        if (filter === 'joined' && currentUserId) {
          // Fetch challenges that the user has joined
          const { data: joinedChallenges, error: joinedError } = await supabase
            .from('user_challenges')
            .select(`
              challenge:challenge_id(
                id,
                title,
                description,
                start_date,
                end_date,
                participant_count,
                visibility,
                status,
                created_at,
                creator_id,
                creator:creator_id(username, display_name, id)
              )
            `)
            .eq('user_id', currentUserId);
            
          if (joinedError) throw joinedError;
          
          // Extract the challenges from the join table results
          data = joinedChallenges
            .map(item => item.challenge)
            .filter(challenge => challenge !== null);
            
        } else {
          // Standard challenge query for all/active/completed filters
          let query = supabase
            .from('challenges')
            .select(`
              id,
              title,
              description,
              start_date,
              end_date,
              participant_count,
              visibility,
              status,
              created_at,
              creator_id,
              creator:creator_id(username, display_name, id)
            `);
            
          if (filter === 'active') {
            query = query.eq('status', 'active');
          } else if (filter === 'completed') {
            query = query.eq('status', 'completed');
          }
          
          const { data: challengesData, error: queryError } = await query.order('created_at', { ascending: false });
          
          if (queryError) throw queryError;
          
          // Apply filters based on the selected tab
          data = (challengesData || []).filter(challenge => {
            // If not private, allow it (unless it's the active tab and user joined it)
            if (challenge.visibility !== 'private') {
              // For active tab, filter out challenges user has already joined
              if (filter === 'active' && userJoinedChallenges.includes(challenge.id)) {
                return false;
              }
              return true;
            }
            
            // If private but user is creator, allow it
            if (currentUserId && challenge.creator_id === currentUserId) {
              return true;
            }
            
            // Otherwise filter it out
            return false;
          });
        }
        
        // Add a random category and ensure joined status is correctly set
        const typedData = data.map(challenge => ({
          ...challenge,
          category: challenge.category || CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
          joined: userJoinedChallenges.includes(challenge.id),
          isCreator: currentUserId ? challenge.creator_id === currentUserId : false
        })) as Challenge[];
        
        setChallenges(typedData);
      } catch (err) {
        console.error('Error fetching challenges:', err);
        setError('Failed to load challenges. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    
    fetchChallenges();
  }, [filter]);
  
  // Fetch joined challenges count
  useEffect(() => {
    async function fetchJoinedCount() {
      try {
        const supabase = createClient();
        
        // Get the current user
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.user?.id) return;
        
        // Count user's joined challenges
        const { count, error } = await supabase
          .from('user_challenges')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', session.user.id);
          
        if (error) throw error;
        
        setJoinedCount(count || 0);
      } catch (err) {
        console.error('Error fetching joined count:', err);
      }
    }
    
    fetchJoinedCount();
  }, []);
  
  // Join challenge handler
  const handleJoinChallenge = async (e: React.MouseEvent, challengeId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!userId) {
      // Redirect to login or show login modal
      return;
    }
    
    try {
      const supabase = createClient();
      
      // Add user to challenge
      await supabase
        .from('user_challenges')
        .insert([{ user_id: userId, challenge_id: challengeId }]);
      
      // Update local state
      setChallenges(prev => 
        prev.map(challenge => 
          challenge.id === challengeId 
            ? { ...challenge, joined: true, participant_count: (challenge.participant_count || 0) + 1 } 
            : challenge
        )
      );
      
      setJoinedChallenges(prev => [...prev, challengeId]);
      setJoinedCount(prev => prev + 1);
      
    } catch (err) {
      console.error('Error joining challenge:', err);
    }
  };
  
  return {
    challenges,
    loading,
    error,
    filter,
    setFilter,
    joinedCount,
    handleJoinChallenge
  };
} 