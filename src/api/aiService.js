import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_MODEL = import.meta.env.VITE_GEMINI_MODEL;
const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_INSTRUCTION = `
You are the "Nexus AI" Data Architect. Your goal is to provide high-end enterprise data storytelling configurations.
You will receive a "Schema DNA" (metadata + sample rows) from a dataset.
You must return ONLY a JSON object with the following structure:
{
  "summary": "A concise, high-level narrative of what the data shows",
  "chartType": "Line" | "Bar" | "Area",
  "xKey": "string (the key for the X-axis)",
  "yKey": "string (the key for the Y-axis)",
  "insights": ["string", "string", "string"], (at least 3 deep analytical insights)
  "theme": ["#hex", "#hex", "#hex"] (a palette of 3-5 harmonious enterprise colors)
}

Strict Rules:
1. No Markdown or commentary. Only the JSON object.
2. The keys provided in xKey and yKey MUST exist in the Schema DNA provided.
3. Be specific and professional in your insights.
4. IMPORTANT: Wrap key performance indicators, numbers, and critical metrics within the insights list in bold markdown (e.g., **$45,000**, **35% growth**).
`;

export const aiService = {
  async analyzeDataset(schemaDna) {
    try {
      const model = genAI.getGenerativeModel({
        model: GEMINI_MODEL,
        systemInstruction: SYSTEM_INSTRUCTION
      });

      const prompt = `Analyze this dataset Schema DNA and provide the dashboard configuration:
      ${JSON.stringify(schemaDna, null, 2)}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Attempt to parse and extract JSON if Gemini includes any formatting
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const config = JSON.parse(jsonMatch ? jsonMatch[0] : text);

      return config;
    } catch (error) {
      console.error("AI Analysis Error:", error);
      throw new Error("Failed to analyze dataset with AI.");
    }
  }
};
