const footerLinks = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Practice', href: '#practice' },
  { label: 'Feedback', href: '#feedback' },
];

export function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="Site footer"
      style={{
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-surface)',
        padding: '40px 0 32px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 32,
            marginBottom: 32,
            flexWrap: 'wrap',
          }}
        >
          {/* Brand */}
          <div style={{ maxWidth: 240 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  background: 'var(--accent)',
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 12.5L8 3.5L13 12.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M5.5 8.5H10.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <span
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                }}
              >
                Nexora
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
              Practice with purpose.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul
              className="footer-nav-links"
              style={{
                listStyle: 'none',
                display: 'flex',
                gap: 24,
                flexWrap: 'wrap',
              }}
            >
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleClick(link.href)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      fontSize: '0.875rem',
                      color: 'var(--text-tertiary)',
                      padding: '2px 0',
                      transition: 'color 0.15s ease',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-tertiary)'; }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          style={{
            paddingTop: 24,
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>
            © {new Date().getFullYear()} Nexora. Built as a frontend challenge submission.
          </p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>
            Acdyon Technologies Frontend Challenge — Part 2
          </p>
        </div>
      </div>
    </footer>
  );
}
