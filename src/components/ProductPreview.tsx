import { useState, useCallback, useRef } from 'react';
import { Mic, MicOff, ChevronRight, AlertCircle } from 'lucide-react';
import { questionSets } from '../data/interviews';
import { analyseSession, type Rating } from '../utils/feedbackEngine';
import { useAudioRecorder } from '../hooks/useAudioRecorder';

const RATING_STYLE: Record<Rating, { color: string; bg: string }> = {
  'Strong':     { color: '#15803d', bg: '#dcfce7' },
  'Improving':  { color: '#92400e', bg: '#fef3c7' },
  'Needs work': { color: '#991b1b', bg: '#fee2e2' },
};

// Web Speech API type shim
interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
}
declare global {
  interface Window {
    SpeechRecognition?: new () => ISpeechRecognition;
    webkitSpeechRecognition?: new () => ISpeechRecognition;
  }
}

function getSpeechRecognition(): (new () => ISpeechRecognition) | null {
  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null;
}

type Phase = 'idle' | 'recording' | 'feedback';

export function ProductPreview() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [feedbackData, setFeedbackData] = useState<ReturnType<typeof analyseSession> | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // For Firefox text fallback
  const [fallbackText, setFallbackText] = useState('');

  // For 3D Tilt
  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Rotate slightly based on mouse position relative to center
    const rotateX = ((y - centerY) / centerY) * -4; // max -4deg to 4deg
    const rotateY = ((x - centerX) / centerX) * 4;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    cardRef.current.style.transition = 'none'; // remove transition during movement
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    cardRef.current.style.transition = 'transform 0.5s var(--ease-spring)';
  }, []);

  const recognitionRef = useRef<ISpeechRecognition | null>(null);
  const finalTranscriptRef = useRef('');

  const questions = questionSets.frontend;
  const current = questions[questionIndex];
  const total = questions.length;
  const progress = ((questionIndex + 1) / total) * 100;

  const audioRecorder = useAudioRecorder({
    onTranscription: (text) => {
      finalTranscriptRef.current += text + ' ';
      setTranscript(finalTranscriptRef.current);
      
      const finalText = finalTranscriptRef.current.trim();
      if (finalText.length < 10) {
        setError('Too little was captured. Please speak clearly for a few seconds.');
        setPhase('idle');
        return;
      }
      
      const result = analyseSession([finalText], 'frontend');
      setFeedbackData(result);
      setPhase('feedback');
    },
    onError: (err) => {
      setError(err);
      setPhase('idle');
    }
  });

  const isNativeSupported = getSpeechRecognition() !== null;
  const isSupported = true; // Now always supported via fallback

  const startRecording = useCallback(() => {
    setError(null);
    setTranscript('');
    setInterimTranscript('');
    finalTranscriptRef.current = '';

    const SpeechRecognition = getSpeechRecognition();
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let interim = '';
        let finalPart = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalPart += result[0].transcript + ' ';
          } else {
            interim += result[0].transcript;
          }
        }

        if (finalPart) {
          finalTranscriptRef.current += finalPart;
          setTranscript(finalTranscriptRef.current);
        }
        setInterimTranscript(interim);
      };

      recognition.onerror = () => {
        setError('Microphone access denied or not available. Please allow microphone access and try again.');
        setPhase('idle');
      };

      recognition.onend = () => {
        setInterimTranscript('');
      };

      recognitionRef.current = recognition;
      recognition.start();
      setPhase('recording');
    } else {
      audioRecorder.startRecording();
      setPhase('recording');
    }
  }, [audioRecorder]);

  const stopRecording = useCallback(() => {
    const SpeechRecognition = getSpeechRecognition();
    if (SpeechRecognition) {
      recognitionRef.current?.stop();
      setInterimTranscript('');

      const finalText = finalTranscriptRef.current.trim();
      if (finalText.length < 10) {
        setError('Too little was captured. Please speak clearly for a few seconds.');
        setPhase('idle');
        return;
      }

      const result = analyseSession([finalText], 'frontend');
      setFeedbackData(result);
      setPhase('feedback');
    } else {
      audioRecorder.stopRecording();
      setPhase('idle'); // Processing happens in background, UI might show idle or a processing state.
    }
  }, [audioRecorder]);

  const handleNext = useCallback(() => {
    setTransitioning(true);
    setTimeout(() => {
      setQuestionIndex((i) => (i + 1) % total);
      setPhase('idle');
      setTranscript('');
      setInterimTranscript('');
      setFeedbackData(null);
      setError(null);
      finalTranscriptRef.current = '';
      setTransitioning(false);
    }, 280);
  }, [total]);

  const wordCount = (transcript + ' ' + interimTranscript)
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="product-preview-card card"
      style={{
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border)',
        userSelect: 'none',
        transition: 'transform 0.5s var(--ease-spring)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      aria-label="Nexora voice interview preview"
    >
      {/* Browser chrome */}
      <div
        style={{
          background: 'var(--bg-subtle)',
          padding: '12px 16px',
          borderBottom: '1px solid var(--border)',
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
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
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
              Voice Interview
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
          style={{ height: 3, background: 'var(--border)', borderRadius: 2, marginBottom: 18, overflow: 'hidden' }}
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={total}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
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

        {/* Error */}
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
              marginBottom: 12,
            }}
            role="alert"
          >
            <AlertCircle size={15} color="#991b1b" style={{ flexShrink: 0, marginTop: 1 }} />
            <p style={{ fontSize: '0.8125rem', color: '#991b1b', lineHeight: 1.5 }}>{error}</p>
          </div>
        )}

        {/* Transcript display — idle or recording */}
        {phase !== 'feedback' && isSupported && (
          <div
            style={{
              minHeight: 68,
              padding: '10px 12px',
              background: 'var(--bg-subtle)',
              border: `1.5px solid ${phase === 'recording' ? '#fca5a5' : 'var(--border)'}`,
              borderRadius: 'var(--radius-md)',
              marginBottom: 14,
              transition: 'border-color 0.2s ease',
              position: 'relative',
            }}
            aria-live="polite"
            aria-label="Live speech transcript"
          >
            {/* Recording pulse ring */}
            {phase === 'recording' && (
              <span
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#ef4444',
                  display: 'inline-block',
                  animation: 'pulse-dot 1.2s ease infinite',
                }}
                aria-hidden="true"
              />
            )}

            {/* Empty / idle state */}
            {phase === 'idle' && !transcript && (
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
                Press the mic and speak your answer…
              </span>
            )}

            {/* Transcript text */}
            {(transcript || interimTranscript) && (
              <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0, paddingRight: 20 }}>
                {transcript}
                {interimTranscript && (
                  <span style={{ color: 'var(--text-tertiary)' }}>{interimTranscript}</span>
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
                {wordCount} words captured
              </div>
            )}
          </div>
        )}

        {/* Mic controls — idle + recording */}
        {phase !== 'feedback' && isSupported && (
          <div style={{ display: 'flex', gap: 10, marginBottom: 4 }}>
            {phase === 'idle' && (
              <button
                id="preview-mic-start"
                onClick={startRecording}
                aria-label="Start speaking your answer"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: '11px 16px',
                  background: 'var(--accent)',
                  color: '#fff',
                  borderRadius: 'var(--radius-md)',
                  fontFamily: 'inherit',
                  fontSize: '0.875rem',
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
                <Mic size={15} />
                Start speaking
              </button>
            )}

            {phase === 'recording' && (
              <>
                <button
                  id="preview-mic-stop"
                  onClick={stopRecording}
                  aria-label="Stop recording and see feedback"
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '11px 16px',
                    background: '#dc2626',
                    color: '#fff',
                    borderRadius: 'var(--radius-md)',
                    fontFamily: 'inherit',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                    animation: 'none',
                    transition: 'background 0.18s ease',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#b91c1c'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#dc2626'; }}
                >
                  <MicOff size={15} />
                  Stop &amp; see feedback
                </button>
              </>
            )}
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
                    <span
                      style={{
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        color: s.color,
                        background: s.bg,
                        padding: '2px 8px',
                        borderRadius: 100,
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      {d.rating}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              id="preview-next-btn"
              onClick={handleNext}
              aria-label="Try next question"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                width: '100%',
                padding: '10px 16px',
                background: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'inherit',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.18s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--border)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg-subtle)'; }}
            >
              Next question <ChevronRight size={14} />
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
