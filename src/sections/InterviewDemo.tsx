import { useState, useCallback } from 'react';
import { ArrowRight, ChevronRight, AlertCircle, Send } from 'lucide-react';
import { interviewTypes, questionSets } from '../data/interviews';
import { analyseSession, type SessionFeedback, type Rating } from '../utils/feedbackEngine';

interface InterviewDemoProps {
  onSessionComplete: (feedback: SessionFeedback, interviewType: string) => void;
}

// ── Rating colour map ─────────────────────────────────────────────────────────
const RATING_STYLE: Record<Rating, { color: string; bg: string }> = {
  'Strong': { color: '#15803d', bg: '#dcfce7' },
  'Improving': { color: '#92400e', bg: '#fef3c7' },
  'Needs work': { color: '#991b1b', bg: '#fee2e2' },
};

type DemoPhase = 'select' | 'interview' | 'feedback';

export function InterviewDemo({ onSessionComplete }: InterviewDemoProps) {
  const [phase, setDemoPhase] = useState<DemoPhase>('select');
  const [selectedType, setSelectedType] = useState('frontend');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [allAnswers, setAllAnswers] = useState<string[]>([]);
  const [transitioning, setTransitioning] = useState(false);
  const [feedback, setFeedback] = useState<SessionFeedback | null>(null);

  const questions = questionSets[selectedType] || [];
  const current = questions[questionIndex];

  const startInterview = useCallback(() => {
    setQuestionIndex(0);
    setCurrentAnswer('');
    setError(null);
    setAllAnswers([]);
    setFeedback(null);
    setDemoPhase('interview');
  }, []);

  const handleNext = useCallback(() => {
    const finalAnswer = currentAnswer.trim();
    if (finalAnswer.split(/\s+/).filter(w => w.length > 0).length < 10) {
      setError('Please provide a slightly more detailed answer (at least 10 words).');
      return;
    }

    const saved = [...allAnswers, finalAnswer];
    setAllAnswers(saved);

    if (questionIndex < questions.length - 1) {
      setTransitioning(true);
      setTimeout(() => {
        setQuestionIndex((i) => i + 1);
        setCurrentAnswer('');
        setError(null);
        setTransitioning(false);
      }, 300);
    } else {
      // Run analysis on ALL collected answers
      const result = analyseSession(saved, selectedType);
      setFeedback(result);
      setDemoPhase('feedback');
      // Notify parent with real results
      onSessionComplete(result, selectedType);
    }
  }, [allAnswers, currentAnswer, questionIndex, questions.length, selectedType, onSessionComplete]);

  const resetDemo = useCallback(() => {
    setDemoPhase('select');
    setQuestionIndex(0);
    setCurrentAnswer('');
    setError(null);
    setAllAnswers([]);
    setFeedback(null);
  }, []);

  const wordCount = currentAnswer.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const canProceed = wordCount >= 10;

  return (
    <section
      id="practice"
      aria-label="Interactive interview practice demo"
      className="section"
      style={{
        background: 'var(--bg-subtle)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }} data-reveal>
          <span className="eyebrow">Try it yourself</span>
          <h2 className="heading-lg" style={{ marginTop: 12, marginBottom: 16 }}>
            A practice session in three steps
          </h2>
          <p className="body-lg" style={{ maxWidth: 520, margin: '0 auto' }}>
            Select an interview type, answer the questions genuinely, and get feedback
            based on what you actually wrote.
          </p>
        </div>

        <div style={{ maxWidth: 680, margin: '0 auto' }} data-reveal data-delay="100">

          {/* ── Step 1: Select type ───────────────────────────────────────── */}
          {phase === 'select' && (
            <div className="card" style={{ padding: 32 }}>
              <div
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: 20,
                }}
              >
                Step 1 — Choose your interview type
              </div>

              <div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 24 }}
                className="interview-type-grid"
              >
                {interviewTypes.map((type) => (
                  <button
                    key={type.id}
                    id={`interview-type-${type.id}`}
                    onClick={() => setSelectedType(type.id)}
                    aria-pressed={selectedType === type.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '14px 16px',
                      borderRadius: 'var(--radius-md)',
                      border: `1.5px solid ${selectedType === type.id ? 'var(--accent)' : 'var(--border)'}`,
                      background: selectedType === type.id ? 'var(--accent-subtle)' : 'var(--bg-surface)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                      transition: 'border-color 0.18s ease, background 0.18s ease',
                    }}
                  >
                    <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: 1 }} aria-hidden="true">
                      {type.icon}
                    </span>
                    <div>
                      <div
                        style={{
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          color: selectedType === type.id ? 'var(--accent)' : 'var(--text-primary)',
                          marginBottom: 2,
                        }}
                      >
                        {type.label}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', lineHeight: 1.4 }}>
                        {type.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                id="demo-start-btn"
                onClick={startInterview}
                aria-label={`Start ${interviewTypes.find((t) => t.id === selectedType)?.label} interview`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  width: '100%',
                  padding: '13px 24px',
                  background: 'var(--accent)',
                  color: '#fff',
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'inherit',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.18s ease, transform 0.1s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-hover)';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                }}
              >
                Begin practice session
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* ── Step 2: Interview ─────────────────────────────────────────── */}
          {phase === 'interview' && current && (
            <div className="card" style={{ padding: 32 }}>
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    color: 'var(--text-tertiary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {interviewTypes.find((t) => t.id === selectedType)?.label}
                </div>
                <span
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-tertiary)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {questionIndex + 1} / {questions.length}
                </span>
              </div>

              {/* Progress bar */}
              <div
                style={{
                  height: 3,
                  background: 'var(--border)',
                  borderRadius: 2,
                  marginBottom: 24,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${((questionIndex + 1) / questions.length) * 100}%`,
                    background: 'var(--accent)',
                    borderRadius: 2,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>

              {/* Question */}
              <div
                key={questionIndex}
                style={{
                  opacity: transitioning ? 0 : 1,
                  transform: transitioning ? 'translateX(-12px)' : 'translateX(0)',
                  transition: 'opacity 0.3s ease, transform 0.3s ease',
                }}
              >
                <p
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    lineHeight: 1.5,
                    letterSpacing: '-0.01em',
                    marginBottom: 16,
                  }}
                >
                  {current.question}
                </p>

                {current.hint && (
                  <div
                    style={{
                      background: 'var(--accent-subtle)',
                      border: '1px solid var(--accent-border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '8px 12px',
                      marginBottom: 20,
                    }}
                  >
                    <span style={{ fontSize: '0.8125rem', color: 'var(--accent)', fontWeight: 500 }}>
                      💡 {current.hint}
                    </span>
                  </div>
                )}

                {/* Answer box */}
                <div style={{ position: 'relative', marginBottom: 24 }}>
                  {error && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        padding: '10px 12px',
                        background: '#fee2e2',
                        border: '1px solid #fecaca',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: 16,
                      }}
                    >
                      <AlertCircle size={16} color="#991b1b" style={{ flexShrink: 0, marginTop: 2 }} />
                      <p style={{ fontSize: '0.875rem', color: '#991b1b', lineHeight: 1.5 }}>{error}</p>
                    </div>
                  )}

                  <textarea
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    style={{
                      width: '100%',
                      minHeight: 180,
                      padding: '20px',
                      background: 'var(--bg-surface)',
                      border: '1.5px solid var(--border)',
                      borderRadius: 'var(--radius-lg)',
                      color: 'var(--text-primary)',
                      fontSize: '1rem',
                      lineHeight: 1.6,
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
                      transition: 'border-color 0.2s ease',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
                  />

                  {/* Word count */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      marginTop: 8,
                      fontSize: '0.75rem',
                      color: canProceed ? 'var(--text-tertiary)' : '#dc2626',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                    aria-live="polite"
                  >
                    {wordCount} words
                    {!canProceed && wordCount > 0 && ' — (minimum 10 required)'}
                  </div>

                  {/* Submit Button */}
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
                    <button
                      onClick={handleNext}
                      disabled={!canProceed}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 10,
                        padding: '14px 32px',
                        background: canProceed ? 'var(--gradient-primary)' : 'var(--bg-subtle)',
                        color: canProceed ? '#fff' : 'var(--text-tertiary)',
                        borderRadius: '100px',
                        fontSize: '1rem',
                        fontWeight: 600,
                        boxShadow: canProceed ? '0 8px 24px rgba(139, 92, 246, 0.4)' : 'none',
                        cursor: canProceed ? 'pointer' : 'not-allowed',
                        border: '1px solid',
                        borderColor: canProceed ? 'transparent' : 'var(--border)',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Send size={18} />
                      {questionIndex === questions.length - 1 ? 'Finish & See Results' : 'Submit Answer'}
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <button
                    onClick={resetDemo}
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-tertiary)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      padding: '6px 0',
                    }}
                    aria-label="Restart the demo"
                  >
                    ← Restart
                  </button>
                  <button
                    id="demo-next-btn"
                    onClick={handleNext}
                    disabled={!canProceed}
                    aria-label={
                      questionIndex < questions.length - 1
                        ? 'Submit answer and go to next question'
                        : 'Submit answer and see feedback'
                    }
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '11px 22px',
                      background: canProceed ? 'var(--accent)' : 'var(--border)',
                      color: canProceed ? '#fff' : 'var(--text-tertiary)',
                      borderRadius: 'var(--radius-md)',
                      fontFamily: 'inherit',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      border: 'none',
                      cursor: canProceed ? 'pointer' : 'not-allowed',
                      transition: 'background 0.18s ease',
                    }}
                  >
                    {questionIndex < questions.length - 1 ? 'Next question' : 'See feedback'}
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── Step 3: Feedback ──────────────────────────────────────────── */}
          {phase === 'feedback' && feedback && (
            <div
              className="card"
              style={{ padding: 32, animation: 'fadeUp 0.4s ease forwards' }}
            >
              <div
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: 6,
                }}
              >
                Session complete
              </div>
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                  marginBottom: 4,
                }}
              >
                Here's how your session looked
              </h3>
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-tertiary)',
                  marginBottom: 24,
                }}
              >
                Based on your actual answers — not sample data.
              </p>

              {/* Dimension scores */}
              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    marginBottom: 12,
                  }}
                >
                  Overall feedback
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {feedback.dimensions.map((d) => {
                    const style = RATING_STYLE[d.rating];
                    return (
                      <div
                        key={d.dimension}
                        style={{
                          padding: '10px 14px',
                          background: 'var(--bg-subtle)',
                          borderRadius: 'var(--radius-sm)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 4,
                          }}
                        >
                          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                            {d.dimension}
                          </span>
                          <span
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              color: style.color,
                              background: style.bg,
                              padding: '3px 10px',
                              borderRadius: 100,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.rating}
                          </span>
                        </div>
                        {/* Specific note per dimension */}
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
                          {d.note}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Two-col: strengths + improvements */}
              <div
                style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}
                className="feedback-two-col"
              >
                {/* Strengths */}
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
                  {feedback.strengths.map((s) => (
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

                {/* Improvements */}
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
                    Focus next time
                  </div>
                  {feedback.improvements.map((s) => (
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

              <button
                id="demo-practice-again-btn"
                onClick={resetDemo}
                aria-label="Practice another interview type"
                style={{
                  width: '100%',
                  padding: '12px 20px',
                  background: 'var(--accent)',
                  color: '#fff',
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'inherit',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-hover)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)';
                }}
              >
                Practice again
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 520px) {
          .interview-type-grid { grid-template-columns: 1fr !important; }
          .feedback-two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
