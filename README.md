# Nexora

AI mock interview practice — practice the interview, not just the answers.

Nexora is a frontend challenge submission for the Acdyon Technologies "Build It Like You Mean It" challenge (Part 2 — The Premium Home Page).

---

## Features

- Interactive interview demo — choose a type, answer questions, receive structured feedback
- Four interview categories: Frontend, Backend, Behavioral, System Design
- Real-time question progress tracking with smooth transitions
- Structured feedback UI with per-dimension scoring
- Mock dashboard preview showing a full session review
- Fully responsive at 390px mobile and 1440px desktop
- No fake testimonials, user counts, or company logos
- Easter egg: try the Konami code (↑↑↓↓←→←→BA)

---

## Tech Stack

- **React 19** — component model
- **TypeScript** — type safety throughout
- **Vite 8** — build tooling and dev server
- **Lucide React** — icon library
- **Vanilla CSS** — custom design system with CSS custom properties

No Tailwind. No component libraries. No backend. No AI API.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build

```bash
npm run build
```

Output goes to `dist/`. Preview the production build locally:

```bash
npm run preview
```

---

## Deployment

### Vercel

```bash
npx vercel --prod
```

Or connect the GitHub repository at [vercel.com](https://vercel.com) and deploy automatically. Framework preset: **Vite**.

### Netlify

Drag the `dist/` folder into [app.netlify.com/drop](https://app.netlify.com/drop), or connect the repository and set:

- Build command: `npm run build`
- Publish directory: `dist`

---

## Project Structure

```
src/
  components/       # Reusable UI components
    Button.tsx      # Button with variant/size props
    Navbar.tsx      # Sticky nav with mobile menu
    ProductPreview.tsx  # Interactive hero interview card
    Footer.tsx      # Site footer
  sections/         # Page sections
    Hero.tsx        # Hero with headline, CTA, product visual
    HowItWorks.tsx  # 3-step process explanation
    FeatureSection.tsx  # Feature cards
    InterviewDemo.tsx   # Full interactive interview flow
    DashboardPreview.tsx  # Mock feedback dashboard
    CTA.tsx         # Bottom call-to-action
  data/
    interviews.ts   # Interview types, questions, feedback data
  hooks/
    useScrollReveal.ts  # IntersectionObserver-based reveal
  App.tsx           # Root component
  main.tsx          # Entry point
  index.css         # Design system (tokens, utilities, animations)
```

---

## What this is not

- There is no backend
- There is no real AI
- There are no user accounts
- Feedback shown is sample data for UI demonstration purposes

This is a frontend challenge submission evaluating UI craft, product thinking, responsiveness, and code quality.
