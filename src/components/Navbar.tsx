import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Practice', href: '#practice' },
  { label: 'Feedback', href: '#feedback' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  };

  return (
    <>
      <header
        className="navbar-wrapper"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? 'rgba(250,250,249,0.92)' : 'var(--bg)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
          transition: 'background 0.3s, border-color 0.3s, backdrop-filter 0.3s',
        }}
      >
        <div className="container">
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              height: 64,
              gap: 8,
            }}
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a
              href="#"
              id="nexora-logo"
              aria-label="Nexora home"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginRight: 'auto',
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  background: 'var(--accent)',
                  borderRadius: 7,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 12.5L8 3.5L13 12.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5.5 8.5H10.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </span>
              <span
                style={{
                  fontSize: '1.0625rem',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                }}
              >
                Nexora
              </span>
            </a>

            {/* Desktop links */}
            <div
              className="nav-links-desktop"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  className="btn btn-ghost"
                  onClick={() => handleNavClick(link.href)}
                  style={{ fontSize: '0.9rem', fontWeight: 500 }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div
              className="nav-cta-desktop"
              style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 16 }}
            >
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleNavClick('#practice')}
                aria-label="Start practicing with Nexora"
              >
                Start practicing
              </Button>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="nav-mobile-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                display: 'none',
                padding: 8,
                borderRadius: 8,
                color: 'var(--text-primary)',
                marginLeft: 'auto',
              }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className="mobile-menu-overlay"
        aria-hidden={!menuOpen}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          background: 'var(--bg)',
          paddingTop: 64,
          transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.28s ease',
          overflowY: 'auto',
        }}
      >
        <div className="container" style={{ paddingTop: 24 }}>
          <nav aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '16px 0',
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid var(--border)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {link.label}
              </button>
            ))}
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleNavClick('#practice')}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Start practicing
              </Button>
            </div>
          </nav>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .nav-links-desktop { display: none !important; }
          .nav-cta-desktop { display: none !important; }
          .nav-mobile-toggle { display: flex !important; }
        }
      `}</style>
    </>
  );
}
