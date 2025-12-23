
import { GoogleGenAI, Type } from "@google/genai";
import { GlowUpAnalysis, TransformationPlan } from "../types";

export const analyzePhoto = async (base64Image: string): Promise<GlowUpAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // Using gemini-3-flash-preview for maximum speed
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image
          }
        },
        {
          text: `You are an elite aesthetic consultant. Perform a lightning-fast analysis of this photo for a high-end beauty glow-up. 
          Provide expert insights across:
          1. Facial Harmony (symmetry, bone structure definition).
          2. Skin Condition (texture, luminosity).
          3. Hair Health & Style.
          4. Grooming & Presentation.
          
          Guidelines:
          - Be motivational and supportive.
          - NO surgical recommendations or skin bleaching.
          - Return the analysis as a structured JSON.`
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          facialFeatures: { type: Type.STRING },
          skinCondition: { type: Type.STRING },
          hairAnalysis: { type: Type.STRING },
          bodyPosture: { type: Type.STRING },
          enhancementPrompt: { 
            type: Type.STRING, 
            description: "A short, efficient prompt for AI image editing: flawless skin, polished hair, defined features, professional lighting."
          },
          opportunities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                suggestion: { type: Type.STRING },
                benefit: { type: Type.STRING }
              },
              required: ["category", "suggestion", "benefit"]
            }
          }
        },
        required: ["facialFeatures", "skinCondition", "hairAnalysis", "bodyPosture", "opportunities", "enhancementPrompt"]
      }
    }
  });

  if (!response.text) throw new Error("No response text from AI");
  return JSON.parse(response.text) as GlowUpAnalysis;
};

export const enhanceImage = async (base64Image: string, prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image
          }
        },
        {
          text: `Apply a high-end studio beauty edit. 
          Instructions: ${prompt}. 
          Visible improvements: perfectly clear glowing skin, voluminous polished hair, bright eyes, and subtle facial definition.
          CRITICAL: Keep identity 100% recognizable. Do not change bone structure or ethnicity.`
        }
      ]
    }
  });

  const candidate = response.candidates?.[0];
  if (!candidate?.content?.parts) throw new Error("No image generated");

  for (const part of candidate.content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("Failed to find image part in response");
};

export const generatePlan = async (analysis: GlowUpAnalysis, isPremium: boolean): Promise<TransformationPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const duration = isPremium ? 90 : 7;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are a world-class beauty and fitness coach. 
    Create a ${duration}-day transformation plan based on: ${JSON.stringify(analysis)}.
    
    ${isPremium ? 
      `PREMIUM 90-DAY REQUIREMENTS:
      1. FORMATTING: Every skin and hair recommendation MUST follow this format: "Core Action (Product: Brand Name)".
      2. BRANDS: Include effective brands like La Roche-Posay, CeraVe, The Ordinary, Skinceuticals, Olaplex, or Kérastase.
      3. FITNESS: Focus on weight loss, toning, "small waist", and "big butts" (glute growth). Recommend using small weights/dumbbells.
      4. LINKS: Provide actual clickable YouTube search URLs for "Face Yoga for defined jawline", "Intense Glute Workout", and "Fat burning HIIT".
      5. PHASES: Divide into Phase 1 (Foundation), Phase 2 (Growth), Phase 3 (Radiance).` : 
      `BASIC 7-DAY REQUIREMENTS:
      1. NO BRANDS: Use general advice only (e.g., "Use a gentle cleanser"). DO NOT mention specific product brands.
      2. No specific exercise links.`}
      
    Return JSON with routines, checklists, and milestones.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          durationDays: { type: Type.NUMBER },
          routines: {
            type: Type.OBJECT,
            properties: {
              skin: { type: Type.ARRAY, items: { type: Type.STRING } },
              hair: { type: Type.ARRAY, items: { type: Type.STRING } },
              facial: { type: Type.ARRAY, items: { type: Type.STRING } },
              lifestyle: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          checklists: { type: Type.ARRAY, items: { type: Type.STRING } },
          milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["durationDays", "routines", "checklists", "milestones"]
      }
    }
  });

  if (!response.text) throw new Error("No response text from AI");
  return JSON.parse(response.text) as TransformationPlan;
};
