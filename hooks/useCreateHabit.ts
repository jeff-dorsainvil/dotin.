import { useState } from "react";
import { addHabit } from "@/lib/habits";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";

interface UseCreateHabitProps {
  userId: string;
}

export function useCreateHabit({ userId }: UseCreateHabitProps) {
  const [habitName, setHabitName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const resetForm = () => {
    setHabitName("");
    setFrequency("daily");
  };

  const createHabit = async () => {
    if (!userId) {
      toast({
        title: "Authentication required",
        description: "Please sign in to create habits",
        variant: "destructive",
      });
      return false;
    }
    
    if (!habitName.trim()) {
      toast({
        title: "Habit name required",
        description: "Please enter a name for your habit",
        variant: "destructive",
      });
      return false;
    }
    
    try {
      setIsSubmitting(true);
      const result = await addHabit(userId, habitName.trim(), frequency);
      
      if (result) {
        toast({
          title: "Habit created!",
          description: "Your new habit has been created successfully",
        });
        resetForm();
        return true;
      } else {
        throw new Error("Failed to create habit");
      }
    } catch (error) {
      toast({
        title: "Error creating habit",
        description: "There was a problem creating your habit. Please try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    habitName,
    setHabitName,
    frequency,
    setFrequency,
    isSubmitting,
    createHabit,
    resetForm
  };
} 