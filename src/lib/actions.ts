"use server";

import { improveBubbleDetectionAccuracy } from "@/ai/flows/improve-bubble-detection-accuracy";
import { z } from "zod";

const schema = z.object({
  userFeedback: z.string().min(10, { message: "Feedback must be at least 10 characters." }),
  omrSheetImage: z.string(),
  bubbleCoordinates: z.array(z.object({
    x: z.number(),
    y: z.number(),
    radius: z.number(),
    isFilled: z.boolean(),
  })),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function submitFeedback(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = schema.safeParse({
    ...formData,
    bubbleCoordinates: JSON.parse(formData.bubbleCoordinates as string),
  });

  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message);
    return {
      message: "Invalid form data.",
      issues
    };
  }
  
  try {
    const result = await improveBubbleDetectionAccuracy(parsed.data);
    return { message: result.suggestedImprovements };
  } catch (e) {
    return { message: `An error occurred: ${e instanceof Error ? e.message : 'Unknown error'}` };
  }
}
