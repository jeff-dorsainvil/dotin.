import { generateObject, streamObject } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { HABIT_SUGGESTION_PROMPT } from "./prompts";
import { HabitSuggestionSchema, AIResponse } from "./types";

export async function generateHabitSuggestions(
  goal: string
): Promise<AIResponse> {
  try {
    const openai = createOpenAI({
      apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
    });

    const { object } = await generateObject({
      model: openai("gpt-4o"),
      schema: HabitSuggestionSchema,
      prompt: HABIT_SUGGESTION_PROMPT + goal,
      temperature: 0.7,
      // maxTokens: 500,
    });

    return object;
  } catch (error) {
    console.error("Error generating habit suggestions:", error);
    throw error;
  }
}

// Optional: Add streaming support
export async function generateHabitSuggestionsStream(goal: string) {
  const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const { partialObjectStream } = streamObject({
    model: openai("gpt-4o"),
    schema: HabitSuggestionSchema,
    prompt: HABIT_SUGGESTION_PROMPT + goal,
    temperature: 0.7,
    maxTokens: 500,
    onError: ({ error }) => {
      console.error("Stream error:", error);
    },
  });

  return partialObjectStream;
}
