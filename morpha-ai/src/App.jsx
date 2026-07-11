import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TryOnWidget from './components/TryOnWidget';
import SizePredictor from './components/SizePredictor';
import VideoTryOn from './components/VideoTryOn';
import PartnerDashboard from './components/PartnerDashboard';
import MeetTheTeam from './components/MeetTheTeam';
import Footer from './components/Footer';
import VirtualTailorStudio from './components/VirtualTailorStudio';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const scrollToTryOn = () => {
    setCurrentPage('home');
    setTimeout(() => {
      const widget = document.getElementById('try-on-widget');
      if (widget) {
        widget.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation Header */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Pages router */}
      <main style={{ flex: 1 }}>
        {currentPage === 'home' && (
          <>
            {/* Hero Branding Section */}
            <Hero onStartDemo={scrollToTryOn} />

            {/* Value Proposition Segment */}
            <section id="value-prop" style={{ padding: '80px 0', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
              <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }}>
                <div>
                  <div className="badge badge-cyan" style={{ marginBottom: '16px' }}>The Confidence Problem</div>
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#fff', lineHeight: '1.2' }}>
                    Online shopping has a fitting room problem.
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '20px' }}>
                    Shoppers guess. They hesitate. They purchase multiple sizes and return the items that don't fit. It's not a lack of interest; it's a lack of certainty.
                  </p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    AuraModa AI replaces hesitation with absolute confidence at the exact millisecond your shopper decides to buy. One system, zero friction across all your channels.
                  </p>
                </div>
                
                <div className="glass-card" style={{ padding: '40px' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: '#fff' }}>Platform Capabilities</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ marginTop: '4px' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-neon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                      </div>
                      <div>
                        <h4 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '4px' }}>Photorealistic try-on in &lt; 3s</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                          Generates accurate texture wraps, wrinkles, and shadows based on body pose.
                        </p>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ marginTop: '4px' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="2" ry="2"/><line x1="8" y1="6" x2="8" y2="10"/><line x1="12" y1="6" x2="12" y2="12"/><line x1="16" y1="6" x2="16" y2="10"/></svg>
                      </div>
                      <div>
                        <h4 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '4px' }}>Calibrated brand dimensions</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                          Sizing algorithms adapt to individual fabric stretching, seams, and fit standards.
                        </p>
                      </div>
                    </div>
 
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ marginTop: '4px' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-neon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                      </div>
                      <div>
                        <h4 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '4px' }}>Dynamic motion catwalk loop</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4' }}>
                          Fully animated cloth simulation for moving video try-ons on custom shopper builds.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Interactive Sandbox widgets */}
            <TryOnWidget />
            <SizePredictor />
            <VirtualTailorStudio />
            <VideoTryOn />
          </>
        )}

        {currentPage === 'product' && (
          <>
            <section style={{ padding: '60px 0 20px 0', borderBottom: '1px solid var(--border-color)', textAlign: 'center' }}>
              <div className="container">
                <div className="badge" style={{ marginBottom: '16px' }}>Unified Experience</div>
                <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '16px', fontWeight: 800 }}>
                  Visualization. Fit. Styling.
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '650px', margin: '0 auto', lineHeight: '1.6' }}>
                  AuraModa brings together visual modeling, sizing intelligence, and outfit matching into a single cohesive retail system.
                </p>
              </div>
            </section>
            
            <TryOnWidget />
            <SizePredictor />
            <VirtualTailorStudio />
            <VideoTryOn />

            {/* FAQs */}
            <section style={{ padding: '80px 0', borderBottom: '1px solid var(--border-color)' }}>
              <div className="container" style={{ maxWidth: '800px' }}>
                <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '40px', color: '#fff' }}>Common Questions</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div className="glass-card" style={{ padding: '24px' }}>
                    <h4 style={{ color: 'var(--accent-neon)', marginBottom: '8px', fontSize: '1.05rem' }}>What makes AuraModa different?</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                      Unlike general image filters or static size charts, AuraModa maps real garment physics to a shopper's actual height/weight and pose in under 3 seconds. It is built for sales conversion, not just visual novelty.
                    </p>
                  </div>
                  <div className="glass-card" style={{ padding: '24px' }}>
                    <h4 style={{ color: 'var(--accent-neon)', marginBottom: '8px', fontSize: '1.05rem' }}>Does it require custom 3D modeling or photogrammetry?</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                      No. Brands just upload flat lay, hanger, or model photos to our Ingestion Engine. AuraModa's automated pipelines instantly generate the try-on asset within seconds.
                    </p>
                  </div>
                  <div className="glass-card" style={{ padding: '24px' }}>
                    <h4 style={{ color: 'var(--accent-neon)', marginBottom: '8px', fontSize: '1.05rem' }}>How does the dynamic motion try-on work?</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                      Leveraging our motion engines, the system estimates cloth stretch and draping dynamics, creating high-definition looping videos of the shopper walking or turning in their chosen outfit.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'team' && <MeetTheTeam />}

        {currentPage === 'partner' && <PartnerDashboard />}
      </main>

      {/* Footer Branding Links */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
