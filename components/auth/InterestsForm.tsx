"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle } from "lucide-react";
import { UserInterest } from "@/lib/types";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface InterestsFormProps {
  availableInterests: UserInterest[];
  loading: boolean;
  onSubmit: (interestIds: string[]) => Promise<void>;
  onSkip: () => Promise<void>;
}

export default function InterestsForm({ availableInterests, loading: isLoading, onSubmit, onSkip }: Readonly<InterestsFormProps>) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleInterestToggle = (interestId: string) => {
    setSelectedInterests(prev => {
      if (prev.includes(interestId)) {
        return prev.filter(id => id !== interestId);
      } else {
        if (prev.length < 5) {
          return [...prev, interestId];
        }
        return prev;
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedInterests.length === 0) {
      alert("Please select at least one interest");
      return;
    }
    
    setLoading(true);
    await onSubmit(selectedInterests);
    setLoading(false);
  };

  const handleSkip = async () => {
    setLoading(true);
    await onSkip();
    setLoading(false);
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'skill':
        return 'Skill';
      case 'goal':
        return 'Goal';
      case 'hobby':
        return 'Hobby';
      default:
        return category;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm text-text-secondary">
          Select up to 5 interests that you want to focus on.
        </p>
        
        {isLoading ? (
          <div className="flex justify-center my-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 mt-4 max-h-[280px] overflow-y-auto pr-2 pb-2">
            {availableInterests.map((interest) => {
              const isSelected = selectedInterests.includes(interest.id);
              return (
                <div
                  key={interest.id}
                  className={cn(
                    "border rounded-xl p-3 cursor-pointer flex items-center gap-3",
                    isSelected 
                      ? "border-primary/40 bg-primary/10" 
                      : "border-white/5 hover:border-white/20 bg-background/30"
                  )}
                  onClick={() => handleInterestToggle(interest.id)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-text-primary font-medium text-sm truncate">
                        {interest.name}
                      </p>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <CheckCircle className="h-4 w-4 text-primary" />
                        </motion.div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-text-secondary/70 px-1.5 py-0.5 rounded-sm bg-background-light/20">
                        {getCategoryLabel(interest.category)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex flex-col space-y-3">
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-background-main h-12 text-base font-medium"
          type="submit"
          disabled={loading || isLoading}
        >
          {loading ? (
            <div className="flex items-center gap-3">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving preferences...</span>
            </div>
          ) : (
            <span>Continue</span>
          )}
        </Button>
        
        <Button
          type="button"
          variant="ghost"
          className="text-text-secondary hover:text-text-primary"
          onClick={handleSkip}
          disabled={loading || isLoading}
        >
          Skip for now
        </Button>
      </div>
    </form>
  );
} 