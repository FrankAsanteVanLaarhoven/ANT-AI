import React, { useState, useEffect } from 'react';

const RUNWAY_SCENES = [
  {
    id: 'sarah_trench',
    modelName: 'Sarah',
    garmentName: 'Cyber Tech Trench',
    img: '/assets/female_in_trench.png',
    bg: 'linear-gradient(135deg, #09090d 0%, #15102a 100%)',
    details: 'Heavy drape tech nylon with water-resistant seam wraps'
  },
  {
    id: 'marcus_trench',
    modelName: 'Marcus',
    garmentName: 'Cyber Tech Trench',
    img: '/assets/male_in_trench.png',
    bg: 'linear-gradient(135deg, #09090d 0%, #0d2222 100%)',
    details: 'Tailored fit classical lines in technical ripstop nylon'
  },
  {
    id: 'sarah_leather',
    modelName: 'Sarah',
    garmentName: 'Aero Leather Jacket',
    img: '/assets/female_in_leather.png',
    bg: 'linear-gradient(135deg, #09090d 0%, #200d11 100%)',
    details: 'Heavy-grain lambskin with gunmetal zip channels'
  }
];

const ENVIRONMENTS = [
  { id: 'paris', name: 'Paris Salon', overlay: 'rgba(255, 220, 180, 0.05)' },
  { id: 'tokyo', name: 'Tokyo Neon', overlay: 'rgba(0, 243, 255, 0.07)' },
  { id: 'milan', name: 'Industrial Loft', overlay: 'rgba(255, 255, 255, 0.03)' }
];

export default function Hero({ onStartDemo }) {
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [activeEnvIdx, setActiveEnvIdx] = useState(0);
  const [cameraMode, setCameraMode] = useState('full'); // full, close-up, rotate
  const [playState, setPlayState] = useState(true);
  const [simulationTime, setSimulationTime] = useState(0);

  const activeScene = RUNWAY_SCENES[activeSceneIdx];
  const activeEnv = ENVIRONMENTS[activeEnvIdx];

  // Automatic model slideshow / simulation time cycle
  useEffect(() => {
    let timer;
    if (playState) {
      timer = setInterval(() => {
        setSimulationTime((prev) => {
          const next = prev + 0.1;
          if (next >= 6) {
            // cycle model scene every 6 seconds
            setActiveSceneIdx((current) => (current + 1) % RUNWAY_SCENES.length);
            return 0;
          }
          return next;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [playState]);

  // Compute camera animation transform based on simulationTime & cameraMode
  const getCameraTransform = () => {
    if (cameraMode === 'close-up') {
      return 'scale(1.6) translateY(-10%) rotateY(5deg)';
    }
    if (cameraMode === 'rotate') {
      const angle = Math.sin(simulationTime * Math.PI) * 15;
      return `scale(1.2) rotateY(${angle}deg) translateY(-2%)`;
    }
    
    // Default Runway Walk: dynamic bounce and slow zoom-in
    const zoom = 1 + (simulationTime / 6) * 0.12;
    const bounce = Math.sin(simulationTime * Math.PI * 3.5) * 3;
    return `scale(${zoom}) translateY(${bounce}px) rotateY(0deg)`;
  };

  return (
    <section style={{
      position: 'relative',
      padding: '100px 0 60px 0',
      overflow: 'hidden',
      borderBottom: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-primary)'
    }}>
      <div className="bg-grid" />
      
      {/* Immersive background glows */}
      <div className="radial-glow" style={{ top: '-150px', left: '15%' }} />
      <div className="radial-glow" style={{ bottom: '-150px', right: '15%', background: 'radial-gradient(circle, rgba(0, 243, 255, 0.04) 0%, transparent 70%)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '48px',
          alignItems: 'center'
        }}>
          {/* LEFT COLUMN: Bold Headlines (Spree AI inspired) */}
          <div style={{ textAlign: 'left' }}>
            <div className="badge badge-cyan" style={{ marginBottom: '24px' }}>
              <span className="glowing-dot" style={{ marginRight: '8px' }} />
              High-Fidelity Virtual Try-On Engine
            </div>

            <h1 className="text-gradient" style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
              lineHeight: '1.05',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              marginBottom: '24px'
            }}>
              One photo.<br />Endless fittings.
            </h1>

            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
              color: 'var(--text-secondary)',
              lineHeight: '1.6',
              marginBottom: '36px',
              maxWidth: '520px'
            }}>
              Transform a single shopper photo into high-fidelity campaign walk videos and photorealistic fittings. Studied after pro CAD cloth drape modeling.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
              <button 
                onClick={onStartDemo}
                className="btn btn-primary"
                style={{ padding: '16px 32px', fontSize: '1rem', fontWeight: 600 }}
              >
                Launch Sandbox
              </button>
              
              <button 
                onClick={() => {
                  const tailor = document.getElementById('avatar-studio');
                  if (tailor) tailor.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-secondary"
                style={{ padding: '16px 32px', fontSize: '1rem' }}
              >
                Tailor Drape Studio
              </button>
            </div>

            {/* Brand partners */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '16px' }}>
                TRUSTED BY LEADING DIGITAL BRAND PLATFORMS
              </span>
              <div style={{ display: 'flex', gap: '24px', opacity: 0.5 }}>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', letterSpacing: '0.05em' }}>VALKYRIE</span>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', letterSpacing: '0.05em' }}>APEX STYLING</span>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff', letterSpacing: '0.05em' }}>NORDIC FITTING</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Runway Video Presentation */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '1',
              borderRadius: '16px',
              overflow: 'hidden',
              background: activeScene.bg,
              border: '1px solid var(--border-color)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              perspective: '1000px',
              transition: 'background 0.5s ease'
            }}>
              {/* Environment Color Filter Overlays */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: activeEnv.overlay,
                pointerEvents: 'none',
                zIndex: 5
              }} />

              {/* Catwalk spotlights */}
              <div className="pulseGlow" style={{
                position: 'absolute',
                top: '-20px',
                left: '20%',
                width: '60px',
                height: '140px',
                background: 'radial-gradient(ellipse, rgba(0, 243, 255, 0.08) 0%, transparent 80%)',
                transform: 'rotate(-15deg)',
                pointerEvents: 'none'
              }} />
              <div className="pulseGlow" style={{
                position: 'absolute',
                top: '-20px',
                right: '20%',
                width: '60px',
                height: '140px',
                background: 'radial-gradient(ellipse, rgba(212, 255, 95, 0.08) 0%, transparent 80%)',
                transform: 'rotate(15deg)',
                pointerEvents: 'none'
              }} />

              {/* Loop Category Text badge */}
              <div style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid var(--border-color)',
                padding: '6px 12px',
                borderRadius: '4px',
                fontSize: '0.75rem',
                color: 'var(--accent-cyan)',
                fontWeight: 600,
                zIndex: 10,
                letterSpacing: '0.05em'
              }}>
                {activeEnv.name.toUpperCase()} RIG
              </div>

              {/* Rotating Catwalk Image Mesh */}
              <img
                src={activeScene.img}
                alt="Campaign Model"
                style={{
                  width: '85%',
                  height: '85%',
                  objectFit: 'contain',
                  transform: getCameraTransform(),
                  transition: 'transform 0.1s linear',
                  transformStyle: 'preserve-3d'
                }}
              />

              {/* Bottom Details Card overlay */}
              <div style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                background: 'rgba(0,0,0,0.7)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '12px 16px',
                zIndex: 10,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase' }}>
                    Model: {activeScene.modelName} (Wearing)
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>
                    {activeScene.garmentName}
                  </span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-neon)', fontWeight: 600 }}>
                  00:{Math.floor(simulationTime)}s
                </div>
              </div>
            </div>

            {/* Campaign-grade Control Bar */}
            <div style={{
              display: 'flex',
              gap: '12px',
              marginTop: '16px',
              width: '100%',
              justifyContent: 'space-between'
            }}>
              {/* Camera mode buttons */}
              <div style={{ display: 'flex', gap: '6px' }}>
                {['full', 'close-up', 'rotate'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setCameraMode(mode)}
                    style={{
                      background: cameraMode === mode ? 'rgba(0, 243, 255, 0.05)' : 'none',
                      border: cameraMode === mode ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                      color: cameraMode === mode ? '#fff' : 'var(--text-secondary)',
                      borderRadius: '6px',
                      padding: '6px 12px',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      textTransform: 'capitalize',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              {/* Environment triggers */}
              <div style={{ display: 'flex', gap: '6px' }}>
                {ENVIRONMENTS.map((env, idx) => (
                  <button
                    key={env.id}
                    onClick={() => setActiveEnvIdx(idx)}
                    style={{
                      background: activeEnvIdx === idx ? 'rgba(212, 255, 95, 0.05)' : 'none',
                      border: activeEnvIdx === idx ? '1px solid var(--accent-neon)' : '1px solid var(--border-color)',
                      color: activeEnvIdx === idx ? '#fff' : 'var(--text-secondary)',
                      borderRadius: '6px',
                      padding: '6px 12px',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {env.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
