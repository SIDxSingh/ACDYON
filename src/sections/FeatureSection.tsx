import { MessageSquare, BarChart2, RefreshCw } from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Realistic practice',
    description:
      'Answer questions that mirror the kind of conversations you\'ll have in an actual interview — not generic trivia.',
    detail: 'Questions are grouped by role and interview style so your practice is focused, not scattered.',
  },
  {
    icon: BarChart2,
    title: 'Structured feedback',
    description:
      'Receive feedback that goes beyond "good" or "bad." Understand how you scored on clarity, technical depth, and structure.',
    detail: 'Each dimension is scored separately so you can see exactly where your answer fell short.',
  },
  {
    icon: RefreshCw,
    title: 'Focused improvement',
    description:
      'Turn feedback into your next practice session. Each session builds on the last.',
    detail: 'Practice the same type again with fresh questions. Improvement requires repetition.',
  },
];

export function FeatureSection() {
  return (
    <section
      id="product"
      aria-label="Product features"
      className="section"
      style={{ background: 'var(--bg)' }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }} data-reveal>
          <span className="eyebrow">What you get</span>
          <h2
            className="heading-lg"
            style={{ marginTop: 12, marginBottom: 16 }}
          >
            Practice with a purpose
          </h2>
          <p className="body-lg" style={{ maxWidth: 480, margin: '0 auto' }}>
            Nexora is built around one idea: structured repetition, not random practice.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}
          className="feature-grid"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                data-reveal
                data-delay={String(i * 80)}
                className="card feature-card"
                style={{
                  padding: '28px 28px 24px',
                  transition: 'box-shadow 0.2s ease, transform 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = 'var(--shadow-md)';
                  el.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.boxShadow = 'var(--shadow-sm)';
                  el.style.transform = 'translateY(0)';
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: 'var(--accent-subtle)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 18,
                  }}
                  aria-hidden="true"
                >
                  <Icon size={20} color="var(--accent)" strokeWidth={1.75} />
                </div>

                <h3
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.02em',
                    marginBottom: 10,
                  }}
                >
                  {feature.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 12 }}>
                  {feature.description}
                </p>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-tertiary)',
                    lineHeight: 1.6,
                    paddingTop: 12,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  {feature.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .feature-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 640px) {
          .feature-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 641px) and (max-width: 900px) {
          .feature-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
