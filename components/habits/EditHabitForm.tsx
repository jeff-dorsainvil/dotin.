import { useEditHabit } from "@/hooks/useEditHabit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

interface EditHabitFormProps {
  userId: string;
  habitId: string;
  redirectAfterSave?: boolean;
}

export function EditHabitForm({ userId, habitId, redirectAfterSave = true }: Readonly<EditHabitFormProps>) {
  const router = useRouter();
  const {
    habitName,
    setHabitName,
    frequency,
    setFrequency,
    isSubmitting,
    isLoading,
    error,
    saveHabit,
  } = useEditHabit({ userId, habitId });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await saveHabit();
    
    if (success && redirectAfterSave) {
      router.push("/habits");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="space-y-3">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full" />
        </div>
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  if (error) {
    return <div className="text-destructive">{error}</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="habitName">Habit Name</Label>
        <Input
          id="habitName"
          placeholder="e.g., Morning Meditation, Daily Reading"
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
          className="w-full"
        />
      </div>
      
      <div className="space-y-3">
        <Label>Frequency</Label>
        <RadioGroup 
          value={frequency} 
          onValueChange={(value) => setFrequency(value as "daily" | "weekly")}
          className="flex flex-col space-y-2"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="daily" id="daily" />
            <Label htmlFor="daily" className="font-normal">
              Daily - Track this habit every day
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="weekly" id="weekly" />
            <Label htmlFor="weekly" className="font-normal">
              Weekly - Track this habit once per week
            </Label>
          </div>
        </RadioGroup>
      </div>
      
      <Button 
        type="submit" 
        className="w-full" 
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>Saving Changes...</>
        ) : (
          <>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </>
        )}
      </Button>
    </form>
  );
} 