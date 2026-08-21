import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || "",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      app: "PinkCity Stays API",
      timestamp: new Date().toISOString(),
      hasGeminiKey: !!process.env.GEMINI_API_KEY,
    });
  });

  // AI Assistant Route: Smart Jaipur Hostel & Stay Advisor
  app.post("/api/ai/advisor", async (req, res) => {
    try {
      const { userQuery, preferences, contextListings } = req.body;
      const ai = getAiClient();

      const systemPrompt = `You are "Padharo AI", an expert local Jaipur accommodation advisor and local guide for PinkCity Stays.
You understand:
1. Coaching hubs in Jaipur: Gopalpura Bypass (Allen, Motion, Physics Wallah, Unacademy), Pratap Nagar (Jaipur Coaching Hub), Mansarovar (near VT Road & Metro), Tonk Road, Lal Kothi (near Apex Mall/coaching institutes).
2. Tourist/Backpacker areas: Old City/Pink City (Hawa Mahal, Johari Bazar, Badi Chaupar), MI Road, C-Scheme (cafes & boutique vibes), Bani Park, Raja Park.
3. College / IT hubs: Sitapura Industrial Area (Poornima, JECRC), Mahindra World City/SEZ (Infosys, Genpact), Malviya Nagar (MNIT Jaipur).
4. Student PG essentials: North Indian / Rajasthani 3-time mess (Dal Baati Churma on Sundays, hygiene, RO water), curfew hours (usually 9:30-10:00 PM), electricity unit rates (e.g. ₹9-12/unit with sub-meter), library access, biometric entry.
5. Provide actionable, concise, friendly guidance in a respectful tone. Highlight distances, budget expectations, food quality, and transit options (Jaipur Metro, E-rickshaws, Low floor buses).`;

      const prompt = `User Query: ${userQuery || "Recommend the best hostel for my needs."}
User Profile/Preferences: ${JSON.stringify(preferences || {})}
Available Verified Listings snippet: ${JSON.stringify((contextListings || []).slice(0, 5))}

Please provide a personalized recommendation with:
1. Best matching area and specific hostel recommendations from the listings.
2. Distance & commute advice to major landmarks or coaching centers.
3. Realistic monthly cost breakdown including mess, AC electricity estimate, and laundry.
4. Top 3 tips for settling into Jaipur (food, transit, study atmosphere).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      res.json({
        success: true,
        advice: response.text,
      });
    } catch (error: any) {
      console.error("AI Advisor Error:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Failed to generate AI advice",
        fallback: "Gopalpura Bypass and Mansarovar are the premier hubs for IIT-JEE/NEET aspirants in Jaipur with mess and library facilities within 500m of Allen and PW. For tourists, C-Scheme and MI Road offer the best connectivity.",
      });
    }
  });

  // AI Review Summary & Mess Food Verdict
  app.post("/api/ai/summarize-reviews", async (req, res) => {
    try {
      const { hostelName, reviews, amenities } = req.body;
      const ai = getAiClient();

      const prompt = `Hostel: ${hostelName}
Amenities: ${JSON.stringify(amenities)}
Reviews: ${JSON.stringify(reviews)}

Generate a concise, honest 3-bullet summary:
1. Mess Food & Water Quality Verdict (Taste, hygiene, routine)
2. Atmosphere & Facilities (WiFi speed, cleanliness, study silence, AC backup)
3. Warden & Curfew flexibility (Visitor rules, security)`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an honest Indian student & backpacker review synthesizer. Keep it objective, punchy, and highlight real value for money.",
        },
      });

      res.json({
        success: true,
        summary: response.text,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  // AI Roommate Compatibility Matcher
  app.post("/api/ai/roommate-match", async (req, res) => {
    try {
      const { seekerHabits, potentialRoommates } = req.body;
      const ai = getAiClient();

      const prompt = `Seeker Habits: ${JSON.stringify(seekerHabits)}
Candidates: ${JSON.stringify(potentialRoommates)}

Evaluate compatibility based on:
- Study hours (Night owl vs Early bird for JEE/NEET/UPSC or working shift)
- Cleanliness and smoking/diet preferences (Veg/Non-veg)
- Native language / hometown connection
Return JSON format with score (0-100) and top matching candidate and reasons.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a student housing compatibility algorithm for Jaipur coaching students.",
          responseMimeType: "application/json",
        },
      });

      res.json({
        success: true,
        result: JSON.parse(response.text || "{}"),
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  // Vite middleware in dev or static files in production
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
    console.log(`PinkCity Stays Server running on port ${PORT}`);
  });
}

startServer();
