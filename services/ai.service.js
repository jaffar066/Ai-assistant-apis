const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

class AiService {
  async chat(message) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        config: {
          systemInstruction:
            "You are a helpful, friendly, and knowledgeable AI assistant.",
          temperature: 0.7,
          maxOutputTokens: 1000,
        },
        contents: message,
      });

      return {
        success: true,
        reply: response.text,
      };
    } catch (error) {
      console.error("Gemini Error:", error);

      return {
        success: false,
        message: error.message || "Something went wrong.",
      };
    }
  }
}

module.exports = new AiService();