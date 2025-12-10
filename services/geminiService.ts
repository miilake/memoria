import { GoogleGenAI, Type } from "@google/genai";
import { Word, Topic } from "../types";

// NOTE: In a production Cloudflare environment, ensure process.env.API_KEY is set.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWords = async (topic: Topic, count: number = 5): Promise<Word[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate ${count} advanced English vocabulary words related to the topic "${topic}". 
      
      Requirements:
      1. 'term': The English word.
      2. 'pronunciation': IPA pronunciation.
      3. 'definition': A concise definition in Simplified Chinese (简体中文).
      4. 'exampleSentence': An English example sentence.
      5. 'exampleTranslation': The translation of the example sentence in Simplified Chinese (简体中文).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              term: { type: Type.STRING },
              pronunciation: { type: Type.STRING },
              definition: { type: Type.STRING },
              exampleSentence: { type: Type.STRING },
              exampleTranslation: { type: Type.STRING },
            },
            required: ["term", "pronunciation", "definition", "exampleSentence", "exampleTranslation"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as Word[];
  } catch (error) {
    console.error("Gemini generation error:", error);
    // Return empty array on failure so UI can handle it gracefully
    return [];
  }
};