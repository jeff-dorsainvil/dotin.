import React from "react";
import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = {
  label: string;
  description: string;
};

type StepNavigationProps = {
  steps: Step[];
  currentStep: number;
  goToStep: (step: number) => void;
};

export const StepNavigation = ({
  steps,
  currentStep,
  goToStep,
}: StepNavigationProps) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        {steps.map((step, index) => (
          <button
            key={step.label}
            onClick={() => index <= currentStep && goToStep(index)}
            disabled={index > currentStep}
            className="flex flex-col items-center text-center"
          >
            <div 
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center border-2 mb-1 transition-colors",
                index < currentStep 
                  ? "bg-primary border-primary text-primary-foreground" 
                  : index === currentStep
                  ? "border-primary text-primary"
                  : "border-muted-foreground/30 text-muted-foreground/30"
              )}
            >
              {index < currentStep ? (
                <CheckIcon className="h-4 w-4" />
              ) : (
                <span className="text-sm">{index + 1}</span>
              )}
            </div>
            <span 
              className={cn(
                "text-xs font-medium text-center",
                index <= currentStep ? "text-foreground" : "text-muted-foreground/50"
              )}
            >
              {step.label}
            </span>
          </button>
        ))}
      </div>
      <div className="relative w-full h-1 bg-muted rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-primary transition-all" 
          style={{ 
            width: `${(currentStep / (steps.length - 1)) * 100}%` 
          }}
        />
      </div>
    </div>
  );
}; 