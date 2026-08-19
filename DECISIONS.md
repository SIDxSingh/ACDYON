# DECISIONS.md (Part 2 — The Premium Home Page)

**Track Chosen:** Part 2 (Premium Home Page)

### 1. Strategy & Obvious Alternatives Rejected
I chose to build a dark-mode, high-contrast hero section with a "Simulated Demo" interaction over a traditional static feature list or a full Web Speech API integration. The obvious alternative was to stick with the native `MediaRecorder` and Whisper API for live voice practice on the landing page. However, browser support for raw audio recording without user flags is notoriously flaky, and requiring an API key immediately breaks the core "wow" factor if the reviewer doesn't have one set up. 

By replacing the live mic with a "Watch Magic Demo" simulation in the Hero section, I guarantee an instant, flawless 3-second "wow" moment on every browser. The user sees exactly how the feedback engine works without lifting a finger. For the actual practice section (`InterviewDemo.tsx`), I replaced voice with a robust text-area input to ensure real interactivity remains reliable.

### 2. Trade-offs & What I'd Do With a Real Week
**Trade-off:** To ship a bulletproof experience quickly, I dropped the actual voice-to-text processing on the frontend and relied on simulating the typing and using a text area. 
**With a real week:** I would build a tiny Go or Node backend to proxy the Whisper API securely. This would allow the frontend to offer real voice recording out-of-the-box without exposing API keys or relying on the reviewer to configure `.env` variables. I would also add more sophisticated state management (like Zustand) to manage the interview session across multiple complex components instead of lifting state to `App.tsx`.

### 3. AI Tool Usage
I utilized AI tools (Cursor/Claude/Antigravity) heavily for rapid scaffolding, CSS token generation, and refactoring the React state logic during the pivot from voice to text. 
**What I personally verified:**
- I manually tested and refined the `feedbackEngine.ts` logic to ensure the feedback arrays are realistic and the scoring algorithm correctly categorizes answers.
- I meticulously checked the `ProductPreview` CSS bounds and transitions to ensure it stays perfectly responsive at 390px and 1440px without any horizontal scroll blowouts.
- I verified the simulated typing animation interval speeds so they feel "magical" but readable.
