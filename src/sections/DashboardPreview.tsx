import { type SessionFeedback, type Rating } from '../utils/feedbackEngine';
import { interviewTypes } from '../data/interviews';

interface DashboardPreviewProps {
  session: SessionFeedback | null;
  interviewType: string;
}

const RATING_STYLE: Record<Rating, { color: string; bg: string; pct: number }> = {
  'Strong':     { color: '#15803d', bg: '#dcfce7', pct: 82 },
  'Improving':  { color: '#92400e', bg: '#fef3c7', pct: 52 },
  'Needs work': { color: '#991b1b', bg: '#fee2e2', pct: 22 },
};

export function DashboardPreview({ session, interviewType }: DashboardPreviewProps) {
  const typeLabel =
    interviewTypes.find((t) => t.id === interviewType)?.label ?? 'Interview';

  return (
    <section
      id="feedback"
      aria-label="Feedback dashboard"
      className="section"
      style={{
        background: 'var(--bg-subtle)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '64px',
            alignItems: 'center',
          }}
          className="dashboard-grid"
        >
          {/* Left: Copy */}
          <div data-reveal>
            <span className="eyebrow">Structured feedback</span>
            <h2 className="heading-lg" style={{ marginTop: 12, marginBottom: 20 }}>
              See what's working.
              <br />
              <span style={{ color: 'var(--text-secondary)' }}>Find what needs work.</span>
            </h2>
            <p className="body-lg" style={{ marginBottom: 24 }}>
              After every session, you get a breakdown of your performance across key
              dimensions. No vague impressions — just clear, actionable feedback.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                'Clarity of explanation',
                'Technical accuracy and depth',
                'Answer structure and flow',
                'Use of concrete examples',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'var(--accent)',
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  />
                  <span style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard card */}
          <div data-reveal data-delay="100">
            <div
              className="card"
              style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}
              aria-label={session ? 'Your last session results' : 'Example feedback dashboard'}
            >
              {/* Header */}
              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--border)',
                  background: 'var(--bg-surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      color: 'var(--text-tertiary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {session ? 'Your session results' : 'Interview review'}
                  </div>
                  <div
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginTop: 2,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {session ? `${typeLabel} · Technical` : 'Complete a session to see results'}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: session ? '#15803d' : 'var(--text-tertiary)',
                    background: session ? '#dcfce7' : 'var(--border)',
                    padding: '3px 10px',
                    borderRadius: 100,
                  }}
                >
                  {session ? 'Complete' : 'Pending'}
                </span>
              </div>

              <div style={{ padding: '20px' }}>
                {/* Empty state */}
                {!session && (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '32px 16px',
                      color: 'var(--text-tertiary)',
                    }}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: 12 }} aria-hidden="true">📋</div>
                    <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>
                      No session yet
                    </p>
                    <p style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                      Complete a practice session above and your real feedback will appear here.
                    </p>
                    <button
                      onClick={() =>
                        document.querySelector('#practice')?.scrollIntoView({ behavior: 'smooth' })
                      }
                      style={{
                        marginTop: 20,
                        padding: '10px 20px',
                        background: 'var(--accent)',
                        color: '#fff',
                        borderRadius: 'var(--radius-md)',
                        fontFamily: 'inherit',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background 0.18s ease',
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-hover)'; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)'; }}
                      aria-label="Go to the practice section"
                    >
                      Start a session →
                    </button>
                  </div>
                )}

                {/* Real session results */}
                {session && (
                  <>
                    {/* Dimension scores */}
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--text-tertiary)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: 14,
                      }}
                    >
                      Overall feedback
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
                      {session.dimensions.map((d) => {
                        const s = RATING_STYLE[d.rating];
                        return (
                          <div key={d.dimension}>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: 5,
                              }}
                            >
                              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                {d.dimension}
                              </span>
                              <span
                                style={{
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                  color: s.color,
                                  background: s.bg,
                                  padding: '2px 8px',
                                  borderRadius: 100,
                                }}
                              >
                                {d.rating}
                              </span>
                            </div>
                            <div
                              style={{
                                height: 4,
                                background: 'var(--border)',
                                borderRadius: 2,
                                overflow: 'hidden',
                              }}
                              role="meter"
                              aria-label={`${d.dimension}: ${d.rating}`}
                            >
                              <div
                                style={{
                                  height: '100%',
                                  width: `${s.pct}%`,
                                  background: s.color,
                                  borderRadius: 2,
                                  transition: 'width 0.8s ease',
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Strengths + Improvements */}
                    <div
                      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}
                      className="feedback-two-col"
                    >
                      <div
                        style={{
                          background: 'var(--bg-subtle)',
                          borderRadius: 'var(--radius-md)',
                          padding: '12px 14px',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '0.6875rem',
                            fontWeight: 600,
                            color: '#15803d',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            marginBottom: 8,
                          }}
                        >
                          Strengths
                        </div>
                        {session.strengths.map((s) => (
                          <div
                            key={s}
                            style={{
                              display: 'flex',
                              gap: 6,
                              marginBottom: 5,
                              fontSize: '0.8125rem',
                              color: 'var(--text-secondary)',
                              lineHeight: 1.4,
                            }}
                          >
                            <span style={{ color: '#22c55e', fontWeight: 700, flexShrink: 0 }}>✓</span>
                            {s}
                          </div>
                        ))}
                      </div>

                      <div
                        style={{
                          background: 'var(--bg-subtle)',
                          borderRadius: 'var(--radius-md)',
                          padding: '12px 14px',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '0.6875rem',
                            fontWeight: 600,
                            color: 'var(--accent)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            marginBottom: 8,
                          }}
                        >
                          Improve next
                        </div>
                        {session.improvements.map((s) => (
                          <div
                            key={s}
                            style={{
                              display: 'flex',
                              gap: 6,
                              marginBottom: 5,
                              fontSize: '0.8125rem',
                              color: 'var(--text-secondary)',
                              lineHeight: 1.4,
                            }}
                          >
                            <span style={{ color: 'var(--accent)', flexShrink: 0 }}>→</span>
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Practice again */}
                    <div
                      style={{
                        padding: '12px 14px',
                        background: 'var(--accent-subtle)',
                        border: '1px solid var(--accent-border)',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, marginBottom: 2 }}>
                          Suggested next
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                          Practice again to improve
                        </div>
                      </div>
                      <button
                        id="next-practice-btn"
                        onClick={() =>
                          document.querySelector('#practice')?.scrollIntoView({ behavior: 'smooth' })
                        }
                        aria-label="Start another practice session"
                        style={{
                          padding: '7px 14px',
                          background: 'var(--accent)',
                          color: '#fff',
                          borderRadius: 'var(--radius-sm)',
                          fontFamily: 'inherit',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          border: 'none',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                          transition: 'background 0.18s ease',
                        }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-hover)'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)'; }}
                      >
                        Practice now
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-grid {
          grid-template-columns: 1fr 1fr;
          gap: 64px;
        }
        @media (max-width: 900px) {
          .dashboard-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 520px) {
          .feedback-two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
