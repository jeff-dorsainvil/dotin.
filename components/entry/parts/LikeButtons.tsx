import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface LikeButtonProps {
  isLiked: boolean; 
  likesCount: number;
  onClick: () => void;
}

export const DefaultLikeButton = ({ isLiked, likesCount, onClick }: LikeButtonProps) => (
  <Button 
    variant="ghost" 
    size="sm" 
    className={`rounded-md flex items-center justify-center transition-all duration-200 ${isLiked ? 'text-red-500' : ''}`}
    onClick={onClick}
  >
    <motion.div
      whileTap={{ scale: 1.4 }}
      transition={{ duration: 0.2 }}
      className="relative"
    >
      <Heart 
        className={`h-5 w-5 mr-2 transition-all duration-300 ${isLiked ? 'fill-red-500 text-red-500 scale-110' : ''}`}
      />
      {isLiked && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute top-0 left-0 w-full h-full rounded-full bg-red-200/40"
        />
      )}
    </motion.div>
    <span className="text-sm">Like</span>
    <span className="text-sm ml-1 text-muted-foreground">({likesCount || 0})</span>
  </Button>
);

export const CompactLikeButton = ({ isLiked, likesCount, onClick }: LikeButtonProps) => (
  <Button 
    variant="ghost" 
    size="sm" 
    className={`rounded-md flex items-center justify-center transition-all duration-200 ${isLiked ? 'text-red-500 bg-red-50/50' : ''}`}
    onClick={onClick}
  >
    <motion.div
      whileTap={{ scale: 1.4 }}
      transition={{ duration: 0.2 }}
      className="relative"
    >
      <Heart 
        className={`h-5 w-5 mr-2 transition-all duration-300 ${isLiked ? 'fill-red-500 text-red-500 scale-110' : ''}`}
      />
      {isLiked && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute top-0 left-0 w-full h-full rounded-full bg-red-200/40"
        />
      )}
    </motion.div>
    <span className="text-sm">{likesCount || 0} {likesCount === 1 ? 'like' : 'likes'}</span>
  </Button>
); 