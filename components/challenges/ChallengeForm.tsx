import React, { useState, useEffect } from "react";
import { Sparkles, ArrowLeft, ArrowRight, AlertCircle, Globe, Users, Lock, Info } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { DatePickerField } from "./ChallengeFormFields";
import { FormData } from "./hooks/useCreateChallengeForm";
import { StepNavigation } from "./StepNavigation";

type ChallengeFormProps = {
  formData: FormData;
  updateField: (field: keyof FormData, value: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  categories?: any[]; // Making this optional since it's no longer used
};

// Define steps for the form
const FORM_STEPS = [
  { 
    label: "Basics", 
    description: "Title and description" 
  },
  { 
    label: "Settings", 
    description: "Privacy settings" 
  },
  { 
    label: "Schedule", 
    description: "Start and end dates" 
  },
  { 
    label: "Review", 
    description: "Review and create" 
  }
];

/**
 * Form component for creating or editing challenges
 */
export const ChallengeForm = ({ 
  formData, 
  updateField, 
  onSubmit, 
  isSubmitting
}: ChallengeFormProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [validationError, setValidationError] = useState<string | null>(null);
  
  // Add debugging effect
  useEffect(() => {
    console.log("Current step changed to:", currentStep);
    // Clear validation error when changing steps
    setValidationError(null);
  }, [currentStep]);
  
  // Step navigation handlers
  const goToStep = (step: number) => {
    console.log("goToStep called with:", step);
    setCurrentStep(step);
  };
  
  const goToPrevStep = () => {
    console.log("goToPrevStep called, current step:", currentStep);
    setValidationError(null);
    setCurrentStep((prevStep) => Math.max(0, prevStep - 1));
  };
  
  const goToNextStep = () => {
    console.log("goToNextStep called, current step:", currentStep);
    setValidationError(null);
    
    if (currentStep === FORM_STEPS.length - 1) {
      handleSubmit();
    } else {
      // Validate current step before proceeding
      const validationResult = validateCurrentStep();
      if (validationResult.valid) {
        console.log("Validation passed, advancing to next step");
        setCurrentStep((prevStep) => Math.min(FORM_STEPS.length - 1, prevStep + 1));
      } else {
        console.log("Validation failed, staying on current step:", validationResult.error);
        setValidationError(validationResult.error || "Validation error occurred");
        toast({
          title: "Validation Error",
          description: validationResult.error || "Please check the form for errors",
          variant: "destructive",
        });
      }
    }
  };
  
  // Step validation
  const validateCurrentStep = (): { valid: boolean; error?: string } => {
    console.log("Validating step:", currentStep);
    console.log("Current form data:", formData);
    
    // Get today's date with time set to midnight for comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    switch (currentStep) {
      case 0: // Basics
        if (!formData.title || formData.title.length < 3) {
          return { 
            valid: false, 
            error: "Title must be at least 3 characters long."
          };
        }
        if (!formData.description || formData.description.length < 10) {
          return { 
            valid: false, 
            error: "Description must be at least 10 characters long."
          };
        }
        return { valid: true };
        
      case 1: // Settings - No category validation needed
        return { valid: true };
        
      case 2: // Schedule
        // Check for past dates
        if (formData.startDate && formData.startDate < today) {
          return {
            valid: false,
            error: "Start date cannot be in the past."
          };
        }
        
        if (formData.endDate && formData.endDate < today) {
          return {
            valid: false,
            error: "End date cannot be in the past."
          };
        }
        
        // If both dates are set, ensure end date is after start date
        if (formData.startDate && formData.endDate && formData.endDate < formData.startDate) {
          return { 
            valid: false, 
            error: "End date must be after start date."
          };
        }
        return { valid: true };
        
      default:
        return { valid: true };
    }
  };
  
  const handleSubmit = () => {
    console.log("Submitting form");
    // Validate all data before submitting
    const validationResult = validateCurrentStep();
    if (validationResult.valid) {
      onSubmit(new Event('submit', { bubbles: true, cancelable: true }) as unknown as React.FormEvent);
    } else {
      console.log("Final validation failed on submit:", validationResult.error);
      setValidationError(validationResult.error || "Validation error occurred");
      toast({
        title: "Validation Error",
        description: validationResult.error || "Please check the form for errors",
        variant: "destructive",
      });
    }
  };
  
  // Render form fields based on current step
  const renderStepContent = () => {
    console.log("Rendering content for step:", currentStep);
    
    switch (currentStep) {
      case 0: // Step 1: Basics
        return (
          <div className="space-y-6">
            {validationError && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{validationError}</AlertDescription>
              </Alert>
            )}
            
            {/* Title Field */}
            <div className="space-y-2">
              <Label htmlFor="title">Challenge Title <span className="text-red-500">*</span></Label>
              <Input
                id="title"
                placeholder="e.g., 30-Day Meditation Challenge"
                value={formData.title}
                onChange={(e) => updateField('title', e.target.value)}
                required
                className={`w-full ${(!formData.title || formData.title.length < 3) && validationError ? 'border-red-500' : ''}`}
              />
              {(!formData.title || formData.title.length < 3) && validationError && (
                <p className="text-sm text-red-500">Title must be at least 3 characters.</p>
              )}
            </div>
            
            {/* Description Field */}
            <div className="space-y-2">
              <Label htmlFor="description">Challenge Description <span className="text-red-500">*</span></Label>
              <Textarea
                id="description"
                placeholder="Describe your challenge, its goals, and any instructions for participants..."
                className={`w-full h-32 resize-none bg-transparent ${(!formData.description || formData.description.length < 10) && validationError ? 'border-red-500' : ''}`}
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
                required
              />
              {(!formData.description || formData.description.length < 10) && validationError && (
                <p className="text-sm text-red-500">Description must be at least 10 characters.</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                Current length: {formData.description?.length || 0} / 10 characters minimum
              </p>
            </div>
          </div>
        );
        
      case 1: // Step 2: Settings
        return (
          <div className="space-y-6">
            {validationError && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{validationError}</AlertDescription>
              </Alert>
            )}
            
            {/* Privacy Field */}
            <div className="space-y-3">
              <Label>Who can see and join your challenge?</Label>
              <RadioGroup 
                value={formData.visibility} 
                onValueChange={(value) => updateField('visibility', value)}
                className="space-y-3"
              >
                <div className="flex items-start space-x-3 rounded-md border p-3 hover:bg-accent transition-colors cursor-pointer">
                  <RadioGroupItem value="public" id="public" className="mt-1" />
                  <div className="space-y-1 flex-1">
                    <Label htmlFor="public" className="font-medium flex items-center cursor-pointer">
                      <Globe className="h-4 w-4 mr-2" /> Public
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Anyone can discover and join your challenge.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 rounded-md border p-3 hover:bg-accent transition-colors cursor-pointer">
                  <RadioGroupItem value="friends_only" id="friends_only" className="mt-1" />
                  <div className="space-y-1 flex-1">
                    <Label htmlFor="friends_only" className="font-medium flex items-center cursor-pointer">
                      <Users className="h-4 w-4 mr-2" /> Friends Only
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Only your friends can discover and join your challenge.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 rounded-md border p-3 hover:bg-accent transition-colors cursor-pointer">
                  <RadioGroupItem value="private" id="private" className="mt-1" />
                  <div className="space-y-1 flex-1">
                    <Label htmlFor="private" className="font-medium flex items-center cursor-pointer">
                      <Lock className="h-4 w-4 mr-2" /> Private
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Only people you specifically invite can join your challenge.
                    </p>
                  </div>
                </div>
              </RadioGroup>
            </div>
          </div>
        );
        
      case 2: // Step 3: Schedule
        return (
          <div className="space-y-6">
            {validationError && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{validationError}</AlertDescription>
              </Alert>
            )}
            
            {/* Start Date Field */}
            <div className="space-y-2">
              <DatePickerField
                label="Start Date (Optional)"
                id="startDate"
                value={formData.startDate}
                onChange={(date) => updateField('startDate', date)}
              />
              {formData.startDate && new Date(formData.startDate) < new Date(new Date().setHours(0, 0, 0, 0)) && (
                <p className="text-sm text-red-500">Start date cannot be in the past.</p>
              )}
            </div>
            
            {/* End Date Field */}
            <div className="space-y-2">
              <DatePickerField
                label="End Date (Optional)"
                id="endDate"
                value={formData.endDate}
                onChange={(date) => updateField('endDate', date)}
              />
              {formData.endDate && new Date(formData.endDate) < new Date(new Date().setHours(0, 0, 0, 0)) && (
                <p className="text-sm text-red-500">End date cannot be in the past.</p>
              )}
              {formData.startDate && formData.endDate && formData.endDate < formData.startDate && (
                <p className="text-sm text-red-500">End date must be after start date.</p>
              )}
            </div>
            
            <div className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
              <p className="flex items-center">
                <Info className="h-4 w-4 mr-2" />
                Although dates are optional, setting them helps participants plan their schedule and understand the challenge timeframe.
              </p>
            </div>
          </div>
        );
        
      case 3: // Step 4: Review
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">Review Challenge Details</h3>
            
            <div className="rounded-md border p-4 space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Title</p>
                <p>{formData.title}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-muted-foreground">Description</p>
                <p className="text-sm">{formData.description}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-muted-foreground">Privacy</p>
                <p className="flex items-center">
                  {formData.visibility === 'public' && <Globe className="h-4 w-4 mr-2" />}
                  {formData.visibility === 'friends_only' && <Users className="h-4 w-4 mr-2" />}
                  {formData.visibility === 'private' && <Lock className="h-4 w-4 mr-2" />}
                  <span className="capitalize">{formData.visibility.replace('_', ' ')}</span>
                </p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                <p>{formData.startDate ? new Date(formData.startDate).toLocaleDateString() : "Not specified"}</p>
              </div>
              
              <div>
                <p className="text-sm font-medium text-muted-foreground">End Date</p>
                <p>{formData.endDate ? new Date(formData.endDate).toLocaleDateString() : "Not specified"}</p>
              </div>
            </div>
            
            <Button 
              type="button" 
              disabled={isSubmitting}
              className="w-full"
              onClick={handleSubmit}
            >
              {isSubmitting ? "Creating..." : "Create Challenge"} 
              <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <Card className="border bg-card">
      <form onSubmit={onSubmit} className="p-6 space-y-6">
        <StepNavigation
          steps={FORM_STEPS}
          currentStep={currentStep}
          goToStep={goToStep}
        />
        
        <div className="py-4">
          {renderStepContent()}
        </div>
        
        {currentStep < FORM_STEPS.length - 1 && (
          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={goToPrevStep}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Button 
              type="button"
              onClick={goToNextStep}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}
      </form>
    </Card>
  );
}; 