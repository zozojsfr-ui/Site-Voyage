import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Google Gen AI lazily or safely on endpoint trigger to prevent system crash
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Using fallback mode.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// 1. API: Custom AI Luxury Travel planner using Gemini
app.post("/api/plan-trip", async (req, res) => {
  try {
    const { destinationId, durationDays, travelStyle, season, specialWishes, travelerCount } = req.body;

    const daysCount = Number(durationDays) || 7;
    const destName = destinationId ? destinationId.toUpperCase() : "votre choix";

    // Build standard, immersive system prompt
    const systemPrompt = `You are the master travel designer for Evasia, an ultra-luxury boutique travel agency in Asia.
Your guests are highly intelligent, wealthy, discerning collectors of unforgettable life experiences.
Create a tailor-made luxury travel itinerary for a stay in ${destName}.
- Duration: ${daysCount} days.
- Travel Style: ${travelStyle || "exclusive"}.
- Preferred Season: ${season || "Automne"}.
- Travelers: ${travelerCount || 2} persons.
${specialWishes ? `- Special Preferences specified by Guest: "${specialWishes}"` : ""}

Provide authentic, poetic and highly refined locations, private helicopter transfers, meeting with local high masters/artisans, hidden onsens, temple retreats far from crowds, private yacht cruises, and Michelin-class dining recommendations.
Write all narrative strings and titles in French. Let the tone be elegant, humble, poetic, and professional (Quiet Luxury). Avoid promotional hype.
You must output a single valid JSON object strictly matching the requested schema.`;

    // Ensure we use a valid model from our guidelines: 'gemini-3.5-flash' for general text tasks.
    const ai = getGeminiClient();
    
    // Fallback if the user has no Gemini key yet, so the app remains perfectly functional
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        title: `Échappée Impériale en ${destName}`,
        tagline: "Une célébration intime du temps retrouvé",
        customSummary: `Votre itinéraire sur mesure de ${daysCount} jours conçu pour ${travelerCount || 2} personnes. Ce périple célèbre la nature sauvage, la haute tradition locale et une déconnexion spirituelle absolue.`,
        days: Array.from({ length: daysCount }, (_, i) => ({
          dayNumber: i + 1,
          theme: `L'Éveil du Sens Sensible (Jour ${i + 1})`,
          morningActivity: "Séance privée de méditation au lever du soleil animée par un maître d'honneur, suivie d'un petit-déjeuner flottant biologique dans votre piscine à débordement.",
          afternoonActivity: "Vol exclusif en hélicoptère privé au-dessus des rizières sacrées, avec atterrissage dans une clairière secrète pour une dégustation de thés d'exception.",
          eveningActivity: "Dîner de haute gastronomie conçu par un chef doublement étoilé, sous la voûte céleste parfumée aux fleurs de frangipanier.",
          diningTip: "Dégustation privée d'infusions artisanales dans l'intimité de votre pavillon."
        })),
        exclusiveHotels: [
          {
            name: "Amankila & Como Shambhala Estate",
            hotelType: "Sanctuaire Ultra-Luxe",
            description: "Niché sur une falaise majestueuse faisant face à la mer, ou au cœur d'une forêt de cyprès suspendue.",
            exclusiveBenefit: "Surclassement garanti, massage signature de 90 minutes par personne et transfert hélicoptère inclus."
          }
        ],
        connoisseurTips: [
          "Privilégiez les vêtements en lin clair d'une douceur absolue.",
          "Les rituels de purification se font tôt le matin pour contempler la rosée céleste.",
          "Profitez de nos chauffeurs privés pour tout déplacement impromptu."
        ],
        estimatedVipPrice: `${(daysCount * 1200).toLocaleString('fr-FR')} € / pers.`
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Génère l'itinéraire de rêve.`,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.95,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["title", "tagline", "customSummary", "days", "exclusiveHotels", "connoisseurTips", "estimatedVipPrice"],
          properties: {
            title: {
              type: Type.STRING,
              description: "Elegant title of the voyage in French, e.g. 'Odyssée Sacrée à Bali'."
            },
            tagline: {
              type: Type.STRING,
              description: "Poetic subheader or tagline in French."
            },
            customSummary: {
              type: Type.STRING,
              description: "A summary paragraph setting the scene and emotion of this trip in French."
            },
            days: {
              type: Type.ARRAY,
              description: "Day by day breakdown of the custom elite itinerary.",
              items: {
                type: Type.OBJECT,
                required: ["dayNumber", "theme", "morningActivity", "afternoonActivity", "eveningActivity", "diningTip"],
                properties: {
                  dayNumber: { type: Type.INTEGER, description: "Sequential day count starting from 1." },
                  theme: { type: Type.STRING, description: "Elegant title for this day." },
                  morningActivity: { type: Type.STRING, description: "Detailed ultra-premium morning experience." },
                  afternoonActivity: { type: Type.STRING, description: "Detailed ultra-premium afternoon experience." },
                  eveningActivity: { type: Type.STRING, description: "Detailed ultra-premium evening experience." },
                  diningTip: { type: Type.STRING, description: "Gastronomic dining place or bespoke dish suggestion." }
                }
              }
            },
            exclusiveHotels: {
              type: Type.ARRAY,
              description: "Handpicked legendary accommodations recommended.",
              items: {
                type: Type.OBJECT,
                required: ["name", "hotelType", "description", "exclusiveBenefit"],
                properties: {
                  name: { type: Type.STRING, description: "Hotel official name." },
                  hotelType: { type: Type.STRING, description: "Type, e.g. 'Lodge suspendu', 'Villa sur pilotis'." },
                  description: { type: Type.STRING, description: "Description of the aesthetics and vibe." },
                  exclusiveBenefit: { type: Type.STRING, description: "Complimentary VIP benefit of booking through Evasia." }
                }
              }
            },
            connoisseurTips: {
              type: Type.ARRAY,
              description: "Refined packing and cultural travel guidelines from our regional concierge expert.",
              items: { type: Type.STRING }
            },
            estimatedVipPrice: {
              type: Type.STRING,
              description: "Approximate price estimate per person in Euro notation, e.g. '8 900 € / pers.'"
            }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini route error:", err);
    res.status(500).json({ error: "Une erreur est survenue lors de la création de votre voyage sur mesure.", details: err?.message });
  }
});

// Serve Vite dev / static assets
async function start() {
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
    console.log(`Evasia Server executing on http://localhost:${PORT}`);
  });
}

start();
