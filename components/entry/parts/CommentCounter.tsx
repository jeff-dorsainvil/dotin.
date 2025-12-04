import { MessageCircle } from 'lucide-react';
import { formatDistance } from 'date-fns';

interface CommentCounterProps {
  commentsCount: number;
  createdAt: string;
}

export const CommentCounter = ({ commentsCount, createdAt }: CommentCounterProps) => (
  <div className="flex items-center">
    <MessageCircle className="h-4 w-4 mr-1" />
    <span className="text-sm text-muted-foreground">{commentsCount || 0}</span>
    <div className="ml-3 text-xs text-muted-foreground">
      {formatDistance(new Date(createdAt), new Date(), { addSuffix: false })}
    </div>
  </div>
); 