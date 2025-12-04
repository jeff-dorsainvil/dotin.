import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase';
import { Friend, FriendRequest, FriendStatus, FriendshipStats, VisibilityLevel } from '@/types/friend';
import { useUser } from './useUser';
import { normalizeUsername } from '@/lib/utils';

export const useFriends = () => {
  const { user } = useUser();
  const [friends, setFriends] = useState<Friend[]>([]);
  const [pendingRequests, setPendingRequests] = useState<FriendRequest[]>([]);
  const [receivedRequests, setReceivedRequests] = useState<FriendRequest[]>([]);
  const [stats, setStats] = useState<FriendshipStats>({
    totalFriends: 0,
    pendingRequests: 0,
    receivedRequests: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  const fetchFriends = useCallback(async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Fetch friends (accepted friendship)
      const { data: friendData, error: friendError } = await supabase
        .from('user_friends')
        .select(`
          user_id,
          friend_id,
          status,
          created_at,
          updated_at,
          initiated_by,
          friendship_level,
          friendship_score,
          visibility_level,
          visibility_settings,
          friend_groups,
          friend_tags,
          last_interaction_at,
          last_interaction_type,
          total_interactions,
          notes,
          users!friend_id(id, username, display_name, profile_picture_url)
        `)
        .eq('user_id', user.id)
        .eq('status', 'accepted');

      if (friendError) throw friendError;

      // Fetch pending requests sent by the user
      const { data: pendingData, error: pendingError } = await supabase
        .from('user_friends')
        .select(`
          user_id,
          friend_id,
          status,
          created_at,
          updated_at,
          initiated_by
        `)
        .eq('user_id', user.id)
        .eq('status', 'pending');

      if (pendingError) throw pendingError;

      // Fetch received friend requests
      const { data: receivedData, error: receivedError } = await supabase
        .from('user_friends')
        .select(`
          user_id,
          friend_id,
          status,
          created_at,
          updated_at,
          initiated_by,
          users!user_id(id, username, display_name, profile_picture_url)
        `)
        .eq('friend_id', user.id)
        .eq('status', 'pending');

      if (receivedError) throw receivedError;

      // Transform friend data
      const formattedFriends: Friend[] = friendData.map((item) => ({
        userId: item.user_id,
        friendId: item.friend_id,
        username: item.users.username || "Unknown",
        displayName: item.users.display_name || undefined,
        profilePictureUrl: item.users.profile_picture_url || undefined,
        status: item.status as FriendStatus,
        createdAt: item.created_at || new Date().toISOString(),
        updatedAt: item.updated_at || undefined,
        initiatedBy: item.initiated_by || undefined,
        friendshipLevel: item.friendship_level || undefined,
        friendshipScore: item.friendship_score || undefined,
        visibilityLevel: (item.visibility_level as VisibilityLevel) || undefined,
        visibilitySettings: item.visibility_settings || undefined,
        friendGroups: item.friend_groups || undefined,
        friendTags: item.friend_tags || undefined,
        lastInteractionAt: item.last_interaction_at || undefined,
        lastInteractionType: item.last_interaction_type || undefined,
        totalInteractions: item.total_interactions || undefined,
        notes: item.notes || undefined
      })) as Friend[];

      // Format pending requests
      const formattedPendingRequests: FriendRequest[] = pendingData.map((item) => ({
        userId: item.user_id,
        friendId: item.friend_id,
        status: item.status as FriendStatus,
        createdAt: item.created_at || new Date().toISOString(),
        updatedAt: item.updated_at || undefined,
        initiatedBy: item.initiated_by || undefined
      })) as FriendRequest[];

      // Format received requests
      const formattedReceivedRequests: FriendRequest[] = receivedData.map((item) => ({
        userId: item.user_id,
        friendId: item.friend_id,
        status: item.status as FriendStatus,
        createdAt: item.created_at || new Date().toISOString(),
        updatedAt: item.updated_at || undefined,
        initiatedBy: item.initiated_by || undefined
      })) as FriendRequest[];

      // Update states
      setFriends(formattedFriends);
      setPendingRequests(formattedPendingRequests);
      setReceivedRequests(formattedReceivedRequests);
      setStats({
        totalFriends: formattedFriends.length,
        pendingRequests: formattedPendingRequests.length,
        receivedRequests: formattedReceivedRequests.length,
      });
    } catch (err) {
      console.error('Error fetching friends:', err);
      setError('Failed to load friends. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [user, supabase]);

  const sendFriendRequest = async (friendUsername: string) => {
    if (!user) return { success: false, error: 'You must be logged in' };

    try {
      // Convert username to lowercase for case-insensitive search
      const normalizedUsername = normalizeUsername(friendUsername);
      
      // First, get the friend's ID from their username
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id')
        .ilike('username', normalizedUsername)
        .single();

      if (userError || !userData) {
        return { success: false, error: 'User not found' };
      }

      const friendId = userData.id;

      // Check if a request already exists
      const { data: existingRequest, error: checkError } = await supabase
        .from('user_friends')
        .select('user_id, friend_id, status')
        .or(`and(user_id.eq.${user.id},friend_id.eq.${friendId}),and(user_id.eq.${friendId},friend_id.eq.${user.id})`)
        .maybeSingle();

      if (checkError) {
        throw checkError;
      }

      if (existingRequest) {
        if (existingRequest.status === 'pending') {
          return { success: false, error: 'Friend request already sent or received' };
        } else if (existingRequest.status === 'accepted') {
          return { success: false, error: 'You are already friends' };
        } else if (existingRequest.status === 'blocked') {
          return { success: false, error: 'Unable to send request' };
        }
      }

      // Insert the friend request
      const { data, error } = await supabase
        .from('user_friends')
        .insert({
          user_id: user.id,
          friend_id: friendId,
          status: 'pending',
          initiated_by: user.id
        })
        .select();

      if (error) throw error;

      // Refresh friend data
      await fetchFriends();

      return { success: true, data };
    } catch (err) {
      console.error('Error sending friend request:', err);
      return { success: false, error: 'Failed to send friend request' };
    }
  };

  const respondToFriendRequest = async (requestUserId: string, requestFriendId: string, accept: boolean) => {
    if (!user) return { success: false, error: 'You must be logged in' };

    try {
      const newStatus = accept ? 'accepted' : 'rejected';

      // Update the original request
      const { data, error } = await supabase
        .from('user_friends')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('user_id', requestUserId)
        .eq('friend_id', requestFriendId)
        .select();

      if (error) throw error;

      // If accepted, create a reciprocal relationship
      if (accept) {
        const { error: reciprocalError } = await supabase
          .from('user_friends')
          .upsert({
            user_id: requestFriendId,
            friend_id: requestUserId,
            status: 'accepted',
            initiated_by: requestUserId,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          });

        if (reciprocalError) throw reciprocalError;
      }

      // Refresh friend data
      await fetchFriends();

      return { success: true, data };
    } catch (err) {
      console.error('Error responding to friend request:', err);
      return { success: false, error: 'Failed to respond to friend request' };
    }
  };

  const removeFriend = async (friendId: string) => {
    if (!user) return { success: false, error: 'You must be logged in' };

    try {
      // Delete the friendship records in both directions
      const { error } = await supabase
        .from('user_friends')
        .delete()
        .or(`and(user_id.eq.${user.id},friend_id.eq.${friendId}),and(user_id.eq.${friendId},friend_id.eq.${user.id})`);

      if (error) throw error;

      // Refresh friend data
      await fetchFriends();

      return { success: true };
    } catch (err) {
      console.error('Error removing friend:', err);
      return { success: false, error: 'Failed to remove friend' };
    }
  };

  const blockUser = async (userId: string) => {
    if (!user) return { success: false, error: 'You must be logged in' };

    try {
      // First remove any existing friendship
      await supabase
        .from('user_friends')
        .delete()
        .or(`and(user_id.eq.${user.id},friend_id.eq.${userId}),and(user_id.eq.${userId},friend_id.eq.${user.id})`);

      // Then add a blocked relationship
      const { data, error } = await supabase
        .from('user_friends')
        .insert({
          user_id: user.id,
          friend_id: userId,
          status: 'blocked',
          initiated_by: user.id
        })
        .select();

      if (error) throw error;

      // Refresh friend data
      await fetchFriends();

      return { success: true, data };
    } catch (err) {
      console.error('Error blocking user:', err);
      return { success: false, error: 'Failed to block user' };
    }
  };

  useEffect(() => {
    fetchFriends();
  }, [fetchFriends]);

  return {
    friends,
    pendingRequests,
    receivedRequests,
    stats,
    isLoading,
    error,
    sendFriendRequest,
    respondToFriendRequest,
    removeFriend,
    blockUser,
    refreshFriends: fetchFriends,
  };
}; 