import { useEffect, useState } from 'react';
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

  // Scroll reveal
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseInt(el.dataset.delay || '0', 10);
            setTimeout(() => el.classList.add('revealed'), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);



  return (
    <>
      <Navbar />

      <main id="main-content">
        <Hero />
        <HowItWorks />
        <FeatureSection />
        <InterviewDemo onSessionComplete={handleSessionComplete} />
        <DashboardPreview session={lastSession} interviewType={lastSessionType} />
        <CTA />
      </main>

      <Footer />



      <SpidermanScroll />
    </>
  );
}

export default App;
