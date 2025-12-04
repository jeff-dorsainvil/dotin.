import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { formatDistance } from 'date-fns';
import { Heart, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Entry } from '@/types/entry';

interface SimpleEntryCardProps {
  entry: Entry;
  userId?: string | null;
  onLike: (entryId: string) => Promise<void>;
  userStreak?: number;
}

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();
};

export function SimpleEntryCard({ 
  entry, 
  userId,
  onLike, 
  userStreak = 0
}: Readonly<SimpleEntryCardProps>) {
  
  const handleLike = async () => {
    await onLike(entry.id);
  };

  return (
    <Card className="overflow-hidden border border-border/50 bg-card">
      <CardContent className="p-0">
        {/* User info header with streak */}
        <div className="flex items-center p-4">
          <Avatar className="h-10 w-10 mr-3">
            {entry.user.profile_picture_url ? (
              <AvatarImage src={entry.user.profile_picture_url} alt={entry.user.display_name || entry.user.username} />
            ) : (
              <AvatarFallback className="bg-primary/10 text-primary">
                {getInitials(entry.user.display_name || entry.user.username)}
              </AvatarFallback>
            )}
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center">
              <span className="font-medium">{entry.user.display_name || entry.user.username}</span>
              {userStreak > 0 && (
                <div className="ml-2 flex items-center bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full text-xs">
                  <Flame className="h-3 w-3 mr-1" />
                  <span>{userStreak} day{userStreak !== 1 ? 's' : ''}</span>
                </div>
              )}
            </div>
            <div className="text-xs text-muted-foreground">
              @{entry.user.username} • {formatDistance(new Date(entry.created_at), new Date(), { addSuffix: true })}
            </div>
          </div>
        </div>
        
        {/* "Checked in" message */}
        <div className="px-4 pb-3 flex items-center">
          <div className="flex-1">
            <div className="bg-primary/5 text-primary/80 py-2 px-3 rounded-lg text-sm">
              {userStreak > 1 ? (
                <p>
                  <span className="font-medium">@{entry.user.username}</span> checked in 
                  <span className="ml-1 font-semibold">{userStreak} days in a row! 🔥</span>
                </p>
              ) : (
                <p><span className="font-medium">@{entry.user.username}</span> checked in</p>
              )}
            </div>
          </div>
        </div>
        
        {/* Simplified action area for entries without text */}
        <div className="flex justify-between items-center px-4 py-2 border-t border-border/20">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`rounded-md flex items-center justify-center transition-all duration-200 ${entry.is_liked ? 'text-red-500 bg-red-50/50' : ''}`}
            onClick={handleLike}
          >
            <motion.div
              whileTap={{ scale: 1.4 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <Heart 
                className={`h-5 w-5 mr-2 transition-all duration-300 ${entry.is_liked ? 'fill-red-500 text-red-500 scale-110' : ''}`}
              />
              {entry.is_liked && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute top-0 left-0 w-full h-full rounded-full bg-red-200/40"
                />
              )}
            </motion.div>
            <span className="text-sm">{entry.likes_count || 0} {entry.likes_count === 1 ? 'like' : 'likes'}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
} 