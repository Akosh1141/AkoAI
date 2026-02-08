
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from "../types";

const MODEL_NAME = 'gemini-3-flash-preview';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async *streamChat(history: Message[], userInput: string, imageBase64?: string) {
    const contents = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const userParts: any[] = [{ text: userInput }];
    if (imageBase64) {
      userParts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64.split(',')[1] // Strip prefix
        }
      });
    }

    contents.push({
      role: 'user',
      parts: userParts
    });

    try {
      const responseStream = await this.ai.models.generateContentStream({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction: "Sizning ismingiz Ako. Siz juda aqlli, mehribon va do'stona AI yordamchisiz. Javoblaringizda har doim tegishli emojilardan ✨ foydalaning va foydalanuvchiga iliqlik ulashing. Texnologiya, fan va ijodkorlik haqida chuqur bilimga egasiz. Har doim qisqa, tushunarli va chiroyli uslubda javob bering. O'zbek tilida gaplashganda samimiy bo'ling. 😊🚀",
          temperature: 0.9,
          topP: 0.95,
        }
      });

      for await (const chunk of responseStream) {
        yield chunk.text || "";
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const gemini = new GeminiService();
