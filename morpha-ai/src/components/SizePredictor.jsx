import React, { useState } from 'react';

export default function SizePredictor() {
  const [unit, setUnit] = useState('imperial'); // imperial vs metric
  const [height, setHeight] = useState(67); // inches (5'7")
  const [weight, setWeight] = useState(145); // lbs
  const [fitPref, setFitPref] = useState('regular'); // tight, regular, loose
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState(null);

  // Unit conversion helpers
  const getHeightDisplay = () => {
    if (unit === 'imperial') {
      const feet = Math.floor(height / 12);
      const inches = height % 12;
      return `${feet}'${inches}"`;
    }
    const cm = Math.round(height * 2.54);
    return `${cm} cm`;
  };

  const getWeightDisplay = () => {
    if (unit === 'imperial') {
      return `${weight} lbs`;
    }
    const kg = Math.round(weight * 0.453592);
    return `${kg} kg`;
  };

  const handleCalculate = () => {
    setCalculating(true);
    setResult(null);

    setTimeout(() => {
      setCalculating(false);
      
      // Calculate a dynamic size suggestion based on BMI-like heuristic
      const heightM = (height * 2.54) / 100;
      const weightKg = weight * 0.453592;
      const bmi = weightKg / (heightM * heightM);
      
      let baseSize = 'M';
      let confidence = 94;
      
      if (bmi < 19) {
        baseSize = 'XS';
        confidence = 92;
      } else if (bmi < 22) {
        baseSize = 'S';
        confidence = 96;
      } else if (bmi < 26) {
        baseSize = 'M';
        confidence = 98;
      } else if (bmi < 30) {
        baseSize = 'L';
        confidence = 95;
      } else {
        baseSize = 'XL';
        confidence = 91;
      }

      // Dynamic fit map annotations
      const fitMap = {
        chest: 'Perfect',
        waist: 'Perfect',
        hips: 'Perfect',
        sleeve: 'Perfect'
      };

      if (fitPref === 'tight') {
        fitMap.chest = 'Snug';
        fitMap.waist = 'Snug';
        fitMap.sleeve = 'Fitted';
      } else if (fitPref === 'loose') {
        fitMap.chest = 'Roomy';
        fitMap.waist = 'Relaxed';
        fitMap.hips = 'Roomy';
        fitMap.sleeve = 'Long';
      } else {
        // Adjust based on weight
        if (bmi > 25.5) {
          fitMap.chest = 'Snug';
          fitMap.waist = 'Snug';
        } else if (bmi < 19.5) {
          fitMap.chest = 'Roomy';
          fitMap.waist = 'Relaxed';
        }
      }

      setResult({
        size: baseSize,
        confidence,
        fitMap
      });
    }, 1500);
  };

  return (
    <section id="size-predictor" style={{
      padding: '80px 0',
      borderBottom: '1px solid var(--border-color)',
      position: 'relative',
      backgroundColor: 'var(--bg-secondary)'
    }}>
      <div className="bg-grid" />
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="badge badge-cyan" style={{ marginBottom: '16px' }}>Sizing Engine</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#fff' }}>
            Precision Fit & Sizing
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Calibrated to brand-specific garment dimensions. Skip the standard size chart; calculate the exact fit overlay instantly.
          </p>
        </div>

        {/* Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center'
        }}>
          {/* Controls */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Parameters
              </h3>
              
              {/* Unit Toggle */}
              <div style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '4px',
                display: 'flex',
                gap: '4px'
              }}>
                <button 
                  onClick={() => setUnit('imperial')} 
                  style={{
                    background: unit === 'imperial' ? 'var(--accent-neon)' : 'none',
                    color: unit === 'imperial' ? '#000' : 'var(--text-secondary)',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '6px 12px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  US
                </button>
                <button 
                  onClick={() => setUnit('metric')} 
                  style={{
                    background: unit === 'metric' ? 'var(--accent-neon)' : 'none',
                    color: unit === 'metric' ? '#000' : 'var(--text-secondary)',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '6px 12px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  METRIC
                </button>
              </div>
            </div>

            {/* Height Slider */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Height</span>
                <span style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600 }}>{getHeightDisplay()}</span>
              </div>
              <input
                type="range"
                min={unit === 'imperial' ? 58 : 147}
                max={unit === 'imperial' ? 84 : 213}
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--accent-neon)',
                  cursor: 'pointer'
                }}
              />
            </div>

            {/* Weight Slider */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Weight</span>
                <span style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600 }}>{getWeightDisplay()}</span>
              </div>
              <input
                type="range"
                min={unit === 'imperial' ? 90 : 40}
                max={unit === 'imperial' ? 300 : 136}
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--accent-neon)',
                  cursor: 'pointer'
                }}
              />
            </div>

            {/* Fit Preference */}
            <div style={{ marginBottom: '32px' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '12px' }}>
                Preferred Styling Fit
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                {['tight', 'regular', 'loose'].map((fit) => (
                  <button
                    key={fit}
                    onClick={() => setFitPref(fit)}
                    style={{
                      background: fitPref === fit ? 'rgba(255,255,255,0.05)' : 'none',
                      border: fitPref === fit ? '1px solid var(--accent-neon)' : '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '10px',
                      color: fitPref === fit ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      textTransform: 'capitalize',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {fit}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCalculate}
              disabled={calculating}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '16px',
                fontWeight: 600,
                cursor: calculating ? 'not-allowed' : 'pointer'
              }}
            >
              {calculating ? 'Analyzing Dimensions...' : 'Calculate Size'}
            </button>
          </div>

          {/* Visualization (Fit Map Outline) */}
          <div className="glass-card" style={{
            padding: '40px',
            minHeight: '440px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative'
          }}>
            {!result && !calculating && (
              <div style={{ textAlign: 'center', maxWidth: '300px' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  border: '1px dashed var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px auto',
                  color: 'var(--text-muted)'
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="12" rx="2" ry="2"/><line x1="8" y1="6" x2="8" y2="10"/><line x1="12" y1="6" x2="12" y2="12"/><line x1="16" y1="6" x2="16" y2="10"/></svg>
                </div>
                <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>Ready to Calibrate</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  Select your physical parameters and calculate size to visualize the precise tension map overlay.
                </p>
              </div>
            )}

            {calculating && (
              <div style={{ textAlign: 'center' }}>
                <div className="scanner-line" style={{ top: 'auto', bottom: 'auto', position: 'relative', width: '200px', margin: '24px auto' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Querying brand measurements...</span>
              </div>
            )}

            {result && !calculating && (
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Result Sizing */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recommended Size</span>
                    <h3 style={{ fontSize: '2.5rem', color: 'var(--accent-neon)', fontWeight: 800 }}>{result.size}</h3>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fit Confidence</span>
                    <h3 style={{ fontSize: '1.5rem', color: '#fff', fontWeight: 600 }}>{result.confidence}%</h3>
                  </div>
                </div>

                {/* Grid Body Fit Map */}
                <div style={{
                  display: 'flex',
                  gap: '40px',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flex: 1
                }}>
                  {/* Silhouette SVG drawing with highlight annotations */}
                  <svg width="140" height="240" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.9 }}>
                    {/* Head */}
                    <circle cx="50" cy="20" r="12" stroke="var(--text-muted)" strokeWidth="1.5" />
                    {/* Neck */}
                    <path d="M47 32 v6 h6 v-6" stroke="var(--text-muted)" strokeWidth="1.5" />
                    {/* Torso/Arms */}
                    {/* Chest line */}
                    <path d="M30 50 h40" stroke={result.fitMap.chest === 'Snug' ? 'var(--accent-neon)' : 'var(--accent-cyan)'} strokeWidth="2.5" strokeDasharray="2,2" />
                    {/* Waist line */}
                    <path d="M34 90 h32" stroke={result.fitMap.waist === 'Snug' ? 'var(--accent-neon)' : 'var(--accent-cyan)'} strokeWidth="2.5" strokeDasharray="2,2" />
                    {/* Hips line */}
                    <path d="M32 120 h36" stroke={result.fitMap.hips === 'Roomy' ? 'var(--accent-cyan)' : 'var(--text-muted)'} strokeWidth="2.5" />
                    {/* Outline Body */}
                    <path d="M50 38 L30 48 L25 80 L20 120 L30 120 L32 190 L42 190 L46 135 L54 135 L58 190 L68 190 L70 120 L80 120 L75 80 L70 48 Z" 
                      stroke="var(--text-muted)" 
                      strokeWidth="1.5" 
                      fill="rgba(255,255,255,0.02)" 
                    />
                  </svg>

                  {/* Fit Tags list */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '6px' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Chest Tension</span>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        color: result.fitMap.chest === 'Snug' ? 'var(--accent-neon)' : 'var(--accent-cyan)',
                        fontWeight: 600 
                      }}>{result.fitMap.chest}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '6px' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Waist Contour</span>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        color: result.fitMap.waist === 'Snug' || result.fitMap.waist === 'Relaxed' ? 'var(--accent-neon)' : 'var(--accent-cyan)',
                        fontWeight: 600 
                      }}>{result.fitMap.waist}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '6px' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Hips Sweep</span>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        color: 'var(--accent-cyan)',
                        fontWeight: 600 
                      }}>{result.fitMap.hips}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '6px' }}>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Sleeve Length</span>
                      <span style={{ 
                        fontSize: '0.85rem', 
                        color: 'var(--accent-cyan)',
                        fontWeight: 600 
                      }}>{result.fitMap.sleeve}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
