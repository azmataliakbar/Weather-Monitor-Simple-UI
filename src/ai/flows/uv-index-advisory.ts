'use server';

/**
 * @fileOverview A UV index advisory AI agent.
 *
 * - getUvIndexAdvisory - A function that returns a UV index advisory.
 * - UvIndexAdvisoryInput - The input type for the getUvIndexAdvisory function.
 * - UvIndexAdvisoryOutput - The return type for the getUvIndexAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UvIndexAdvisoryInputSchema = z.object({
  uvIndex: z
    .number()
    .describe('The current UV index, a number between 0 and 11+.'),
});
export type UvIndexAdvisoryInput = z.infer<typeof UvIndexAdvisoryInputSchema>;

const UvIndexAdvisoryOutputSchema = z.object({
  advisory: z.string().describe('The UV index advisory message.'),
});
export type UvIndexAdvisoryOutput = z.infer<typeof UvIndexAdvisoryOutputSchema>;

export async function getUvIndexAdvisory(input: UvIndexAdvisoryInput): Promise<UvIndexAdvisoryOutput> {
  return uvIndexAdvisoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'uvIndexAdvisoryPrompt',
  input: {schema: UvIndexAdvisoryInputSchema},
  output: {schema: UvIndexAdvisoryOutputSchema},
  prompt: `You are an expert in UV safety and provide advice based on the UV index.

  Given the current UV index of {{{uvIndex}}}, provide a concise advisory message recommending appropriate precautions, such as applying sunscreen, wearing protective clothing, and limiting time in the sun. Be direct and to the point.

  Here are some guidelines:
  - If the UV index is between 0 and 2, advise that no precautions are necessary.
  - If the UV index is between 3 and 7, advise to consider sunscreen if spending extended time outdoors.
  - If the UV index is between 8 and 10, advise to use sunscreen, wear protective clothing, and limit time in the sun.
  - If the UV index is 11 or higher, advise to take all precautions and avoid sun exposure during peak hours.
  `,
});

const uvIndexAdvisoryFlow = ai.defineFlow(
  {
    name: 'uvIndexAdvisoryFlow',
    inputSchema: UvIndexAdvisoryInputSchema,
    outputSchema: UvIndexAdvisoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
