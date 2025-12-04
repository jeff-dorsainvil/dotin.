"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import Link from "next/link";
import { useAuth } from "@/lib/contexts/AuthContext";

// Custom hooks
import { useCreateChallengeForm } from "@/components/challenges/hooks/useCreateChallengeForm";
import { useCreateChallengeSubmit } from "@/components/challenges/hooks/useCreateChallengeSubmit";
import { useChallengeCategories } from "@/components/challenges/hooks/useChallengeCategories";

// UI Components
import { ChallengeForm } from "@/components/challenges/ChallengeForm";
import { ChallengeTipsCard } from "@/components/challenges/ChallengeTipsCard";

/**
 * Page component for creating a new challenge
 * Composes hooks and components to create a clean, maintainable structure
 */
export default function CreateChallengePage() {
  const { user } = useAuth();
  
  // Use custom hooks for state and logic
  const { formData, updateField, validateForm } = useCreateChallengeForm();
  const { isSubmitting, submitChallenge } = useCreateChallengeSubmit();
  const { categories } = useChallengeCategories();
  
  // Handle form submission
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation before submission
    const { isValid, error } = validateForm();
    
    if (!isValid && error) {
      toast({
        title: "Validation Error",
        description: error,
        variant: "destructive",
      });
      return;
    }
    
    await submitChallenge(formData);
  };

  if (!user) {
    return null; // Or a loading state
  }

  return (
      <div className="container mx-auto pb-16">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            href="/challenges" 
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to challenges</span>
          </Link>
        </div>
        
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <div>
            <h2 className="text-xl font-semibold">Create New Challenge</h2>
            <p className="text-sm text-muted-foreground">Define your challenge for success</p>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <ChallengeForm 
              formData={formData}
              updateField={updateField}
              onSubmit={onSubmit}
              isSubmitting={isSubmitting}
            />
          </div>
          
          {/* Tips Section */}
          <div>
            <ChallengeTipsCard />
          </div>
        </div>
      </div>
  );
} 