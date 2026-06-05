# 🎮 MATH.AI — Next-Generation AI Math Challenge Arena

**MATH.AI** is a high-fidelity, gamified web platform designed to test mathematics proficiency through dynamic, real-time AI-generated challenges. Powered by a modern tech stack and optimized for an immersive gaming experience, it replaces boring traditional quizzes with high-stakes, animated math battle arenas.

---

## 🚀 Key Features

### 🧠 1. AI Infinite Mode

- **Dynamic Generation:** Endless mathematical problems calibrated on the fly using advanced AI models.
- **Real-time Feedback:** Instantly renders options with micro-animations, neon accent alerts, and state-locked choice confirmation.
- **Smart XP Bank:** Automatic client-state storage and secure server-side database syncing for competitive points tracking.

### ⚡ 2. High-Stakes Daily Arena

- **One Shot, Every 24h:** A single, curated challenge customized explicitly to the player's selected syllabus.
- **Streak Maintenance:** Massive score bonuses for maintaining daily engagement and flawless runs.

### 🎨 3. Immersive Console Dashboard & HUD

- **Gamer-Centric UI:** Sleek glassmorphism dashboards built using custom Tailwind CSS layers and premium dark-ambient lighting overlays.
- **Flawless Math Rendering:** Full support for complex algebraic and mathematical syntax, seamlessly parsed into clean visual equations using `ReactMarkdown`, `remark-math`, and `rehype-katex`.
- **Zero Browser Modals:** Traditional alerts are replaced with custom gaming dialogue screens (e.g., _"Abandon Mission?"_) to preserve screen immersion.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework:** Next.js (App Router, Client/Server Component architecture)
- **Styling & Animation:** Tailwind CSS, Lucide React (Icons)
- **Mathematical Parsing:** `react-markdown`, `remark-math`, `rehype-katex` (KaTeX styling layout)
- **Backend Integration:** Next.js API Routes (Serverless routing mechanics)
- **Data Fetching & State Sync:** Axios, React State Hooks (`useState`, `useEffect`, `useCallback`), `localStorage` sync engine

---

## 📁 Repository Structure

```text
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── questions/
│   │       │   └── generate/route.js   # Dynamic AI prompt generation
│   │       ├── update-score/route.js    # Secure XP calculation sync
│   │       └── profile/route.js         # Real-time player dashboard query
│   ├── components/
│   │   └── game/
│   │       ├── GameSetup.jsx            # Dynamic grade & chapter setup
│   │       └── GameOverScreen.jsx       # Final XP & restart view
│   ├── game/
│   │   ├── infinite/
│   │   │   └── page.jsx                 # Active Infinite Arena file
│   │   ├── daily/
│   │   │   └── page.jsx                 # Daily Match arena view
│   │   └── page.jsx                     # Core Player Dashboard Hub
│   ├── layout.js
│   └── page.js                          # Welcome/Auth Gateway
```
