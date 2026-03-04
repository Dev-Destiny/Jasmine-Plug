import React from 'react';

const categories = [
  { era: 'Vintage 90s', image: '/src/assets/cat_vintage.png' },
  { era: 'Minimalist 00s', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop' },
  { era: 'Modern Avant-Garde', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop' }
];

const Categories: React.FC = () => {
  return (
    <section id="agency" style={{ padding: 'var(--section-padding)' }}>
      <div className="container">
        <div className="section-header" style={{ display: 'flex', gap: '2rem', marginBottom: '4rem' }}>
          <div className="section-line" />
          <div>
            <p className="uppercase text-crimson" style={{ fontWeight: 700, fontSize: '0.75rem', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>
              The Categories
            </p>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>
              Curated by Era and <br />
              <span className="italic">Aesthetic</span>
            </h2>
          </div>
        </div>

        <div className="categories-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {categories.map((cat, i) => (
            <div key={i} className="fade-up" style={{ animationDelay: `${i * 0.2}s` }}>
              <div style={{ 
                position: 'relative', 
                aspectRatio: '3/4', 
                overflow: 'hidden',
                backgroundColor: '#f0f0f0',
                marginBottom: '1.5rem'
              }}>
                <img 
                  src={cat.image} 
                  alt={cat.era}
                  loading="lazy"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    filter: 'grayscale(100%)',
                    transition: 'var(--transition)'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.filter = 'grayscale(0%)')}
                  onMouseLeave={(e) => (e.currentTarget.style.filter = 'grayscale(100%)')}
                />
                <div className="label-crimson" style={{ position: 'absolute', top: '1.5rem', left: '1.5rem' }}>
                  {cat.era}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .section-header {
            gap: 1.5rem !important;
            margin-bottom: 2.5rem !important;
          }
          .categories-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}} />
    </section>
  );
};

export default Categories;
