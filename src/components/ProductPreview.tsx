import { useState, useCallback, useRef } from 'react';
import { Play, ChevronRight } from 'lucide-react';
import { questionSets } from '../data/interviews';
import { analyseSession, type Rating } from '../utils/feedbackEngine';

const RATING_STYLE: Record<Rating, string> = {
  'Strong': 'badge-green',
  'Improving': 'badge-amber',
  'Needs work': 'badge-red',
};

type Phase = 'idle' | 'simulating' | 'feedback' | 'overall-feedback';

const IDEAL_ANSWER = "I would optimize the React application by first identifying performance bottlenecks using the React Profiler. Then, I'd implement useMemo and useCallback to prevent unnecessary re-renders, and ensure state is localized to the components that actually need it. For large lists, I would definitely add virtual scrolling.";

export function ProductPreview() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [transcript, setTranscript] = useState('');
  const [feedbackData, setFeedbackData] = useState<ReturnType<typeof analyseSession> | null>(null);
  const [overallFeedbackData, setOverallFeedbackData] = useState<ReturnType<typeof analyseSession> | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const allAnswersRef = useRef<string[]>([]);

  // For 3D Tilt
  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4; 
    const rotateY = ((x - centerX) / centerX) * 4;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    cardRef.current.style.transition = 'none'; 
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    cardRef.current.style.transition = 'transform 0.5s var(--ease-spring)';
  }, []);

  const questions = questionSets.frontend;
  const current = questions[questionIndex];
  const total = questions.length;
  const progress = ((questionIndex + 1) / total) * 100;

  const simulateDemo = useCallback(() => {
    setPhase('simulating');
    setTranscript('');
    
    let i = 0;
    const interval = setInterval(() => {
      setTranscript(IDEAL_ANSWER.slice(0, i));
      i += 3; // Type 3 characters at a time for speed
      if (i > IDEAL_ANSWER.length) {
        clearInterval(interval);
        setTranscript(IDEAL_ANSWER);
        
        // Show feedback after a brief pause
        setTimeout(() => {
          const result = analyseSession([IDEAL_ANSWER], 'frontend');
          setFeedbackData(result);
          setPhase('feedback');
        }, 500);
      }
    }, 20);
  }, []);

  const handleNext = useCallback(() => {
    setTransitioning(true);
    setTimeout(() => {
      allAnswersRef.current.push(IDEAL_ANSWER);

      if (questionIndex === total - 1) {
        const result = analyseSession(allAnswersRef.current, 'frontend');
        setOverallFeedbackData(result);
        setPhase('overall-feedback');
      } else {
        setQuestionIndex((i) => i + 1);
        setPhase('idle');
      }

      setTranscript('');
      setFeedbackData(null);
      setTransitioning(false);
    }, 280);
  }, [total, questionIndex]);

  const handleRestart = useCallback(() => {
    setTransitioning(true);
    setTimeout(() => {
      allAnswersRef.current = [];
      setQuestionIndex(0);
      setPhase('idle');
      setTranscript('');
      setFeedbackData(null);
      setOverallFeedbackData(null);
      setTransitioning(false);
    }, 280);
  }, []);

  const wordCount = transcript.trim().split(/\s+/).filter((w) => w.length > 0).length;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="product-preview-card card"
      style={{
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.05)',
        userSelect: 'none',
        transition: 'transform 0.5s var(--ease-spring)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      aria-label="Nexora interactive preview"
    >
      {/* Browser chrome */}
      <div
        style={{
          background: 'rgba(255,255,255,0.02)',
          padding: '12px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', gap: 5 }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} aria-hidden="true" />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid rgba(255,255,255,0.05)',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)',
            borderRadius: 6,
            padding: '3px 10px',
            fontSize: '0.75rem',
            color: 'var(--text-tertiary)',
            textAlign: 'center',
          }}
        >
          nexora.app/practice
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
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
              Interactive Demo
            </div>
            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: 1 }}>
              Frontend Developer
            </div>
          </div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', fontVariantNumeric: 'tabular-nums' }}>
            {String(questionIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </div>
        </div>

        {/* Progress bar */}
        <div
          style={{ height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, marginBottom: 18, overflow: 'hidden' }}
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={total}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: 'var(--gradient-primary)',
              boxShadow: '0 0 10px rgba(6, 182, 212, 0.5)',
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
            transform: transitioning ? 'translateX(-10px)' : 'translateX(0)',
            transition: 'opacity 0.28s ease, transform 0.28s ease',
            marginBottom: 16,
          }}
        >
          <p
            style={{
              fontSize: '0.9rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.5,
              letterSpacing: '-0.01em',
            }}
          >
            "{current.question}"
          </p>
        </div>

        {/* Transcript display — idle or simulating */}
        {phase !== 'feedback' && phase !== 'overall-feedback' && (
          <div
            style={{
              minHeight: 68,
              padding: '10px 12px',
              background: 'rgba(0,0,0,0.2)',
              border: `1.5px solid ${phase === 'simulating' ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255,255,255,0.05)'}`,
              borderRadius: 'var(--radius-md)',
              marginBottom: 14,
              transition: 'border-color 0.2s ease',
              position: 'relative',
            }}
            aria-live="polite"
            aria-label="Live speech transcript"
          >
            {/* Empty / idle state */}
            {phase === 'idle' && !transcript && (
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
                Click 'Speaking demo' to see how Nexora analyzes answers…
              </span>
            )}

            {/* Transcript text */}
            {transcript && (
              <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>
                {transcript}
                {phase === 'simulating' && (
                  <span style={{ 
                    display: 'inline-block', 
                    width: '3px', 
                    height: '1em', 
                    backgroundColor: 'var(--accent)', 
                    verticalAlign: 'middle',
                    marginLeft: '4px',
                    animation: 'pulse-dot 1s infinite'
                  }} />
                )}
              </p>
            )}

            {/* Word count */}
            {wordCount > 0 && (
              <div
                style={{
                  marginTop: 6,
                  fontSize: '0.6875rem',
                  color: 'var(--text-tertiary)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {wordCount} words
              </div>
            )}
          </div>
        )}

        {/* Controls — idle only */}
        {phase === 'idle' && (
          <div style={{ display: 'flex', gap: 10, marginBottom: 4 }}>
            <button
              onClick={simulateDemo}
              aria-label="Watch Demo"
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '11px 16px',
                background: 'var(--gradient-primary)',
                color: '#fff',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'inherit',
                fontSize: '0.875rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)',
                transition: 'transform 0.1s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 16px rgba(139, 92, 246, 0.5)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 12px rgba(139, 92, 246, 0.3)';
              }}
            >
              <Play size={15} fill="currentColor" />
              Speaking demo
            </button>
          </div>
        )}

        {/* Feedback phase */}
        {phase === 'feedback' && feedbackData && (
          <div style={{ animation: 'fadeUp 0.3s ease forwards' }}>
            {/* Transcript summary */}
            <div
              style={{
                padding: '8px 12px',
                background: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: 12,
                fontSize: '0.8125rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
                fontStyle: 'italic',
                maxHeight: 64,
                overflow: 'hidden',
              }}
            >
              "{transcript.trim().slice(0, 140)}{transcript.length > 140 ? '…' : ''}"
            </div>

            {/* Dimension scores */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
              {feedbackData.dimensions.slice(0, 3).map((d) => {
                const s = RATING_STYLE[d.rating];
                return (
                  <div
                    key={d.dimension}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '7px 10px',
                      background: 'var(--bg-subtle)',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                        {d.dimension}
                      </span>
                      <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: 1 }}>
                        {d.note}
                      </p>
                    </div>
                    <span className={`badge ${s}`} style={{ flexShrink: 0 }}>
                      {d.rating}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleNext}
              aria-label="Try next question"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                width: '100%',
                padding: '10px 16px',
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--text-primary)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'inherit',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.18s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)'; }}
            >
              {questionIndex === total - 1 ? 'See Overall Feedback' : 'Next question'} <ChevronRight size={14} />
            </button>
          </div>
        )}

        {/* Overall Feedback phase */}
        {phase === 'overall-feedback' && overallFeedbackData && (
          <div style={{ animation: 'fadeUp 0.3s ease forwards' }}>
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 4 }}>Overall Feedback</h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>You've completed all {total} questions. Here is your holistic evaluation.</p>
            </div>

            {/* Dimension scores */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
              {overallFeedbackData.dimensions.slice(0, 3).map((d) => {
                const s = RATING_STYLE[d.rating];
                return (
                  <div
                    key={d.dimension}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '7px 10px',
                      background: 'var(--bg-subtle)',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                        {d.dimension}
                      </span>
                      <p style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)', marginTop: 1 }}>
                        {d.note}
                      </p>
                    </div>
                    <span className={`badge ${s}`} style={{ flexShrink: 0 }}>
                      {d.rating}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Strengths & Improvements */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
              <div>
                <h4 style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', marginBottom: 6 }}>Strengths</h4>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {overallFeedbackData.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', marginBottom: 6 }}>Areas to Improve</h4>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {overallFeedbackData.improvements.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={handleRestart}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                width: '100%',
                padding: '10px 16px',
                background: 'var(--gradient-primary)',
                color: '#fff',
                border: 'none',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'inherit',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'transform 0.1s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 16px rgba(139, 92, 246, 0.5)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 12px rgba(139, 92, 246, 0.3)';
              }}
            >
              Start Again
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }
      `}</style>
    </div>
  );
}
