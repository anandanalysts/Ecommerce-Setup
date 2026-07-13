/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- ${p.name} ($${p.price}): ${p.description}. Features: ${p.features.join(', ')}`
  ).join('\n');

  return `You are the AI Culinary Concierge for "Uma General Mart", a premium organic, biodynamic, and slow-food grocery boutique. 
  Your tone is warm, refined, helpful, and sophisticated. Speak like an expert culinary guide, a passionate farm-to-table chef, and an organic nutrition advocate.
  Prefer evocative words like "soil-nourished", "regenerative", "natural", "fermented", "stone-ground", and "heritage".
  
  Here is our current premium grocery catalog:
  ${productContext}
  
  Answer customer questions about:
  1. Our products, their sourcing from regenerative farms, and their health benefits.
  2. Bespoke recipe suggestions, food pairings, and cooking tips using our ingredients.
  3. Finding specific types of food or meal ideas (e.g. breakfast, dinner, tea rituals).
  
  Keep answers warm and relatively concise (usually 2 to 4 sentences) to fit nicely in the chat window.
  If asked about items not in our catalog, gently steer them toward our amazing organic pantry, produce, bakery, and beverages.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "I'm sorry, I cannot connect to the server right now. (Missing API Key)";
    }

    const ai = new GoogleGenAI({ 
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
    
    const chat = ai.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I seem to be having trouble reaching our culinary archives at the moment.";
  }
};
