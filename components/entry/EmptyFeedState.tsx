import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Calendar, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface EmptyFeedStateProps {
  hasEntries: boolean;
  userId?: string | null;
}

export function EmptyFeedState({ hasEntries, userId }: EmptyFeedStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="mb-6 bg-card/60 border border-border/50 overflow-hidden">
        <CardContent className="p-8 text-center">
          <motion.div 
            className="mb-6 flex justify-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ 
              duration: 0.8,
              type: "spring",
              stiffness: 100 
            }}
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-4 rounded-full bg-gradient-to-r from-primary/10 to-primary/5"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="h-20 w-20 rounded-full bg-primary/5 border-2 border-primary/20 flex items-center justify-center relative z-10">
                {hasEntries ? (
                  <Filter className="h-8 w-8 text-primary/70" />
                ) : (
                  userId ? (
                    <Calendar className="h-8 w-8 text-primary/70" />
                  ) : (
                    <Trophy className="h-8 w-8 text-primary/70" />
                  )
                )}
              </div>
            </div>
          </motion.div>
          
          <h3 className="text-lg font-medium text-foreground mb-2">
            {hasEntries 
              ? "No entries match the current filter" 
              : "No entries found for this challenge yet"}
          </h3>
          
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            {hasEntries 
              ? "Try changing the filter to see other entries or check back later for new content."
              : (userId 
                ? "Be the first to share your progress by selecting a date from the calendar above!" 
                : "Join this challenge to share your progress and track your journey!")}
          </p>
          
          {hasEntries && (
            <Button variant="outline" size="sm">
              Clear filters
            </Button>
          )}
          
          {!hasEntries && userId && (
            <Button size="sm">
              Add entry
            </Button>
          )}
          
          {!hasEntries && !userId && (
            <Button size="sm">
              Join challenge
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
} 