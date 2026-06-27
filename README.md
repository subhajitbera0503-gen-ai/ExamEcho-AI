# 🎓 ExamEcho AI — Cognitive Wellness Companion for Competitive Aspirants

> **Real-time cognitive diagnostics, stress audits, and mental stamina tracking powered by Gemini 2.5 Flash and Firebase.**
>
> 🚀 **Live Development Preview:** [ExamEcho AI Dev Preview](https://ais-dev-qd57ajvlekhpopwjv2sezb-446963205331.asia-southeast1.run.app)
> 🌐 **Interactive Shared App:** [ExamEcho AI Shared Build](https://ais-pre-qd57ajvlekhpopwjv2sezb-446963205331.asia-southeast1.run.app)

---

## 🌟 Introduction & Problem Space
Highly competitive entrance exams (such as **NEET**, **JEE**, **CUET**, **GATE**, **UPSC**, **CAT**, and secondary **Board Exams**) represent high-pressure checkpoints for millions of students. Standard revision schedules focus entirely on syllabus tracking but neglect the primary source of failure: **cognitive fatigue, somatic burnout, comparison anxiety, and exam-day panic**.

**ExamEcho AI** is a full-stack, AI-powered cognitive companion designed to build **mental stamina** alongside syllabus progress. By utilizing secure Express.js API routers connected to **Gemini 2.5 Flash**, the system conducts clinical-grade empathetic **Cognitive Audits** on daily student journals, translating unstructured writing into structured **Stress DNA Core Metrics** to deliver micro-wellness missions and pacing protocols.

---

## 🗺️ System Architecture

ExamEcho AI is built as a highly performant, type-safe full-stack application. It leverages a modern frontend, a lightweight secure API proxy server, and durable cloud databases.

```
+---------------------------------------------------------------------------------------------------------+
|                                        EXAMECHO AI LANDING & CLIENT                                     |
+---------------------------------------------------------------------------------------------------------+
                                                     |
                    +--------------------------------+--------------------------------+
                    | (Auth / Cloud Sync)                                             | (API Logs & Audits)
                    v                                                                 v
+----------------------------------------+                       +----------------------------------------+
|        FIREBASE AUTH & FIRESTORE       |                       |           EXPRESS ENDPOINTS            |
|                                        |                       |                                        |
|  - Multi-user authentication           |                       |  - GET  /api/health (Diagnostics)      |
|  - Real-time profile persistence       |                       |  - POST /api/analyze-journal           |
|  - Stress Logs history synchronization |                       |    (Proxies requests securely to AI)   |
+----------------------------------------+                       +----------------------------------------+
                                                                                      |
                                                                                      | (JSON Schema Enforcement)
                                                                                      v
                                                                 +----------------------------------------+
                                                                 |            GEMINI 2.5 FLASH            |
                                                                 |                                        |
                                                                 |  - Parses unstructured cognitive texts |
                                                                 |  - Computes exact Stress DNA matrix    |
                                                                 |  - Compiles specific micro-suggestions  |
                                                                 +----------------------------------------+
```

### 📦 Tech Stack & Modules:
- **Frontend Core:** React 19 + TypeScript + Vite.
- **Micro-Animations:** Fluid micro-state transitions utilizing `motion/react`.
- **Styling Utility:** Tailwind CSS v4 featuring premium slate-colored twilight palettes with responsive typography.
- **Database & Identity:** **Firebase Authentication** (Google OAuth) + **Cloud Firestore** for secure, real-time multi-user synchronization.
- **Backend Service:** Node.js + Express.js compiled cleanly with **esbuild** into CJS format to prevent filesystem I/O friction on Cloud Run containers.
- **Artificial Intelligence Engine:** Google Gemini Developer SDK (`@google/genai`) configured for secure server-side execution with runtime schema constraints.

---

## ✨ Features Breakdown

### 📊 1. Stress DNA Diagnostic Board
- **Dynamic Stress DNA Indicators:** Visualizes stress factors under four quadrants: **Comparison Anxiety** (WhatsApp benchmarks/social comparison), **Fear of Failure** (grades, backlog pressures), **Sleep Stress** (tiredness, fatigue), and **Family Pressure** (expectations, parental strain).
- **Milestone Countdown Clock:** Real-time countdown tracking days, hours, and minutes remaining for the selected target exam.
- **Syllabus Intensity Ratio:** Combines final exam dates with current study hours goals to calculate immediate burnout risks.
- **Micro-Wellness Diagnostics:** Dynamically calculates tailored, clickable daily tasks based on self-reported stress, mood, and sleep indices.

### 📝 2. Secure Cognitive Journal Log
- **AI-Powered Cognitive Audit:** Analyzes daily study logs to evaluate clinical mindset trends. Uses Gemini to map emotional patterns and identify latent triggers.
- **Gemini 2.5 Flash Schema Enforcement:** Guarantees strict, type-safe JSON returns for the primary emotion, suggestions array, risk level, and hidden triggers.
- **Fault-Tolerant Engine:** Includes a robust local fallback logic that analyzes text sentiment and inputs offline if the Gemini API is unconfigured or encounters a network disruption.
- **Chronological Logs:** Visualizes logged audits using status indicators, expandable detailed charts, and responsive accordion views.

### 🌬️ 3. Recovery Hub & Breath Pacing
- **Interactive 4-7-8 Breathing Tool:** Visual breathing pacer guiding students through the restorative *4s Inhale, 7s Hold, 8s Exhale* cycle with synchronized CSS scale and opacity loops.
- **Study Mindset Cards:** Click-to-draw encouraging guidance deck to counter isolation, perfectionism, and mock exam despair.
- **Expandable Coping Strategy Library:** Categorized guides covering cognitive, breathing, and physical micro-actions with detailed, collapsible step-by-step instructions.

### ⚙️ 4. Aspirant Profile Settings
- **Mock Stress Generator:** Instant diagnostic simulator that populates high-fidelity realistic stress journal logs (from 5 days prior) to immediately demonstrate the full capability of the Stress DNA analytics suite.
- **Full Settings Control:** Update target competitive exam types, change name details, adjusting daily hour metrics, and reset local state caches seamlessly.

---

## 🛠️ Environment Configuration & Setup

To launch and run this application locally, you will need to set up Google Gemini and Firebase credentials.

### 1. Environment Variables Guide (`.env`)
Create a `.env` file in the root directory and define the following variables:

```env
# Google Gemini Secret API Key (Keep secure, server-side only)
# Acquire yours from Google AI Studio: https://aistudio.google.com/
GEMINI_API_KEY="AIzaSyYourActualSecretKeyHere..."

# Self-referential URL where this service is hosted
APP_URL="http://localhost:3000"
```

*Note: In the AI Studio hosted platform, the secret manager automatically injects `GEMINI_API_KEY` directly at runtime. Never hardcode keys inside the source repository.*

### 2. Client Firebase Integration (`src/lib/firebase.ts`)
The application is pre-configured to initialize Firebase Client APIs dynamically. If you deploy this independently, locate the config variable inside `/src/lib/firebase.ts` and replace it with your Firebase Web Config values:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
```

---

## 🚀 Step-by-Step Installation Instructions

Ensure you have **Node.js 18+** installed on your workstation.

### Step 1: Clone and Enter the Project Root
```bash
cd exam-echo-ai
```

### Step 2: Install Base Dependencies
```bash
npm install
```

### Step 3: Configure Environment
Copy `.env.example` into `.env` and fill out your `GEMINI_API_KEY`:
```bash
cp .env.example .env
```

### Step 4: Run the Development Server
This boots the full-stack server locally (Express API + Vite Middleware) on port `3000`:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### Step 5: Production Build and Run
Compiles static client assets using Vite and bundles the TypeScript backend to `dist/server.cjs` via esbuild:
```bash
# Build code
npm run build

# Start production server
npm run start
```

---

## 🔑 Demo & Verification Credentials

No pre-created logins are required! ExamEcho AI supports robust, friction-free testing:

1. **Seamless Guest/Demo Mode:** Click **"Skip to Guest Mode / Demo"** on the landing screen. This enables full diagnostic tracking using the local memory state and `localStorage` persistence.
2. **Pre-populated High-Fidelity Dataset:** Navigate to the **"My Profile"** tab and click **"Populate Dashboard Logs"**. This populates historical mock audit logs representing the preceding 5 days to demonstrate how the **Stress DNA Radar Chart** tracks cumulative student fatigue!
3. **One-Click Google Authentication:** Use standard Google Accounts to test real-time Firestore synchronization.

---

## 🔮 Future Roadmap & Capabilities

ExamEcho AI is designed to scale into a unified platform for student wellness:

1. **WhatsApp & Discord Companion Bot:** A webhook integration to allow students to text quick voice logs or short journals directly on social apps, receiving prompt cognitive audits without opening their dashboards.
2. **Subject-Wise Anxiety Correlation:** Cross-referencing stress logs with actual exam mock papers to map which precise chapters or academic sub-topics (e.g., Organic Chemistry, Wave Optics) trigger highest cognitive strain.
3. **P2P Student Support Circles:** Safe, anonymous support circles matching students who share identical stress indicators or exam categories for collaborative study sessions.
4. **Physiological Syncing:** Wearable integrations (Fitbit, Apple Watch, Garmin) to map resting heart rate variability (HRV) and actual sleep metrics directly into the Stress DNA diagnostic module.

---

## ⚖️ License
Distributed under the MIT License. See `LICENSE` for more information.

---

*Made with 🎓 and 🧠 to empower aspirants globally.*
