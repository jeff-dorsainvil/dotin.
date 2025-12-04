import { useCreateHabit } from "@/hooks/useCreateHabit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";

interface HabitFormProps {
  userId: string;
  redirectAfterCreate?: boolean;
}

export function HabitForm({ userId, redirectAfterCreate = true }: HabitFormProps) {
  const router = useRouter();
  const {
    habitName,
    setHabitName,
    frequency,
    setFrequency,
    isSubmitting,
    createHabit,
  } = useCreateHabit({ userId });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await createHabit();
    
    if (success && redirectAfterCreate) {
      router.push("/habits");
    }
  };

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
          <>Creating Habit...</>
        ) : (
          <>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Habit
          </>
        )}
      </Button>
    </form>
  );
} 