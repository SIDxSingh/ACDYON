import { useEffect, useState } from 'react';

export function EasterEgg() {
  const [spin, setSpin] = useState(false);

  useEffect(() => {
    let typed = '';
    const secret = 'doabarrelroll';
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Backspace') {
        typed = typed.slice(0, -1);
        return;
      }
      
      if (e.key.length > 1) return; // ignore other special keys
      
      typed += e.key.toLowerCase();
      
      if (typed.endsWith('do a barrel roll') || typed.endsWith('doabarrelroll')) {
        setSpin(true);
        setTimeout(() => setSpin(false), 2000); // spin lasts 2s
        typed = ''; // clear buffer
      }
      
      // Prevent buffer from growing infinitely
      if (typed.length > 50) {
        typed = typed.slice(-25);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (spin) {
      const target = document.body;
      target.style.transition = 'transform 2s cubic-bezier(0.25, 0.1, 0.25, 1)';
      target.style.transform = 'rotate(360deg)';
      
      const timeout = setTimeout(() => {
        target.style.transition = 'none';
        target.style.transform = 'none';
      }, 2000);
      
      return () => clearTimeout(timeout);
    }
  }, [spin]);

  return null;
}
