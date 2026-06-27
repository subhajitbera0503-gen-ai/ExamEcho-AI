import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({ apiKey });
    }
  }
  return aiClient;
}

// 1. Dynamic Mock Analysis Engine (Local fallback)
function analyzeJournalContentMock(content: string, mood: string, stressLevel: number, energyLevel: number) {
  const lowercaseContent = content.toLowerCase();
  
  // Calculate dynamic DNA hidden triggers based on keywords and scores
  let compScore = Math.floor(stressLevel * 4 + 10 + (Math.random() * 10));
  let failScore = Math.floor(stressLevel * 6 + 15 + (Math.random() * 10));
  let sleepScore = Math.floor((11 - energyLevel) * 6 + 10 + (Math.random() * 10));
  let familyScore = Math.floor(stressLevel * 3 + 12 + (Math.random() * 10));

  if (lowercaseContent.includes('compare') || lowercaseContent.includes('friend') || lowercaseContent.includes('peer') || lowercaseContent.includes('rank') || lowercaseContent.includes('others')) {
    compScore = Math.min(98, compScore + 35);
  }
  if (lowercaseContent.includes('fail') || lowercaseContent.includes('cutoff') || lowercaseContent.includes('marks') || lowercaseContent.includes('score') || lowercaseContent.includes('worry')) {
    failScore = Math.min(98, failScore + 30);
  }
  if (lowercaseContent.includes('sleep') || lowercaseContent.includes('night') || lowercaseContent.includes('tired') || lowercaseContent.includes('insomnia') || lowercaseContent.includes('woke up')) {
    sleepScore = Math.min(98, sleepScore + 35);
  }
  if (lowercaseContent.includes('parents') || lowercaseContent.includes('family') || lowercaseContent.includes('dad') || lowercaseContent.includes('mom') || lowercaseContent.includes('relative')) {
    familyScore = Math.min(98, familyScore + 40);
  }

  compScore = Math.max(10, Math.min(98, compScore));
  failScore = Math.max(15, Math.min(98, failScore));
  sleepScore = Math.max(12, Math.min(98, sleepScore));
  familyScore = Math.max(10, Math.min(98, familyScore));

  let primaryEmotion = "Quiet Concern";
  let emotionalPattern = "Standard stress fluctuation aligned to study blocks";

  if (mood === 'anxious') {
    primaryEmotion = "Apprehensive Cutoff Panic";
    emotionalPattern = "Acute evaluative anxiety triggering task avoidance or insomnia";
  } else if (mood === 'exhausted') {
    primaryEmotion = "Chronic Rote Fatigue";
    emotionalPattern = "Somatic physical drain reducing evening analytical processing speed";
  } else if (mood === 'great') {
    primaryEmotion = "High-Agency Confidence";
    emotionalPattern = "Internal locus of control boosting active retention capacity";
  } else if (mood === 'good') {
    primaryEmotion = "Resilient Momentum";
    emotionalPattern = "Moderate focus alignment with balanced emotional boundaries";
  }

  let riskLevel: 'Low' | 'Moderate' | 'High' = 'Moderate';
  if (stressLevel >= 8 || energyLevel <= 3 || mood === 'exhausted') {
    riskLevel = 'High';
  } else if (stressLevel <= 4 && energyLevel >= 7) {
    riskLevel = 'Low';
  }

  let summary = `Your level of mental strain matches average preparation patterns. Keep monitoring key topics.`;
  let suggestions = [
    "Pace your study sessions using a 45-15 pomodoro technique.",
    "Practice physical stretching between mock exam sessions.",
    "Review high-stakes formula logs during high energy windows."
  ];

  if (lowercaseContent.includes('backlog') || lowercaseContent.includes('physics')) {
    summary = `Physics or backlog anxiety seems to be causing cognitive friction. Ensure to isolate complex derivations.`;
    suggestions = [
      "Break complex numerical problems into basic visual layout steps.",
      "Solve exactly three sample equations rather than staring at entire dense backlogs.",
      "Practice diaphragmatic breathing for 3 minutes before starting mathematical revisions."
    ];
  } else if (lowercaseContent.includes('mock') || lowercaseContent.includes('score') || lowercaseContent.includes('test')) {
    summary = `Mock paper evaluations are triggering standard fear-of-failure loops. Don't evaluate your identity based on diagnostic checks.`;
    suggestions = [
      "Keep a separate error log documenting only conceptual mistakes without judging scores.",
      "Discuss complex doubt blocks with your target peer circle to reduce feeling isolated.",
      "Engage in a quick 10-minute stretch right after checking answers."
    ];
  }

  return {
    primaryEmotion,
    hiddenTriggers: {
      comparisonAnxiety: compScore,
      fearOfFailure: failScore,
      sleepStress: sleepScore,
      familyPressure: familyScore
    },
    emotionalPattern,
    summary,
    suggestions,
    riskLevel
  };
}

// 2. Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mode: getGeminiClient() ? "production-ai" : "mock-fallback" });
});

// 3. POST /api/analyze-journal - Secure Journal Analysis Engine via Gemini API
app.post("/api/analyze-journal", async (req, res) => {
  const { content, mood, stressLevel, energyLevel, examType } = req.body;

  if (!content || typeof content !== "string") {
    return res.status(400).json({ error: "Missing or invalid journal content parameter." });
  }

  const client = getGeminiClient();

  if (!client) {
    console.warn("Gemini API key is not configured. Falling back to dynamic mock analysis.");
    const fallback = analyzeJournalContentMock(content, mood, stressLevel, energyLevel);
    return res.json({ ...fallback, isMock: true });
  }

  try {
    const promptText = `
You are an expert cognitive psychologist specializing in mental stamina and stress management for highly competitive academic aspirants (such as NEET, JEE, CUET, GATE, UPSC, CAT, Board Exams).

Analyze the following personal study journal entry written by an aspirant preparing for ${examType || "highly competitive exams"}.
Self-reported sliders:
- Self-reported Mood: ${mood}
- Stress Level: ${stressLevel}/10
- Energy Level: ${energyLevel}/10

Journal text:
"${content}"

Provide a detailed psychological analysis as a single JSON object.

The response MUST exactly conform to the following JSON structure:
{
  "primaryEmotion": "A 2-4 word specific clinical/empathetic descriptor (e.g. 'Evaluative Dread', 'Somatic exhaustion', 'Resilient focus')",
  "hiddenTriggers": {
    "comparisonAnxiety": 45, // an integer from 10 to 98 based on peer stress or WhatsApp benchmarks
    "fearOfFailure": 75, // an integer from 15 to 98 based on mock grades or syllabus burden
    "sleepStress": 55, // an integer from 12 to 98 based on tiredness, sleep complaints, late nights
    "familyPressure": 30 // an integer from 10 to 98 based on parents/expectations mentioned or implied
  },
  "emotionalPattern": "A 1-sentence description of the current emotional pattern (e.g., 'Insomnia cycle triggered by mock test evaluation fear')",
  "summary": "An extremely empathetic, specific 2-sentence summary/insight addressing the student directly like a friendly mentor",
  "suggestions": [
    "Exactly 3 highly actionable, specific, 5-minute cognitive micro-actions (no generalities, must be practical study tips, breathing pacers, or rest goals)"
  ],
  "riskLevel": "Low" | "Moderate" | "High" // Depending on the stress levels and fatigue
}

Remember to return only the raw valid JSON matching this schema. Avoid markdown formatting inside the JSON keys.
`;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            primaryEmotion: { type: "STRING" },
            hiddenTriggers: {
              type: "OBJECT",
              properties: {
                comparisonAnxiety: { type: "INTEGER" },
                fearOfFailure: { type: "INTEGER" },
                sleepStress: { type: "INTEGER" },
                familyPressure: { type: "INTEGER" }
              },
              required: ["comparisonAnxiety", "fearOfFailure", "sleepStress", "familyPressure"]
            },
            emotionalPattern: { type: "STRING" },
            summary: { type: "STRING" },
            suggestions: {
              type: "ARRAY",
              items: { type: "STRING" }
            },
            riskLevel: { 
              type: "STRING", 
              enum: ["Low", "Moderate", "High"] 
            }
          },
          required: ["primaryEmotion", "hiddenTriggers", "emotionalPattern", "summary", "suggestions", "riskLevel"]
        }
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("Empty text output returned from Gemini API");
    }

    const parsed = JSON.parse(textOutput);
    return res.json(parsed);

  } catch (err: any) {
    console.error("Error communicating with Gemini API: ", err.message || err);
    console.log("Gracefully falling back to high-fidelity dynamic mock analysis.");
    const fallback = analyzeJournalContentMock(content, mood, stressLevel, energyLevel);
    return res.json({ ...fallback, isMock: true, errorMsg: err.message });
  }
});

// Setup Vite Dev Server / Static Middleware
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
    console.log(`ExamEcho Full-Stack Server running on port ${PORT}`);
  });
}

startServer();
