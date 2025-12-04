import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { useAuth } from "@/lib/contexts/AuthContext";
import { toast } from "@/components/ui/use-toast";
import { FormData } from "./useCreateChallengeForm";

/**
 * Custom hook for handling challenge submission
 * Manages submission state and API interaction
 */
export const useCreateChallengeSubmit = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitChallenge = async (formData: FormData) => {
    if (!user) {
      toast({
        title: "Authentication Error",
        description: "You must be logged in to create a challenge.",
        variant: "destructive",
      });
      return false;
    }
    
    setIsSubmitting(true);
    
    try {
      const supabase = createClient();
      
      // Prepare challenge data
      const challengeData = {
        title: formData.title,
        description: formData.description,
        start_date: formData.startDate ? formData.startDate.toISOString() : null,
        end_date: formData.endDate ? formData.endDate.toISOString() : null,
        visibility: formData.visibility,
        creator_id: user.id,
        status: "active",
        participant_count: 1, // Creator is first participant
      };
      
      // Insert challenge
      const { data: challenge, error } = await supabase
        .from("challenges")
        .insert(challengeData)
        .select("id")
        .single();
        
      if (error) throw error;
      
      // Auto-join the creator to their challenge
      await supabase.from("user_challenges").insert({
        user_id: user.id,
        challenge_id: challenge.id,
        joined_at: new Date().toISOString(),
      });
      
      toast({
        title: "Challenge Created!",
        description: "Your challenge has been created successfully.",
      });
      
      // Redirect to the new challenge page
      router.push(`/challenges/${challenge.id}`);
      return true;
      
    } catch (error) {
      console.error("Error creating challenge:", error);
      toast({
        title: "Error",
        description: "Failed to create challenge. Please try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    submitChallenge,
  };
}; 