
'use server';
/**
 * @fileOverview Fetches the latest agriculture news and market trends.
 *
 * - getNewsAndMarketTrends - A function that fetches news.
 * - NewsArticle - The type for a single news article.
 * - NewsAndMarketTrendsOutput - The return type for the getNewsAndMarketTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NewsArticleSchema = z.object({
    title: z.string().describe('The headline of the news article.'),
    summary: z.string().describe('A brief summary of the news article.'),
    category: z.string().describe('A relevant category for the news (e.g., Market Trends, Technology, Soil Health, Policy).'),
    sourceUrl: z.string().url().describe('The direct URL to the original news article.'),
    imageUrl: z.string().url().describe('A relevant image URL for the article.'),
    imageHint: z.string().describe('A one or two word hint for the image to help with AI image generation if needed.'),
});
export type NewsArticle = z.infer<typeof NewsArticleSchema>;

const NewsAndMarketTrendsOutputSchema = z.object({
  articles: z.array(NewsArticleSchema).describe('A list of recent agriculture news articles and market trends.'),
});
export type NewsAndMarketTrendsOutput = z.infer<typeof NewsAndMarketTrendsOutputSchema>;


export async function getNewsAndMarketTrends(): Promise<NewsAndMarketTrendsOutput> {
  return newsAndMarketTrendsFlow();
}

const prompt = ai.definePrompt({
  name: 'newsAndMarketTrendsPrompt',
  output: {schema: NewsAndMarketTrendsOutputSchema},
  prompt: `You are an expert agriculture news analyst. 

Your task is to find and provide a list of 4 recent, relevant, and diverse news articles or market trends related to agriculture. 

For each article, you must provide:
1.  A clear and concise title.
2.  A brief summary of the key information.
3.  A relevant category (e.g., Market Trends, Technology, Soil Health, Policy).
4.  A direct, functional URL to the original source of the article.
5.  A relevant, publicly accessible image URL that represents the article's topic. Use a placeholder from https://picsum.photos/600/400?random=N where N is a random number if a real image is not available.
6.  A one or two word hint for the image.

Ensure the information is current and from reputable sources.`,
});

const newsAndMarketTrendsFlow = ai.defineFlow(
  {
    name: 'newsAndMarketTrendsFlow',
    outputSchema: NewsAndMarketTrendsOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
