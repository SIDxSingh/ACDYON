import { useEffect, useState } from 'react';

export function SpidermanScroll() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate how far down the user has scrolled as a percentage (0 to 1)
  const maxScroll = typeof document !== 'undefined' ? document.body.scrollHeight - window.innerHeight : 1000;
  const scrollPercent = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
  
  // Map that percentage to the screen height so he descends proportionally
  const maxWebLength = typeof window !== 'undefined' ? window.innerHeight - 80 : 800;
  const webLength = scrollPercent * maxWebLength;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 'clamp(10px, 2vw, 30px)', // extreme left with responsive spacing
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 9999, // very high so it's always on top
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {/* The Web String */}
      <div
        style={{
          width: '2px',
          background: 'rgba(150, 150, 150, 0.5)',
          height: `${webLength}px`,
          minHeight: '20px',
          transition: 'height 0.1s ease-out',
        }}
      />
      {/* Spiderman Figure */}
      <div 
        style={{
          transform: `translateY(-4px)`, // slight overlap
          filter: 'drop-shadow(0px 6px 8px rgba(0,0,0,0.2))',
          transition: 'transform 0.1s ease-out',
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="80" height="80">
          {/* Web attachment point */}
          <circle cx="24" cy="4" r="2" fill="#e0e0e0" />
          
          {/* Head (Upside down) */}
          <path d="M24 40 C14 40, 16 26, 24 26 C32 26, 34 40, 24 40 Z" fill="#d32f2f" />
          
          {/* Eyes (Upside down, so pointing downwards) */}
          {/* Left Eye */}
          <path d="M23 36 C23 36, 17 38, 18 32 C18 32, 21 33, 23 36 Z" fill="white" stroke="black" strokeWidth="1" />
          {/* Right Eye */}
          <path d="M25 36 C25 36, 31 38, 30 32 C30 32, 27 33, 25 36 Z" fill="white" stroke="black" strokeWidth="1" />
          
          {/* Body (Upside down) */}
          <path d="M24 26 C20 26, 18 20, 18 10 L30 10 C30 20, 28 26, 24 26 Z" fill="#1976d2" />
          
          {/* Red Chest area */}
          <path d="M24 26 L20 18 L28 18 Z" fill="#d32f2f" />
          
          {/* Arms */}
          <path d="M18 14 C12 10, 14 6, 16 4" fill="none" stroke="#d32f2f" strokeWidth="4" strokeLinecap="round" />
          <path d="M30 14 C36 10, 34 6, 32 4" fill="none" stroke="#d32f2f" strokeWidth="4" strokeLinecap="round" />
          
          {/* Legs */}
          <path d="M20 10 L16 2 L22 4" fill="none" stroke="#1976d2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 10 L32 2 L26 4" fill="none" stroke="#1976d2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Spider Logo on chest */}
          <circle cx="24" cy="21" r="1.5" fill="black" />
        </svg>
      </div>
    </div>
  );
}
