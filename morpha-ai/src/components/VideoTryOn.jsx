import React, { useState, useEffect } from 'react';

const MODELS = [
  { 
    id: 'female', 
    name: 'Sarah', 
    trench: '/assets/female_in_trench.png', 
    trenchBack: '/assets/female_in_trench_back.png', 
    leather: '/assets/female_in_leather.png',
    leatherBack: '/assets/female_in_leather_back.png' 
  },
  { 
    id: 'male', 
    name: 'Marcus', 
    trench: '/assets/male_in_trench.png', 
    trenchBack: '/assets/male_in_trench_back.png', 
    leather: '/assets/male_in_leather.png',
    leatherBack: '/assets/male_in_leather_back.png' 
  }
];

export default function VideoTryOn() {
  const [model, setModel] = useState(MODELS[0]);
  const [garment, setGarment] = useState('trench');
  const [isPlaying, setIsPlaying] = useState(true);
  const [showWireframe, setShowWireframe] = useState(true);
  const [yawAngle, setYawAngle] = useState(0); // 360 degree rotation slider simulation
  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    if (rendering) {
      const timer = setTimeout(() => setRendering(false), 1200);
      return () => clearTimeout(timer);
    }
  }, [rendering]);

  useEffect(() => {
    let animId;
    if (isPlaying && !rendering) {
      const start = Date.now();
      const loop = () => {
        const elapsed = Date.now() - start;
        // Continuous 360 degree spin loop
        const angle = Math.round(((elapsed / 40) % 360) - 180);
        setYawAngle(angle);
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [isPlaying, rendering]);

  const handleModelChange = (m) => {
    setModel(m);
    setRendering(true);
  };

  const handleGarmentChange = (g) => {
    setGarment(g);
    setRendering(true);
  };

  const getActiveImg = () => {
    const isBack = Math.abs(yawAngle) > 90;
    if (isBack) {
      return garment === 'trench' ? model.trenchBack : model.leatherBack;
    }
    return garment === 'trench' ? model.trench : model.leather;
  };

  // Generate simulated neural keypoints for the wireframe overlay
  const keypoints = [
    { x: 50, y: 20, label: 'Nose' },
    { x: 45, y: 15, label: 'L-Eye' },
    { x: 55, y: 15, label: 'R-Eye' },
    { x: 50, y: 38, label: 'Neck' },
    { x: 30, y: 48, label: 'L-Shoulder' },
    { x: 70, y: 48, label: 'R-Shoulder' },
    { x: 25, y: 80, label: 'L-Elbow' },
    { x: 75, y: 80, label: 'R-Elbow' },
    { x: 20, y: 120, label: 'L-Wrist' },
    { x: 80, y: 120, label: 'R-Wrist' },
    { x: 35, y: 120, label: 'L-Hip' },
    { x: 65, y: 120, label: 'R-Hip' }
  ];

  return (
    <section id="video-try-on" style={{
      padding: '80px 0',
      borderBottom: '1px solid var(--border-color)',
      position: 'relative'
    }}>
      <div className="container">
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '16px' }}>Runway Motion Synthesis</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#fff' }}>
            3D Motion Try-On
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Simulate fluid garment flow, drapery stretch, and full 3D body rotation dynamically.
          </p>
        </div>

        {/* Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          {/* LEFT: Controls */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px' }}>
              Motion Synthesis Parameters
            </h3>

            {/* Model select */}
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Shopper Preset</span>
              <div style={{ display: 'flex', gap: '12px' }}>
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleModelChange(m)}
                    style={{
                      flex: 1,
                      background: model.id === m.id ? 'rgba(0, 243, 255, 0.05)' : 'none',
                      border: model.id === m.id ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '10px',
                      color: model.id === m.id ? '#fff' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Garment select */}
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Garment Selection</span>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => handleGarmentChange('trench')}
                  style={{
                    flex: 1,
                    background: garment === 'trench' ? 'rgba(0, 243, 255, 0.05)' : 'none',
                    border: garment === 'trench' ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '10px',
                    color: garment === 'trench' ? '#fff' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    transition: 'all 0.2s ease'
                  }}
                >
                  Tech Trench
                </button>
                <button
                  onClick={() => handleGarmentChange('leather')}
                  style={{
                    flex: 1,
                    background: garment === 'leather' ? 'rgba(0, 243, 255, 0.05)' : 'none',
                    border: garment === 'leather' ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '10px',
                    color: garment === 'leather' ? '#fff' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    transition: 'all 0.2s ease'
                  }}
                >
                  Leather Jacket
                </button>
              </div>
            </div>

            {/* Overlays toggle */}
            <div style={{ marginBottom: '32px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '12px' }}>Visual Overlays</span>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={showWireframe}
                  onChange={(e) => setShowWireframe(e.target.checked)}
                  style={{
                    accentColor: 'var(--accent-cyan)',
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer'
                  }}
                />
                <span style={{ fontSize: '0.9rem', color: '#fff' }}>Enable Fit Calibration Skeleton</span>
              </label>
            </div>

            {/* 360 degree Rotation Simulation */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Simulate 3D Rotation (Yaw)</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>{yawAngle}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={yawAngle}
                onChange={(e) => setYawAngle(parseInt(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--accent-cyan)',
                  cursor: 'pointer'
                }}
              />
            </div>
          </div>

          {/* RIGHT: Video Canvas */}
          <div className="glass-card" style={{
            padding: '24px',
            position: 'relative',
            aspectRatio: '0.85',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#121217',
            borderRadius: '16px'
          }}>
            {rendering ? (
              <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '12px' }}>
                <div className="glowing-dot" style={{ background: 'var(--accent-cyan)', boxShadow: 'var(--shadow-cyan)' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Synthesizing Motion Fit...</span>
              </div>
            ) : (
              <>
                {/* Simulated playback viewport */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  flex: 1,
                  borderRadius: '8px',
                  overflow: 'hidden',
                  background: '#0a0a0d',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  perspective: '1000px'
                }}>
                  {/* Model Image with simulated motion effects */}
                  <img
                    src={getActiveImg()}
                    alt="Motion Try On"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      // Apply scale/translate based on rotation slider & play state with 3D rotateY
                      transform: `rotateY(${yawAngle}deg) scale(${1 + Math.abs(yawAngle) / 1000}) translateY(${isPlaying ? Math.sin(Date.now() / 300) * 1.5 : 0}px)`,
                      transition: 'transform 0.1s ease-out'
                    }}
                  />

                  {/* Wireframe Overlay */}
                  {showWireframe && (
                    <svg style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none'
                    }}>
                      {/* Connection lines between keypoints */}
                      <line x1={`${keypoints[3].x}%`} y1={`${keypoints[3].y}%`} x2={`${keypoints[5].x}%`} y2={`${keypoints[5].y}%`} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />
                      <line x1={`${keypoints[3].x}%`} y1={`${keypoints[3].y}%`} x2={`${keypoints[4].x}%`} y2={`${keypoints[4].y}%`} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />
                      <line x1={`${keypoints[4].x}%`} y1={`${keypoints[4].y}%`} x2={`${keypoints[6].x}%`} y2={`${keypoints[6].y}%`} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />
                      <line x1={`${keypoints[5].x}%`} y1={`${keypoints[5].y}%`} x2={`${keypoints[7].x}%`} y2={`${keypoints[7].y}%`} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />
                      <line x1={`${keypoints[6].x}%`} y1={`${keypoints[6].y}%`} x2={`${keypoints[8].x}%`} y2={`${keypoints[8].y}%`} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />
                      <line x1={`${keypoints[7].x}%`} y1={`${keypoints[7].y}%`} x2={`${keypoints[9].x}%`} y2={`${keypoints[9].y}%`} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />
                      <line x1={`${keypoints[4].x}%`} y1={`${keypoints[4].y}%`} x2={`${keypoints[10].x}%`} y2={`${keypoints[10].y}%`} stroke="rgba(0,243,255,0.2)" strokeWidth="1" />
                      <line x1={`${keypoints[5].x}%`} y1={`${keypoints[5].y}%`} x2={`${keypoints[11].x}%`} y2={`${keypoints[11].y}%`} stroke="rgba(0,243,255,0.2)" strokeWidth="1" />
                      <line x1={`${keypoints[10].x}%`} y1={`${keypoints[10].y}%`} x2={`${keypoints[11].x}%`} y2={`${keypoints[11].y}%`} stroke="rgba(0,243,255,0.4)" strokeWidth="1.5" />

                      {/* Render keypoints */}
                      {keypoints.map((pt, i) => (
                        <g key={i} transform={`translate(${pt.x * 2.8}, ${pt.y * 2.6})`}>
                          <circle cx="0" cy="0" r="3" fill="var(--accent-cyan)" filter="drop-shadow(0px 0px 3px var(--accent-cyan))" />
                          {/* Label tooltips on hover simulated */}
                          <circle cx="0" cy="0" r="6" fill="transparent" style={{ cursor: 'help' }} />
                        </g>
                      ))}
                    </svg>
                  )}

                  {/* Engine Tag */}
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(0,0,0,0.7)',
                    border: '1px solid rgba(0,243,255,0.3)',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    fontSize: '0.7rem',
                    color: 'var(--accent-cyan)',
                    fontWeight: 600,
                    letterSpacing: '0.05em'
                  }}>
                    MOTION STREAMING: {isPlaying ? 'ACTIVE' : 'PAUSED'}
                  </div>
                </div>

                {/* Video controls footer */}
                <div style={{
                  width: '100%',
                  marginTop: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px'
                }}>
                  {/* Play Button */}
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent-cyan)',
                      fontSize: '1.2rem',
                      cursor: 'pointer',
                      outline: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {isPlaying ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                    )}
                  </button>

                  {/* Playback timeline slider */}
                  <div style={{
                    flex: 1,
                    height: '4px',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                    position: 'relative'
                  }}>
                    {/* Simulated live progress bar */}
                    <div style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      height: '100%',
                      width: isPlaying ? '65%' : '40%',
                      backgroundColor: 'var(--accent-cyan)',
                      boxShadow: 'var(--shadow-cyan)',
                      borderRadius: '2px',
                      transition: isPlaying ? 'width 5s linear infinite' : 'none'
                    }} />
                  </div>

                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    00:03 / 00:05
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
