import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import logoOriginal from './assets/original_logo.jpg'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        
        {/* Portfolio Showcase */}
        <section id="works"  style={{ padding: 'var(--section-padding)', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="container">
            <p className="uppercase text-muted" style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '1.5rem', letterSpacing: '0.1em' }}>
              Selected Works
            </p>
            <div className="works-grid" style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: 'clamp(2rem, 5vw, 4rem)' 
            }}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div style={{ 
                    width: '100%', 
                    aspectRatio: '5/4', 
                    backgroundColor: '#ddd', 
                    marginBottom: '1.5rem',
                    transition: 'var(--transition)'
                  }}>
                    {/* Image placeholder */}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Project Name {i}</h3>
                  <p className="uppercase text-muted" style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                    Brand Identity / Typography
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section id="story" style={{ padding: 'var(--section-padding)' }}>
          <div className="container story-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(2rem, 8vw, 6rem)', alignItems: 'center' }}>
            <div style={{ aspectRatio: '1/1', backgroundColor: 'var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
              <img src={logoOriginal} alt="Logo" style={{ width: '80%', height: '80%', objectFit: 'contain' }} />
            </div>
            <div>
              <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1.5rem' }}>
                We believe in <br />
                <span className="italic">Visual Integrity.</span>
              </h2>
              <p className="text-secondary" style={{ fontSize: '1.05rem', marginBottom: '2rem', lineHeight: '1.7' }}>
                Jasmine Plug was founded on the principle that graphic design should be as functional as it is beautiful. We don't just "plug in" designs; we build systems.
              </p>
              <button className="vogue-btn-outline">Read Our Story</button>
            </div>
          </div>
        </section>

        {/* Connect Section */}
        <section id="connect" style={{ padding: 'var(--section-padding)', textAlign: 'center' }}>
          <div className="container">
            <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', marginBottom: '2rem' }}>
              Plug in with <br />
              <span className="text-crimson italic">Jasmine.</span>
            </h2>
            <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto 3rem', fontSize: '1.1rem' }}>
              Ready to elevate your brand's aesthetic? Let's discuss your next project and bring it to life.
            </p>
            <a href="https://wa.link/5h5z9v" target="_blank" rel="noopener noreferrer">
              <button className="vogue-btn" style={{ padding: '1.25rem 3.5rem', fontSize: '1rem' }}>
                Get in Touch
              </button>
            </a>
          </div>
        </section>
      </main>

      <footer style={{ padding: '4rem 0', borderTop: '1px solid #eee' }}>
        <div className="container footer-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 700, letterSpacing: '0.1em', fontSize: '0.85rem' }} className="uppercase">
            © 2026 Jasmine Plug
          </div>
          <div className="footer-links" style={{ display: 'flex', gap: '2rem' }}>
            {['Instagram', 'Behance', 'Twitter'].map(s => (
              <a key={s} href="#" className="uppercase" style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                {s}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .works-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .story-container {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .footer-container {
            flex-direction: column !important;
            gap: 2rem !important;
            text-align: center !important;
          }
           .footer-links {
            gap: 1.5rem !important;
          }
        }
      `}} />
    </div>
  )
}

export default App
