import React, { useState, useEffect, useRef } from 'react';

const MATERIALS = [
  { id: 'denim', name: 'Heavy Denim (14oz)', stretch: '2%', weight: 'high', draping: 'rigid' },
  { id: 'knit', name: 'Ribbed Knitwear', stretch: '28%', weight: 'medium', draping: 'fluid' },
  { id: 'silk', name: 'Ultra-light Silk', stretch: '5%', weight: 'low', draping: 'cascading' },
  { id: 'nylon', name: 'Tech Nylon Ripstop', stretch: '8%', weight: 'low-medium', draping: 'structured' }
];

const STYLES = [
  { id: 'slim', name: 'Tailored Slim Fit', tolerance: -4 },
  { id: 'standard', name: 'Standard Classic Fit', tolerance: 0 },
  { id: 'oversized', name: 'Relaxed Oversized', tolerance: 8 }
];

export default function VirtualTailorStudio() {
  // Body Parameters (in cm)
  const [height, setHeight] = useState(175);
  const [chest, setChest] = useState(96);
  const [waist, setWaist] = useState(80);
  const [hips, setHips] = useState(96);
  
  // Fabric/Style choices
  const [selectedMaterial, setSelectedMaterial] = useState(MATERIALS[0]);
  const [selectedStyle, setSelectedStyle] = useState(STYLES[1]);
  
  // Visual states
  const [viewMode, setViewMode] = useState('heatmap'); // heatmap, wireframe, solid
  const [simulating, setSimulating] = useState(false);
  const [simComplete, setSimComplete] = useState(true);
  
  // Wind / Gravity / Pins States
  const [windSpeed, setWindSpeed] = useState(4); // m/s
  const [windAngle, setWindAngle] = useState(45); // degrees
  const [gravity, setGravity] = useState(1.0); // G
  const [pinCount, setPinCount] = useState(4); // 2 to 12 pins

  // Timeline & Keyframe States
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlayingTimeline, setIsPlayingTimeline] = useState(false);
  const [keyframes, setKeyframes] = useState([
    { frame: 0, windSpeed: 2, gravity: 1.0 },
    { frame: 40, windSpeed: 12, gravity: 0.4 },
    { frame: 80, windSpeed: 5, gravity: 1.6 },
    { frame: 100, windSpeed: 2, gravity: 1.0 }
  ]);

  const [simLog, setSimLog] = useState([
    'Tailor Studio initialized.',
    'Ready for 3D drape calibration.'
  ]);

  const timelineIntervalRef = useRef(null);

  // Linear Interpolation helper for keyframe animation
  const getInterpolatedValue = (frame, key) => {
    if (keyframes.length === 0) return null;
    const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
    
    // Find boundary keyframes
    let prev = sorted[0];
    let next = sorted[sorted.length - 1];
    
    for (let i = 0; i < sorted.length; i++) {
      if (sorted[i].frame <= frame) {
        prev = sorted[i];
      }
      if (sorted[i].frame >= frame) {
        next = sorted[i];
        break;
      }
    }
    
    if (prev.frame === next.frame) return prev[key];
    
    const t = (frame - prev.frame) / (next.frame - prev.frame);
    return Math.round((prev[key] + t * (next[key] - prev[key])) * 10) / 10;
  };

  // Add / Save current parameters as keyframe
  const saveKeyframe = () => {
    // Remove if already exists on same frame
    const filtered = keyframes.filter(k => k.frame !== currentFrame);
    const newKey = {
      frame: currentFrame,
      windSpeed,
      gravity
    };
    setKeyframes([...filtered, newKey].sort((a, b) => a.frame - b.frame));
    setSimLog(prev => [...prev, `Keyframe added at frame ${currentFrame} (Wind: ${windSpeed}m/s, Gravity: ${gravity}G)`]);
  };

  const removeKeyframe = (frame) => {
    setKeyframes(keyframes.filter(k => k.frame !== frame));
    setSimLog(prev => [...prev, `Keyframe removed at frame ${frame}`]);
  };

  // Timeline loop effect
  useEffect(() => {
    if (isPlayingTimeline) {
      timelineIntervalRef.current = setInterval(() => {
        setCurrentFrame(prev => {
          const nextFrame = prev + 1;
          if (nextFrame > 100) {
            return 0; // loop
          }
          // Interpolate values
          const interpWind = getInterpolatedValue(nextFrame, 'windSpeed');
          const interpGrav = getInterpolatedValue(nextFrame, 'gravity');
          if (interpWind !== null) setWindSpeed(interpWind);
          if (interpGrav !== null) setGravity(interpGrav);
          
          return nextFrame;
        });
      }, 50);
    } else {
      if (timelineIntervalRef.current) clearInterval(timelineIntervalRef.current);
    }
    return () => {
      if (timelineIntervalRef.current) clearInterval(timelineIntervalRef.current);
    };
  }, [isPlayingTimeline, keyframes]);

  const triggerSimulation = () => {
    setSimulating(true);
    setSimComplete(false);
    setSimLog([
      'Initializing 3D mesh vertices...',
      'Calculating collisions with avatar volume...',
    ]);

    setTimeout(() => {
      setSimLog(prev => [...prev, `Solving drape gravity vectors (${gravity}G)...`, `Applying stretch coefficients (${selectedMaterial.stretch})...`]);
    }, 600);

    setTimeout(() => {
      setSimLog(prev => [...prev, `Applying wind force matrix (${windSpeed}m/s at ${windAngle}°)...`, `Setting up ${pinCount} fabric pin anchor constraints...`]);
    }, 1200);

    setTimeout(() => {
      setSimulating(false);
      setSimComplete(true);
      setSimLog(prev => [...prev, '3D Drape Simulation Complete. Motion aligned.']);
    }, 1800);
  };

  // Run simulation automatically when sliders are adjusted
  useEffect(() => {
    if (simComplete) {
      const timer = setTimeout(() => {
        setSimLog([
          `Parameters adjusted: Wind:${windSpeed}m/s, Gravity:${gravity}G, Pins:${pinCount}.`,
          `Drape recalibrated for ${selectedMaterial.name} in ${selectedStyle.name}.`
        ]);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [height, chest, waist, hips, selectedMaterial, selectedStyle, windSpeed, gravity, pinCount]);

  // Dynamic calculations for shape morphing in the SVG Mannequin
  const scaleH = height / 175;
  const scaleC = chest / 96;
  const scaleW = waist / 80;
  const scaleHi = hips / 96;

  // Mannequin control points mapped to morphing values
  const headR = 12 * (1 + (scaleH - 1) * 0.2);
  const neckY2 = 38 * scaleH;
  
  // Torso widths (relative to center x=60)
  const shoulderW = 32 * scaleC;
  const chestW = 28 * scaleC;
  const waistW = 22 * scaleW;
  const hipsW = 26 * scaleHi;

  // Compute local fabric tension levels (0 to 100)
  const getTension = (baseSize, currentSize) => {
    const ratio = currentSize / baseSize;
    let val = Math.round((ratio - 1) * 200 + (selectedStyle.tolerance * -1.5));
    if (selectedMaterial.id === 'denim') val += 10;
    if (selectedMaterial.id === 'knit') val -= 15;
    // Gravity and wind affect fabric tension
    val += Math.round((gravity - 1.0) * 15);
    val -= Math.round((windSpeed / 15) * 10);
    return Math.max(10, Math.min(98, val + 50));
  };

  const chestTension = getTension(96, chest);
  const waistTension = getTension(80, waist);
  const hipsTension = getTension(96, hips);

  const getTensionColor = (tension) => {
    if (tension > 75) return 'var(--accent-neon)';
    if (tension < 35) return '#00d4ff';
    return '#00ff66';
  };

  // Generate coordinates for shoulder pins dynamically
  const getPinPoints = () => {
    const points = [];
    const step = shoulderW / (pinCount - 1 || 1);
    const startX = 60 - shoulderW / 2;
    for (let i = 0; i < pinCount; i++) {
      points.push({
        x: startX + i * step,
        y: neckY2 + 10
      });
    }
    return points;
  };

  const pinPoints = getPinPoints();

  // Dynamic wind wave path offsets for visual flow indicators
  const windOffset1 = (currentFrame * windSpeed * 0.8) % 100;
  const windOffset2 = (currentFrame * windSpeed * 1.2) % 100;

  return (
    <section id="avatar-studio" style={{
      padding: '80px 0',
      borderBottom: '1px solid var(--border-color)',
      position: 'relative',
      backgroundColor: 'var(--bg-secondary)'
    }}>
      <div className="bg-grid" />
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '16px' }}>Virtual Tailor Studio</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#fff' }}>
            3D Avatar Customization & Drape Lab
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '750px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Calibrate your exact anatomical proportions, select fabric properties, and simulate real-time material drape tension with dynamic keyframe wind & gravity controls.
          </p>
        </div>

        {/* Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          alignItems: 'start'
        }}>
          {/* LEFT: Calibration & Materials */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '0.95rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              Anatomical & Fabric Setup
            </h3>

            {/* Height Slider */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Body Height</span>
                <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>{height} cm</span>
              </div>
              <input
                type="range"
                min="150"
                max="210"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Chest Slider */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Chest Circumference</span>
                <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>{chest} cm</span>
              </div>
              <input
                type="range"
                min="80"
                max="130"
                value={chest}
                onChange={(e) => setChest(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Waist Slider */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Waist Circumference</span>
                <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>{waist} cm</span>
              </div>
              <input
                type="range"
                min="60"
                max="110"
                value={waist}
                onChange={(e) => setWaist(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Hips Slider */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Hips Circumference</span>
                <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>{hips} cm</span>
              </div>
              <input
                type="range"
                min="80"
                max="130"
                value={hips}
                onChange={(e) => setHips(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Fabric Selector */}
            <div style={{ marginBottom: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '10px' }}>
                Fabric Physics
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {MATERIALS.map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => setSelectedMaterial(mat)}
                    style={{
                      background: selectedMaterial.id === mat.id ? 'rgba(0, 243, 255, 0.05)' : 'none',
                      border: selectedMaterial.id === mat.id ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                      borderRadius: '6px',
                      padding: '8px',
                      color: selectedMaterial.id === mat.id ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ fontWeight: 600 }}>{mat.name}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Stretch: {mat.stretch}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Cut style */}
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '10px' }}>
                Style Cut Profile
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                {STYLES.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setSelectedStyle(st)}
                    style={{
                      background: selectedStyle.id === st.id ? 'rgba(0, 243, 255, 0.05)' : 'none',
                      border: selectedStyle.id === st.id ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                      borderRadius: '6px',
                      padding: '6px',
                      color: selectedStyle.id === st.id ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.7rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER: Mannequin Canvas & Tension Heatmap */}
          <div className="glass-card" style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '420px',
            position: 'relative'
          }}>
            {/* Visual Mode Toggles */}
            <div style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              display: 'flex',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              padding: '2px',
              zIndex: 10
            }}>
              {['heatmap', 'wireframe', 'solid'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  style={{
                    background: viewMode === mode ? 'rgba(255,255,255,0.05)' : 'none',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    color: viewMode === mode ? '#fff' : 'var(--text-secondary)',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* Laser Scan animation during calculation */}
            {simulating && <div className="scanner-line" style={{ zIndex: 12 }} />}

            {/* Morphing Mannequin SVG */}
            <div style={{ position: 'relative', width: '220px', height: '320px' }}>
              {/* Dynamic Wind vector waves in background when windSpeed > 0 */}
              {windSpeed > 0 && (
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
                  <path 
                    d={`M -20 50 Q 30 ${40 + Math.sin(currentFrame * 0.1) * 10} 150 50`}
                    fill="none" 
                    stroke="rgba(0, 243, 255, 0.15)" 
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeDashoffset={-windOffset1}
                    transform={`rotate(${windAngle - 45} 60 110)`}
                  />
                  <path 
                    d={`M -20 120 Q 40 ${110 + Math.cos(currentFrame * 0.1) * 15} 150 120`}
                    fill="none" 
                    stroke="rgba(0, 243, 255, 0.15)" 
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeDashoffset={-windOffset2}
                    transform={`rotate(${windAngle - 45} 60 110)`}
                  />
                </svg>
              )}

              <svg width="220" height="320" viewBox="0 0 120 220" fill="none" style={{ position: 'relative', zIndex: 2, opacity: simulating ? 0.4 : 1, transition: 'opacity 0.2s ease' }}>
                {viewMode === 'wireframe' && (
                  <defs>
                    <pattern id="wiregrid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0, 243, 255, 0.07)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                )}

                {/* Draw Avatar head */}
                <circle cx="60" cy={32 - headR} r={headR} 
                  stroke={viewMode === 'wireframe' ? 'var(--accent-cyan)' : 'var(--text-muted)'} 
                  strokeWidth="1.5" 
                  fill={viewMode === 'solid' ? '#1c1c24' : 'none'}
                />

                {/* Draw neck */}
                <line x1="58" y1={32 - headR} x2="58" y2={neckY2} stroke={viewMode === 'wireframe' ? 'var(--accent-cyan)' : 'var(--text-muted)'} strokeWidth="1.5" />
                <line x1="62" y1={32 - headR} x2="62" y2={neckY2} stroke={viewMode === 'wireframe' ? 'var(--accent-cyan)' : 'var(--text-muted)'} strokeWidth="1.5" />

                {/* Morphing Mannequin Body paths */}
                <path
                  d={`
                    M 60 ${neckY2}
                    L ${60 - shoulderW/2} ${neckY2 + 10}
                    L ${60 - chestW/2} ${neckY2 + 35}
                    L ${60 - waistW/2} ${neckY2 + 75}
                    L ${60 - hipsW/2} ${neckY2 + 105}
                    L ${60 - hipsW/2 + 2} 190
                    L ${60 - hipsW/2 + 10} 190
                    L 56 ${neckY2 + 120}
                    L 64 ${neckY2 + 120}
                    L ${60 + hipsW/2 - 10} 190
                    L ${60 + hipsW/2 - 2} 190
                    L ${60 + hipsW/2} ${neckY2 + 105}
                    L ${60 + waistW/2} ${neckY2 + 75}
                    L ${60 + chestW/2} ${neckY2 + 35}
                    L ${60 + shoulderW/2} ${neckY2 + 10}
                    Z
                  `}
                  fill={viewMode === 'solid' ? '#1c1c24' : viewMode === 'wireframe' ? 'url(#wiregrid)' : 'rgba(255,255,255,0.01)'}
                  stroke={viewMode === 'wireframe' ? 'var(--accent-cyan)' : 'var(--border-color)'}
                  strokeWidth="1.5"
                />

                {/* Pin Anchors visual overlays */}
                {pinPoints.map((pt, idx) => (
                  <circle 
                    key={idx} 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="3" 
                    fill="var(--accent-cyan)" 
                    stroke="#000" 
                    strokeWidth="1"
                    title="Active Fabric Pin Anchor"
                  />
                ))}

                {/* Fabric Tension Heatmap highlights */}
                {viewMode === 'heatmap' && (
                  <>
                    <path 
                      d={`M ${60 - chestW/2 - 2} ${neckY2 + 35} h ${chestW + 4}`}
                      stroke={getTensionColor(chestTension)}
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.75"
                    />
                    
                    <path 
                      d={`M ${60 - waistW/2 - 2} ${neckY2 + 75} h ${waistW + 4}`}
                      stroke={getTensionColor(waistTension)}
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.75"
                    />

                    <path 
                      d={`M ${60 - hipsW/2 - 2} ${neckY2 + 105} h ${hipsW + 4}`}
                      stroke={getTensionColor(hipsTension)}
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.75"
                    />
                  </>
                )}
              </svg>
            </div>

            {/* Heatmap legend */}
            {viewMode === 'heatmap' && (
              <div style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                display: 'flex',
                gap: '12px',
                fontSize: '0.7rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-neon)' }} />
                  <span>Tight</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00ff66' }} />
                  <span>Ideal</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00d4ff' }} />
                  <span>Loose</span>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Wind, Gravity, Pins & Interactive Keyframe Timeline */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '0.95rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              Motion & Keyframes
            </h3>

            {/* Wind speed slider */}
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Wind Speed</span>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{windSpeed} m/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={windSpeed}
                onChange={(e) => setWindSpeed(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Wind Angle Slider */}
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Wind Direction</span>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{windAngle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={windAngle}
                onChange={(e) => setWindAngle(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Gravity Slider */}
            <div style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Gravity Multiplier</span>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{gravity} G</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={gravity}
                onChange={(e) => setGravity(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Pin Count Slider */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Fabric Anchor Pins</span>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{pinCount} pins</span>
              </div>
              <input
                type="range"
                min="2"
                max="12"
                value={pinCount}
                onChange={(e) => setPinCount(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
              />
            </div>

            {/* Keyframe Timeline Controller */}
            <div className="glass" style={{ padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '8px', fontWeight: 600 }}>
                <span>Timeline Track</span>
                <span style={{ color: 'var(--accent-cyan)' }}>Frame {currentFrame}/100</span>
              </div>
              
              {/* Interactive Timeline Track bar */}
              <div style={{ position: 'relative', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', marginBottom: '12px', cursor: 'pointer' }}>
                {/* Render Keyframe Tick Marks */}
                {keyframes.map((k) => (
                  <div
                    key={k.frame}
                    onClick={() => setCurrentFrame(k.frame)}
                    style={{
                      position: 'absolute',
                      left: `${k.frame}%`,
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-neon)',
                      boxShadow: '0 0 5px var(--accent-neon)'
                    }}
                    title={`Keyframe at frame ${k.frame}`}
                  />
                ))}
                
                {/* Active current frame scrub bar */}
                <div style={{
                  position: 'absolute',
                  left: `${currentFrame}%`,
                  top: 0,
                  width: '2px',
                  height: '100%',
                  backgroundColor: 'var(--accent-cyan)',
                  boxShadow: '0 0 5px var(--accent-cyan)'
                }} />
                
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={currentFrame}
                  onChange={(e) => setCurrentFrame(parseInt(e.target.value))}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: 0,
                    cursor: 'ew-resize'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setIsPlayingTimeline(!isPlayingTimeline)}
                  className="btn"
                  style={{
                    flex: 1,
                    padding: '6px 12px',
                    fontSize: '0.75rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-color)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px'
                  }}
                >
                  {isPlayingTimeline ? (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  ) : (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  )}
                  {isPlayingTimeline ? 'Pause Keys' : 'Play Keys'}
                </button>

                <button
                  onClick={saveKeyframe}
                  className="btn btn-primary"
                  style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                >
                  Save Key
                </button>
              </div>
            </div>

            {/* Keyframe Table lists */}
            {keyframes.length > 0 && (
              <div style={{ maxHeight: '90px', overflowY: 'auto', marginBottom: '16px', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', paddingBottom: '4px', marginBottom: '4px', fontWeight: 600 }}>
                  <div style={{ flex: 1 }}>Frame</div>
                  <div style={{ flex: 1.5 }}>Wind</div>
                  <div style={{ flex: 1.5 }}>Gravity</div>
                  <div style={{ width: '20px' }} />
                </div>
                {keyframes.map((k) => (
                  <div key={k.frame} style={{ display: 'flex', alignItems: 'center', padding: '2px 0' }}>
                    <div style={{ flex: 1, color: '#fff' }}>#{k.frame}</div>
                    <div style={{ flex: 1.5 }}>{k.windSpeed} m/s</div>
                    <div style={{ flex: 1.5 }}>{k.gravity} G</div>
                    <button 
                      onClick={() => removeKeyframe(k.frame)}
                      style={{ background: 'none', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={triggerSimulation}
              disabled={simulating}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: simulating ? 'not-allowed' : 'pointer'
              }}
            >
              {simulating ? 'Calculating...' : 'Run Physics Drape'}
            </button>
          </div>
        </div>

        {/* Engine logs */}
        <div className="glass-card" style={{ padding: '20px', fontFamily: 'monospace', fontSize: '0.75rem', background: '#08080a', border: '1px solid var(--border-color)', marginTop: '32px' }}>
          <div style={{ color: 'var(--accent-cyan)', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px', marginBottom: '8px', display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between' }}>
            <span>ANATOMICAL FITTING ENGINE LOG</span>
            <span className={simulating ? 'pulseGlow' : ''}>{simulating ? 'COMPUTING...' : 'ONLINE'}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', height: '90px', overflowY: 'auto', color: 'var(--text-secondary)' }}>
            {simLog.map((log, idx) => (
              <div key={idx} style={{ borderLeft: '1.5px solid var(--accent-cyan)', paddingLeft: '6px' }}>
                &gt; {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
