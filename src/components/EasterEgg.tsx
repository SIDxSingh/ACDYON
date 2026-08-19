import { useEffect, useState } from 'react';

export function EasterEgg() {
  const [spin, setSpin] = useState(false);

  useEffect(() => {
    let typed = '';
    const secret = 'doabarrelroll';
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore special keys (Backspace, Shift, Tab, etc) so they don't ruin the buffer
      if (e.key.length > 1) return;
      
      typed += e.key.toLowerCase();
      if (typed.length > secret.length) {
        typed = typed.slice(typed.length - secret.length);
      }
      if (typed === secret) {
        setSpin(true);
        setTimeout(() => setSpin(false), 2000); // spin lasts 2s
        typed = '';
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (spin) {
      const html = document.documentElement;
      html.style.transition = 'transform 2s cubic-bezier(0.25, 0.1, 0.25, 1)';
      html.style.transform = 'rotate(360deg)';
      
      const timeout = setTimeout(() => {
        html.style.transition = 'none';
        html.style.transform = 'none';
      }, 2000);
      
      return () => clearTimeout(timeout);
    }
  }, [spin]);

  return null;
}
