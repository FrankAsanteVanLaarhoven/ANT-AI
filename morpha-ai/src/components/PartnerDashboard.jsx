import React, { useState } from 'react';

const METRIC_CARDS = [
  { label: 'Conversion Lift', val: '+38.4%', sub: '✓ Verified', desc: 'Average conversion increase across pilots when shoppers engage with virtual try-on features.' },
  { label: 'Return Rate Reduction', val: '-24.2%', sub: '✓ Calibrated', desc: 'Achieved via brand-calibrated sizing algorithms replacing generic sizing tables.' },
  { label: 'Average Order Value (AOV)', val: '+18.9%', sub: '✓ Lift', desc: 'Shoppers confidently bundle outfit items utilizing integrated styling recommendations.' }
];

const SHOWROOM_GARMENTS = [
  {
    id: 'trench',
    name: 'Cyber Tech Trench',
    img: '/assets/trench_coat_product.png',
    gsm: '280 gsm',
    stiffness: '24.5 N/m',
    friction: '0.14',
    colorways: [
      { name: 'Neon Cyberpunk (Default)', filter: 'none', color: '#ff5500' },
      { name: 'Polar Alpine (White/Silver)', filter: 'invert(1) hue-rotate(180deg) brightness(1.2) contrast(0.9)', color: '#ffffff' },
      { name: 'Urban Stealth (Slate/Grey)', filter: 'grayscale(1) brightness(0.8)', color: '#555555' }
    ]
  },
  {
    id: 'leather',
    name: 'Aero Leather Jacket',
    img: '/assets/leather_jacket_product.png',
    gsm: '420 gsm',
    stiffness: '38.0 N/m',
    friction: '0.22',
    colorways: [
      { name: 'Aero Black (Default)', filter: 'none', color: '#111111' },
      { name: 'Oxblood Crimson (Red)', filter: 'hue-rotate(320deg) saturate(1.4) brightness(0.7)', color: '#800020' },
      { name: 'Distressed Tan (Brown)', filter: 'sepia(0.6) saturate(1.2) brightness(0.8)', color: '#a0522d' }
    ]
  },
  {
    id: 'sneakers',
    name: 'Quantum Tech Sneakers',
    img: '/assets/sneakers_product.png',
    gsm: '320 gsm',
    stiffness: '18.2 N/m',
    friction: '0.45',
    colorways: [
      { name: 'Lime Volt (Default)', filter: 'none', color: '#d4ff5f' },
      { name: 'Void Black (Dark)', filter: 'grayscale(1) brightness(0.4)', color: '#222222' },
      { name: 'Infrared Pulse (Red)', filter: 'hue-rotate(240deg) saturate(1.5)', color: '#ff3333' }
    ]
  }
];

const PIPELINE_STAGES = [
  {
    id: 'cad',
    stepName: '1. 3D CAD Ingestion',
    title: 'Anatomical Garment Physics Ingestion',
    subtitle: 'Interoperability inspired by CLO & Style3D standards',
    desc: 'Translates raw garment patterns and physical material coefficient specifications directly into a digital drape-ready mesh. Maps properties like fabric thickness, weight, shear stiffness, and stretch coefficients.',
    logs: [
      '[OK] DXF pattern files uploaded & aligned.',
      '[OK] Fabric parameters parsed: GSM: 280, Shear: 24.5 N/m.',
      '[OK] Drape mesh synthesized: 14,250 vertices.',
      '[STATUS] Calibration parameters saved for fitting tests.'
    ]
  },
  {
    id: 'render',
    stepName: '2. Studio Shading',
    title: 'Cinematic Rendering Engine',
    subtitle: 'High-fidelity raytraced lighting configurations',
    desc: 'Brings high-end visual realism to the mesh model inside dynamic virtual studio environments. Applies micro-shadow maps, raytraced ambient occlusion, and anisotropic material sheen mapping.',
    logs: [
      '[OK] Studio lighting rig loaded: Studio Paris (Warm ambient).',
      '[OK] Raytracing calculations active: 60 FPS.',
      '[OK] Anisotropic material shader maps successfully applied.',
      '[STATUS] Shadow meshes calibrated.'
    ]
  },
  {
    id: 'personalize',
    stepName: '3. Likeness Wrap',
    title: 'AI Customer Likeness personalization',
    subtitle: 'Hybrid likeness wrapper & skeletal scale fitting',
    desc: 'Blends consumer-uploaded photos directly with the 3D studio render rig. Calibrates skin tones, fits structural body skeletal landmarks, and aligns coordinates to ensure the product is mapped realistically onto the consumer.',
    logs: [
      '[OK] Client photo input verified.',
      '[OK] Fitting landmarks identified: 120 keypoints.',
      '[OK] Facial structural blending complete.',
      '[STATUS] User likeness wrap applied with 98% confidence.'
    ]
  },
  {
    id: 'catwalk',
    stepName: '4. Campaign Motion',
    title: 'Campaign-Grade Video Export',
    subtitle: 'Catwalk simulation & dynamic video output',
    desc: 'Generates looping high-definition walking sequences. Applies wind physics animations, fabric sway offsets, and 360-degree rotation angles, outputting a shareable 8-second visual story ready for consumer engagement.',
    logs: [
      '[OK] Motion pathway mapped: Runway walk 4s, Spin loop 4s.',
      '[OK] Wind vectors applied: 4m/s at 45° angle.',
      '[OK] High-definition H.264 video encoded.',
      '[STATUS] Campaign video story compiled successfully.'
    ]
  }
];

export default function PartnerDashboard() {
  const [ingesting, setIngesting] = useState(false);
  const [ingestStep, setIngestStep] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);
  
  // Pilot request form states
  const [companyName, setCompanyName] = useState('');
  const [brandEmail, setBrandEmail] = useState('');
  const [pilotSubmitted, setPilotSubmitted] = useState(false);

  // 3D Showroom states
  const [activeGarment, setActiveGarment] = useState(SHOWROOM_GARMENTS[0]);
  const [activeColorway, setActiveColorway] = useState(SHOWROOM_GARMENTS[0].colorways[0]);
  const [orbitAngle, setOrbitAngle] = useState(0);

  // Pipeline Engine state
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const ingestSteps = [
    'Isolating garment silhouette & boundaries...',
    'Calibrating material specs (tension & stretch)...',
    'Synthesizing UV texture maps for 3D drape...',
    'Generating 3D model try-on asset...'
  ];

  const handleFileDrop = (e) => {
    e.preventDefault();
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      setIngesting(true);
      setIngestStep(0);

      const interval = setInterval(() => {
        setIngestStep((prev) => {
          if (prev >= ingestSteps.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              setIngesting(false);
            }, 800);
            return prev;
          }
          return prev + 1;
        });
      }, 900);
    }
  };

  const handlePilotSubmit = (e) => {
    e.preventDefault();
    if (companyName && brandEmail) {
      setPilotSubmitted(true);
    }
  };

  const handleGarmentChange = (g) => {
    setActiveGarment(g);
    setActiveColorway(g.colorways[0]);
    setOrbitAngle(0);
  };

  const activeStage = PIPELINE_STAGES[activeStageIdx];

  return (
    <section id="partner-dashboard" style={{
      padding: '80px 0',
      borderBottom: '1px solid var(--border-color)',
      position: 'relative',
      backgroundColor: 'var(--bg-secondary)'
    }}>
      <div className="bg-grid" />
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '16px' }}>B2B Brand Solutions</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#fff' }}>
            AuraModa B2B Partner Portal
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Built for enterprise revenue. Seamless catalog ingestion, real-time conversion insights, and pilot setup.
          </p>
        </div>

        {/* Brand Metrics Dashboard */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '56px'
        }}>
          {METRIC_CARDS.map((card, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '32px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {card.label}
              </span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginTop: '8px' }}>
                <h3 style={{ fontSize: '3rem', fontWeight: 800, color: idx === 0 ? 'var(--accent-neon)' : idx === 1 ? 'var(--accent-cyan)' : '#fff' }}>
                  {card.val}
                </h3>
                <span style={{ fontSize: '0.9rem', color: idx === 0 ? 'var(--accent-neon)' : idx === 1 ? 'var(--accent-cyan)' : 'var(--text-muted)', fontWeight: 600 }}>
                  {card.sub}
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '12px', lineHeight: '1.5' }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3D Showroom Portfolio Segment */}
        <div className="glass-card" style={{ padding: '40px', marginBottom: '56px', border: '1px solid rgba(0, 243, 255, 0.15)' }}>
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '20px', marginBottom: '32px' }}>
            <div className="badge badge-cyan" style={{ marginBottom: '12px' }}>3D Showcase Showroom</div>
            <h3 style={{ fontSize: '1.75rem', color: '#fff', marginBottom: '8px' }}>
              Virtual Showcase Portfolio Catalog
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '700px', lineHeight: '1.5' }}>
              Directly inspect brand collection assets, modify colorways, calibrate fabric specifications, and preview the garment mesh from any angle.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'start'
          }}>
            {/* Showroom Left Panel: Material parameters */}
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '16px' }}>
                Select Virtual Sample
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                {SHOWROOM_GARMENTS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => handleGarmentChange(g)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      background: activeGarment.id === g.id ? 'rgba(0, 243, 255, 0.05)' : 'rgba(255, 255, 255, 0.01)',
                      border: activeGarment.id === g.id ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <img src={g.img} alt={g.name} style={{ width: '48px', height: '48px', objectFit: 'contain' }} />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>{g.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Mesh Density: High</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Fabric Physical Properties Card */}
              <div className="glass" style={{ padding: '20px', borderRadius: '8px' }}>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Material Calibration
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <div>Fabric Density: <span style={{ color: '#fff', fontWeight: 600 }}>{activeGarment.gsm}</span></div>
                  <div>Bending Stiffness: <span style={{ color: '#fff', fontWeight: 600 }}>{activeGarment.stiffness}</span></div>
                  <div>Surface Friction: <span style={{ color: '#fff', fontWeight: 600 }}>{activeGarment.friction}</span></div>
                  <div>Anisotropy: <span style={{ color: '#fff', fontWeight: 600 }}>0.84</span></div>
                </div>
              </div>
            </div>

            {/* Showroom Right Panel: 3D Orbit View & Swatches */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* 3D Orbit Display Window */}
              <div style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                background: '#0d0d11',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                perspective: '800px'
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle, rgba(0, 243, 255, 0.05) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                  opacity: 0.6
                }} />

                <img
                  src={activeGarment.img}
                  alt={activeGarment.name}
                  style={{
                    width: '75%',
                    height: '75%',
                    objectFit: 'contain',
                    filter: activeColorway.filter,
                    transform: `rotateY(${orbitAngle}deg)`,
                    transition: 'transform 0.1s ease-out',
                    transformStyle: 'preserve-3d'
                  }}
                />

                <div style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  background: 'rgba(0,0,0,0.6)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  color: 'var(--accent-cyan)'
                }}>
                  {activeColorway.name}
                </div>
              </div>

              {/* 3D Orbit Slider Control */}
              <div style={{ width: '100%', marginTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>3D Orbit View Rotation</span>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{orbitAngle}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={orbitAngle}
                  onChange={(e) => setOrbitAngle(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--accent-cyan)', cursor: 'ew-resize' }}
                />
              </div>

              {/* Material Colorway Swatches */}
              <div style={{ marginTop: '24px', width: '100%' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
                  Swappable Colorways
                </span>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {activeGarment.colorways.map((c, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveColorway(c)}
                      title={c.name}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: c.color,
                        border: activeColorway.name === c.name ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                        cursor: 'pointer',
                        padding: 0,
                        boxShadow: activeColorway.name === c.name ? '0 0 10px rgba(0, 243, 255, 0.4)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unified 3D & AI Hybrid Video Pipeline Segment */}
        <div className="glass-card" style={{ padding: '40px', marginBottom: '56px', border: '1px solid rgba(212, 255, 95, 0.15)' }}>
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '20px', marginBottom: '28px' }}>
            <div className="badge badge-cyan" style={{ marginBottom: '12px' }}>Technical Core</div>
            <h3 style={{ fontSize: '1.75rem', color: '#fff', marginBottom: '8px' }}>
              Unified 3D & AI Hybrid Video Pipeline
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '750px', lineHeight: '1.5' }}>
              We merge anatomically grounded 3D CAD draping physics with real-time studio-grade raytracing pipelines and hybrid consumer likeness wrappers. This produces campaign-grade digital fashion experiences.
            </p>
          </div>

          {/* Timeline steps */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px',
            marginBottom: '32px'
          }}>
            {PIPELINE_STAGES.map((stage, idx) => (
              <button
                key={stage.id}
                onClick={() => setActiveStageIdx(idx)}
                style={{
                  background: activeStageIdx === idx ? 'rgba(212, 255, 95, 0.05)' : 'rgba(255, 255, 255, 0.01)',
                  border: activeStageIdx === idx ? '1px solid var(--accent-neon)' : '1px solid var(--border-color)',
                  borderRadius: '8px',
                  padding: '16px 12px',
                  color: activeStageIdx === idx ? '#fff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                {stage.stepName}
              </button>
            ))}
          </div>

          {/* Details & Logs */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            alignItems: 'start'
          }}>
            <div>
              <h4 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '4px' }}>{activeStage.title}</h4>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-neon)', display: 'block', marginBottom: '16px', fontWeight: 600 }}>
                {activeStage.subtitle}
              </span>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {activeStage.desc}
              </p>
            </div>

            <div style={{
              background: '#0a0a0d',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '24px',
              fontFamily: 'monospace',
              fontSize: '0.75rem'
            }}>
              <div style={{ color: 'var(--accent-cyan)', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px', marginBottom: '10px' }}>
                STAGE PROCESS LOGS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {activeStage.logs.map((log, lidx) => (
                  <div key={lidx} style={{ borderLeft: '1.5px solid var(--accent-neon)', paddingLeft: '8px', color: 'var(--text-secondary)' }}>
                    &gt; {log}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Ingestion Sandbox */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '40px',
          alignItems: 'start'
        }}>
          {/* Ingestion Sandbox */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '8px' }}>Asset Ingestion Sandbox</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '24px' }}>
              Upload flat lay, hanger, or model photos of garments. See how our intelligent parsing pipelines instantly isolate, map, and create 3D virtual fittings.
            </p>

            <div style={{
              border: '2px dashed var(--border-color)',
              borderRadius: '12px',
              padding: '40px 20px',
              textAlign: 'center',
              backgroundColor: 'rgba(255,255,255,0.01)',
              position: 'relative',
              cursor: ingesting ? 'not-allowed' : 'pointer',
              transition: 'border-color 0.2s ease'
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file && !ingesting) {
                setUploadedFile(file.name);
                setIngesting(true);
                let step = 0;
                const interval = setInterval(() => {
                  setIngestStep(step);
                  if (step >= ingestSteps.length - 1) {
                    clearInterval(interval);
                    setTimeout(() => setIngesting(false), 800);
                  }
                  step++;
                }, 900);
              }
            }}>
              <input
                type="file"
                onChange={handleFileDrop}
                disabled={ingesting}
                accept="image/*"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'pointer'
                }}
              />
              
              {!ingesting && !uploadedFile && (
                <div>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto 12px auto', display: 'block'}}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                  <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Drag & Drop Garment Photo
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Supports PNG, JPG, or HEIC flat lay
                  </span>
                </div>
              )}

              {ingesting && (
                <div>
                  <div className="glowing-dot" style={{ margin: '0 auto 16px auto', background: 'var(--accent-neon)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent-neon)', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                    INGESTING: {uploadedFile}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#fff', display: 'block', marginBottom: '12px' }}>
                    {ingestSteps[ingestStep]}
                  </span>
                  <div style={{ width: '150px', height: '4px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '2px', margin: '0 auto' }}>
                    <div style={{
                      height: '100%',
                      width: `${((ingestStep + 1) / ingestSteps.length) * 100}%`,
                      backgroundColor: 'var(--accent-neon)',
                      transition: 'width 0.9s ease-in-out',
                      borderRadius: '2px'
                    }} />
                  </div>
                </div>
              )}

              {!ingesting && uploadedFile && (
                <div>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent-neon)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto 12px auto', display: 'block'}}><polyline points="20 6 9 17 4 12"/></svg>
                  <span style={{ fontSize: '0.9rem', color: 'var(--accent-neon)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Asset Fully Ingested
                  </span>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', maxWidth: '280px', margin: '0 auto 16px auto' }}>
                    Parsed "{uploadedFile}". Fabrics fitted and aligned to testing rigs.
                  </p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Drop another file to restart
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Pilot Booking Form */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '8px' }}>Book an Integration Pilot</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '24px' }}>
              We will set up AuraModa running on your brand catalog. Connect your garments, your shoppers, and witness conversion metrics climb.
            </p>

            {pilotSubmitted ? (
              <div style={{
                textAlign: 'center',
                padding: '40px 20px',
                border: '1px solid rgba(212, 255, 95, 0.2)',
                borderRadius: '8px',
                background: 'rgba(212,255,95,0.02)'
              }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent-neon)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto 12px auto', display: 'block'}}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '6px' }}>Request Received</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Our retail integration team will contact you at <strong>{brandEmail}</strong> within 12 hours to initialize credentials for <strong>{companyName}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handlePilotSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Company Name</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Zenith Apparel"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>Work Email</label>
                  <input
                    type="email"
                    required
                    value={brandEmail}
                    onChange={(e) => setBrandEmail(e.target.value)}
                    placeholder="e.g. buyer@zenithapparel.com"
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    padding: '14px',
                    fontWeight: 600,
                    marginTop: '8px'
                  }}
                >
                  Request Integration Credentials
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
