'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating a concise title, engaging description,
 * and relevant tags for a new yoga video based on its content, assisting the admin in publishing.
 *
 * - generateVideoContent - A function that handles the video content generation process.
 * - AdminVideoContentGeneratorInput - The input type for the generateVideoContent function.
 * - AdminVideoContentGeneratorOutput - The return type for the generateVideoContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminVideoContentGeneratorInputSchema = z.object({
  originalTitle: z.string().describe('The initial or rough title of the yoga video.'),
  videoTranscript: z.string().optional().describe('The transcript of the yoga video, if available.'),
  yogaStyle: z.string().optional().describe('The style of yoga (e.g., Vinyasa, Hatha, Restorative).'),
});
export type AdminVideoContentGeneratorInput = z.infer<typeof AdminVideoContentGeneratorInputSchema>;

const AdminVideoContentGeneratorOutputSchema = z.object({
  generatedTitle: z.string().describe('A concise and engaging title for the yoga video.'),
  description: z.string().describe('An engaging and detailed description for the yoga video.'),
  tags: z.array(z.string()).describe('A list of relevant keywords or tags for the yoga video, separated by commas.'),
});
export type AdminVideoContentGeneratorOutput = z.infer<typeof AdminVideoContentGeneratorOutputSchema>;

export async function generateVideoContent(
  input: AdminVideoContentGeneratorInput
): Promise<AdminVideoContentGeneratorOutput> {
  return adminVideoContentGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminVideoContentGeneratorPrompt',
  input: {schema: AdminVideoContentGeneratorInputSchema},
  output: {schema: AdminVideoContentGeneratorOutputSchema},
  prompt: `You are an AI assistant for a yoga trainer, Disha. Your task is to help Disha create compelling content for her yoga video uploads.

Based on the provided information, generate a concise and engaging title, a detailed description, and a list of relevant tags for the yoga video.

Original Title: {{{originalTitle}}}

{{#if videoTranscript}}
Video Transcript: {{{videoTranscript}}}
{{/if}}

{{#if yogaStyle}}
Yoga Style: {{{yogaStyle}}}
{{/if}}

Instructions:
- The 'generatedTitle' should be concise and catchy, suitable for a yoga video.
- The 'description' should be engaging, informative, and encourage users to watch the video. It should highlight the benefits and focus of the session.
- The 'tags' should be a comma-separated list of keywords that accurately describe the video content and help with discoverability. Include yoga styles, benefits, and target audience keywords.

Example Output Format:
{
  "generatedTitle": "Morning Flow: Energize Your Day",
  "description": "Start your day with this refreshing Vinyasa flow designed to awaken your body and mind. This session focuses on gentle stretches, sun salutations, and invigorating postures to build strength and flexibility. Perfect for all levels!",
  "tags": ["Vinyasa", "Morning Yoga", "Energy Boost", "Flexibility", "Strength", "All Levels", "Yoga With Disha"]
}
`,
});

const adminVideoContentGeneratorFlow = ai.defineFlow(
  {
    name: 'adminVideoContentGeneratorFlow',
    inputSchema: AdminVideoContentGeneratorInputSchema,
    outputSchema: AdminVideoContentGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
