import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: scrolled || mobileMenuOpen ? 'var(--bg-primary)' : 'transparent',
        borderBottom: scrolled || mobileMenuOpen ? '1px solid #eee' : 'none',
        transition: 'var(--transition)',
        padding: scrolled ? '1rem 0' : '2rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ 
          fontSize: '1rem', 
          fontWeight: 700, 
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          fontFamily: 'var(--font-sans)',
          color: 'var(--bg-dark)'
        }}>
          Jasmine <span style={{ fontWeight: 400 }}>Plug</span>
        </div>
        
        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-only">
          {['Works', 'Agency', 'Story'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="uppercase"
              style={{ 
                fontSize: '0.75rem', 
                fontWeight: 500,
                color: 'var(--text-primary)'
              }}
            >
              {item}
            </a>
          ))}
          <a 
            href="https://wa.link/5h5z9v"
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase"
            style={{ 
              fontSize: '0.75rem', 
              fontWeight: 700,
              color: 'var(--accent-crimson)',
              borderBottom: '1px solid var(--accent-crimson)'
            }}
          >
            Connect
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-only"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={{ 
          position: 'absolute', 
          top: '100%', 
          left: 0, 
          right: 0, 
          backgroundColor: 'var(--bg-primary)',
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          borderBottom: '1px solid #eee'
        }}>
          {['Works', 'Agency', 'Story', 'Connect'].map((item) => (
            <a 
              key={item} 
              href={item === 'Connect' ? "https://wa.link/5h5z9v" : `#${item.toLowerCase()}`}
              target={item === 'Connect' ? "_blank" : undefined}
              rel={item === 'Connect' ? "noopener noreferrer" : undefined}
              className="uppercase"
              onClick={() => setMobileMenuOpen(false)}
              style={{ 
                fontSize: '0.9rem', 
                fontWeight: 600,
                color: item === 'Connect' ? 'var(--accent-crimson)' : 'var(--text-primary)'
              }}
            >
              {item}
            </a>
          ))}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-only { display: none !important; }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
