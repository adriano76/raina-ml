import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { TayConfig } from "../types";

// Helper to get client (recreated on key change ideally, but simple here)
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const createTayChatSession = (config: TayConfig) => {
  const ai = getClient();
  if (!ai) throw new Error("API Key missing");

  // Using the user's configured system prompt
  const chat: Chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: config.system_prompt,
      temperature: config.generation_settings.temperature,
      topP: config.generation_settings.top_p,
      maxOutputTokens: config.generation_settings.max_output_tokens,
    },
  });

  return chat;
};

export const sendMessageToTay = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Error: No response text generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System Error: The model could not respond due to a safety filter or API issue.";
  }
};
