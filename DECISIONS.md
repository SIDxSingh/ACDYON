# DECISIONS.md

## Why this design/implementation strategy?

I chose React + TypeScript + Vite over Next.js because this challenge requires a static homepage — no server-side rendering, no routing complexity, no edge functions. Vite gives a faster local dev loop and a simpler production build for a Vercel/Netlify deploy. Adding Next.js would have been architectural overhead with no benefit.

For styling, I chose vanilla CSS custom properties over Tailwind. The assignment required a carefully crafted visual identity. A hand-written design system with CSS tokens gave me precise control over spacing, color, radius, and shadow without fighting utility-class conventions. Every visual decision is explicit and legible in the source.

The product preview in the hero is interactive by design — not decoration. The assignment explicitly requires showing the product, not describing it. A static mockup screenshot would have satisfied the letter of the brief but not its intent. The three-phase interaction (idle → recording → done) communicates the product loop immediately.

I rejected fake social proof (testimonials, user counts, logos) entirely. The brief is explicit about this, and I agree with the reasoning: a product that has to borrow credibility through fabricated numbers isn't communicating real value.

---

## One trade-off made under the time limit

I used client-side local state for the interview demo instead of building any backend or persistence layer. There is no real AI, no saved sessions, and no user accounts. The feedback shown is sample data — clearly presented as such in the UI.

With a real week, I would connect the interview flow to a backend (likely a lightweight API with an LLM integration), add session persistence, and make the feedback genuinely dynamic based on the user's typed answer. The UI scaffolding is already built to support this transition — the feedback component just needs real data flowing into it.

---

## Where AI tools were used

AI assistance (Antigravity / Claude) was used for initial component scaffolding, CSS token architecture suggestions, and implementation structure. I personally reviewed the generated code, restructured the component architecture, adjusted the visual design decisions (color palette, spacing, typography scale), rewrote the copy to comply with the honesty requirements, verified responsive behavior at 390px and 1440px, and tested all interactive states. The product logic, data structure, and interaction model reflect intentional product thinking, not generated defaults.
