import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Resolve __dirname since we are in ES Module context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

app.use(express.json());

// API Endpoint: Generate Custom Royal Recipe
app.post("/api/gemini/recipe", async (req, res) => {
  try {
    const { spices, dietPreference, dishType } = req.body;

    if (!spices || !Array.isArray(spices) || spices.length === 0) {
      return res.status(400).json({ error: "Please select at least one royal spice to initiate the culinary formulation." });
    }

    const prompt = `Formulate an ultra-premium, historically authentic, royal Indian dish centered around these Rajvaad spices: ${spices.join(", ")}.
Diet preference: ${dietPreference || "None"}.
Dish Type/Course: ${dishType || "Main Course"}.

The recipe should read like a luxury museum catalog from the royal kitchens of India (e.g. Mughal, Rajputana, Mewar, or Awadh royal courts). Give it an elegant, historical background, detailed ingredients, clear step-by-step imperial instructions, and a few chef secrets to perfect the creation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the Rajvaad Royal Spice Sommelier, a culinary historian and master chef who served in the royal palaces of Rajasthan and Awadh. You write in a highly sophisticated, elegant, poetic, and premium tone.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "An elegant, luxurious title of the recipe (e.g., 'Shahi Pampori Kesar Pulao', 'Mewari Lal Maas with Shahi Cloves')."
            },
            spices: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "The Rajvaad spices utilized in this recipe."
            },
            cookingTime: {
              type: Type.STRING,
              description: "Cooking time, e.g., '1 Hour 30 Minutes'."
            },
            difficulty: {
              type: Type.STRING,
              description: "Must be one of: 'Royal' (for expert culinary), 'Noble' (for intermediate culinary), or 'Courtyard' (for simple comfort)."
            },
            history: {
              type: Type.STRING,
              description: "A gorgeous, poetic description of the historical lore or royal inspiration behind this dish (approx 3-4 sentences)."
            },
            ingredients: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Comprehensive ingredient list with exact proportions in luxurious, precise styling."
            },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Sequential imperial cooking instructions showing supreme culinary mastery."
            },
            chefSecrets: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "2-3 advanced, highly specific chef secrets to perfect the aroma and flavor using traditional techniques."
            }
          },
          required: ["title", "spices", "cookingTime", "difficulty", "history", "ingredients", "instructions", "chefSecrets"]
        }
      }
    });

    const jsonText = response.text?.trim() || "{}";
    const recipeData = JSON.parse(jsonText);
    return res.json(recipeData);

  } catch (error: any) {
    console.error("Gemini Recipe Formulation Error:", error);
    return res.status(500).json({ 
      error: "Our royal scribes failed to retrieve the recipe from the ancient scrolls. Please ensure the GEMINI_API_KEY is configured correctly.",
      details: error.message 
    });
  }
});

// Setup Vite Dev server or production static serving
async function bootstrapServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[RAJVAAD backend] Server listening on http://0.0.0.0:${PORT}`);
  });
}

bootstrapServer().catch((err) => {
  console.error("Failed to bootstrap server:", err);
});
