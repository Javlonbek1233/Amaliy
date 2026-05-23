import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazy initialization of GoogleGenAI client to prevent startup crash if API key is missing
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("GEMINI_API_KEY is not defined in environment secrets. Fallback mock generator is active.");
      throw new Error("Missing GEMINI_API_KEY secret.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Endpoint: Dynamic Secret Place Generator with AI Guidance
  app.post("/api/generate-trip", async (req, res) => {
    const { prompt, duration, difficulty, category } = req.body;

    // Guard prompt
    const userPrompt = prompt || "misty mountaintop with hidden stone ruins";
    const userDur = duration || "3 Days";
    const userDiff = difficulty || "Moderate";
    const userCat = category || "forest";

    try {
      const ai = getGenAI();

      console.log(`Querying Gemini with prompt: "${userPrompt}"`);

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Create a cinematic, highly descriptive, mysterious "Hidden Travel Location" based on the user request.
        User prompt: "${userPrompt}"
        Estimated Duration: "${userDur}"
        Survival Difficulty Needed: "${userDiff}"
        Category: "${userCat}"
        
        Craft a beautiful, fictional (or rare real-world) secret spot that feels spectacular, breathtaking, and mysterious. Include geographic, weather, storytelling details, and checklist instructions.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: "Name of the majestic secret location, e.g. 'The Sunken Pillars of Heracleion', 'Whispering Falls of Alti'",
              },
              region: { type: Type.STRING, description: "Region name" },
              country: { type: Type.STRING, description: "Country name" },
              altitude: { type: Type.STRING, description: "Atmospheric altitude description, e.g. '1,450m above the clouds'" },
              category: { type: Type.STRING, description: "One of: ruins, water, forest, cave, mountain" },
              coordinates: {
                type: Type.OBJECT,
                properties: {
                  lat: { type: Type.NUMBER, description: "Latitude between -70 and 70" },
                  lng: { type: Type.NUMBER, description: "Longitude between -170 and 170" },
                },
                required: ["lat", "lng"],
              },
              story: {
                type: Type.STRING,
                description: "Deep, breathtaking literary backstory of the location. Make it highly cinematic and rich.",
              },
              atmosphere: {
                type: Type.STRING,
                description: "Sensory atmospheric vibes, e.g. 'Smell of frozen petrichor, rhythmic low hum of the tides'",
              },
              description: { type: Type.STRING, description: "Short, elegant summary (1-2 sentences)" },
              difficulty: { type: Type.STRING, description: "One of: Easy, Moderate, Demanding, Extreme" },
              bestTime: { type: Type.STRING, description: "The precise mystical time to see it, e.g. 'The red twilight during autumn equinox'" },
              tips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 highly specific, survival/exploration tips for travelers",
              },
              weather: {
                type: Type.OBJECT,
                properties: {
                  temp: { type: Type.INTEGER, description: "Temperature in Celsius" },
                  condition: { type: Type.STRING, description: "Mysterious weather tag, e.g. 'Aurora Veil', 'Starlit Dusk'" },
                  windSpeed: { type: Type.STRING, description: "e.g. '12 km/h'" },
                  humidity: { type: Type.STRING, description: "e.g. '85%'" },
                  visibility: { type: Type.STRING, description: "e.g. 'Ethereal mist cloak'" },
                },
                required: ["temp", "condition", "windSpeed", "humidity", "visibility"],
              },
              journeyRoute: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Name of the tracking path" },
                  tagline: { type: Type.STRING, description: "Atmospheric tracking summary" },
                  distance: { type: Type.STRING, description: "e.g. '18.4 km'" },
                  duration: { type: Type.STRING, description: "e.g. '2 Days'" },
                  waypoints: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        story: { type: Type.STRING, description: "High-quality short story detail of what's there" },
                      },
                      required: ["name", "story"],
                    },
                  },
                },
                required: ["name", "tagline", "distance", "duration", "waypoints"],
              },
              storytellingChapters: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A sequence of 4 chapters/paragraphs of an immersive travel story narrating a journey into this place, used for multi-stage cinematic reading",
              },
            },
            required: [
              "name",
              "region",
              "country",
              "altitude",
              "category",
              "coordinates",
              "story",
              "atmosphere",
              "description",
              "difficulty",
              "bestTime",
              "tips",
              "weather",
              "journeyRoute",
              "storytellingChapters",
            ],
          },
        },
      });

      const parsedData = JSON.parse(response.text || "{}");
      res.json({ success: true, data: parsedData });
    } catch (error: any) {
      console.error("Gemini invocation failed, returning beautiful simulated secret:", error);

      // Return super rich beautiful simulated fallback coordinates so that user experiences beautiful content
      // even if they do not have GEMINI_API_KEY configured yet!
      const simulatedData = {
        name: `Lapis Lazuli Oasis of ${userPrompt.split(" ").slice(0, 2).join(" ") || "the Highlands"}`,
        region: "Gobi Border Ridge",
        country: "Mongolia",
        altitude: "1,890m vertical salt ring",
        category: userCat,
        coordinates: { lat: 43.45, lng: 104.25 },
        story: `Deep inside the high cold deserts where the dust-storms blow ancient stone powder, lies an oasis of sapphire water surrounded by crystalline salt columns. Whispered by nomads for centuries, it occurs only where direct tectonic springs hit quartz sediment. Beautiful nature visuals glow under midnight moonlight.`,
        atmosphere: `Crisp stardust wind, absolute calm reflection, scent of ancient baked sand.`,
        description: `An isolated turquoise oasis nestled within mineral salt arches, visible only under high daylight or complete starry skylight.`,
        difficulty: userDiff,
        bestTime: "The full moon sequence during winter breeze",
        tips: [
          "Travel exclusively with high-altitude solar navigation systems.",
          "Bring salt goggles to shield your eyes from high white reflections.",
          "Set up custom camp behind the ancient basalt pillars to escape polar desert winds."
        ],
        weather: {
          temp: 8,
          condition: "Crystal Starshine Dusk",
          windSpeed: "14 km/h",
          humidity: "12%",
          visibility: "Absolute panorama clear"
        },
        journeyRoute: {
          name: "The Gobi Whispering Corridor",
          tagline: "Follow ancient stone markers written in obsolete script.",
          distance: "28.5 km",
          duration: userDur,
          waypoints: [
            { name: "Basalt Sphinx Arch", story: "A massive eroded stone boulder shaped like a guardian lion." },
            { name: "Cryo-Sediment Dry Stream", story: "An ancient parched riverbed where giant sapphire crystal fragments lie hidden in plain sight." },
            { name: "Sapphire Water Gateway", story: "The narrow gorge opening up into the silent lapis salt oasis." }
          ]
        },
        storytellingChapters: [
          "The desert was deafeningly silent as the vehicle's engine clicked off. Ahead of you lay miles of razor-sharp white salt flats, shivering beneath a dry cold wind from the north.",
          "You checked your navigational terminal. The satellite map was completely blank—this zone simply did not exist to modern registries. But as you walked, a deep turquoise reflection began to stain the horizon.",
          "Weaving between petrified salt spires that rose like columns of an ancient cathedral, you saw the water. It was lapis lazuli blue, perfectly still, reflecting the swirling constellations above with uncanny clarity.",
          "Sitting on the edge of the mineral bank, tasting the frozen air, you finally realized why early explorers stayed here. Some places are hidden not because they are lost, but because they deserve silence."
        ]
      };

      res.json({
        success: true,
        data: simulatedData,
        message: "Using simulated cinematic engine as GEMINI_API_KEY is not configured.",
        isFallback: true,
      });
    }
  });

  // Serve static files in production or hook up Vite middleware in development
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
    console.log(`HiddenPlaces Cinematic Server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();
