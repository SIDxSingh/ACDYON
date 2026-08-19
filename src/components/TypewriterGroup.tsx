import { useState, useEffect } from 'react';

export type TextSegment = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
};

interface TypewriterGroupProps {
  segments: TextSegment[];
  typingSpeed?: number;
  delayBeforeStart?: number;
  loop?: boolean;
  loopDelay?: number;
}

export function TypewriterGroup({ 
  segments, 
  typingSpeed = 45, 
  delayBeforeStart = 200,
  loop = false,
  loopDelay = 1000
}: TypewriterGroupProps) {
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const initialDelay = setTimeout(() => {
      setHasStarted(true);
    }, delayBeforeStart);
    return () => clearTimeout(initialDelay);
  }, [delayBeforeStart]);

  useEffect(() => {
    if (!hasStarted) return;
    
    // Check if we reached the very end
    if (currentSegmentIndex >= segments.length) {
      if (!loop) return;
      
      if (!isDeleting) {
        // Wait at the end of the text before starting to delete
        const timeout = setTimeout(() => setIsDeleting(true), loopDelay);
        return () => clearTimeout(timeout);
      }
      return;
    }

    if (isDeleting) {
      // Deleting backwards
      if (currentCharIndex > 0) {
        const timeout = setTimeout(() => {
          setCurrentCharIndex(prev => prev - 1);
        }, typingSpeed / 2); // Deleting is usually faster
        return () => clearTimeout(timeout);
      } else {
        // Finished deleting this segment, move to previous segment
        if (currentSegmentIndex > 0) {
          setCurrentSegmentIndex(prev => prev - 1);
          setCurrentCharIndex(segments[currentSegmentIndex - 1].text.length);
        } else {
          // Finished deleting everything, pause slightly then type again
          const timeout = setTimeout(() => setIsDeleting(false), 300);
          return () => clearTimeout(timeout);
        }
      }
      return;
    }

    // Typing forwards
    const currentSegment = segments[currentSegmentIndex];
    
    if (currentCharIndex < currentSegment.text.length) {
      const timeout = setTimeout(() => {
        setCurrentCharIndex(prev => prev + 1);
      }, typingSpeed);
      return () => clearTimeout(timeout);
    } else {
      // Move to next segment
      setCurrentSegmentIndex(prev => prev + 1);
      setCurrentCharIndex(0);
    }
  }, [currentCharIndex, currentSegmentIndex, segments, typingSpeed, hasStarted, isDeleting, loop, loopDelay]);

  return (
    <>
      {segments.map((segment, index) => {
        if (index > currentSegmentIndex) return null; // not started yet
        
        const isCurrent = index === currentSegmentIndex;
        const textToShow = isCurrent ? segment.text.slice(0, currentCharIndex) : segment.text;
        
        return (
          <span key={index} className={segment.className} style={segment.style}>
            {textToShow}
          </span>
        );
      })}
      {/* Blinking cursor */}
      {currentSegmentIndex < segments.length && (
        <span 
          style={{ 
            display: 'inline-block', 
            width: '3px', 
            height: '1em', 
            backgroundColor: 'var(--accent-secondary)', 
            verticalAlign: 'middle',
            marginLeft: '4px',
            animation: 'blink 1s step-end infinite'
          }} 
        />
      )}
    </>
  );
}
