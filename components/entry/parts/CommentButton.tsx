import { Button } from '@/components/ui/button';
import { MessageCircle } from 'lucide-react';

interface CommentButtonProps {
  commentsCount: number;
  onClick: () => void;
}

export const CommentButton = ({ commentsCount, onClick }: CommentButtonProps) => (
  <Button 
    variant="ghost" 
    size="sm" 
    className="rounded-md flex items-center justify-center"
    onClick={onClick}
  >
    <MessageCircle className="h-5 w-5 mr-2" />
    <span className="text-sm">Comment</span>
    <span className="text-sm ml-1 text-muted-foreground">({commentsCount || 0})</span>
  </Button>
); 