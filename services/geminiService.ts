import { GoogleGenAI, Type } from "@google/genai";
import { Recipe, RecipeDetail, PlatingIdea, BudgetLevel, DietType, Difficulty } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to generate a consistent ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export const fetchRecipes = async (query: string, region: string = 'Global'): Promise<Recipe[]> => {
  if (!apiKey) {
    console.error("API Key missing");
    return [];
  }

  const model = "gemini-2.5-flash";
  // Updated prompt to prioritize exact matches
  const prompt = `
    User is searching for: "${query}" in region: "${region}".
    1. IF the query is a specific dish name (e.g., "Butter Chicken", "Apple Pie"), the FIRST result MUST be that exact dish.
    2. Then, generate 7 other relevant or related recipes.
    3. IF the query is a country or region, show famous recipes from there.
    4. IF the query is ingredients, show recipes using them.
    
    For each recipe, strictly provide:
    - name: string
    - description: string (very short, max 15 words, appetizing)
    - timeMinutes: number (realistic prep+cook time)
    - budget: "Low", "Medium", or "High"
    - diet: "Vegetarian", "Non-Vegetarian", or "Contains Egg"
    - difficulty: "Easy", "Medium", or "Hard"
    - region: string
    - ingredients: string[] (brief list)
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              timeMinutes: { type: Type.NUMBER },
              budget: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
              diet: { type: Type.STRING, enum: ["Vegetarian", "Non-Vegetarian", "Contains Egg"] },
              difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
              region: { type: Type.STRING },
              ingredients: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["name", "description", "timeMinutes", "budget", "diet", "difficulty"]
          }
        }
      }
    });

    const rawData = JSON.parse(response.text || '[]');
    
    return rawData.map((item: any) => ({
      id: generateId(),
      name: item.name,
      description: item.description,
      timeMinutes: item.timeMinutes,
      budget: item.budget === "Low" ? BudgetLevel.LOW : item.budget === "Medium" ? BudgetLevel.MEDIUM : BudgetLevel.HIGH,
      diet: item.diet === "Vegetarian" ? DietType.VEG : item.diet === "Non-Vegetarian" ? DietType.NON_VEG : DietType.EGG,
      difficulty: item.difficulty === "Easy" ? Difficulty.EASY : item.difficulty === "Medium" ? Difficulty.MEDIUM : Difficulty.HARD,
      region: item.region || region,
      ingredients: item.ingredients || []
    }));

  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};

export const fetchRecipeDetails = async (recipeName: string): Promise<RecipeDetail | null> => {
  if (!apiKey) return null;
  const model = "gemini-2.5-flash";
  const prompt = `
    Provide full detailed cooking instructions for "${recipeName}".
    Include exact ingredients with quantities, step-by-step instructions, utensils needed, and pro tips.
    Also provide basic metadata (time, budget, diet, difficulty).
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            timeMinutes: { type: Type.NUMBER },
            budget: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            diet: { type: Type.STRING, enum: ["Vegetarian", "Non-Vegetarian", "Contains Egg"] },
            difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
            fullIngredients: { type: Type.ARRAY, items: { type: Type.STRING } },
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
            utensils: { type: Type.ARRAY, items: { type: Type.STRING } },
            tips: { type: Type.ARRAY, items: { type: Type.STRING } },
          }
        }
      }
    });

    const item = JSON.parse(response.text || '{}');
    if (!item.name) return null;

    return {
      id: generateId(),
      name: item.name,
      description: item.description,
      timeMinutes: item.timeMinutes,
      budget: item.budget === "Low" ? BudgetLevel.LOW : item.budget === "Medium" ? BudgetLevel.MEDIUM : BudgetLevel.HIGH,
      diet: item.diet === "Vegetarian" ? DietType.VEG : item.diet === "Non-Vegetarian" ? DietType.NON_VEG : DietType.EGG,
      difficulty: item.difficulty === "Easy" ? Difficulty.EASY : item.difficulty === "Medium" ? Difficulty.MEDIUM : Difficulty.HARD,
      region: "Global",
      ingredients: [], // Placeholder, using fullIngredients
      fullIngredients: item.fullIngredients,
      steps: item.steps,
      utensils: item.utensils,
      tips: item.tips
    };

  } catch (error) {
    console.error("Error fetching details:", error);
    return null;
  }
}

export const fetchMoodRecipes = async (moodAnswers: string[]): Promise<Recipe[]> => {
  if (!apiKey) return [];

  const model = "gemini-2.5-flash";
  const prompt = `
    The user answered the following questions about their food cravings:
    1. Texture/Vibe: ${moodAnswers[0]}
    2. Flavor Profile: ${moodAnswers[1]}
    3. Hunger Level: ${moodAnswers[2]}

    Suggest 4 specific recipes that perfectly match this mood.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              timeMinutes: { type: Type.NUMBER },
              budget: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
              diet: { type: Type.STRING, enum: ["Vegetarian", "Non-Vegetarian", "Contains Egg"] },
              difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
              ingredients: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["name", "description", "timeMinutes", "budget", "diet"]
          }
        }
      }
    });

    const rawData = JSON.parse(response.text || '[]');
    
    return rawData.map((item: any) => ({
      id: generateId(),
      name: item.name,
      description: item.description,
      timeMinutes: item.timeMinutes,
      budget: item.budget === "Low" ? BudgetLevel.LOW : item.budget === "Medium" ? BudgetLevel.MEDIUM : BudgetLevel.HIGH,
      diet: item.diet === "Vegetarian" ? DietType.VEG : item.diet === "Non-Vegetarian" ? DietType.NON_VEG : DietType.EGG,
      difficulty: item.difficulty === "Easy" ? Difficulty.EASY : item.difficulty === "Medium" ? Difficulty.MEDIUM : Difficulty.HARD,
      region: "Global",
      ingredients: item.ingredients || []
    }));

  } catch (error) {
    console.error("Error fetching mood recipes:", error);
    return [];
  }
};

export const fetchPlatingIdeas = async (): Promise<PlatingIdea[]> => {
  if (!apiKey) return [];

  const model = "gemini-2.5-flash";
  try {
    const response = await ai.models.generateContent({
      model,
      contents: "Generate 5 artistic and aesthetic food plating techniques. Title, description, and technique name.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              technique: { type: Type.STRING },
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Error fetching plating ideas:", error);
    return [];
  }
};

export const fetchCookingTip = async (): Promise<string> => {
  if (!apiKey) return "Always taste your food as you cook!";
  const model = "gemini-2.5-flash";
  try {
    const response = await ai.models.generateContent({
      model,
      contents: "Give me one short, brilliant, professional cooking tip for home cooks. Maximum 15 words.",
    });
    return response.text?.trim() || "Sharp knives are safer than dull ones.";
  } catch (error) {
    return "Mise en place is the key to stress-free cooking.";
  }
};