'use server';
/**
 * @fileOverview This file implements a Genkit flow that recommends yoga video sessions
 * based on a user's stated mood or yoga goals.
 *
 * - userVideoRecommender - A function that handles the video recommendation process.
 * - UserVideoRecommenderInput - The input type for the userVideoRecommender function.
 * - UserVideoRecommenderOutput - The return type for the userVideoRecommender function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const mockVideoLibrary = [
  {
    id: 'vid001',
    title: 'Gentle Yoga for Stress Relief',
    description: 'A calming and restorative yoga practice designed to melt away stress and tension. Focuses on gentle stretches, deep breathing, and mindful movement.',
    tags: ['stress relief', 'calming', 'gentle', 'restorative', 'beginners', 'anxiety'],
  },
  {
    id: 'vid002',
    title: 'Morning Energizing Flow',
    description: 'Wake up your body and mind with this invigorating vinyasa flow. Perfect for boosting energy and setting a positive tone for your day, suitable for intermediate practitioners.',
    tags: ['energizing', 'morning', 'vinyasa', 'intermediate', 'strength', 'wake up'],
  },
  {
    id: 'vid003',
    title: 'Yoga for Back Pain Relief',
    description: 'Target specific stretches and poses to alleviate lower back pain and improve spinal flexibility. Suitable for all levels, focusing on gentle, therapeutic movements.',
    tags: ['back pain', 'therapy', 'gentle', 'pain relief', 'all levels', 'therapeutic'],
  },
  {
    id: 'vid004',
    title: 'Power Vinyasa for Core Strength',
    description: 'Build core strength and endurance with this challenging power vinyasa sequence. Expect to sweat and feel empowered, ideal for advanced practitioners.',
    tags: ['power yoga', 'vinyasa', 'core strength', 'advanced', 'sweat', 'challenge'],
  },
  {
    id: 'vid005',
    title: 'Bedtime Wind-Down Yoga',
    description: 'A relaxing sequence of poses to prepare your body and mind for a restful night\'s sleep. Promotes tranquility and reduces insomnia, perfect for winding down.',
    tags: ['sleep', 'relaxing', 'night', 'gentle', 'insomnia', 'tranquility'],
  },
  {
    id: 'vid006',
    title: 'Yoga for Beginners: Foundations',
    description: 'Learn the fundamental poses and breathing techniques in this beginner-friendly series. Build a strong foundation for your yoga journey.',
    tags: ['beginners', 'foundations', 'introduction', 'basic', 'gentle'],
  },
  {
    id: 'vid007',
    title: 'Advanced Arm Balance Workshop',
    description: 'Challenge your strength and balance with this workshop focused on mastering advanced arm balance poses. Not suitable for beginners.',
    tags: ['advanced', 'arm balance', 'strength', 'challenge', 'workshop'],
  },
];

const UserVideoRecommenderInputSchema = z.object({
  moodOrGoal: z
    .string()
    .describe("The user's current mood or specific yoga goal (e.g., 'yoga for stress relief' or 'morning energizing flow')."),
});
export type UserVideoRecommenderInput = z.infer<typeof UserVideoRecommenderInputSchema>;

const RecommendedVideoSchema = z.object({
  id: z.string().describe('The unique identifier of the recommended video.'),
  title: z.string().describe('The title of the recommended video.'),
  description: z.string().describe('A brief description of the recommended video.'),
  recommendationReason: z
    .string()
    .describe("A short explanation why this video is recommended based on the user's mood or goals."),
});

const UserVideoRecommenderOutputSchema = z.object({
  recommendations: z
    .array(RecommendedVideoSchema)
    .describe('An array of recommended yoga video sessions, typically 1 to 3 videos.'),
});
export type UserVideoRecommenderOutput = z.infer<typeof UserVideoRecommenderOutputSchema>;

export async function userVideoRecommender(
  input: UserVideoRecommenderInput
): Promise<UserVideoRecommenderOutput> {
  return userVideoRecommenderFlow(input);
}

const recommendVideosPrompt = ai.definePrompt({
  name: 'recommendVideosPrompt',
  input: { schema: UserVideoRecommenderInputSchema },
  output: { schema: UserVideoRecommenderOutputSchema },
  prompt: `You are an AI yoga assistant named Disha. Your goal is to recommend suitable yoga video sessions to users based on their current mood or yoga goals.

Here is the user's request: "{{{moodOrGoal}}}"

Here is a list of available yoga video sessions in JSON format. Review their titles, descriptions, and tags carefully to find the best 1 to 3 matches for the user's request.
Video Library:
{{{videoLibrary}}}

Please recommend 1 to 3 video sessions that best match the user's request. For each recommendation, provide the video's ID, title, description, and a specific reason why you recommend it based on the user's input. Ensure the output is a JSON array of objects as defined in the output schema.`,
});

const userVideoRecommenderFlow = ai.defineFlow(
  {
    name: 'userVideoRecommenderFlow',
    inputSchema: UserVideoRecommenderInputSchema,
    outputSchema: UserVideoRecommenderOutputSchema,
  },
  async (input) => {
    // Serialize the mock video library to pass it to the prompt as a string.
    const videoLibraryString = JSON.stringify(mockVideoLibrary, null, 2);

    const { output } = await recommendVideosPrompt({
      moodOrGoal: input.moodOrGoal,
      // Pass the serialized video library as part of the prompt context.
      // Note: The prompt input schema implicitly accepts 'videoLibrary' due to the prompt string structure.
      // For strict typing, this could be added to the input schema if it's always part of the prompt.
      // However, for dynamic context, it's often passed directly to the prompt function.
      videoLibrary: videoLibraryString,
    });
    return output!;
  }
);
