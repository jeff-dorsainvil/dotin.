import { useState } from "react";
import { useEditHabit } from "@/hooks/useEditHabit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Save, Target, Calendar, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface Step {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  bgColor: string;
  textColor: string;
}

const steps: Step[] = [
  {
    id: "name",
    title: "Update Your Habit",
    description: "Modify the name that clearly describes what you want to achieve",
    icon: <Target className="h-5 w-5" />,
    bgColor: "bg-primary/10",
    textColor: "text-primary"
  },
  {
    id: "frequency",
    title: "Adjust Frequency",
    description: "Change how often you want to practice this habit",
    icon: <Calendar className="h-5 w-5" />,
    bgColor: "bg-orange-500/10",
    textColor: "text-orange-500"
  },
  {
    id: "review",
    title: "Review & Save",
    description: "Double-check your habit details before saving",
    icon: <CheckCircle2 className="h-5 w-5" />,
    bgColor: "bg-green-500/10",
    textColor: "text-green-500"
  }
];

interface EditHabitStepsProps {
  userId: string;
  habitId: string;
  source?: string;
}

export function EditHabitSteps({ userId, habitId, source = 'habits' }: Readonly<EditHabitStepsProps>) {
  const [currentStep, setCurrentStep] = useState<string>("name");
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

  const goToStep = (stepId: string) => {
    setCurrentStep(stepId);
  };

  const handleNext = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
    }
  };

  const handlePrevious = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id);
    }
  };

  const handleSubmit = async () => {
    const success = await saveHabit();
    if (success) {
      router.push(source === 'dashboard' ? '/' : '/habits');
    }
  };

  if (error) {
    return (
      <div className="bg-card rounded-lg p-6 border border-border/40 shadow-sm">
        <div className="text-destructive text-center py-8">
          <p className="text-lg font-semibold mb-2">Error Loading Habit</p>
          <p>{error}</p>
          <Button 
            className="mt-4" 
            variant="outline" 
            onClick={() => router.push(source === 'dashboard' ? '/' : '/habits')}
          >
            Back to Habits
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border/40 shadow-sm overflow-hidden">
      {/* Steps Header */}
      <div className="grid grid-cols-3 border-b border-border/30">
        {steps.map((step, index) => (
          <button
            key={step.id}
            onClick={() => goToStep(step.id)}
            disabled={isLoading}
            className={cn(
              "py-4 px-4 flex flex-col items-start justify-center transition-colors",
              currentStep === step.id ? step.bgColor : "hover:bg-muted/50",
              index > 0 && "border-l border-border/30"
            )}
          >
            <div className="flex items-center mb-1">
              <div className={cn("mr-2", step.textColor)}>
                {step.icon}
              </div>
              <span className={cn(
                "font-medium",
                currentStep === step.id ? step.textColor : "text-muted-foreground"
              )}>
                {step.title}
              </span>
            </div>
            <p className="text-xs text-muted-foreground text-left">
              {step.description}
            </p>
          </button>
        ))}
      </div>

      {/* Step Content */}
      <div className="p-6">
        {isLoading ? (
          // Loading skeleton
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
        ) : (
          <>
            {currentStep === "name" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">What habit do you want to track?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Update the name of your habit to be specific and actionable.
                  </p>
                </div>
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
              </div>
            )}

            {currentStep === "frequency" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">How often do you want to do this?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Choose whether you want to track this habit daily or weekly.
                  </p>
                </div>
                <div className="space-y-3">
                  <RadioGroup 
                    value={frequency} 
                    onValueChange={(value) => setFrequency(value as "daily" | "weekly")}
                    className="flex flex-col space-y-3"
                  >
                    <div className="flex items-start space-x-3 p-3 rounded-md border border-border/50 hover:border-primary/50 transition-colors">
                      <RadioGroupItem value="daily" id="daily" className="mt-1" />
                      <div>
                        <Label htmlFor="daily" className="font-medium block mb-1">
                          Daily
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Track this habit every day for maximum consistency
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 p-3 rounded-md border border-border/50 hover:border-primary/50 transition-colors">
                      <RadioGroupItem value="weekly" id="weekly" className="mt-1" />
                      <div>
                        <Label htmlFor="weekly" className="font-medium block mb-1">
                          Weekly
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Track this habit once per week for long-term commitments
                        </p>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            )}

            {currentStep === "review" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Review your changes</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Please review your habit details before saving.
                  </p>
                </div>
                <div className="space-y-4 p-4 rounded-md bg-muted/50">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Habit Name</h4>
                    <p className="font-medium">{habitName}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground">Frequency</h4>
                    <p className="font-medium capitalize">{frequency}</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="p-6 pt-0 flex justify-between">
        {currentStep !== "name" ? (
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={isLoading || isSubmitting}
          >
            Back
          </Button>
        ) : (
          <Button 
            variant="outline" 
            onClick={() => router.push(source === 'dashboard' ? '/' : '/habits')}
            disabled={isLoading || isSubmitting}
          >
            Cancel
          </Button>
        )}
        
        {currentStep !== "review" ? (
          <Button 
            onClick={handleNext}
            disabled={isLoading || isSubmitting || (currentStep === "name" && !habitName.trim())}
          >
            Continue
          </Button>
        ) : (
          <Button 
            onClick={handleSubmit}
            disabled={isLoading || isSubmitting || !habitName.trim()}
            className="gap-2"
          >
            {isSubmitting ? (
              "Saving Changes..."
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
} 