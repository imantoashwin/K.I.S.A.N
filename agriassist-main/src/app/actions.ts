
"use server";

import { chatbotAssistance, ChatbotAssistanceInput } from "@/ai/flows/chatbot-assistance";
import { detectAndSuggest, DetectAndSuggestInput } from "@/ai/flows/pest-disease-detection-and-solutions";
import { getNewsAndMarketTrends } from "@/ai/flows/news-and-market-trends";
import { z } from "zod";

const chatbotSchema = z.object({
  query: z.string().min(1, "Message cannot be empty."),
  language: z.string(),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
});

export async function handleChatbotAssistance(prevState: any, formData: FormData) {
  const validatedFields = chatbotSchema.safeParse({
    query: formData.get("query"),
    language: formData.get("language"),
    latitude: formData.get("latitude"),
    longitude: formData.get("longitude"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.query?.[0] ?? "Invalid input.",
    };
  }
  
  const input: ChatbotAssistanceInput = {
    query: validatedFields.data.query,
    language: validatedFields.data.language,
    latitude: validatedFields.data.latitude,
    longitude: validatedFields.data.longitude,
  };

  try {
    const result = await chatbotAssistance(input);
    return { 
      response: result.response, 
      query: validatedFields.data.query,
      error: null,
      responseId: crypto.randomUUID(),
    };
  } catch (error) {
    return {
      error: "An error occurred. Please try again.",
      query: validatedFields.data.query,
    };
  }
}

const detectionSchema = z.object({
  photoDataUri: z.string().min(1, "Image data is required."),
  language: z.string(),
});

export async function handlePestDetection(prevState: any, formData: FormData) {
  const validatedFields = detectionSchema.safeParse({
    photoDataUri: formData.get("photoDataUri"),
    language: formData.get("language"),
  });
  
  if (!validatedFields.success) {
    return {
      error: "Invalid image data provided.",
      diagnosis: null,
      suggestedSolutions: null,
    };
  }

  const input: DetectAndSuggestInput = {
    photoDataUri: validatedFields.data.photoDataUri,
    language: validatedFields.data.language,
  };

  try {
    const result = await detectAndSuggest(input);
    return {
      diagnosis: result.diagnosis,
      suggestedSolutions: result.suggestedSolutions,
      error: null,
    };
  } catch (error) {
    return {
      error: "Failed to analyze the image. Please try again.",
      diagnosis: null,
      suggestedSolutions: null,
    };
  }
}

export async function handleGetNews() {
  try {
    const result = await getNewsAndMarketTrends();
    return {
      articles: result.articles,
      error: null,
    };
  } catch (error) {
    return {
      articles: [],
      error: "Failed to fetch news and market trends.",
    };
  }
}
