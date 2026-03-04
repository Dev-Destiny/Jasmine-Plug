import React from 'react';
import logoOriginal from '../assets/original_logo.jpg';

const Hero: React.FC = () => {
  return (
    <section 
      style={{ 
        padding: 'clamp(6rem, 10vw, 10rem) 0 4rem',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        <div className="fade-up hero-text">
          <p className="uppercase text-crimson" style={{ fontWeight: 700, fontSize: '0.75rem', marginBottom: '1.5rem', letterSpacing: '0.2em' }}>
            Graphic Design Agency
          </p>
          <h1 style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)', marginBottom: '2.5rem' }}>
            Aesthetic <br /> 
            <span className="italic">Plugged In.</span>
          </h1>
          <p className="text-secondary" style={{ maxWidth: '500px', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '3rem' }}>
            Jasmine Plug is a creative studio dedicated to high-end visual storytelling. We curate identities that resonate with the modern era.
          </p>
          <div className="hero-btns" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <button className="vogue-btn" style={{ minWidth: '200px' }}>
              <a href="#works" style={{ color: 'white' }}>Our Portfolio</a>
            </button>
            <button className="vogue-btn-outline" style={{ minWidth: '200px' }}>
              <a href="#story">The Story</a>
            </button>
          </div>
        </div>

        <div className="hero-img-container fade-up" style={{ animationDelay: '0.2s' }}>
          <div style={{ 
            position: 'relative', 
            width: '100%', 
            aspectRatio: '1.6/1', 
            backgroundColor: 'var(--bg-dark)',
            borderRadius: '4px',
            overflow: 'hidden',
            boxShadow: '0 20px 80px rgba(0,0,0,0.15)'
          }}>
            <img 
              src={logoOriginal} 
              alt="Jasmine Plug Logo and Slogan" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .hero-text {
            text-align: center !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .hero-btns {
            justify-content: center !important;
            width: 100% !important;
          }
          .vogue-btn, .vogue-btn-outline { 
            width: 100% !important; 
          }
        }
      `}} />
    </section>
  );
};

export default Hero;
