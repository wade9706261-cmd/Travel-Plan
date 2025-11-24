import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;

// Initialize robustly using process.env
const getClient = () => {
  if (client) return client;
  
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found. AI features will be disabled.");
    return null;
  }
  
  client = new GoogleGenAI({ apiKey });
  return client;
};

export const getTravelInsight = async (location: string, activity: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "請設定 API Key 以啟用 AI 導遊功能。";

  try {
    const prompt = `
      You are a helpful travel guide for Fukuoka, Japan.
      Provide a very brief (max 3 sentences), interesting fact or a specific "must-do" tip for the following location/activity:
      Location: ${location}
      Activity: ${activity}
      
      Focus on hidden gems, historical context, or specific food recommendations. 
      Output in Traditional Chinese (Taiwan).
      Keep the tone friendly and helpful.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "暫無資訊";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "目前無法連線到 AI 導遊。";
  }
};

export const analyzeBudget = async (expenses: any[]): Promise<string> => {
  const ai = getClient();
  if (!ai) return "";

  try {
     const prompt = `
      Analyze this list of travel expenses in Fukuoka. Give a 2-sentence summary of spending habits and 1 tip to save money if needed.
      Expenses: ${JSON.stringify(expenses)}
      Output in Traditional Chinese.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "";
  } catch (e) {
    return "";
  }
}