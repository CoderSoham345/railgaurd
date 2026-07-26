import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Initialize Gemini AI Client
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({
      status: "online",
      aiStatus: ai ? "connected" : "mock_fallback",
      systemTime: new Date().toISOString(),
      fps: 29.8,
      gpuUtilization: "42%",
      activeCamerasCount: 16,
    });
  });

  // AI Summary endpoint
  app.post("/api/gemini/summarize", async (req, res) => {
    try {
      const { incident } = req.body;
      if (!incident) {
        return res.status(400).json({ error: "Incident payload is required" });
      }

      if (!ai) {
        // Fallback realistic summary if GEMINI_API_KEY is not configured
        const fallbackSummary = `At ${incident.timestamp || "18:42"}, Camera ${
          incident.cameraId || "7"
        } (${incident.location || "Platform 2"}) flagged a ${
          incident.title || "suspicious incident"
        }. Details: ${
          incident.description || "Unusual movement pattern detected"
        }. AI confidence rating: ${incident.confidence || "94.2"}%. ${
          incident.status === "Resolved"
            ? "The situation was verified and resolved by station security officers."
            : "Security personnel were dispatched to inspect the zone."
        } No hazardous material or breach reported.`;
        return res.json({ summary: fallbackSummary });
      }

      const prompt = `You are RailGuard AI, an expert railway security analyst.
Generate a concise, professional, operational incident summary for station security logs.
Use clear, authoritative law enforcement and railway operations terminology.

Incident Details:
- Incident ID: ${incident.id || "INC-88392"}
- Title: ${incident.title}
- Camera: ${incident.cameraName || incident.cameraId} (${incident.location})
- Timestamp: ${incident.timestamp}
- Type: ${incident.type}
- Priority: ${incident.priority}
- Confidence: ${incident.confidence}%
- Detected Entities: ${(incident.detectedObjects || []).join(", ")}
- Status: ${incident.status}
- Officer Notes: ${incident.officerNotes || "Initial assessment ongoing"}

Generate a concise 3 to 4 sentence operational summary highlighting the trigger event, spatial context, security response, and resolution status.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      res.json({ summary: response.text });
    } catch (error: any) {
      console.error("Gemini summarize error:", error);
      res.status(500).json({
        error: "Failed to generate incident summary via Gemini AI",
        message: error.message,
      });
    }
  });

  // AI Security Assistant / Copilot Chat
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!ai) {
        const fallbackReplies: Record<string, string> = {
          default:
            "RailGuard AI Copilot: Monitoring active CCTV feeds across 16 station cameras. Platform 2 crowd density is currently at 78% (Yellow Alert). Pickpocketing alert INC-88392 under review.",
        };
        return res.json({
          reply:
            fallbackReplies.default +
            " [Note: Add GEMINI_API_KEY in Secrets for live generative responses]",
        });
      }

      const systemInstruction = `You are RailGuard Copilot, the AI Assistant built into the RailGuard AI Railway Security Command Center.
You assist Station Masters, Railway Police Officers, and Security Analysts with:
- Analyzing real-time CCTV detections, crowd congestion risks, and video surveillance telemetry strictly based on observable behaviors and environmental safety events.
- Answering operational queries, searching incident history, summarizing high-priority alerts, and generating security summaries.
- Advising on railway safety SOPs, stampede prevention, trespass containment, and emergency response.
- Explaining computer vision bounding box detections (pickpocketing behaviour, bag snatching, abandoned luggage, loitering, physical fights, running in panic, unauthorized track crossing, smoke/fire).

CRITICAL RESPONSIBLE AI DIRECTIVES:
1. You evaluate events solely based on observable physical behavior, motion trajectories, and environmental conditions.
2. You NEVER classify or identify individuals by religion, ethnicity, race, nationality, or clothing style associated with protected groups.
3. You NEVER declare anyone a criminal or make automated arrest decisions.
4. All your responses MUST frame outputs as recommendations for human officer review.

Keep responses structured, professional, operational, and actionable. Use bullet points where appropriate.`;

      const formattedContents = [
        ...(history || []).map((h: any) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }],
        })),
        { role: "user", parts: [{ text: message }] },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
        },
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Gemini chat error:", error);
      res.status(500).json({ error: "Failed to communicate with RailGuard AI" });
    }
  });

  // Explain CV Detection Endpoint
  app.post("/api/gemini/explain-detection", async (req, res) => {
    try {
      const { detection } = req.body;
      if (!ai) {
        return res.json({
          explanation: `Computer Vision ByteTrack model identified ${
            detection.type || "suspicious behavior"
          } based on spatial bounding box trajectory. Track ID #${
            detection.trackId || "TRK-402"
          } showed rapid hand proximity shifts near high-density passenger clusters with 94.2% confidence.`,
        });
      }

      const prompt = `Explain the technical and security rationale behind flagging this computer vision detection:
- Behavior/Object: ${detection.type}
- Track ID: ${detection.trackId}
- Confidence: ${detection.confidence}%
- Camera: ${detection.cameraName}
- Context: ${detection.context || "Rush hour platform passenger flow"}

Explain in 2 key bullets:
1. Behavioral / Visual signature detected by YOLOv11 & ByteTrack.
2. Recommended Security Action for station personnel.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      res.json({ explanation: response.text });
    } catch (error: any) {
      res.status(500).json({ error: "Failed to explain detection" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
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
    console.log(`RailGuard AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
