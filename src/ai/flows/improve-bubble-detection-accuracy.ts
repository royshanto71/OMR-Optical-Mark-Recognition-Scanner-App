'use server';
/**
 * @fileOverview An AI agent for improving bubble detection accuracy based on user feedback.
 * 
 * - improveBubbleDetectionAccuracy - A function that handles the process of improving bubble detection accuracy.
 * - ImproveBubbleDetectionAccuracyInput - The input type for the improveBubbleDetectionAccuracy function.
 * - ImproveBubbleDetectionAccuracyOutput - The return type for the improveBubbleDetectionAccuracy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveBubbleDetectionAccuracyInputSchema = z.object({
  omrSheetImage: z
    .string()
    .describe(
      "A scanned image of an OMR sheet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  bubbleCoordinates: z
    .array(z.object({
      x: z.number().describe('X-coordinate of the bubble center.'),
      y: z.number().describe('Y-coordinate of the bubble center.'),
      radius: z.number().describe('Radius of the bubble.'),
      isFilled: z.boolean().describe('Whether the bubble is filled or not.'),
    }))
    .describe('An array of bubble coordinates and their fill status.'),
  userFeedback: z.string().describe('User feedback on the accuracy of bubble detection.'),
});
export type ImproveBubbleDetectionAccuracyInput = z.infer<typeof ImproveBubbleDetectionAccuracyInputSchema>;

const ImproveBubbleDetectionAccuracyOutputSchema = z.object({
  suggestedImprovements: z.string().describe('Suggestions for improving bubble detection accuracy.'),
});
export type ImproveBubbleDetectionAccuracyOutput = z.infer<typeof ImproveBubbleDetectionAccuracyOutputSchema>;

export async function improveBubbleDetectionAccuracy(input: ImproveBubbleDetectionAccuracyInput): Promise<ImproveBubbleDetectionAccuracyOutput> {
  return improveBubbleDetectionAccuracyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveBubbleDetectionAccuracyPrompt',
  input: {schema: ImproveBubbleDetectionAccuracyInputSchema},
  output: {schema: ImproveBubbleDetectionAccuracyOutputSchema},
  prompt: `You are an AI assistant specializing in improving the accuracy of bubble detection in OMR (Optical Mark Recognition) sheets.

You are provided with the following information:
- A scanned image of an OMR sheet: {{media url=omrSheetImage}}
- Coordinates of bubbles and their fill status: {{{JSON.stringify bubbleCoordinates}}}
- User feedback on the bubble detection accuracy: {{{userFeedback}}}

Based on this information, provide specific and actionable suggestions for improving the bubble detection algorithm.
Consider factors such as image quality, bubble size variations, shading, and potential errors in the detection process.
Your suggestions should be clear and concise, focusing on practical steps that can be implemented to enhance the robustness and accuracy of the OMR system.`,
});

const improveBubbleDetectionAccuracyFlow = ai.defineFlow(
  {
    name: 'improveBubbleDetectionAccuracyFlow',
    inputSchema: ImproveBubbleDetectionAccuracyInputSchema,
    outputSchema: ImproveBubbleDetectionAccuracyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
