import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useCreateHabit } from "@/hooks/useCreateHabit";
import { useRouter } from "next/navigation";
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  Calendar,
  Target,
  Zap,
  Clock,
  AlarmClock,
  Bot
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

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
    title: "Name Your Habit",
    description: "Choose a specific name that clearly describes what you want to achieve",
    icon: <Target className="h-5 w-5" />,
    bgColor: "bg-primary/10",
    textColor: "text-primary"
  },
  {
    id: "frequency",
    title: "Set Frequency",
    description: "Decide how often you want to practice this habit",
    icon: <Calendar className="h-5 w-5" />,
    bgColor: "bg-orange-500/10",
    textColor: "text-orange-500"
  },
  {
    id: "review",
    title: "Review & Create",
    description: "Double-check your habit details before creating",
    icon: <CheckCircle2 className="h-5 w-5" />,
    bgColor: "bg-green-500/10",
    textColor: "text-green-500"
  }
];

interface CreateHabitStepsProps {
  userId: string;
}

export function CreateHabitSteps({ userId }: CreateHabitStepsProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [habitDescription, setHabitDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiExplanation, setAiExplanation] = useState("");
  const [showAiSection, setShowAiSection] = useState(false);
  const {
    habitName,
    setHabitName,
    frequency,
    setFrequency,
    isSubmitting,
    createHabit
  } = useCreateHabit({ userId });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await createHabit();
    if (success) {
      router.push("/habits");
    }
  };

  const generateHabitFromAI = async () => {
    if (!habitDescription.trim()) return;
    
    try {
      setIsGenerating(true);
      
      const response = await fetch("/api/generate-habit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description: habitDescription }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to generate habit suggestion");
      }
      
      const data = await response.json();
      setHabitName(data.habitName);
      setFrequency(data.frequency);
      setAiExplanation(data.explanation);
      
      // Move to the next step after generating
      handleNext();
    } catch (error) {
      console.error("Error generating habit:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStepContent = () => {
    const currentStepData = steps[currentStep];
    
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-md ${currentStepData.bgColor} ${currentStepData.textColor}`}>
                {currentStepData.icon}
              </div>
              <div>
                <h3 className="font-medium text-base">{currentStepData.title}</h3>
                <p className="text-xs text-muted-foreground">{currentStepData.description}</p>
              </div>
            </div>
            
            {/* AI Toggle Button */}
            <Button
              type="button"
              size="sm"
              className={`rounded-full px-4 py-1 text-sm flex items-center justify-center gap-2 transition-shadow mb-4 ${
                showAiSection 
                  ? "bg-muted hover:bg-muted/80 text-muted-foreground" 
                  : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30"
              }`}
              onClick={() => setShowAiSection(!showAiSection)}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {showAiSection ? "Manual Entry" : "Generate with AI"}
            </Button>
            
            {/* Show either AI section or manual input based on toggle state */}
            {showAiSection ? (
              <div className="rounded-lg p-4 bg-gradient-to-br from-indigo-500/5 to-purple-600/5 border border-indigo-500/10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="font-medium text-sm">AI-Assisted Habit Creation</h4>
                </div>
                <p className="text-xs text-muted-foreground mb-3">
                  Describe the habit you want to build, and our AI will suggest a name and frequency.
                </p>
                <div className="space-y-3">
                  <Textarea
                    placeholder="e.g., I want to start meditating to reduce stress and improve focus"
                    value={habitDescription}
                    onChange={(e) => setHabitDescription(e.target.value)}
                    className="w-full resize-none border-indigo-500/20 bg-transparent"
                    rows={3}
                  />
                  <Button 
                    onClick={generateHabitFromAI}
                    disabled={!habitDescription.trim() || isGenerating}
                    className="w-full gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-shadow"
                  >
                    {isGenerating ? (
                      <>Generating Suggestion...</>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        Generate Habit
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : (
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
            )}
            
            <div className="flex justify-end">
              {!showAiSection && (
                <Button 
                  onClick={handleNext}
                  disabled={!habitName.trim()}
                  className="gap-2"
                >
                  Next Step
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-md ${currentStepData.bgColor} ${currentStepData.textColor}`}>
                {currentStepData.icon}
              </div>
              <div>
                <h3 className="font-medium text-base">{currentStepData.title}</h3>
                <p className="text-xs text-muted-foreground">{currentStepData.description}</p>
              </div>
            </div>
            
            {aiExplanation && (
              <div className="rounded-lg p-4 mb-4 bg-gradient-to-br from-indigo-500/5 to-purple-600/5 border border-indigo-500/10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600">
                    <Bot className="h-3.5 w-3.5 text-white" />
                  </div>
                  <h4 className="font-medium text-sm">AI Suggestion</h4>
                </div>
                <p className="text-xs text-muted-foreground">{aiExplanation}</p>
              </div>
            )}
            
            <RadioGroup 
              value={frequency} 
              onValueChange={(value) => setFrequency(value as "daily" | "weekly")}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="relative">
                <RadioGroupItem 
                  value="daily" 
                  id="daily" 
                  className="peer sr-only"
                />
                <Label
                  htmlFor="daily"
                  className="flex items-start gap-3 rounded-md border-2 border-muted bg-background hover:bg-muted/20 transition-colors p-4 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="p-2 rounded-md bg-primary/10 text-primary mt-0.5">
                    <AlarmClock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-none">Daily</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Track this habit every day
                    </p>
                  </div>
                </Label>
              </div>

              <div className="relative">
                <RadioGroupItem 
                  value="weekly" 
                  id="weekly" 
                  className="peer sr-only"
                />
                <Label
                  htmlFor="weekly"
                  className="flex items-start gap-3 rounded-md border-2 border-muted bg-background hover:bg-muted/20 transition-colors p-4 peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="p-2 rounded-md bg-purple-500/10 text-purple-500 mt-0.5">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-none">Weekly</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Track this habit once per week
                    </p>
                  </div>
                </Label>
              </div>
            </RadioGroup>

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={handleBack}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button 
                onClick={handleNext}
                className="gap-2"
              >
                Next Step
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-md ${currentStepData.bgColor} ${currentStepData.textColor}`}>
                {currentStepData.icon}
              </div>
              <div>
                <h3 className="font-medium text-base">{currentStepData.title}</h3>
                <p className="text-xs text-muted-foreground">{currentStepData.description}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <Card className="border-border/40 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-muted-foreground text-xs">Habit Name</p>
                      <p className="text-xl font-semibold mt-1">{habitName}</p>
                    </div>
                    <div className="p-2 rounded-md bg-blue-500/10 text-blue-500">
                      <Zap className="h-4 w-4" />
                    </div>
                  </div>
                  
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-muted-foreground text-xs">Frequency</p>
                      <p className="text-base font-medium mt-1 capitalize">{frequency}</p>
                    </div>
                    <div className="p-2 rounded-md bg-orange-500/10 text-orange-500">
                      <Calendar className="h-4 w-4" />
                    </div>
                  </div>
                  
                  {aiExplanation && (
                    <div className="mt-4 pt-4 border-t border-indigo-500/10">
                      <p className="text-muted-foreground text-xs flex items-center gap-1">
                        <span className="p-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600">
                          <Bot className="h-3 w-3 text-white" />
                        </span>
                        AI Insights
                      </p>
                      <p className="text-sm mt-1">{aiExplanation}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={handleBack}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="gap-2"
              >
                {isSubmitting ? (
                  <>Creating Habit...</>
                ) : (
                  <>
                    Create Habit
                    <Sparkles className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Progress Indicators */}
      <div className="grid grid-cols-3 gap-4">
        {steps.map((step, index) => (
          <Card 
            key={step.id} 
            className={`border-border/40 shadow-sm ${
              index === currentStep ? "border-primary/50" : ""
            } hover:bg-muted/20 transition-colors cursor-pointer`}
            onClick={() => index <= currentStep && setCurrentStep(index)}
          >
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-md ${step.bgColor} ${step.textColor}`}>
                  {step.icon}
                </div>
                <p className={`text-xs font-medium ${
                  index <= currentStep ? "" : "text-muted-foreground"
                }`}>
                  Step {index + 1}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Step Content */}
      <Card className="border-border/40 shadow-sm bg-background">
        <CardContent className="p-6">
          {renderStepContent()}
        </CardContent>
      </Card>
    </div>
  );
} 