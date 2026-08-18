import { ArrowRight } from 'lucide-react';

export function CTA() {
  const scrollToPractice = () => {
    document.querySelector('#practice')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Call to action"
      className="section"
      style={{ background: 'var(--bg)' }}
    >
      <div className="container">
        <div
          data-reveal
          style={{
            maxWidth: 640,
            margin: '0 auto',
            textAlign: 'center',
            padding: '64px 32px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <span className="eyebrow" style={{ marginBottom: 16, display: 'block' }}>
            Start today
          </span>
          <h2 className="heading-lg" style={{ marginBottom: 16 }}>
            Practice with purpose.
          </h2>
          <p className="body-lg" style={{ maxWidth: 420, margin: '0 auto 32px' }}>
            Turn interview practice into a repeatable process. One session at a time.
          </p>
          <button
            id="final-cta-btn"
            onClick={scrollToPractice}
            aria-label="Start a practice interview session"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 28px',
              background: 'var(--accent)',
              color: '#fff',
              borderRadius: 'var(--radius-md)',
              fontFamily: 'inherit',
              fontSize: '1rem',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.18s ease, transform 0.1s ease, box-shadow 0.18s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'var(--accent-hover)';
              el.style.transform = 'translateY(-2px)';
              el.style.boxShadow = '0 6px 20px rgba(91,79,255,0.35)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = 'var(--accent)';
              el.style.transform = 'translateY(0)';
              el.style.boxShadow = 'none';
            }}
          >
            Start practicing
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
