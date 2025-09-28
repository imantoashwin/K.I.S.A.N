
'use server';
/**
 * @fileOverview Pest and Disease Detection and Solutions AI agent.
 *
 * - detectAndSuggest - A function that handles the pest and disease detection and solution suggestion process.
 * - DetectAndSuggestInput - The input type for the detectAndSuggest function.
 * - DetectAndSuggestOutput - The return type for the detectAndSuggest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAndSuggestInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  language: z.string().describe('The language for the response.'),
});
export type DetectAndSuggestInput = z.infer<typeof DetectAndSuggestInputSchema>;

const DetectAndSuggestOutputSchema = z.object({
  diagnosis: z.string().describe('The diagnosis of the plant issue, if any.'),
  suggestedSolutions: z.string().describe('Suggested solutions to address the plant issue.'),
});
export type DetectAndSuggestOutput = z.infer<typeof DetectAndSuggestOutputSchema>;

export async function detectAndSuggest(input: DetectAndSuggestInput): Promise<DetectAndSuggestOutput> {
  return detectAndSuggestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectAndSuggestPrompt',
  input: {schema: DetectAndSuggestInputSchema},
  output: {schema: DetectAndSuggestOutputSchema},
  prompt: `You are an expert in plant pathology and pest management.

You will analyze the provided image of a plant and:
1.  Diagnose any potential pests or diseases affecting the plant.
2.  Suggest relevant solutions to address the identified issues.

Translate your final diagnosis and suggested solutions into the following language: {{{language}}}

Analyze the following image to detect pests/diseases and provide solutions:

Image: {{media url=photoDataUri}}`,
});

const detectAndSuggestFlow = ai.defineFlow(
  {
    name: 'detectAndSuggestFlow',
    inputSchema: DetectAndSuggestInputSchema,
    outputSchema: DetectAndSuggestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
