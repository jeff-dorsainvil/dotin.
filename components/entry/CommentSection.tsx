import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { formatDistance } from 'date-fns';
import { createClient } from '@/lib/supabase';
import { Send } from 'lucide-react';
import type { Comment } from '@/types/entry';

interface CommentSectionProps {
  entryId: string;
  userId?: string | null;
  commentsCount?: number;
}

// Simple toast notification function
const showToast = (title: string, message: string, type: 'success' | 'error' = 'success') => {
  // In a real implementation, this would use a proper toast component
  console.log(`[${type.toUpperCase()}] ${title}: ${message}`);
  alert(`${title}: ${message}`);
};

export function CommentSection({ entryId, userId: initialUserId }: Readonly<CommentSectionProps>) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(initialUserId || null);
  
  // Fetch current user's session when component mounts
  useEffect(() => {
    const fetchCurrentUser = async () => {
      if (initialUserId) {
        setCurrentUserId(initialUserId);
        return;
      }
      
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.id) {
        setCurrentUserId(session.user.id);
      }
    };
    
    fetchCurrentUser();
  }, [initialUserId]);

  const fetchComments = useCallback(async () => {
    if (!currentUserId) return;
    
    setIsLoading(true);
    
    try {
      const supabase = createClient();
      
      // First fetch comments
      const { data: commentsData, error: commentsError } = await supabase
        .from('entry_comments')
        .select('*')
        .eq('entry_id', entryId)
        .order('created_at', { ascending: true });

      if (commentsError) throw commentsError;
      
      if (!commentsData || commentsData.length === 0) {
        setComments([]);
        setIsLoading(false);
        return;
      }
      
      // Then fetch user data for those comments
      const userIds = [...new Set(commentsData.map(comment => comment.user_id))];
      
      // Only fetch user data if we have user IDs
      if (userIds.length > 0) {
        const { data: usersData, error: usersError } = await supabase
          .from('users')
          .select('id, username, display_name, profile_picture_url')
          .in('id', userIds);
          
        if (usersError) throw usersError;
        
        // Create a map of users by ID for quick lookup
        const usersMap = new Map();
        usersData?.forEach(user => {
          usersMap.set(user.id, user);
        });
        
        // Format comments with user data
        const formattedComments: Comment[] = commentsData.map(comment => {
          const user = usersMap.get(comment.user_id);
          return {
            id: comment.id,
            user_id: comment.user_id,
            entry_id: comment.entry_id,
            content: comment.content,
            created_at: comment.created_at,
            user: {
              username: user?.username || 'Unknown',
              display_name: user?.display_name || user?.username || 'Unknown User',
              profile_picture_url: user?.profile_picture_url || null
            }
          };
        });

        setComments(formattedComments);
      } else {
        setComments([]);
      }
    } catch (err) {
      console.error('Error fetching comments:', err);
      showToast('Error', 'Failed to load comments', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [currentUserId, entryId]);
  
  // Load comments when component mounts
  useEffect(() => {
    fetchComments();
  }, [currentUserId, fetchComments]);
  
  
  const submitComment = async () => {
    if (!currentUserId || !commentText.trim()) return;
    
    setIsSubmitting(true);
    
    try {
      const supabase = createClient();
      
      // Get current user data
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id, username, display_name, profile_picture_url')
        .eq('id', currentUserId)
        .single();

      if (userError) throw userError;
      
      if (!userData) {
        showToast('Error', 'Could not find user information', 'error');
        return;
      }

      // Insert the comment
      const { data: newCommentData, error: insertError } = await supabase
        .from('entry_comments')
        .insert({
          user_id: currentUserId,
          entry_id: entryId,
          content: commentText.trim()
        })
        .select('*')
        .single();

      if (insertError) throw insertError;

      // Format the new comment
      const formattedComment: Comment = {
        id: newCommentData.id,
        user_id: newCommentData.user_id,
        entry_id: newCommentData.entry_id,
        content: newCommentData.content,
        created_at: newCommentData.created_at,
        user: {
          username: userData.username || 'Unknown',
          display_name: (userData.display_name ?? userData.username) || 'Unknown User',
          profile_picture_url: userData.profile_picture_url ?? null
        }
      };

      // Update comments state
      setComments(prev => [...prev, formattedComment]);

      // Clear input
      setCommentText('');
      showToast('Success', 'Comment posted successfully');
      
      // Dispatch an event to refresh the entry feed
      window.dispatchEvent(new Event('refresh-entry-feed'));
    } catch (err: any) {
      console.error('Error submitting comment:', err);
      showToast('Error', 'Failed to post comment', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteComment = async (commentId: string) => {
    if (!currentUserId) return;

    try {
      const supabase = createClient();
      
      const { error } = await supabase
        .from('entry_comments')
        .delete()
        .eq('id', commentId)
        .eq('user_id', currentUserId);

      if (error) throw error;

      // Update comments state
      setComments(prev => prev.filter(comment => comment.id !== commentId));
      showToast('Success', 'Comment deleted successfully');
      
      // Dispatch an event to refresh the entry feed
      window.dispatchEvent(new Event('refresh-entry-feed'));
    } catch (err) {
      console.error('Error deleting comment:', err);
      showToast('Error', 'Failed to delete comment', 'error');
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <>
      {isLoading ? (
        <div className="text-center py-2">
          <div className="loading loading-spinner loading-sm"></div>
          <span className="text-xs text-muted-foreground ml-2">Loading comments...</span>
        </div>
      ) : (
        <>
          {/* Comments list */}
          <div className="space-y-3 mb-3">
            {comments.length === 0 ? (
              <div className="text-sm text-muted-foreground text-center py-2">
                No comments yet. Be the first to comment!
              </div>
            ) : (
              comments.map(comment => (
                <div key={comment.id} className="flex items-start group">
                  <Avatar className="h-8 w-8 mr-2">
                    {comment.user.profile_picture_url ? (
                      <AvatarImage src={comment.user.profile_picture_url} alt={comment.user.display_name || comment.user.username} />
                    ) : (
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {getInitials(comment.user.display_name || comment.user.username)}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-baseline">
                      <span className="font-medium text-sm mr-2">{comment.user.display_name || comment.user.username}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatDistance(new Date(comment.created_at), new Date(), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-sm">{comment.content}</p>
                  </div>
                  {comment.user_id === currentUserId && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => deleteComment(comment.id)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                      </svg>
                    </Button>
                  )}
                </div>
              ))
            )}
          </div>
          
          {/* Comment input */}
          {currentUserId ? (
            <div className="flex items-center mt-3">
              <Avatar className="h-8 w-8 mr-2">
                {currentUserId ? (
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {currentUserId?.charAt(0).toUpperCase() || 'U'}
                  </AvatarFallback>
                ) : null}
              </Avatar>
              <div className="flex-1 flex items-center border rounded-full overflow-hidden bg-background/80 mr-2">
                <Input
                  placeholder="Add a comment..."
                  className="border-0 bg-transparent h-9 rounded-full focus-visible:ring-0 focus-visible:ring-offset-0"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (commentText.trim()) {
                        submitComment();
                      }
                    }
                  }}
                />
              </div>
              <Button 
                size="sm" 
                variant="ghost" 
                className="rounded-full h-8 w-8"
                onClick={submitComment}
                disabled={!commentText.trim() || isSubmitting}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground text-center py-2 border border-dashed border-border/50 rounded-md">
              Please sign in to comment
            </div>
          )}
        </>
      )}
    </>
  );
} 