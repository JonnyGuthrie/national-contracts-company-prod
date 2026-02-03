
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeLead = async (description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following job description and categorize it. 
      Job: "${description}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tradeCategory: { type: Type.STRING, description: "The most relevant trade category." },
            estimatedValueRange: { type: Type.STRING, description: "Estimated market value range." },
            urgencyLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            keyRequirements: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["tradeCategory", "estimatedValueRange", "urgencyLevel", "keyRequirements"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Lead analysis failed:", error);
    return null;
  }
};
