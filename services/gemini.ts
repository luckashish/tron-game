import { GoogleGenAI } from "@google/genai";
import { GameConfig } from "../types";

// Ensure API key is present
const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateGamePlan = async (config: GameConfig): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Create a comprehensive Game Design Document (GDD) for a Flutter game using the Flame Engine.
      
      Game Title: ${config.title}
      Target Audience: ${config.audience}
      Topic/Theme: ${config.topic}
      Visual Style: ${config.visualStyle}
      Genre: ${config.genre}
      
      Please structure the response with these exact headers in Markdown:
      # Game Overview
      # Storyline & Characters
      # Core Mechanics (Flame Engine)
      # Educational Pillars
      # Level Progression
      
      Keep the tone professional yet creative. Focus on how the visual style maps to the topic (e.g., how ${config.visualStyle} represents ${config.topic}).
      Ensure mechanics are suitable for ${config.audience}.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Failed to generate plan.";
  } catch (error) {
    console.error("Error generating plan:", error);
    return "Error connecting to AI Matrix. Please check API Key.";
  }
};

export const generateAssetConcept = async (description: string, style: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash-image';
    const prompt = `
      Design a game asset sprite.
      Subject: ${description}.
      Style: ${style}.
      Requirements: Vector art style, clean outlines, solid colors, dark background (if applicable for contrast), suitable for a 2D sprite sheet.
      No text in image.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [{ text: prompt }]
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    return ""; 
  } catch (error) {
    console.error("Error generating asset:", error);
    return "";
  }
};

export const generateFlutterCode = async (component: string, config: GameConfig): Promise<string> => {
  try {
    const model = 'gemini-3-pro-preview'; // Using Pro for better coding logic
    const prompt = `
      Write a Flutter code snippet using the Flame Game Engine (v1.x).
      
      Game Context:
      - Title: ${config.title}
      - Topic: ${config.topic}
      - Style: ${config.visualStyle}
      - Mechanics: 2D ${config.genre}
      
      Task: Create the class for: ${component}.
      
      Requirements:
      - Use standard Flame components (PositionComponent, SpriteComponent, or specific mixins like HasGameRef).
      - Include comments explaining the logic for a junior developer.
      - If it involves collision, use Flame's collision detection.
      - Make the code specific to the theme (e.g., variable names, logic).
      - Keep it self-contained.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'text/plain'
      }
    });

    return response.text || "// Failed to generate code";
  } catch (error) {
    console.error("Error generating code:", error);
    return "// Error generating code. Please try again.";
  }
};