import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { FeatureSection } from './sections/FeatureSection';
import { InterviewDemo } from './sections/InterviewDemo';
import { DashboardPreview } from './sections/DashboardPreview';
import { CTA } from './sections/CTA';
import { type SessionFeedback } from './utils/feedbackEngine';
import { SpidermanScroll } from './components/SpidermanScroll';
import { EasterEgg } from './components/EasterEgg';
import { AnimatedBackground } from './components/AnimatedBackground';
import { useScrollReveal } from './hooks/useScrollReveal';
import './index.css';

function App() {
  // Shared session result — set by InterviewDemo, consumed by DashboardPreview
  const [lastSession, setLastSession] = useState<SessionFeedback | null>(null);
  const [lastSessionType, setLastSessionType] = useState<string>('');

  const handleSessionComplete = (feedback: SessionFeedback, interviewType: string) => {
    setLastSession(feedback);
    setLastSessionType(interviewType);
    // Scroll to the dashboard section after a brief pause
    setTimeout(() => {
      document.querySelector('#feedback')?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  // Scroll reveal handles fading elements in and out repeatedly on scroll
  useScrollReveal();



  return (
    <>
      <Navbar />

      <main id="main-content">
        <Hero />

        <div style={{ position: 'relative' }}>
          <AnimatedBackground />
          <HowItWorks />
          <FeatureSection />
          <InterviewDemo onSessionComplete={handleSessionComplete} />
        </div>

        <DashboardPreview session={lastSession} interviewType={lastSessionType} />
        <CTA />
      </main>

      <Footer />



      <SpidermanScroll />
      <EasterEgg />
    </>
  );
}

export default App;
