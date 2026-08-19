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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    handler(); // Check initial state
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
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 200);
    }
  };

  return (
    <>
      <header
        className={`navbar-wrapper ${mounted ? 'navbar-mounted' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? 'rgba(10, 10, 15, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
          boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: mounted ? 'translateY(0)' : 'translateY(-100%)',
          opacity: mounted ? 1 : 0,
        }}
      >
        <div className="container">
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              height: scrolled ? 64 : 76,
              transition: 'height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              gap: 8,
            }}
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a
              href="#"
              className="navbar-logo-link"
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
                className="navbar-logo-icon"
                style={{
                  width: 32,
                  height: 32,
                  background: 'var(--gradient-primary)',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  boxShadow: '0 0 0 rgba(139, 92, 246, 0)',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                  <path d="M3 12.5L8 3.5L13 12.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5.5 8.5H10.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </span>
              <span
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 800,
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
                gap: 4,
              }}
            >
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  className="nav-link-item"
                  onClick={() => handleNavClick(link.href)}
                  style={{ 
                    position: 'relative',
                    fontSize: '0.9rem', 
                    fontWeight: 500,
                    padding: '8px 16px',
                    color: 'var(--text-secondary)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {link.label}
                  <span className="nav-link-underline" />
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
                transition: 'transform 0.3s ease',
                transform: menuOpen ? 'rotate(90deg)' : 'rotate(0deg)',
              }}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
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
          background: 'rgba(3, 3, 5, 0.98)',
          backdropFilter: 'blur(20px)',
          paddingTop: 80,
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
          opacity: menuOpen ? 1 : 0,
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          overflowY: 'auto',
        }}
      >
        <div className="container" style={{ paddingTop: 24 }}>
          <nav aria-label="Mobile navigation" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {navLinks.map((link, i) => (
              <button
                key={link.href}
                className="mobile-nav-link"
                onClick={() => handleNavClick(link.href)}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '16px 20px',
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  background: 'rgba(255,255,255,0.02)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.05)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                  opacity: menuOpen ? 1 : 0,
                  transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + i * 0.05}s`,
                }}
              >
                {link.label}
              </button>
            ))}
            <div 
              style={{ 
                marginTop: 24, 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 10,
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: menuOpen ? 1 : 0,
                transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + navLinks.length * 0.05}s`,
              }}
            >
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

        .navbar-logo-link:hover .navbar-logo-icon {
          transform: scale(1.05) rotate(-5deg);
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.6) !important;
        }

        .navbar-logo-link:hover .navbar-logo-icon svg {
          transform: rotate(180deg);
        }

        .nav-link-item:hover {
          color: var(--text-primary) !important;
        }

        .nav-link-underline {
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--gradient-primary);
          border-radius: 2px;
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
        }

        .nav-link-item:hover .nav-link-underline {
          width: 80%;
        }

        .mobile-nav-link:active {
          transform: scale(0.98) !important;
          background: rgba(255,255,255,0.05) !important;
        }
      `}</style>
    </>
  );
}
