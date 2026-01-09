
import { GoogleGenAI, Modality, Type } from "@google/genai";

const apiCache: Record<string, any> = {};
const getCacheKey = (fnName: string, args: any[]) => `${fnName}_${JSON.stringify(args)}`;
const PHONE_BAN_INSTRUCTION = " STRICT REQUIREMENT: DO NOT provide any phone numbers, contact numbers, or sequences that look like phone numbers under any circumstances. If requested, provide only physical locations, official government website keywords, or general guidance.";
const DEFAULT_MODEL = 'gemini-3-flash-preview';

/**
 * සජීවී සංචාරක පුවත් (Live Travel Alerts) - Uses Google Search Grounding
 * This ensures the content is always up-to-date even after the app is released.
 */
export const getLiveTravelAlerts = async (language: 'en' | 'si' = 'en') => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Perform a high-precision real-time Google Search for the 3 most significant travel news items from the LAST 48 HOURS. 
    Focus on:
    1. Major weather updates or safety alerts for Sri Lanka.
    2. New luxury hotel openings or global travel policy changes.
    3. Major cultural festivals happening right now in Sri Lanka.
    
    Structure the response as a professional intelligence report with 3 bullet points. 
    Each bullet point MUST have a bold headline.
    Language: ${language === 'si' ? 'Sinhala (සිංහල)' : 'English'}.
    
    STRICT: If no specific news is found in the last 48 hours, provide a "Strategic Forecast" for travel in Sri Lanka for the current month.`;
    
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: { 
        tools: [{ googleSearch: {} }] 
      }
    });
    
    return { 
      text: response.text, 
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] 
    };
  } catch (e) { 
    return { 
      text: language === 'si' ? "දැනට සජීවී පුවත් ලබා ගැනීමේ අපහසුවක් පවතී. කරුණාකර සුළු මොහොතකින් නැවත උත්සාහ කරන්න." : "Unable to sync with live intelligence grid at this moment.", 
      sources: [] 
    }; 
  }
};

/**
 * සංචාරක රක්ෂණ උපදෙස් (Travel Insurance Intelligence) - High CPC
 */
export const getInsuranceIntel = async (location: string, language: 'en' | 'si' = 'en') => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Act as a travel insurance expert. Analyze the risks and recommend insurance coverage types for a trip to ${location}. Include health, flight cancellation, and theft protection. Language: ${language === 'si' ? 'Sinhala' : 'English'}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] }
    });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Insurance grid currently offline.", sources: [] }; }
};

/**
 * ලිපියක් සම්පූර්ණයෙන්ම තෝරාගත් භාෂාවකට පරිවර්තනය කිරීම.
 */
export const translateArticleContent = async (text: string, targetLang: 'en' | 'si' = 'si') => {
  if (!text) return "";
  const cacheKey = getCacheKey('translateArticleContent', [text.substring(0, 150), targetLang]);
  if (apiCache[cacheKey]) return apiCache[cacheKey];

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const languageName = targetLang === 'si' ? 'Sinhala (සිංහල)' : 'English';
    const prompt = `Translate this article into professional ${languageName}. Maintain formatting. No contact info. ARTICLE: ${text.substring(0, 5000)}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt });
    const result = response.text || "";
    apiCache[cacheKey] = result;
    return result;
  } catch (e) { return ""; }
};

/**
 * හෝටල් තොරතුරු (Hotel Intel)
 */
export const getHotelIntel = async (dest: string, filters: any, category: string, language: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Top 3 hotel recommendations for ${dest}. Category: ${category}. Language: ${language}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error fetching stays.", sources: [] }; }
};

/**
 * සම්පූර්ණ ලිපියක් නිර්මාණය කිරීම
 */
export const generateFullArticle = async (title: string, location: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Write a long SEO article for: ${title} in ${location}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "", sources: [] }; }
};

export const askConcierge = async (query: string, language: 'en' | 'si' = 'en') => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `User: ${query}. Respond as WanderLuxe AI in ${language === 'si' ? 'Sinhala' : 'English'}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error.", sources: [] }; }
};

export const visualizeDestination = async (prompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "16:9" } }
    });
    const parts = response.candidates?.[0]?.content?.parts || [];
    for (const part of parts) { if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`; }
    return null;
  } catch (e) { return null; }
};

export const generateItinerary = async (dest: string, days: number, interest: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `${days} day plan for ${dest} focusing on ${interest}. Language: ${lang}.`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", sources: [] }; }
};

export const getRealTimeWeather = async (loc: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Weather for ${loc}. Language: ${lang}.`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", sources: [] }; }
};

export const getHealthAdvice = async (loc: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Health tips for ${loc}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return response.text;
  } catch (e) { return "Error"; }
};

export const getCurrencyIntel = async (loc: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Currency analysis for ${loc}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", sources: [] }; }
};

export const translatePhrase = async (text: string, targetLang: 'en' | 'si' = 'si') => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const languageName = targetLang === 'si' ? 'Sinhala' : 'English';
    const prompt = `Translate this travel phrase into ${languageName}: "${text}".`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt });
    return response.text;
  } catch (e) { return "Error"; }
};

export const getStrategicComparison = async (d1: string, d2: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Compare ${d1} and ${d2} for travelers. Language: ${lang}.`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt });
    return response.text;
  } catch (e) { return "Error"; }
};

export const getPackingList = async (dest: string, days: number, vibe: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Packing list for ${days} days in ${dest} (${vibe} style). Language: ${lang}.`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt });
    return response.text;
  } catch (e) { return "Error"; }
};

export const getLocalTips = async (loc: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Local cultural tips for ${loc}. Language: ${lang}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return response.text;
  } catch (e) { return "Error"; }
};

export const getTravelVibe = async (loc: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Travel vibe of ${loc}. Language: ${lang}.`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt });
    return response.text;
  } catch (e) { return "Error"; }
};

export const getTransportIntel = async (loc: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Transport guide for ${loc}. Language: ${lang}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", sources: [] }; }
};

export const getEntryProtocols = async (loc: string, cat: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Entry rules for ${loc} (${cat}). Language: ${lang}.`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", sources: [] }; }
};

export const getNearbyGems = async (loc: string, type: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Top ${type} in ${loc}, Sri Lanka.`;
    const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt, config: { tools: [{ googleMaps: {} }] } });
    return { text: response.text, places: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", places: [] }; }
};

export const getEmergencyIntel = async (loc: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Safety info for ${loc}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", sources: [] }; }
};

export const enhanceExperienceToArticle = async (loc: string, exp: string, lang: 'en' | 'si' = 'si') => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Turn these notes into a travel article for ${loc}: "${exp}". Language: ${lang}. ${PHONE_BAN_INSTRUCTION}`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING }
          },
          required: ["title", "content"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (e) { return { title: "Draft", content: "Error." }; }
};

export const getCulturalEvents = async (month: string, lang: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Festivals in Sri Lanka in ${month}. Language: ${lang}.`;
    const response = await ai.models.generateContent({ model: DEFAULT_MODEL, contents: prompt, config: { tools: [{ googleSearch: {} }] } });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) { return { text: "Error", sources: [] }; }
};

export const generateTravelVideo = async (prompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: `Cinematic travel: ${prompt}`,
      config: { numberOfVideos: 1, resolution: '720p', aspectRatio: '16:9' }
    });
    while (!operation.done) {
      await new Promise(r => setTimeout(r, 10000));
      operation = await ai.operations.getVideosOperation({operation: operation});
    }
    const dl = operation.response?.generatedVideos?.[0]?.video?.uri;
    return `${dl}&key=${process.env.API_KEY}`;
  } catch (e) { return null; }
};
