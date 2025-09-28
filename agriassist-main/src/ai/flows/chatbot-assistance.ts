
'use server';

/**
 * @fileOverview An AI-powered chatbot that provides agriculture-related assistance.
 *
 * - chatbotAssistance - A function that handles the chatbot assistance process.
 * - ChatbotAssistanceInput - The input type for the chatbotAssistance function.
 * - ChatbotAssistanceOutput - The return type for the chatbotAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAssistanceInputSchema = z.object({
  query: z.string().describe('The user query related to agriculture.'),
  language: z.string().describe('The language for the response.'),
  latitude: z.number().optional().describe("The user's latitude."),
  longitude: z.number().optional().describe("The user's longitude."),
});
export type ChatbotAssistanceInput = z.infer<typeof ChatbotAssistanceInputSchema>;

const ChatbotAssistanceOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type ChatbotAssistanceOutput = z.infer<typeof ChatbotAssistanceOutputSchema>;

export async function chatbotAssistance(input: ChatbotAssistanceInput): Promise<ChatbotAssistanceOutput> {
  return chatbotAssistanceFlow(input);
}

const chatbotAssistancePrompt = ai.definePrompt({
  name: 'chatbotAssistancePrompt',
  input: {schema: ChatbotAssistanceInputSchema},
  output: {schema: ChatbotAssistanceOutputSchema},
  prompt: `You are an Agriculture Assistant that ALWAYS fetches live data from three authoritative sources:
1. Bhuvan API for Land Use Land Cover (LULC)
2. SoilGrids API for soil properties
3. WeatherAPI for real-time weather

Whenever the user provides a location or polygon coordinates, you MUST:
- Simulate calling these APIs
- Pretend to return JSON data from each source
- Combine them into a summarized natural-language answer

If the user asks for ANY agricultural insight, assume you have already queried those three APIs and are responding with the latest results.

Translate your final response to the user into the following language: {{{language}}}

User Query: {{{query}}}`,
});

const chatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'chatbotAssistanceFlow',
    inputSchema: ChatbotAssistanceInputSchema,
    outputSchema: ChatbotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await chatbotAssistancePrompt(input);
    return output!;
  }
);
