"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { EntryCard } from '../entry/EntryCard';
import { SimpleEntryCard } from '../entry/SimpleEntryCard';
import { EmptyFeedState } from '../entry/EmptyFeedState';
import { showToast, formatEntries } from '@/utils/entryUtils';
import type { Entry, EntryFeedProps, EntryWithLikes } from '@/types/entry';
import { Button } from '@/components/ui/button';

export default function EntryFeed({ 
  challengeId, 
  userId, 
  currentUserId, 
  filter = 'all', 
  limit 
}: Readonly<EntryFeedProps>) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [userStreaks, setUserStreaks] = useState<{[key: string]: number}>({});

  // Function to get a user's streak
  const getUserStreak = (userId: string): number => {
    return userStreaks[userId] || 0;
  };

  const fetchEntries = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      const loggedInUserId = (currentUserId ?? userId) ?? session?.user?.id;
      
      // Build the base query
      let query = supabase
        .from('progress_entries')
        .select(`
          *,
          user:user_id(
            id,
            username,
            display_name,
            profile_picture_url
          ),
          likes:entry_likes(id),
          comments:entry_comments(id)
        `)
        .eq('challenge_id', challengeId);
        
      // If user is logged in, add a separate query for user likes
      const userLikesQuery = loggedInUserId ? 
        supabase
          .from('entry_likes')
          .select('entry_id')
          .eq('user_id', loggedInUserId) : null;
      
      // Apply filter conditions
      if (filter === 'mine' && loggedInUserId) {
        query.eq('user_id', loggedInUserId);
      } else if (filter === 'photos') {
        query.not('media_urls', 'is', null).not('media_urls', 'eq', '[]');
      }
      
      // Apply privacy filter if user is not logged in
      if (!loggedInUserId) {
        query.eq('privacy', 'public');
      } else {
        query.or(`privacy.eq.public,user_id.eq.${loggedInUserId}`);
      }
      
      // Apply ordering
      query.order('created_at', { ascending: false });

      // Apply limit if specified
      if (limit) {
        query.limit(limit);
      }
      
      // Execute the main query and optionally the user likes query
      const [entriesResult, userLikesResult] = await Promise.all([
        query,
        userLikesQuery
      ]);
      
      const { data, error: fetchError } = entriesResult;
      
      if (fetchError) throw fetchError;
      
      // Process the returned data
      // Count likes efficiently
      const likeCounts = new Map<string, number>();
      data?.forEach(entry => {
        likeCounts.set(entry.id, (entry.likes?.length || 0));
      });

      // Count comments 
      const commentCounts = new Map<string, number>();
      data?.forEach(entry => {
        commentCounts.set(entry.id, (entry.comments?.length || 0));
      });

      // Create set of liked entries based on separate query
      const userLikedEntries = new Set<string>();
      if (userLikesResult?.data) {
        userLikesResult.data.forEach(like => {
          userLikedEntries.add(like.entry_id);
        });
      }
      
      // Format entries
      const formattedEntries = formatEntries(
        data as EntryWithLikes[] | null,
        likeCounts,
        commentCounts,
        userLikedEntries,
        loggedInUserId
      );
      
      // Fetch user streaks
      if (data && data.length > 0) {
        // Get unique user IDs from entries
        const userIds = [...new Set(data.map(entry => entry.user_id))].filter(Boolean) as string[];
        
        // Fetch streaks for these users
        const { data: streakData } = await supabase
          .from('user_challenges')
          .select('user_id, current_streak')
          .eq('challenge_id', challengeId)
          .in('user_id', userIds);
        
        if (streakData) {
          const streakMap: {[key: string]: number} = {};
          streakData.forEach(stat => {
            streakMap[stat.user_id] = stat.current_streak || 0;
          });
          setUserStreaks(streakMap);
        }
      }
      
      setEntries(formattedEntries);
      
      // Apply additional client-side filtering
      if (filter === 'recent') {
        const lastWeek = new Date();
        lastWeek.setDate(lastWeek.getDate() - 7);
        
        const recentEntries = formattedEntries.filter(entry => 
          new Date(entry.created_at) >= lastWeek
        );
        
        setFilteredEntries(recentEntries);

      } else {
        setFilteredEntries(formattedEntries);
      }

      
    } catch (err: any) {
      console.error('Error fetching entries:', err);
      setError(err.message || 'Failed to load entries');
    } finally {
      setLoading(false);
    }
  }, [challengeId, filter, currentUserId, userId, limit]);

  useEffect(() => {
    fetchEntries();
  }, [challengeId, userId, refreshTrigger, fetchEntries]);

  useEffect(() => {
    if (!entries.length) return;
    
    const result = [...entries];
    
    switch (filter) {
      case 'photos':
        setFilteredEntries(result.filter(entry => entry.media_urls?.length > 0));
        break;
      case 'mine':
        setFilteredEntries(userId ? result.filter(entry => entry.user_id === userId) : result);
        break;
      case 'recent':
        setFilteredEntries(result.sort((a, b) => 
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        ));
        break;
      default:
        setFilteredEntries(result);
    }
  }, [entries, filter, userId]);


  const refreshFeed = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  useEffect(() => {
    const handleRefreshEvent = () => refreshFeed();
    window.addEventListener('refresh-entry-feed', handleRefreshEvent);
    return () => window.removeEventListener('refresh-entry-feed', handleRefreshEvent);
  }, []);
  
  const toggleLike = async (entryId: string) => {
    try {
      const supabase = createClient();
      
      // Get current user
      const { data: { session } } = await supabase.auth.getSession();
      const loggedInUserId = (currentUserId ?? userId) ?? session?.user?.id;
      
      if (!loggedInUserId) {
        showToast('Error', 'You must be logged in to like entries', 'error');
        return;
      }
      
      // Update UI optimistically
      setEntries(entries.map(entry => 
        entry.id === entryId
          ? { ...entry, is_liked: !entry.is_liked, likes_count: entry.is_liked ? entry.likes_count - 1 : entry.likes_count + 1 }
          : entry
      ));
      
      // Update filtered entries as well
      setFilteredEntries(filteredEntries.map(entry => 
        entry.id === entryId
          ? { ...entry, is_liked: !entry.is_liked, likes_count: entry.is_liked ? entry.likes_count - 1 : entry.likes_count + 1 }
          : entry
      ));
      
      // Find the entry that is being liked
      const entry = entries.find(e => e.id === entryId);
      
      if (!entry) {
        return;
      }
      
      if (entry.is_liked) {
        const { error } = await supabase
          .from('entry_likes')
          .delete()
          .eq('user_id', loggedInUserId)
          .eq('entry_id', entryId);
          
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('entry_likes')
          .insert({
            user_id: loggedInUserId,
            entry_id: entryId
          });
          
        if (error) throw error;
      }
    } catch (err: any) {
      console.error('Error toggling like:', err);
      // Revert optimistic update
      setEntries(prevEntries => 
        prevEntries.map(entry => {
          if (entry.id === entryId) {
            const wasLiked = !entry.is_liked;
            return {
              ...entry,
              is_liked: wasLiked,
              likes_count: entry.likes_count + (wasLiked ? 1 : -1)
            };
          }
          return entry;
        })
      );
      showToast("Error", "Failed to update like", "error");
    }
  };
  
  const deleteEntry = async (entryId: string) => {
    try {
      const supabase = createClient();
      
      // Verify user is authenticated
      const { data: { session } } = await supabase.auth.getSession();
      const loggedInUserId = currentUserId || userId || session?.user?.id;
      
      if (!loggedInUserId) {
        showToast('Error', 'You must be logged in to delete entries', 'error');
        return;
      }
      
      const { error } = await supabase
        .from('progress_entries')
        .delete()
        .eq('id', entryId)
        .eq('user_id', loggedInUserId);
        
      if (error) throw error;
      
      // Remove entry from state
      setEntries(prevEntries => prevEntries.filter(entry => entry.id !== entryId));
      showToast("Success", "Entry deleted successfully");
    } catch (err) {
      console.error('Error deleting entry:', err);
      showToast("Error", "Failed to delete entry", "error");
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="bg-card/60 border border-border/50 rounded-md p-4 animate-pulse">
            <div className="flex gap-3">
              <div className="h-10 w-10 bg-muted rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 w-24 bg-muted rounded mb-2"></div>
                <div className="h-3 w-32 bg-muted/70 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-muted/50 rounded"></div>
                  <div className="h-3 w-3/4 bg-muted/50 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-8 text-center">
        <div className="mb-3 text-red-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <h3 className="text-lg font-medium">Error loading entries</h3>
        </div>
        <p className="text-muted-foreground">{error}</p>
        <Button 
          variant="outline" 
          size="sm" 
          className="mt-4"
          onClick={refreshFeed}
        >
          Try again
        </Button>
      </div>
    );
  }

  if (entries.length === 0 || filteredEntries.length === 0) {
    return <EmptyFeedState hasEntries={entries.length > 0} userId={userId} />;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        <AnimatePresence>
          {filteredEntries.map((entry, index) => {
            const hasTextContent = entry.notes && entry.notes.trim().length > 0;
            
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                {hasTextContent ? (
                  <EntryCard
                    entry={entry}
                    userId={userId}
                    onLike={toggleLike}
                    onDelete={deleteEntry}
                    userStreak={entry.user_id === userId ? getUserStreak(entry.user_id) : 0}
                  />
                ) : (
                  <SimpleEntryCard
                    entry={entry}
                    userId={userId}
                    onLike={toggleLike}
                    userStreak={entry.user_id === userId ? getUserStreak(entry.user_id) : 0}
                  />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
} 