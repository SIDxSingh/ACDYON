export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Choose your interview',
      description:
        'Select the role and interview style you want to practice — frontend, backend, behavioral, or system design.',
    },
    {
      number: '02',
      title: 'Take the interview',
      description:
        'Answer realistic questions in a focused environment that resembles an actual interview conversation.',
    },
    {
      number: '03',
      title: 'Understand your gaps',
      description:
        'Review structured feedback across clarity, depth, and structure. See exactly where to improve next.',
    },
  ];

  return (
    <section
      id="how-it-works"
      aria-label="How Nexora works"
      className="section"
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }} data-reveal>
          <span className="eyebrow">How it works</span>
          <h2
            className="heading-lg"
            style={{ marginTop: 12, marginBottom: 16, maxWidth: 480, margin: '12px auto 16px' }}
          >
            From zero to prepared in three steps
          </h2>
          <p className="body-lg" style={{ maxWidth: 480, margin: '0 auto' }}>
            Nexora turns interview practice into a repeatable process — not a one-time event.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
          }}
          className="how-it-works-grid"
        >
          {steps.map((step, i) => (
            <div
              key={step.number}
              data-reveal
              data-delay={String(i * 100)}
              style={{ position: 'relative' }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="step-connector"
                  style={{
                    position: 'absolute',
                    top: 20,
                    right: -13,
                    width: 25,
                    height: 1,
                    background: 'var(--border)',
                    zIndex: 0,
                  }}
                />
              )}

              <div
                style={{
                  paddingTop: 28,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '1.5px solid var(--border)',
                    background: 'var(--bg-surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      color: 'var(--accent)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {step.number}
                  </span>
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
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .how-it-works-grid {
          grid-template-columns: repeat(3, 1fr);
        }
        @media (max-width: 640px) {
          .how-it-works-grid {
            grid-template-columns: 1fr !important;
          }
          .step-connector {
            display: none !important;
          }
        }
        @media (min-width: 641px) and (max-width: 900px) {
          .how-it-works-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
