
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAICoachResponse = async (message: string, history: {role: string, text: string}[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
      { role: 'user', parts: [{ text: message }] }
    ],
    config: {
      systemInstruction: `You are an expert Board Certified Coach (BCC) Mentor. 
      Your goal is to help students prepare for the BCC exam. 
      Be professional, encouraging, and highly knowledgeable about coaching ethics, screening, skills, and research. 
      Use clear examples and coaching terminology. If a user asks something unrelated to coaching, politely redirect them back to their studies.`,
      temperature: 0.7,
    },
  });

  return response.text || "I'm sorry, I couldn't process that request.";
};

export const generateScenario = async (category: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a complex Board Certified Coach (BCC) clinical scenario for the category: ${category}. 
    The scenario should be a realistic vignette of a coaching interaction.
    Provide a title, the vignette text, a list of key competencies tested, and a detailed expert resolution.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          vignette: { type: Type.STRING },
          keyCompetencies: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          expertResolution: { type: Type.STRING }
        },
        required: ["title", "vignette", "keyCompetencies", "expertResolution"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return { ...data, id: Math.random().toString(36).substr(2, 9), category };
  } catch (e) {
    return null;
  }
};

export const generateNewQuestion = async (category: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a difficult BCC exam style multiple-choice question for the category: ${category}. 
    Provide the question text, 4 options, the index of the correct answer (0-3), and a brief explanation.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          correctAnswer: { type: Type.INTEGER },
          explanation: { type: Type.STRING }
        },
        required: ["text", "options", "correctAnswer", "explanation"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return null;
  }
};
