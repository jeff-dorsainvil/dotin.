import { useState, useEffect } from "react";
import { updateHabit, getHabit } from "@/lib/habits";
import { useToast } from "@/components/ui/use-toast";

interface UseEditHabitProps {
  userId: string;
  habitId: string;
}

export function useEditHabit({ userId, habitId }: UseEditHabitProps) {
  const [habitName, setHabitName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Fetch the habit data when the component loads
  useEffect(() => {
    async function fetchHabit() {
      if (!habitId) return;
      
      try {
        setIsLoading(true);
        const habitData = await getHabit(habitId);
        
        if (habitData) {
          setHabitName(habitData.name);
          setFrequency(habitData.frequency);
        } else {
          setError("Habit not found");
        }
      } catch (err) {
        setError("Failed to load habit data");
        toast({
          title: "Error",
          description: "Failed to load habit data",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }

    fetchHabit();
  }, [habitId, toast]);

  const saveHabit = async () => {
    if (!userId) {
      toast({
        title: "Authentication required",
        description: "Please sign in to edit habits",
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
      const success = await updateHabit(habitId, {
        name: habitName.trim(),
        frequency,
        userId
      });
      
      if (success) {
        toast({
          title: "Habit updated!",
          description: "Your habit has been updated successfully",
        });
        return true;
      } else {
        throw new Error("Failed to update habit");
      }
    } catch (error) {
      toast({
        title: "Error updating habit",
        description: "There was a problem updating your habit. Please try again.",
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
    isLoading,
    error,
    saveHabit,
  };
}
