import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Entry } from '@/types/entry';

interface EntryActionsProps {
  entry: Entry;
  onLike: (entryId: string) => Promise<void>;
  onToggleComments?: () => void;
}

export function EntryActions({ entry, onLike, onToggleComments }: EntryActionsProps) {
  const handleLike = async () => {
    // Add a small delay before calling onLike to allow animation to play
    await onLike(entry.id);
  };

  return (
    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/20">
      <Button 
        variant="ghost" 
        size="sm" 
        className={`rounded-md flex items-center transition-all duration-200 ${entry.is_liked ? 'text-primary bg-primary/5' : 'text-muted-foreground hover:text-primary hover:bg-primary/5'}`}
        onClick={handleLike}
      >
        <motion.div
          whileTap={{ scale: 1.4 }}
          transition={{ duration: 0.2 }}
          className="relative"
        >
          <Heart 
            className={`h-4 w-4 mr-1.5 transition-all duration-300 ${entry.is_liked ? 'fill-primary scale-110' : ''}`} 
          />
          {entry.is_liked && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 left-0 w-full h-full rounded-full bg-primary/20"
            />
          )}
        </motion.div>
        <span className="text-sm font-medium">{entry.likes_count || 0}</span>
      </Button>
      
      {onToggleComments && (
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-md transition-all duration-200"
          onClick={onToggleComments}
        >
          <MessageCircle className="h-4 w-4 mr-1.5" />
          <span className="text-sm font-medium">{entry.comments_count || 0}</span>
        </Button>
      )}
    </div>
  );
} 