'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserPlus, Loader2 } from 'lucide-react';

type AddFriendProps = {
  onAddFriend: (username: string) => Promise<any>;
};

export function AddFriend({ onAddFriend }: AddFriendProps) {
  const [username, setUsername] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    try {
      setIsSubmitting(true);
      setFeedback(null);
      const result = await onAddFriend(username);
      
      if (result.success) {
        setUsername('');
        setFeedback({ type: 'success', message: 'Friend request sent successfully!' });
      } else {
        setFeedback({ type: 'error', message: result.error || 'Failed to send friend request' });
      }
    } catch (error) {
      setFeedback({ 
        type: 'error', 
        message: error instanceof Error ? error.message : 'An error occurred' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex space-x-2">
        <Input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          className="flex-1 bg-background-light/5 border-white/10 text-white placeholder:text-muted-foreground/60"
          disabled={isSubmitting}
          required
        />
        <Button 
          type="submit" 
          disabled={isSubmitting || !username.trim()} 
          className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <UserPlus className="h-4 w-4" />
          )}
          <span>Add</span>
        </Button>
      </div>

      {feedback && (
        <div 
          className={`px-4 py-2 rounded-lg text-sm ${
            feedback.type === 'success' 
              ? 'bg-green-500/10 border border-green-500/30 text-green-400' 
              : 'bg-red-500/10 border border-red-500/30 text-red-400'
          }`}
        >
          {feedback.message}
        </div>
      )}
    </form>
  );
} 