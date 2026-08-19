<div align="center">

# 🌌 Nexora

**Practice with purpose. Built for the Acdyon Technologies Frontend Challenge.**

[**🚀 View Live Demo**](https://acdyon-delta.vercel.app/)

*A premium, high-contrast, dark-mode landing page designed to stand out.* ✨

---
</div>

## 📖 Overview

**Nexora** is an AI-powered mock interview simulator wrapped in a stunning premium aesthetic. Designed specifically for **Part 2 of the Acdyon Technologies Engineering Frontend Challenge** ("Build It Like You Mean It"), this project completely avoids generic templates in favor of a bespoke, dynamic, and ultra-responsive user experience. 🎨

It's not just a landing page; it's an interactive journey showcasing what frontend engineering can look like when blazing-fast performance meets world-class design. 🚀

---

## ✨ Features

- 🎭 **Interactive Hero Demo**: Forget boring screenshots! The hero section features an interactive 3D-tilting card that simulates a user typing a perfect technical answer in real-time, instantly rendering beautiful performance metrics via a custom feedback engine.
- 💻 **Interactive Interview Practice**: Users can actually test the platform. Select an interview track, answer a question in the sleek text area, and get instant, algorithmic feedback on your strengths and areas for improvement.
- 🌌 **Deep Space × Neon Aesthetics**: A bespoke design system built from scratch without massive CSS frameworks. Features subtle violet/cyan neon glows, glassmorphic overlays, and a starry background noise texture.
- 🎢 **Kinetic Typography & Animations**: The navigation bar drops in seamlessly on load, desktop links feature expanding glowing underlines on hover, and mobile menus cascade perfectly with tailored CSS cubic-bezier transitions.
- 📱 **Flawless Responsiveness**: Meticulously constrained layouts ensure the experience is identical and uncompromised, whether viewed on a tiny mobile screen or a massive ultrawide monitor.

---

## 🛠️ Tech Stack

This project was built focusing on modern paradigms and zero bloat:

- **⚛️ Core**: React 19 (Hooks, optimized state management)
- **📘 Language**: TypeScript (Strict mode, interface-driven design)
- **⚡ Tooling**: Vite (Lightning-fast HMR and optimized production builds)
- **🎨 Styling**: Vanilla CSS (`index.css`) — Total control over CSS variables, gradients, and keyframe animations without the overhead of heavy utility classes.
- **🖼️ Icons**: Lucide React

---

## 📁 Project Structure

```text
src/
├── assets/             # Static assets like images and SVGs
├── components/         # Reusable UI components (Navbar, Button, ProductPreview, etc.)
├── data/               # Mock data and constants (interviews.ts)
├── hooks/              # Custom React hooks (useScrollReveal, etc.)
├── sections/           # Large page sections (Hero, FeatureSection, InterviewDemo, etc.)
├── utils/              # Helper functions and business logic (feedbackEngine.ts)
├── App.tsx             # Root component that assembles the sections
├── index.css           # Global styles and bespoke CSS system
└── main.tsx            # Application entry point
```

---

## 🎯 Easter Eggs

Because building UI should be fun, Nexora includes a few hidden gems:
- 🔄 **Do A Barrel Roll**: Type `doabarrelroll` anywhere on the page, and watch the entire DOM execute a buttery-smooth 360-degree spin! 
- 🕷️ **Spiderman**: Scroll down into the footer and keep an eye out for a friendly web-slinging visitor dropping in from the top of the viewport.

---

## 🚦 Local Setup

Want to run Nexora locally? It takes less than 30 seconds.

```bash
# 1. Clone the repository
git clone https://github.com/SIDxSingh/ACDYON.git

# 2. Navigate to the directory
cd ACDYON

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser, and enjoy the magic! 🎉

---

<div align="center">
  <i>Designed and engineered by Siddharth Singh.</i><br/>
  <a href="https://www.linkedin.com/in/sidd06/">💼 LinkedIn</a> • <a href="https://github.com/SIDxSingh">👨‍💻 GitHub</a>
</div>
