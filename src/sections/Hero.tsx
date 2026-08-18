import { ArrowRight, ChevronRight } from 'lucide-react';
import { Button } from '../components/Button';
import { ProductPreview } from '../components/ProductPreview';

export function Hero() {
  const scrollToPractice = () => {
    document.querySelector('#practice')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToHowItWorks = () => {
    document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Hero section"
      style={{
        paddingTop: 'clamp(96px, 14vw, 140px)',
        paddingBottom: 'clamp(64px, 8vw, 96px)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Subtle background accent blob — purely decorative */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: 'clamp(300px, 40vw, 560px)',
          height: 'clamp(300px, 40vw, 560px)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(91,79,255,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'accentPulse 6s ease-in-out infinite',
        }}
      />

      <div className="container">
        <div
          style={{
            display: 'grid',
            gap: '64px',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left: Text — each element animates in with a stagger */}
          <div className="hero-text">

            {/* Eyebrow */}
            <div className="hero-eyebrow-anim" style={{ marginBottom: 20 }}>
              <span className="eyebrow">Interview Practice, Reimagined</span>
            </div>

            {/* Headline */}
            <h1 className="heading-xl hero-headline-anim" style={{ marginBottom: 24 }}>
              Practice the interview.{' '}
              <span style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>
                Not just the answers.
              </span>
            </h1>

            {/* Body */}
            <p className="body-lg hero-body-anim" style={{ maxWidth: 460, marginBottom: 36 }}>
              Nexora gives you realistic interview practice and structured feedback so you can
              identify weak spots, refine your answers, and walk into your next interview
              better prepared.
            </p>

            {/* CTAs */}
            <div
              className="hero-cta-group hero-ctas-anim"
              style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}
            >
              <Button
                variant="primary"
                size="lg"
                onClick={scrollToPractice}
                id="hero-start-cta"
                aria-label="Start practicing interviews with Nexora"
              >
                Start practicing
                <ArrowRight size={16} />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={scrollToHowItWorks}
                id="hero-see-how-cta"
                aria-label="See how Nexora works"
                style={{ color: 'var(--text-secondary)', gap: 4 }}
              >
                See how it works
                <ChevronRight size={16} />
              </Button>
            </div>

            {/* Stats */}
            <div
              className="hero-stats-anim"
              style={{
                marginTop: 40,
                paddingTop: 28,
                borderTop: '1px solid var(--border)',
                display: 'flex',
                gap: 32,
                flexWrap: 'wrap',
              }}
            >
              {[
                { label: 'Interview types', value: '4 categories' },
                { label: 'Structured feedback', value: 'Every session' },
                { label: 'Practice model', value: 'Built to repeat' },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {item.value}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginTop: 2 }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product preview — floats gently */}
          <div className="hero-visual hero-card-float">
            <ProductPreview />
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          grid-template-columns: 1fr 1fr;
          gap: 64px;
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .hero-text {
            text-align: center;
          }
          .hero-visual {
            max-width: 480px;
            margin: 0 auto;
          }
          /* On mobile, stop float so it doesn't look jarring */
          .hero-card-float {
            animation:
              heroBody 0.7s var(--ease-out) 0.35s forwards !important;
          }
        }
        @media (max-width: 480px) {
          .hero-cta-group {
            flex-direction: column;
            align-items: center;
          }
          .hero-cta-group .btn {
            width: 100%;
            max-width: 280px;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
