import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let aiClient: GoogleGenAI | null = null;

const getAiClient = (): GoogleGenAI => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: API_KEY });
  }
  return aiClient;
};

export interface RecommendationResult {
  drinkName: string;
  description: string;
  pairing: string;
}

export const getCoffeeRecommendation = async (
  mood: string,
  preference: string
): Promise<RecommendationResult> => {
  try {
    const ai = getAiClient();
    const modelId = 'gemini-2.5-flash';

    const prompt = `
      You are "Aurum", a world-class coffee sommelier at a hyper-luxury café called Lumière.
      The user feels: "${mood}" and prefers: "${preference}".
      Recommend ONE exquisite drink from a high-end menu (e.g., Saffron Latte, Truffle Espresso, Gold Leaf Cold Brew).
      Provide a poetic description and a food pairing.
      
      Return ONLY valid JSON in this format:
      {
        "drinkName": "String",
        "description": "String (max 25 words, elegant tone)",
        "pairing": "String (max 10 words)"
      }
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as RecommendationResult;

  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return {
      drinkName: "The Signature Noir",
      description: "A timeless classic, unaffected by the digital ether. Rich, bold, and grounding.",
      pairing: "Dark Chocolate Truffle"
    };
  }
};