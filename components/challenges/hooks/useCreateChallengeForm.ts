import { useState } from "react";
import * as z from "zod";

// Form schema with validation
export const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(100, "Title must be less than 100 characters"),
  description: z.string().min(10, "Description must be at least 10 characters").max(500, "Description must be less than 500 characters"),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  visibility: z.enum(["public", "private", "friends_only"]),
});

// Type definitions
export type FormData = {
  title: string;
  description: string;
  visibility: "public" | "private" | "friends_only";
  startDate?: Date;
  endDate?: Date;
};

/**
 * Custom hook for managing challenge creation form state
 * Handles form data, field updates, and validation
 */
export const useCreateChallengeForm = () => {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    visibility: "public",
    startDate: undefined,
    endDate: undefined,
  });

  const updateField = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): { isValid: boolean; error?: string } => {
    if (!formData.title || formData.title.length < 3) {
      return { 
        isValid: false, 
        error: "Title must be at least 3 characters." 
      };
    }
    
    if (!formData.description || formData.description.length < 10) {
      return { 
        isValid: false, 
        error: "Description must be at least 10 characters." 
      };
    }

    return { isValid: true };
  };

  return {
    formData,
    updateField,
    validateForm,
  };
}; 