import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

if (process.env.API_KEY) {
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const getSmartRecommendations = async (query: string): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key not found. Returning mock response.");
    return "I recommend checking out our Bento Boxes!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is searching for food with query: "${query}". 
      Act as a witty food assistant. Suggest 1 specific type of cuisine or dish that fits this mood or request. 
      Keep it under 15 words. Do not use markdown.`,
    });
    
    return response.text || "Try our Chef's Specials.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something delicious is waiting for you.";
  }
};
