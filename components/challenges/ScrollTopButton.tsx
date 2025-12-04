import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronUp } from 'lucide-react';

type ScrollTopButtonProps = {
  isVisible: boolean;
  onClick: () => void;
};

export function ScrollTopButton({ isVisible, onClick }: ScrollTopButtonProps) {
  if (!isVisible) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Button
        size="sm"
        variant="outline"
        onClick={onClick}
        className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20"
      >
        <ChevronUp className="h-5 w-5 text-primary" />
      </Button>
    </motion.div>
  );
} 