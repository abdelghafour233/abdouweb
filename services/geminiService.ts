
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async summarizeContent(title: string, content: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `قم بتلخيص المقال التالي بأسلوب احترافي وجذاب في 3 نقاط مركزة باللغة العربية:
        العنوان: ${title}
        المحتوى: ${content}`,
        config: {
          temperature: 0.7,
        },
      });
      return response.text || "عذراً، لم أتمكن من تلخيص المحتوى حالياً.";
    } catch (error) {
      console.error("Gemini Summarization Error:", error);
      return "حدث خطأ أثناء محاولة تلخيص المقال. يرجى التأكد من مفتاح API.";
    }
  }

  async getAiSuggestions(prompt: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: "أنت مساعد ذكي لكاتب مدونة محترف. تقدم نصائح، أفكار عناوين، أو مسودات مقالات باللغة العربية.",
        }
      });
      return response.text || "لم أتمكن من توليد اقتراحات.";
    } catch (error) {
      console.error("Gemini Suggestion Error:", error);
      return "خطأ في الاتصال بالذكاء الاصطناعي.";
    }
  }
}

export const geminiService = new GeminiService();
