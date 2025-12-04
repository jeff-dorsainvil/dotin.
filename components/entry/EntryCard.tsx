import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CommentSection } from './CommentSection';
import type { Entry } from '@/types/entry';
import {
  UserProfile,
  MediaGallery,
  DefaultLikeButton,
  CompactLikeButton,
  CommentButton,
  CommentCounter,
  CheckedInMessage
} from './parts';
import { useEntryCardComposed } from './parts/hooks/useEntryCardComposed';

interface EntryCardProps {
  entry: Entry;
  userId?: string | null;
  onLike: (entryId: string) => Promise<void>;
  onDelete?: (entryId: string) => Promise<void>;
  userStreak?: number;
}

export function EntryCard({ 
  entry, 
  userId, 
  onLike, 
  onDelete,
  userStreak = 0
}: Readonly<EntryCardProps>) {
  const {
    hasTextContent,
    formattedText,
    isLiked,
    likesCount,
    handleLike,
    showComments, 
    commentsCount,
    toggleComments
  } = useEntryCardComposed({ 
    entry, 
    onLike 
  });

  return (
    <Card className="overflow-hidden border border-border/50 bg-card">
      <CardContent className="p-0">
        <UserProfile 
          user={entry.user} 
          createdAt={entry.created_at} 
          userStreak={userStreak} 
        />

        {/* Post content - only show if it has content */}
        {hasTextContent && (
          <div className="px-4 pb-3">
            <p className="text-sm whitespace-pre-line">
              {formattedText}
            </p>
          </div>
        )}
        
        {/* Improved "checked in" message for entries without text */}
        {!hasTextContent && (
          <CheckedInMessage 
            username={entry.user.username} 
            userStreak={userStreak}
          />
        )}

        <MediaGallery 
          mediaUrls={entry.media_urls} 
          hasTextContent={!!hasTextContent} 
        />

        {/* Only show interaction stats and comment features for entries with text */}
        {hasTextContent && (
          <>
            {/* Interaction stats */}
            <div className="px-4 py-2 border-t border-b border-border/20 text-xs text-muted-foreground">
              <span>{likesCount || 0} likes</span>
              <span className="mx-2">•</span>
              <button 
                onClick={toggleComments}
                className="hover:underline"
              >
                View all {commentsCount || 0} comments
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex px-4 py-2 gap-4">
              <DefaultLikeButton 
                isLiked={isLiked}
                likesCount={likesCount}
                onClick={handleLike}
              />
              
              <CommentButton
                commentsCount={commentsCount}
                onClick={toggleComments}
              />
            </div>

            {/* Comment section */}
            {showComments && (
              <div className="border-t border-border/20 mt-1 px-4 py-3">
                <CommentSection 
                  entryId={entry.id}
                  userId={userId}
                  commentsCount={commentsCount}
                />
              </div>
            )}
          </>
        )}
        
        {/* Redesigned action area for entries without text */}
        {!hasTextContent && (
          <div className="flex justify-between items-center px-4 py-2 border-t border-border/20">
            <CompactLikeButton 
              isLiked={isLiked}
              likesCount={likesCount}
              onClick={handleLike}
            />
            
            <CommentCounter
              commentsCount={commentsCount}
              createdAt={entry.created_at}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
} 