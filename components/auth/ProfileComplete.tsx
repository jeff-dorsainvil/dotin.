"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";

interface ProfileCompleteProps {
  onComplete: () => Promise<void>;
}

export default function ProfileComplete({ onComplete }: Readonly<ProfileCompleteProps>) {
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    setLoading(true);
    await onComplete();
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-col items-center justify-center py-4">
          <motion.div 
            className="mb-6 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center"
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <BadgeCheck className="h-8 w-8 text-primary" />
          </motion.div>
          
          <motion.p
            className="text-text-primary text-center max-w-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Your profile is ready to go! You can now start tracking your habits and connecting with others.
          </motion.p>
        </div>
      </div>

      <Button
        className="w-full bg-primary hover:bg-primary/90 text-background-main h-12 text-base font-medium"
        onClick={handleComplete}
        disabled={loading}
      >
        {loading ? (
          <div className="flex items-center gap-3">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Finalizing...</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4" />
            <span>Go to Dashboard</span>
          </div>
        )}
      </Button>
    </div>
  );
} 