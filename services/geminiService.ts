import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: {
      type: Type.STRING,
      description: "The name of the recipe."
    },
    description: {
      type: Type.STRING,
      description: "A brief, enticing description of the dish."
    },
    prepTime: {
      type: Type.STRING,
      description: "Estimated preparation time (e.g., '15 minutes')."
    },
    cookTime: {
        type: Type.STRING,
        description: "Estimated cooking time (e.g., '25 minutes')."
    },
    servings: {
        type: Type.STRING,
        description: "Number of servings the recipe makes (e.g., '4 servings')."
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "A single ingredient with its quantity (e.g., '1 cup of flour')."
      },
      description: "A list of all ingredients required for the recipe."
    },
    instructions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "A single step in the cooking instructions."
      },
      description: "A step-by-step list of instructions to prepare the dish."
    }
  },
  required: ['recipeName', 'description', 'prepTime', 'cookTime', 'servings', 'ingredients', 'instructions']
};

export const generateRecipe = async (
  ingredients: string[],
  cuisine: string,
  diet: string,
  servings: string
): Promise<Recipe> => {
  const prompt = `
    You are a world-class chef. Create a delicious and creative recipe based on the following criteria.
    
    Ingredients on hand: ${ingredients.join(', ')}
    Cuisine preference: ${cuisine === 'Any' ? 'No specific cuisine' : cuisine}
    Dietary restrictions: ${diet === 'None' ? 'No specific diet' : diet}
    Number of servings: ${servings}
    
    Please provide a recipe that primarily uses the ingredients on hand, but feel free to include a few common pantry staples (like salt, pepper, oil, water) if necessary. The recipe should be easy to follow for a home cook and should be scaled for the specified number of servings.
    
    The output must be a single JSON object that strictly adheres to the provided schema. Do not include any markdown formatting like \`\`\`json.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: recipeSchema,
      },
    });

    const text = response.text;
    const parsedJson = JSON.parse(text);
    return parsedJson as Recipe;

  } catch (error) {
    console.error("Error generating recipe:", error);
    throw new Error("Failed to generate recipe. The model may be unable to create a recipe with the provided ingredients or constraints.");
  }
};