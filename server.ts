import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "1mb" }));

const DESTINATION_CATALOG_SUMMARY = [
  { id: "giza", name: "Giza", tourismTypes: ["Historical", "Cultural", "Adventure"], durationHint: "1-2 days" },
  { id: "luxor", name: "Luxor", tourismTypes: ["Historical", "Cultural", "Nature & Relaxation"], durationHint: "2-4 days" },
  { id: "aswan", name: "Aswan", tourismTypes: ["Historical", "Cultural", "Nature & Relaxation", "Medical & Therapeutic"], durationHint: "2-3 days" },
  { id: "cairo", name: "Cairo", tourismTypes: ["Historical", "Cultural", "Religious"], durationHint: "2-3 days" },
  { id: "alexandria", name: "Alexandria", tourismTypes: ["Historical", "Cultural", "Beach"], durationHint: "1-2 days" },
  { id: "abu-simbel", name: "Abu Simbel", tourismTypes: ["Historical", "Cultural", "Adventure"], durationHint: "1-2 days" },
  { id: "siwa", name: "Siwa Oasis", tourismTypes: ["Adventure", "Medical & Therapeutic", "Nature & Relaxation", "Cultural"], durationHint: "3-4 days" },
  { id: "fayoum", name: "Fayoum Oasis", tourismTypes: ["Nature & Relaxation", "Cultural", "Adventure"], durationHint: "1-2 days" },
  { id: "sharm-sinai", name: "Sharm El Sheikh & Sinai", tourismTypes: ["Beach", "Adventure", "Religious", "Nature & Relaxation"], durationHint: "3-5 days" },
];

const TRIP_CATALOG_SUMMARY = [
  { id: "giza-royal-plateau", title: "Giza Royal Plateau & Grand Museum Day Journey", destinationId: "giza", duration: "1 Day", priceUsd: 165, types: ["Historical", "Cultural"] },
  { id: "giza-sphinx-desert-ride", title: "Pyramids Sunset Camel Trail & Saqqara Step Pyramid", destinationId: "giza", duration: "2 Days", priceUsd: 340, types: ["Historical", "Adventure"] },
  { id: "luxor-thebes-expedition", title: "Valley of the Kings, Hatshepsut & Karnak Grand Expedition", destinationId: "luxor", duration: "3 Days", priceUsd: 620, types: ["Historical", "Cultural"] },
  { id: "luxor-dawn-balloon-nile", title: "Luxor Dawn Balloon & West Bank Artisans Trail", destinationId: "luxor", duration: "2 Days", priceUsd: 480, types: ["Adventure", "Cultural", "Historical"] },
  { id: "aswan-philae-nubian", title: "Aswan Felucca Sail, Philae Temple & Nubian Heritage", destinationId: "aswan", duration: "3 Days", priceUsd: 540, types: ["Cultural", "Historical", "Nature & Relaxation"] },
  { id: "aswan-healing-sands", title: "Elephantine Island Sanctuary & Aswan Sand Therapy Retreat", destinationId: "aswan", duration: "4 Days", priceUsd: 790, types: ["Medical & Therapeutic", "Nature & Relaxation"] },
  { id: "cairo-citadel-islamic-walk", title: "Citadel of Saladin, Old Cairo & Khan El Khalili Immersion", destinationId: "cairo", duration: "2 Days", priceUsd: 295, types: ["Historical", "Cultural", "Religious"] },
  { id: "cairo-sacred-heritage", title: "Coptic Cairo, Hanging Church & Al-Azhar Sacred Route", destinationId: "cairo", duration: "1 Day", priceUsd: 145, types: ["Religious", "Cultural", "Historical"] },
  { id: "alexandria-mediterranean-trail", title: "Qaitbay Citadel, Royal Library & Corniche Heritage Trail", destinationId: "alexandria", duration: "2 Days", priceUsd: 310, types: ["Historical", "Cultural", "Beach"] },
  { id: "abu-simbel-dawn-pilgrimage", title: "Abu Simbel Sun Corridor & Lake Nasser Crossing", destinationId: "abu-simbel", duration: "2 Days", priceUsd: 590, types: ["Historical", "Adventure"] },
  { id: "siwa-salt-lakes-oracle", title: "Siwa Salt Lakes, Shali Fortress & Great Sand Sea Safari", destinationId: "siwa", duration: "4 Days", priceUsd: 720, types: ["Medical & Therapeutic", "Adventure", "Nature & Relaxation"] },
  { id: "fayoum-whale-valley-pottery", title: "Wadi El Rayan Waterfalls, Tunis Pottery & Whale Valley", destinationId: "fayoum", duration: "2 Days", priceUsd: 280, types: ["Nature & Relaxation", "Cultural", "Adventure"] },
  { id: "sinai-reef-catherine", title: "Red Sea Coral Reserve & Mount Sinai Sunrise Ascent", destinationId: "sharm-sinai", duration: "4 Days", priceUsd: 680, types: ["Beach", "Religious", "Adventure"] },
];

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0),
  });
});

app.post("/api/recommendations", async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      error: "AI recommendation service is not configured in this environment. You can still filter destinations and packages directly by tourism category below.",
    });
    return;
  }

  const { interests, duration, pace, notes } = req.body ?? {};
  const selectedInterests = Array.isArray(interests) && interests.length > 0
    ? interests.map(String)
    : ["Historical", "Cultural"];

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const prompt = [
      "You are the lead Egyptian travel curator for Kemet Guide.",
      "Recommend destinations and trip packages strictly from the provided catalog JSON below based on the traveler's preferences.",
      `Traveler interests: ${selectedInterests.join(", ")}`,
      `Preferred duration: ${duration ? String(duration) : "Flexible"}`,
      `Travel pace: ${pace ? String(pace) : "Balanced"}`,
      `Additional notes: ${notes ? String(notes).slice(0, 400) : "None"}`,
      "",
      `Destinations Catalog: ${JSON.stringify(DESTINATION_CATALOG_SUMMARY)}`,
      `Trips Catalog: ${JSON.stringify(TRIP_CATALOG_SUMMARY)}`,
      "",
      "Return 3 destination recommendations and 3 trip recommendations using ONLY exact id values from the catalogs above.",
      "Keep reasons concise, culturally accurate, and tailored to the selected interests.",
    ].join("\n");

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "A refined 2-sentence editorial summary explaining the curated match.",
            },
            customTip: {
              type: Type.STRING,
              description: "One practical season, etiquette, or routing tip for Egypt.",
            },
            recommendedDestinations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  reason: { type: Type.STRING },
                },
                required: ["id", "reason"],
              },
            },
            recommendedTrips: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  reason: { type: Type.STRING },
                },
                required: ["id", "reason"],
              },
            },
          },
          required: ["summary", "customTip", "recommendedDestinations", "recommendedTrips"],
        },
      },
    });

    const raw = (response.text ?? "{}").trim();
    const parsed = JSON.parse(raw);

    const validDestIds = new Set(DESTINATION_CATALOG_SUMMARY.map((d) => d.id));
    const validTripIds = new Set(TRIP_CATALOG_SUMMARY.map((t) => t.id));

    const recommendedDestinations = Array.isArray(parsed.recommendedDestinations)
      ? parsed.recommendedDestinations.filter((d: { id?: string }) => d.id && validDestIds.has(d.id)).slice(0, 3)
      : [];
    const recommendedTrips = Array.isArray(parsed.recommendedTrips)
      ? parsed.recommendedTrips.filter((t: { id?: string }) => t.id && validTripIds.has(t.id)).slice(0, 3)
      : [];

    res.json({
      summary: typeof parsed.summary === "string" ? parsed.summary : "Curated Egyptian routes matched to your travel interests.",
      customTip: typeof parsed.customTip === "string" ? parsed.customTip : "Early morning temple visits between October and April offer soft light and tranquil courtyards.",
      recommendedDestinations,
      recommendedTrips,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to generate recommendations.";
    res.status(502).json({
      error: `Unable to reach AI recommendation service (${message}). Use the interest filters below to browse matching destinations directly.`,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kemet Guide server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
