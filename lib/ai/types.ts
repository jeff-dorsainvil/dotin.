import { z } from "zod";

export const AIMessageSchema = z.object({
  type: z.enum(["question", "suggestion", "clarification"]),
  content: z.string(),
  requiresResponse: z.boolean(),
});

export const HabitSuggestionSchema = z.object({
  habits: z.array(
    z.object({
      name: z.string().max(50),
      frequency: z.enum(["daily", "weekly"]),
      description: z.string().optional(),
      baselineQuestion: z.string().optional(),
      progressMetric: z.string().optional(),
    })
  ),
  reasoning: z.string(),
  followUpQuestions: z.array(z.string()).optional(),
  currentState: z.object({
    understood: z.boolean(),
    needsMoreInfo: z.boolean(),
    specificQuestions: z.array(z.string()).optional(),
  }),
});

export type AIResponse = z.infer<typeof HabitSuggestionSchema>;
export type AIMessage = z.infer<typeof AIMessageSchema>;
