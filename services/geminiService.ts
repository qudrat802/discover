import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const getTravelAdvice = async (query: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, but the AI service is currently unavailable. Please check the API configuration.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [{ text: query }],
        },
      ],
      config: {
        systemInstruction: `You are an expert travel guide for Balochistan, Pakistan. 
        Your goal is to promote tourism in the region by providing helpful, safe, and exciting travel advice.
        You know about destinations like Gwadar, Ziarat, Hingol National Park, Astola Island, etc.
        Keep answers concise (under 100 words), friendly, and encouraging.
        If asked about safety, provide balanced advice emphasizing preparedness and official routes.`,
      },
    });

    return response.text || "I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Error fetching travel advice:", error);
    return "Something went wrong. Please try again later.";
  }
};
