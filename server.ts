import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
function getAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Marketing & Website Audit Endpoint
app.post("/api/ai-audit", async (req, res) => {
  try {
    const { websiteUrl, businessType, goal } = req.body;

    if (!websiteUrl && !businessType) {
      return res.status(400).json({ error: "Please provide a website URL or business description." });
    }

    const ai = getAiClient();
    
    if (!ai) {
      // Fallback response if GEMINI_API_KEY is missing
      return res.json({
        audit: {
          websiteScore: 82,
          designQuality: "B+",
          conversionOptimization: "Good foundation, needs strong CTA placement & speed optimization",
          marketingStrategy: [
            "Implement high-converting hero landing page with clear value proposition",
            "Launch targeted Meta & Google PPC retargeting ad campaigns",
            "Optimize site load speed & mobile responsive touch targets",
            "Set up automated email lead nurture sequence for abandoned visitors"
          ],
          designTips: [
            "Enhance hero typography contrast for immediate readability",
            "Add customer testimonials with visual metrics right above the fold",
            "Unify brand colors across social graphics and site design"
          ],
          estimatedGrowth: "2.5x Increase in conversion rates with custom re-design & growth campaign."
        }
      });
    }

    const prompt = `You are Joseph Tope, a world-class Digital Marketer, Website Designer, and Graphic Designer.
Analyze the following business/website information provided by a potential client:
- Website/Business URL or Name: ${websiteUrl || "Not specified"}
- Business Type / Niche: ${businessType || "General Business"}
- Primary Business Goal: ${goal || "Increase conversions, sales & brand visibility"}

Provide a professional, strategic marketing & web design audit in JSON format.
Strictly return valid JSON only (no markdown code fences) with the following structure:
{
  "websiteScore": number (between 65 and 95),
  "designQuality": string (e.g., "A-", "B+", "B"),
  "conversionOptimization": string (short assessment of landing page friction and UX opportunities),
  "marketingStrategy": [string array of 4 actionable digital marketing & campaign recommendations],
  "designTips": [string array of 3 graphic & UI/UX design quick wins],
  "estimatedGrowth": string (e.g. "Estimated 180% - 250% ROI boost with strategic website redesign & sales funnel")
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    const auditData = JSON.parse(text);
    res.json({ audit: auditData });
  } catch (error: any) {
    console.error("Error generating AI Audit:", error);
    res.status(500).json({
      error: "Failed to generate AI Audit",
      details: error.message || String(error)
    });
  }
});

// Contact / Consultation Request Submission
app.post("/api/contact", (req, res) => {
  const { name, email, service, budget, message, timeline } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required." });
  }

  // Simulate storing or sending consultation inquiry
  console.log("New Project Inquiry for Joseph Tope:", { name, email, service, budget, timeline, message });

  res.json({
    success: true,
    message: `Thank you, ${name}! Joseph Tope has received your inquiry for ${service || 'a custom project'} and will reply within 24 hours.`
  });
});

// Vite server for development or static serving for production
async function startServer() {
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
