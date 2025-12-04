import { createOpenAI } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { NextResponse } from "next/server";
import { z } from "zod";

// Define the habit generation schema with Zod
const HabitGenerationSchema = z.object({
  habitName: z.string().max(50),
  frequency: z.enum(["daily", "weekly"]),
  explanation: z.string(),
});

// Infer the type from the schema
type HabitGenerationResponse = z.infer<typeof HabitGenerationSchema>;

export async function POST(request: Request) {
  try {
    const { description } = await request.json();

    if (!description || description.trim() === "") {
      return NextResponse.json(
        { error: "Description is required" },
        { status: 400 }
      );
    }

    const openai = createOpenAI({
      apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
    });

    const prompt = `You are a personal habit building assistant. Based on the following description, suggest a habit name and frequency:

Description: ${description}

Respond with a habit name that is clear, motivational, and action-oriented. The frequency should be either daily or weekly based on what would be most effective for building this habit.`;

    const { object } = await generateObject<HabitGenerationResponse>({
      model: openai("gpt-3.5-turbo"),
      schema: HabitGenerationSchema,
      prompt,
      temperature: 0.7,
    });

    return NextResponse.json({
      habitName: object.habitName,
      frequency: object.frequency,
      explanation: object.explanation,
    });
  } catch (error) {
    console.error("Error generating habit:", error);
    return NextResponse.json(
      { error: "Failed to generate habit" },
      { status: 500 }
    );
  }
} 