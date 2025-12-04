import { useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import type { Tables, TablesInsert } from '@/lib/database.types';

// Types derived from database schema
type Challenge = Tables<'challenges'>;
type UserChallenge = Tables<'user_challenges'>;
type ChallengeInterest = Tables<'challenge_interests'>;
type ChallengeInsert = TablesInsert<'challenges'>;
type UserChallengeInsert = TablesInsert<'user_challenges'>;
type ChallengeStatus = 'active' | 'completed' | 'abandoned' | 'paused';
type User = Tables<'users'>;

interface UseChallengeReturn {
  loading: boolean;
  error: string | null;
  createChallenge: (challenge: ChallengeInsert) => Promise<Challenge | null>;
  getChallengeById: (id: string) => Promise<Challenge | null>;
  updateChallenge: (id: string, updates: Partial<Challenge>) => Promise<Challenge | null>;
  deleteChallenge: (id: string) => Promise<boolean>;
  joinChallenge: (challengeId: string, userId: string) => Promise<UserChallenge | null>;
  leaveChallenge: (challengeId: string, userId: string) => Promise<boolean>;
  updateUserChallengeStatus: (challengeId: string, userId: string, status: ChallengeStatus) => Promise<UserChallenge | null>;
  getUserChallenges: (userId: string, status?: ChallengeStatus) => Promise<{challenge: Challenge, userChallenge: UserChallenge}[]>;
  getChallengeParticipants: (challengeId: string) => Promise<{userId: string, status: string | null}[]>;
  addChallengeInterest: (challengeId: string, interestId: string) => Promise<ChallengeInterest | null>;
  removeChallengeInterest: (challengeId: string, interestId: string) => Promise<boolean>;
  getChallengeInterests: (challengeId: string) => Promise<string[]>;
  getCreatedChallenges: (creatorId: string) => Promise<Challenge[]>;
  getUserById: (userId: string) => Promise<User | null>;
}

export const useChallenge = (): UseChallengeReturn => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  // Reset state for new operations
  const resetState = useCallback(() => {
    setLoading(false);
    setError(null);
  }, []);

  // Handle errors consistently
  const handleError = useCallback((err: unknown) => {
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
    setError(errorMessage);
    console.error('Challenge operation error:', err);
    setLoading(false);
    return null;
  }, []);

  // Create a new challenge
  const createChallenge = useCallback(async (challenge: ChallengeInsert): Promise<Challenge | null> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('challenges')
        .insert(challenge)
        .select()
        .single();
        
      if (error) throw error;
      return data;
    } catch (err) {
      return handleError(err);
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Get a challenge by ID
  const getChallengeById = useCallback(async (id: string): Promise<Challenge | null> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('challenges')
        .select('*')
        .eq('id', id)
        .single();
        
      if (error) throw error;
      return data;
    } catch (err) {
      return handleError(err);
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Update a challenge
  const updateChallenge = useCallback(async (id: string, updates: Partial<Challenge>): Promise<Challenge | null> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('challenges')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
        
      if (error) throw error;
      return data;
    } catch (err) {
      return handleError(err);
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Delete a challenge
  const deleteChallenge = useCallback(async (id: string): Promise<boolean> => {
    resetState();
    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('challenges')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      return true;
    } catch (err) {
      handleError(err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Join a challenge
  const joinChallenge = useCallback(async (challengeId: string, userId: string): Promise<UserChallenge | null> => {
    resetState();
    setLoading(true);
    
    try {
      const userChallenge: UserChallengeInsert = {
        challenge_id: challengeId,
        user_id: userId,
        status: 'active',
        joined_at: new Date().toISOString(),
        current_streak: 0,
        total_check_ins: 0,
        completion_rate: 0
      };
      
      const { data, error } = await supabase
        .from('user_challenges')
        .insert(userChallenge)
        .select()
        .single();
        
      if (error) throw error;
      return data;
    } catch (err) {
      return handleError(err);
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Leave a challenge
  const leaveChallenge = useCallback(async (challengeId: string, userId: string): Promise<boolean> => {
    resetState();
    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('user_challenges')
        .delete()
        .eq('challenge_id', challengeId)
        .eq('user_id', userId);
        
      if (error) throw error;
      return true;
    } catch (err) {
      handleError(err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Update user challenge status
  const updateUserChallengeStatus = useCallback(async (
    challengeId: string, 
    userId: string, 
    status: ChallengeStatus
  ): Promise<UserChallenge | null> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('user_challenges')
        .update({ status })
        .eq('challenge_id', challengeId)
        .eq('user_id', userId)
        .select()
        .single();
        
      if (error) throw error;
      return data;
    } catch (err) {
      return handleError(err);
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Get all challenges a user has joined
  const getUserChallenges = useCallback(async (
    userId: string, 
    status?: ChallengeStatus
  ): Promise<{challenge: Challenge, userChallenge: UserChallenge}[]> => {
    resetState();
    setLoading(true);
    
    try {
      let query = supabase
        .from('user_challenges')
        .select(`
          challenge_id,
          user_id,
          status,
          joined_at,
          current_streak,
          total_check_ins,
          completion_rate,
          challenges:challenge_id(*)
        `)
        .eq('user_id', userId);
        
      if (status) {
        query = query.eq('status', status);
      }
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      return (data || []).map(item => ({
        userChallenge: {
          challenge_id: item.challenge_id,
          user_id: item.user_id,
          status: item.status,
          joined_at: item.joined_at,
          current_streak: item.current_streak,
          total_check_ins: item.total_check_ins,
          completion_rate: item.completion_rate
        },
        challenge: item.challenges as Challenge
      }));
    } catch (err) {
      handleError(err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Get all participants of a challenge
  const getChallengeParticipants = useCallback(async (
    challengeId: string
  ): Promise<{userId: string, status: string | null}[]> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('user_challenges')
        .select('user_id, status')
        .eq('challenge_id', challengeId);
        
      if (error) throw error;
      
      return (data || []).map(item => ({
        userId: item.user_id,
        status: item.status
      }));
    } catch (err) {
      handleError(err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Add an interest to a challenge
  const addChallengeInterest = useCallback(async (
    challengeId: string,
    interestId: string
  ): Promise<ChallengeInterest | null> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('challenge_interests')
        .insert({
          challenge_id: challengeId,
          interest_id: interestId
        })
        .select()
        .single();
        
      if (error) throw error;
      return data;
    } catch (err) {
      return handleError(err);
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Remove an interest from a challenge
  const removeChallengeInterest = useCallback(async (
    challengeId: string,
    interestId: string
  ): Promise<boolean> => {
    resetState();
    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('challenge_interests')
        .delete()
        .eq('challenge_id', challengeId)
        .eq('interest_id', interestId);
        
      if (error) throw error;
      return true;
    } catch (err) {
      handleError(err);
      return false;
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Get all interests for a challenge
  const getChallengeInterests = useCallback(async (
    challengeId: string
  ): Promise<string[]> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('challenge_interests')
        .select('interest_id')
        .eq('challenge_id', challengeId);
        
      if (error) throw error;
      return (data || []).map(item => item.interest_id);
    } catch (err) {
      handleError(err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Get challenges created by a user
  const getCreatedChallenges = useCallback(async (
    creatorId: string
  ): Promise<Challenge[]> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('challenges')
        .select('*')
        .eq('creator_id', creatorId);
        
      if (error) throw error;
      return data || [];
    } catch (err) {
      handleError(err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  // Get user by ID
  const getUserById = useCallback(async (
    userId: string
  ): Promise<User | null> => {
    resetState();
    setLoading(true);
    
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (error) throw error;
      return data;
    } catch (err) {
      handleError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, [resetState, handleError]);

  return {
    loading,
    error,
    createChallenge,
    getChallengeById,
    updateChallenge,
    deleteChallenge,
    joinChallenge,
    leaveChallenge,
    updateUserChallengeStatus,
    getUserChallenges,
    getChallengeParticipants,
    addChallengeInterest,
    removeChallengeInterest,
    getChallengeInterests,
    getCreatedChallenges,
    getUserById
  };
}; 