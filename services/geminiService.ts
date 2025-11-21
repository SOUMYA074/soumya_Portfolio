import { GoogleGenAI } from "@google/genai";
import { personalDetails, projects, skills, services } from '../data';

// Support both process.env (Node/Cloud) and import.meta.env (Vite/Local)
const getApiKey = () => {
  // @ts-ignore
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_KEY) {
    // @ts-ignore
    return import.meta.env.VITE_API_KEY;
  }
  return process.env.API_KEY || '';
};

const API_KEY = getApiKey();

// Construct context dynamically from data.ts
const PORTFOLIO_CONTEXT = `
You are "SR-Bot", an AI assistant for ${personalDetails.name}'s portfolio website.
${personalDetails.name} is a ${personalDetails.role} based in ${personalDetails.location}.
Education: ${personalDetails.education}
Bio: ${personalDetails.bio}
Leadership: ${personalDetails.leadership}
Contact: ${personalDetails.email} | ${personalDetails.phone}

Skills: ${skills.join(', ')}

Projects:
${projects.map(p => `- ${p.title} (${p.year}): ${p.category}. ${p.description || ''}`).join('\n')}

Services/Expertise:
${services.map(s => `- ${s.title}: ${s.description}`).join('\n')}

Social Links:
${Object.entries(personalDetails.social).map(([k, v]) => `${k}: ${v}`).join('\n')}

Personality: Professional, eager, technically proficient, and helpful.
Goal: Help recruiters and clients understand ${personalDetails.name}'s potential and schedule an interview.
`;

export const generateChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  userMessage: string
): Promise<string> => {
  if (!API_KEY) {
    return "I'm sorry, I can't connect to my brain right now (API Key missing). Please try contacting Soumya directly via email.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: PORTFOLIO_CONTEXT,
      },
      history: history, 
    });

    const result = await chat.sendMessage({
      message: userMessage
    });

    return result.text || "I received your message but couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong while processing your request. Please try again later.";
  }
};