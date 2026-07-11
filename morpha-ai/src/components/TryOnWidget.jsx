import React, { useState, useRef, useEffect } from 'react';

const MODELS = [
  {
    id: 'female',
    name: 'Sarah (Size S)',
    sourceImg: '/assets/female_model_source.png',
    trenchImg: '/assets/female_in_trench.png',
    trenchBackImg: '/assets/female_in_trench_back.png',
    leatherImg: '/assets/female_in_leather.png',
    leatherBackImg: '/assets/female_in_leather_back.png',
    sneakersImg: '/assets/female_in_sneakers.png',
    bootsImg: '/assets/female_in_boots.png',
    gender: 'female',
    headTop: 5,
    headWidth: 12
  },
  {
    id: 'male',
    name: 'Marcus (Size L)',
    sourceImg: '/assets/male_model_source.png',
    trenchImg: '/assets/male_in_trench.png',
    trenchBackImg: '/assets/male_in_trench_back.png',
    leatherImg: '/assets/male_in_leather.png',
    leatherBackImg: '/assets/male_in_leather_back.png',
    sneakersImg: '/assets/male_in_sneakers.png',
    bootsImg: '/assets/male_in_boots.png',
    gender: 'male',
    headTop: 6,
    headWidth: 13
  }
];

const GARMENTS = [
  // Apparel
  {
    id: 'trench',
    category: 'apparel',
    name: 'Cyber Tech Trench',
    price: '$285.00',
    productImg: '/assets/trench_coat_product.png',
    description: 'Water-resistant nylon shell, dual zipper channels, custom high collar, and neon orange piping details.',
    modelField: 'trenchImg',
    modelBackField: 'trenchBackImg',
    overlayY: -10,
    overlayScale: 0.8
  },
  {
    id: 'leather',
    category: 'apparel',
    name: 'Aero Leather Jacket',
    price: '$395.00',
    productImg: '/assets/leather_jacket_product.png',
    description: 'Premium heavy-grain lambskin, tailored fit, gunmetal zippers, and quilted satin lining.',
    modelField: 'leatherImg',
    modelBackField: 'leatherBackImg',
    overlayY: -5,
    overlayScale: 0.75
  },
  // Footwear
  {
    id: 'sneakers',
    category: 'footwear',
    name: 'Quantum Tech Sneakers',
    price: '$195.00',
    productImg: '/assets/sneakers_product.png',
    description: 'Sleek sports-fit sneakers with flexible foam soles, mesh breathable shell, and neon lime highlights.',
    modelField: 'sneakersImg',
    modelBackField: 'sneakersImg',
    overlayY: 65,
    overlayScale: 0.4
  },
  {
    id: 'boots',
    category: 'footwear',
    name: 'Nomad Chelsea Boots',
    price: '$245.00',
    productImg: '/assets/boots_product.png',
    description: 'Handcrafted waterproof black leather boots with elastic side panels and rugged tread soles.',
    modelField: 'bootsImg',
    modelBackField: 'bootsImg',
    overlayY: 60,
    overlayScale: 0.42
  }
];

export default function TryOnWidget() {
  const [activeCategory, setActiveCategory] = useState('apparel'); // apparel vs footwear
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  
  // Filter garments based on active category
  const filteredGarments = GARMENTS.filter(g => g.category === activeCategory);
  const [selectedGarment, setSelectedGarment] = useState(filteredGarments[0]);

  // Keep selectedGarment synchronized when switching categories
  useEffect(() => {
    const defaultForCategory = GARMENTS.find(g => g.category === activeCategory);
    setSelectedGarment(defaultForCategory);
    setHasProcessed(false);
  }, [activeCategory]);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasProcessed, setHasProcessed] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(50); // before/after slider position
  const [yawAngle, setYawAngle] = useState(0); // 360 spin angle (-180 to 180)
  
  const [uploadedPhoto, setUploadedPhoto] = useState(null);
  const fileInputRef = useRef(null);

  // Custom photo try-on fitting modes
  const [fitMode, setFitMode] = useState('graft'); // 'graft' (Face graft on model body) vs 'sticker' (Flat-lay overlay)

  // Face Graft calibration controls
  const [faceY, setFaceY] = useState(0);
  const [faceX, setFaceX] = useState(0);
  const [faceScale, setFaceScale] = useState(1.0);

  // Flat-lay sticker alignment controls
  const [fitY, setFitY] = useState(0); // offset adjustment
  const [fitScale, setFitScale] = useState(1); // scale factor adjustment

  // Camera / Profile states
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [simulatedCountdown, setSimulatedCountdown] = useState(0);
  const [simulatedFlash, setSimulatedFlash] = useState(false);
  
  // Optical Foot Scanner states
  const [isScanningFoot, setIsScanningFoot] = useState(false);
  const [footScanStep, setFootScanStep] = useState(0);
  const [footMeasurements, setFootMeasurements] = useState(null);

  // Runway Video Story States
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [storyVideoActive, setStoryVideoActive] = useState(false);
  const [storyVideoTime, setStoryVideoTime] = useState(0);
  const [isPlayingStory, setIsPlayingStory] = useState(true);
  const [storyAudioActive, setStoryAudioActive] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const [profiles, setProfiles] = useState([]);
  const [profileName, setProfileName] = useState('');

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const storyTimerRef = useRef(null);

  // Clear all old personal profiles/details on mount
  useEffect(() => {
    localStorage.removeItem('auramoda_profiles');
    setProfiles([]);
    setUploadedPhoto(null);
    setHasProcessed(false);
    setStoryVideoActive(false);
  }, []);

  // Synchronize garment calibration sliders when selectedGarment changes
  useEffect(() => {
    if (selectedGarment) {
      setFitY(selectedGarment.overlayY);
      setFitScale(selectedGarment.overlayScale);
    }
  }, [selectedGarment]);

  const handleModelSelect = (model) => {
    setSelectedModel(model);
    setHasProcessed(false);
    setUploadedPhoto(null);
    setStoryVideoActive(false);
  };

  const handleGarmentSelect = (garment) => {
    setSelectedGarment(garment);
    setHasProcessed(false);
    setStoryVideoActive(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedPhoto(event.target.result);
        setHasProcessed(false);
        setStoryVideoActive(false);
      };
      reader.readAsDataURL(file);
    }
  };

  // Webcam access
  const openWebcam = async () => {
    setIsCameraOpen(true);
    setCameraError(false);
    setSimulatedCountdown(0);
    setStoryVideoActive(false);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 640, facingMode: 'user' }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.warn("Webcam access failed, running viewfinder simulator:", err);
      setCameraError(true);
      setSimulatedCountdown(3);
    }
  };

  // Countdown effect for mock camera
  useEffect(() => {
    if (cameraError && simulatedCountdown > 0) {
      const timer = setTimeout(() => {
        setSimulatedCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (cameraError && simulatedCountdown === 0 && isCameraOpen) {
      captureSimulatedPhoto();
    }
  }, [cameraError, simulatedCountdown]);

  const captureSimulatedPhoto = () => {
    setSimulatedFlash(true);
    setTimeout(() => {
      setSimulatedFlash(false);
      setUploadedPhoto(selectedModel.sourceImg);
      setIsCameraOpen(false);
      setHasProcessed(false);
    }, 150);
  };

  const captureRealPhoto = () => {
    if (videoRef.current && streamRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 640;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      
      const dataUrl = canvas.toDataURL('image/png');
      setUploadedPhoto(dataUrl);
      
      streamRef.current.getTracks().forEach(track => track.stop());
      setIsCameraOpen(false);
      setHasProcessed(false);
    }
  };

  const closeCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
    setSimulatedCountdown(0);
  };

  // Optical Foot Scanner logic
  const startFootScanner = () => {
    setIsScanningFoot(true);
    setFootScanStep(0);
    setFootMeasurements(null);
    
    const interval = setInterval(() => {
      setFootScanStep(prev => {
        if (prev >= 3) {
          clearInterval(interval);
          setTimeout(() => {
            setIsScanningFoot(false);
            setFootMeasurements({
              length: '26.4 cm',
              width: '10.2 cm',
              arch: 'Normal Arch',
              recommendedSize: 'US Men\'s 9.5 / Euro 43',
              widthProfile: 'Medium (D)'
            });
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
  };

  const saveProfile = () => {
    if (uploadedPhoto) {
      const name = profileName.trim() || `Profile #${profiles.length + 1}`;
      const newProfile = {
        id: Date.now(),
        name,
        image: uploadedPhoto
      };
      const updated = [newProfile, ...profiles];
      setProfiles(updated);
      localStorage.setItem('auramoda_profiles', JSON.stringify(updated));
      setProfileName('');
    }
  };

  const deleteProfile = (id, e) => {
    e.stopPropagation();
    const updated = profiles.filter(p => p.id !== id);
    setProfiles(updated);
    localStorage.setItem('auramoda_profiles', JSON.stringify(updated));
    if (profiles.find(p => p.id === id)?.image === uploadedPhoto) {
      setUploadedPhoto(null);
    }
  };

  const runTryOn = () => {
    setIsProcessing(true);
    setStoryVideoActive(false);
    setTimeout(() => {
      setIsProcessing(false);
      setHasProcessed(true);
      setSliderPosition(50);
      setYawAngle(0); // Reset angle
    }, 2800);
  };

  // Runway Video Story Generation Loop (6-10 seconds)
  const generateRunwayStory = () => {
    setIsGeneratingStory(true);
    setTimeout(() => {
      setIsGeneratingStory(false);
      setStoryVideoActive(true);
      setStoryVideoTime(0);
      setIsPlayingStory(true);
    }, 2000);
  };

  // Play/Pause effect for the 10-second Runway Story
  useEffect(() => {
    if (storyVideoActive && isPlayingStory) {
      storyTimerRef.current = setInterval(() => {
        setStoryVideoTime(prev => {
          if (prev >= 10) {
            return 0; // Loop video
          }
          return Math.round((prev + 0.1) * 10) / 10;
        });
      }, 100);
    } else {
      if (storyTimerRef.current) clearInterval(storyTimerRef.current);
    }
    return () => {
      if (storyTimerRef.current) clearInterval(storyTimerRef.current);
    };
  }, [storyVideoActive, isPlayingStory]);

  const getSourceImg = () => {
    if (uploadedPhoto) return uploadedPhoto;
    return selectedModel.sourceImg;
  };

  // Get dynamic result image based on 360-spin yaw angle
  const getResultImg = () => {
    const isBack = Math.abs(yawAngle) > 90;
    if (isBack) {
      return selectedModel[selectedGarment.modelBackField || selectedGarment.modelField];
    }
    return selectedModel[selectedGarment.modelField];
  };

  const getStoryNarrative = () => {
    const shopperName = uploadedPhoto ? "Fitted User Profile" : selectedModel.name.split(' ')[0];
    switch (selectedGarment.id) {
      case 'trench':
        return `${shopperName} is walking through rain-slicked city streets. Water-resistant elements and high collar accents block out the cold in a clean futuristic silhouette.`;
      case 'leather':
        return `A classic editorial pan. ${shopperName} showcases tailored premium heavy-grain leather, catching the studio highlights at every turn.`;
      case 'sneakers':
        return `Built for motion. A walking showcase of ${shopperName} in compression sportswear and Quantum Tech sneakers. Lightweight, dynamic comfort in action.`;
      case 'boots':
        return `Stepping out in outdoor tech layers and rugged Chelsea boots. Handcrafted waterproof leather designed to stand out.`;
      default:
        return `An elegant runway presentation showcasing the perfect tailored drape.`;
    }
  };

  const getStoryCameraTransform = () => {
    if (storyVideoTime < 2) {
      const zoom = 1 + (storyVideoTime / 2) * 0.15;
      const yShift = (storyVideoTime / 2) * -5;
      return {
        transform: `scale(${zoom}) translateY(${yShift}%) rotateY(0deg)`,
        scene: 'Cinematic Pan-In'
      };
    }
    if (storyVideoTime < 5) {
      const progress = (storyVideoTime - 2) / 3;
      const focusY = isFootwear ? -30 : -5;
      const zoom = 1.6 + progress * 0.1;
      return {
        transform: `scale(${zoom}) translateY(${focusY}%) rotateY(${Math.sin(progress * Math.PI) * 15}deg)`,
        scene: 'Detail Focus'
      };
    }
    if (storyVideoTime < 8) {
      const progress = (storyVideoTime - 5) / 3;
      const angle = progress * 360 - 180;
      const verticalBounce = Math.sin(progress * Math.PI * 4) * 2;
      return {
        transform: `rotateY(${angle}deg) scale(${1.2 + Math.abs(Math.sin(progress * Math.PI)) * 0.1}) translateY(${verticalBounce}px)`,
        scene: '360° Walk-Around',
        isFlipped: Math.abs(angle) > 90
      };
    }
    const progress = (storyVideoTime - 8) / 2;
    const zoom = 1.3 - progress * 0.2;
    return {
      transform: `scale(${zoom}) translateY(0) rotateY(0deg)`,
      scene: 'Final Presentation'
    };
  };

  const isFootwear = activeCategory === 'footwear';
  const zoomStyle = isFootwear ? {
    transform: 'scale(1.7) translateY(-22%)',
    transformOrigin: 'bottom center'
  } : {
    transform: 'scale(1) translateY(0)',
    transformOrigin: 'center center'
  };

  const cameraState = getStoryCameraTransform();

  return (
    <section id="try-on-widget" style={{
      padding: '80px 0',
      borderBottom: '1px solid var(--border-color)',
      position: 'relative'
    }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="badge" style={{ marginBottom: '16px' }}>Interactive Sandbox</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#fff' }}>
            Experience Virtual Fitting
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Select a model or capture/upload your photo, calibrate the garment directly on your own body, and verify the fit with 360° spin checks.
          </p>
        </div>

        {/* Workspace Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'start'
        }}>
          {/* LEFT: Controls */}
          <div className="glass-card" style={{ padding: '32px' }}>
            {/* Step 1: Shopper Profile */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  1. Shopper Profile
                </h3>
                {uploadedPhoto && (
                  <button 
                    onClick={() => { setUploadedPhoto(null); setHasProcessed(false); setStoryVideoActive(false); }} 
                    className="btn-text" 
                    style={{ fontSize: '0.8rem', color: 'var(--accent-neon)' }}
                  >
                    Reset to Presets
                  </button>
                )}
              </div>
              
              {/* Preset Models selection */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                {MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => handleModelSelect(model)}
                    style={{
                      background: selectedModel.id === model.id && !uploadedPhoto ? 'rgba(212, 255, 95, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                      border: selectedModel.id === model.id && !uploadedPhoto ? '1px solid var(--accent-neon)' : '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px',
                      color: selectedModel.id === model.id && !uploadedPhoto ? '#fff' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 500,
                      transition: 'all 0.2s ease',
                      textAlign: 'center'
                    }}
                  >
                    {model.name}
                  </button>
                ))}
              </div>

              {/* Photo Input (Upload & Camera Capture buttons) */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                <button
                  onClick={() => fileInputRef.current.click()}
                  style={{
                    background: 'none',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '12px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-cyan)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                    accept="image/*" 
                    style={{ display: 'none' }} 
                  />
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Upload Photo
                </button>
                
                <button
                  onClick={openWebcam}
                  style={{
                    background: 'none',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '12px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent-cyan)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                  Take Picture
                </button>
              </div>

              {/* Profile Save Option */}
              {uploadedPhoto && (
                <div className="glass" style={{ padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.8rem', color: '#fff', display: 'block', marginBottom: '8px' }}>Save photo to profiles:</span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      type="text"
                      placeholder="Profile Name (e.g. Me)"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      style={{
                        flex: 1,
                        background: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        padding: '6px 12px',
                        color: '#fff',
                        fontSize: '0.8rem',
                        outline: 'none'
                      }}
                    />
                    <button 
                      onClick={saveProfile} 
                      className="btn btn-primary"
                      style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}

              {/* Profiles Library Deck */}
              {profiles.length > 0 && (
                <div style={{ marginTop: '16px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Saved Profiles
                  </span>
                  <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
                    {profiles.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => { setUploadedPhoto(p.image); setHasProcessed(false); setStoryVideoActive(false); }}
                        style={{
                          flex: '0 0 auto',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          cursor: 'pointer',
                          position: 'relative'
                        }}
                      >
                        <div style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          border: uploadedPhoto === p.image ? '2px solid var(--accent-neon)' : '1px solid var(--border-color)',
                          overflow: 'hidden',
                          marginBottom: '4px'
                        }}>
                          <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <span style={{ fontSize: '0.7rem', color: uploadedPhoto === p.image ? 'var(--accent-neon)' : 'var(--text-secondary)' }}>{p.name}</span>
                        <button
                          onClick={(e) => deleteProfile(p.id, e)}
                          style={{
                            position: 'absolute',
                            top: '-4px',
                            right: '-4px',
                            width: '16px',
                            height: '16px',
                            borderRadius: '50%',
                            background: '#ff4d4d',
                            color: '#fff',
                            border: 'none',
                            fontSize: '11px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Category Select Tabs */}
            <div style={{
              display: 'flex',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '4px',
              marginBottom: '20px'
            }}>
              <button
                onClick={() => setActiveCategory('apparel')}
                style={{
                  flex: 1,
                  background: activeCategory === 'apparel' ? 'rgba(255,255,255,0.05)' : 'none',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '8px',
                  color: activeCategory === 'apparel' ? '#fff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  transition: 'all 0.2s ease'
                }}
              >
                Apparel
              </button>
              <button
                onClick={() => setActiveCategory('footwear')}
                style={{
                  flex: 1,
                  background: activeCategory === 'footwear' ? 'rgba(255,255,255,0.05)' : 'none',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '8px',
                  color: activeCategory === 'footwear' ? '#fff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  transition: 'all 0.2s ease'
                }}
              >
                Footwear
              </button>
            </div>

            {/* Sizing Scanner Widget for Footwear category */}
            {isFootwear && (
              <div className="glass" style={{ padding: '16px', borderRadius: '12px', marginBottom: '24px', border: '1px solid rgba(0, 243, 255, 0.15)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                    Optical Foot Scanner
                  </span>
                  <button 
                    onClick={startFootScanner} 
                    disabled={isScanningFoot}
                    className="btn btn-primary"
                    style={{
                      background: 'rgba(0, 243, 255, 0.1)',
                      borderColor: 'var(--accent-cyan)',
                      color: 'var(--accent-cyan)',
                      fontSize: '0.75rem',
                      padding: '4px 10px'
                    }}
                  >
                    {isScanningFoot ? 'Scanning...' : 'Scan Foot'}
                  </button>
                </div>
                
                {isScanningFoot && (
                  <div style={{ textAlign: 'center', padding: '10px 0' }}>
                    <div className="glowing-dot" style={{ background: 'var(--accent-cyan)', margin: '0 auto 8px auto' }} />
                    <span style={{ fontSize: '0.8rem', color: '#fff' }}>
                      {footScanStep === 0 && 'Detecting foot outline...'}
                      {footScanStep === 1 && 'Measuring arch tension...'}
                      {footScanStep === 2 && 'Calibrating width profile...'}
                      {footScanStep === 3 && 'Scan complete!'}
                    </span>
                  </div>
                )}

                {footMeasurements && !isScanningFoot && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div>Length: <span style={{ color: '#fff', fontWeight: 600 }}>{footMeasurements.length}</span></div>
                    <div>Width: <span style={{ color: '#fff', fontWeight: 600 }}>{footMeasurements.width}</span></div>
                    <div>Arch: <span style={{ color: '#fff', fontWeight: 600 }}>{footMeasurements.arch}</span></div>
                    <div>Profile: <span style={{ color: '#fff', fontWeight: 600 }}>{footMeasurements.widthProfile}</span></div>
                    <div style={{ gridColumn: 'span 2', borderTop: '1px solid var(--border-color)', paddingTop: '6px', marginTop: '4px', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                      Recommended: {footMeasurements.recommendedSize}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Garment/Footwear Selection */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px' }}>
                2. Choose Item
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                {filteredGarments.map((garment) => (
                  <div
                    key={garment.id}
                    onClick={() => handleGarmentSelect(garment)}
                    style={{
                      background: selectedGarment?.id === garment.id ? 'rgba(255, 255, 255, 0.04)' : 'rgba(255, 255, 255, 0.01)',
                      border: selectedGarment?.id === garment.id ? '1px solid var(--accent-neon)' : '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center'
                    }}
                  >
                    <img 
                      src={garment.productImg} 
                      alt={garment.name} 
                      style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '8px', borderRadius: '4px' }} 
                    />
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>{garment.name}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{garment.price}</span>
                  </div>
                ))}
              </div>

              {/* Garment Details Card */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.01)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '16px'
              }}>
                <h4 style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '6px' }}>{selectedGarment?.name} Details</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {selectedGarment?.description}
                </p>
              </div>
            </div>

            {/* Custom Photo Fitting & Calibration Controls */}
            {uploadedPhoto && (
              <div className="glass" style={{ padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff', display: 'block', marginBottom: '12px' }}>
                  🎨 Calibration (Fitting Rig Modes)
                </span>
                
                {/* Fit Mode selector */}
                <div style={{
                  display: 'flex',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  padding: '2px',
                  marginBottom: '16px'
                }}>
                  <button
                    onClick={() => setFitMode('graft')}
                    style={{
                      flex: 1,
                      background: fitMode === 'graft' ? 'rgba(0, 243, 255, 0.05)' : 'none',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '6px',
                      color: fitMode === 'graft' ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      fontWeight: 600
                    }}
                  >
                    Face-Graft Rig
                  </button>
                  <button
                    onClick={() => setFitMode('sticker')}
                    style={{
                      flex: 1,
                      background: fitMode === 'sticker' ? 'rgba(0, 243, 255, 0.05)' : 'none',
                      border: 'none',
                      borderRadius: '4px',
                      padding: '6px',
                      color: fitMode === 'sticker' ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      fontWeight: 600
                    }}
                  >
                    Overlay Sticker
                  </button>
                </div>

                {fitMode === 'graft' ? (
                  /* Face Graft calibration sliders */
                  <>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>
                      Position your head so it fits naturally onto the catwalk model's neck:
                    </span>
                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Face Height (Y)</span>
                        <span style={{ color: '#fff' }}>{faceY}px</span>
                      </div>
                      <input
                        type="range"
                        min="-20"
                        max="20"
                        value={faceY}
                        onChange={(e) => setFaceY(parseInt(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
                      />
                    </div>

                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Face Width (X)</span>
                        <span style={{ color: '#fff' }}>{faceX}px</span>
                      </div>
                      <input
                        type="range"
                        min="-20"
                        max="20"
                        value={faceX}
                        onChange={(e) => setFaceX(parseInt(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
                      />
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Face Scale</span>
                        <span style={{ color: '#fff' }}>{Math.round(faceScale * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="60"
                        max="140"
                        value={Math.round(faceScale * 100)}
                        onChange={(e) => setFaceScale(parseInt(e.target.value) / 100)}
                        style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
                      />
                    </div>
                  </>
                ) : (
                  /* Flat lay sticker calibration sliders */
                  <>
                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Reposition Height</span>
                        <span style={{ color: '#fff' }}>{fitY}%</span>
                      </div>
                      <input
                        type="range"
                        min="-40"
                        max="100"
                        value={fitY}
                        onChange={(e) => setFitY(parseInt(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--accent-neon)' }}
                      />
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Scale Width</span>
                        <span style={{ color: '#fff' }}>{Math.round(fitScale * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="180"
                        value={Math.round(fitScale * 100)}
                        onChange={(e) => setFitScale(parseInt(e.target.value) / 100)}
                        style={{ width: '100%', accentColor: 'var(--accent-neon)' }}
                      />
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Run Button */}
            <button
              onClick={runTryOn}
              disabled={isProcessing}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '16px',
                fontSize: '1.05rem',
                fontWeight: 600,
                opacity: isProcessing ? 0.7 : 1,
                cursor: isProcessing ? 'not-allowed' : 'pointer',
                marginBottom: hasProcessed ? '12px' : 0
              }}
            >
              {isProcessing ? 'Fitting Garment...' : 'Generate Try-On'}
            </button>

            {/* Runway Video Story CTA */}
            {hasProcessed && !isProcessing && (
              <button
                onClick={generateRunwayStory}
                disabled={isGeneratingStory}
                className="btn"
                style={{
                  width: '100%',
                  padding: '14px',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  backgroundColor: 'rgba(0, 243, 255, 0.1)',
                  border: '1px solid var(--accent-cyan)',
                  color: 'var(--accent-cyan)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>
                {isGeneratingStory ? 'Synthesizing Catwalk Walk...' : 'Create shareable Video Story'}
              </button>
            )}
          </div>

          {/* RIGHT: Visual Showcase (Webcam, Before/After Slider, 360 Spin, Video Story Player) */}
          <div>
            <div style={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              aspectRatio: '1',
              border: '1px solid var(--border-color)',
              background: '#141419',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              perspective: '1000px'
            }}>
              {/* Real Webcam or Simulated Viewfinder Shutter */}
              {isCameraOpen ? (
                <div style={{ position: 'relative', width: '100%', height: '100%', background: '#000' }}>
                  {cameraError ? (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid rgba(212, 255, 95, 0.2)'
                    }}>
                      <div style={{ position: 'absolute', width: '30px', height: '30px', borderLeft: '2px solid var(--accent-neon)', borderTop: '2px solid var(--accent-neon)', top: '40px', left: '40px' }} />
                      <div style={{ position: 'absolute', width: '30px', height: '30px', borderRight: '2px solid var(--accent-neon)', borderTop: '2px solid var(--accent-neon)', top: '40px', right: '40px' }} />
                      <div style={{ position: 'absolute', width: '30px', height: '30px', borderLeft: '2px solid var(--accent-neon)', borderBottom: '2px solid var(--accent-neon)', bottom: '40px', left: '40px' }} />
                      <div style={{ position: 'absolute', width: '30px', height: '30px', borderRight: '2px solid var(--accent-neon)', borderBottom: '2px solid var(--accent-neon)', bottom: '40px', right: '40px' }} />
                      
                      <span style={{ fontSize: '3rem', color: 'var(--accent-neon)', fontWeight: 800 }}>
                        {simulatedCountdown}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '12px' }}>
                        Calibrating Studio Lighting...
                      </span>
                    </div>
                  ) : (
                    <video 
                      ref={videoRef} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      playsInline 
                      muted 
                    />
                  )}

                  {/* Shutter button bar */}
                  <div style={{
                    position: 'absolute',
                    bottom: '24px',
                    left: 0,
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '16px',
                    zIndex: 30
                  }}>
                    {!cameraError && (
                      <button 
                        onClick={captureRealPhoto} 
                        style={{
                          background: 'var(--accent-cyan)',
                          border: 'none',
                          borderRadius: '50%',
                          width: '56px',
                          height: '56px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 0 15px var(--accent-cyan)'
                        }}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                      </button>
                    )}
                    <button 
                      onClick={closeCamera} 
                      className="btn btn-secondary"
                      style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                    >
                      Cancel
                    </button>
                  </div>

                  {/* Simulated Flash */}
                  {simulatedFlash && (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: '#fff',
                      zIndex: 40,
                      opacity: 1,
                      transition: 'opacity 0.15s ease'
                    }} />
                  )}
                </div>
              ) : storyVideoActive ? (
                /* Runway Video Story Player */
                <div style={{ position: 'relative', width: '100%', height: '100%', background: '#0a0a0d', overflow: 'hidden' }}>
                  <div style={{
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.1s linear',
                    transform: cameraState.transform,
                    transformStyle: 'preserve-3d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {uploadedPhoto ? (
                      /* Custom Photo Runway Overlay */
                      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                        {fitMode === 'graft' ? (
                          /* Render Face Graft Catwalk loop */
                          <>
                            <img 
                              src={cameraState.isFlipped ? selectedModel[selectedGarment.modelBackField || selectedGarment.modelField] : selectedModel[selectedGarment.modelField]} 
                              alt="Model base" 
                              style={{ 
                                width: '100%', 
                                height: '100%', 
                                objectFit: 'cover',
                                transform: cameraState.isFlipped ? 'scaleX(-1)' : 'none' 
                              }} 
                            />
                            {!cameraState.isFlipped && (
                              <div style={{
                                position: 'absolute',
                                top: `${selectedModel.headTop + faceY}%`,
                                left: `${50 + faceX}%`,
                                width: `${selectedModel.headWidth * faceScale}%`,
                                aspectRatio: '1',
                                transform: 'translateX(-50%)',
                                borderRadius: '50% 50% 45% 45%',
                                overflow: 'hidden',
                                boxShadow: 'inset 0 0 10px rgba(0,0,0,0.6), 0 4px 8px rgba(0,0,0,0.3)',
                                zIndex: 8
                              }}>
                                <img src={uploadedPhoto} alt="Face" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }} />
                              </div>
                            )}
                          </>
                        ) : (
                          /* Direct flat lay overlay */
                          <>
                            <img 
                              src={uploadedPhoto} 
                              alt="User" 
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                            />
                            <img 
                              src={selectedGarment.productImg} 
                              alt="Garment" 
                              style={{
                                position: 'absolute',
                                left: '50%',
                                top: `${fitY}%`,
                                width: `${fitScale * 100}%`,
                                transform: 'translateX(-50%)',
                                filter: 'drop-shadow(0 15px 15px rgba(0,0,0,0.4))'
                              }}
                            />
                          </>
                        )}
                      </div>
                    ) : (
                      /* Preset Model Runway rotation */
                      <img 
                        src={cameraState.isFlipped ? selectedModel[selectedGarment.modelBackField || selectedGarment.modelField] : selectedModel[selectedGarment.modelField]} 
                        alt="Runway Model" 
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'cover',
                          transform: cameraState.isFlipped ? 'scaleX(-1)' : 'none'
                        }} 
                      />
                    )}
                  </div>

                  {/* Scene Name Overlay */}
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    color: 'var(--accent-cyan)',
                    fontWeight: 600,
                    letterSpacing: '0.05em'
                  }}>
                    {cameraState.scene.toUpperCase()}
                  </div>

                  {/* Playback time overlay */}
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    color: '#fff',
                    fontFamily: 'monospace'
                  }}>
                    00:{storyVideoTime < 10 ? '0' : ''}{Math.floor(storyVideoTime)}s
                  </div>

                  {/* Sharing Branding Card */}
                  {storyVideoTime >= 8.5 && (
                    <div className="glass" style={{
                      position: 'absolute',
                      top: '25%',
                      left: '10%',
                      right: '10%',
                      padding: '20px',
                      borderRadius: '12px',
                      textAlign: 'center',
                      border: '1px solid var(--accent-cyan)',
                      animation: 'pulseGlow 2s infinite'
                    }}>
                      <h4 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '4px' }}>AuraModa Runway Fit</h4>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '12px' }}>
                        Wearing {selectedGarment.name}
                      </span>
                      <button 
                        onClick={() => setIsShareModalOpen(true)}
                        className="btn btn-primary" 
                        style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                      >
                        Share Video
                      </button>
                    </div>
                  )}

                  {/* Player Controls Bar */}
                  <div style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: 'rgba(0,0,0,0.6)',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    zIndex: 20
                  }}>
                    <button 
                      onClick={() => setIsPlayingStory(!isPlayingStory)}
                      style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}
                    >
                      {isPlayingStory ? (
                        <>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                          Pause
                        </>
                      ) : (
                        <>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                          Play
                        </>
                      )}
                    </button>

                    <button 
                      onClick={() => setStoryAudioActive(!storyAudioActive)}
                      style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}
                    >
                      {storyAudioActive ? (
                        <>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                          Sound On
                        </>
                      ) : (
                        <>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
                          Muted
                        </>
                      )}
                    </button>

                    <button 
                      onClick={() => setStoryVideoActive(false)}
                      style={{ background: 'none', border: 'none', color: 'var(--accent-neon)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}
                    >
                      Close Player
                    </button>
                  </div>

                  {/* Cinematic Video timeline bar */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: `${(storyVideoTime / 10) * 100}%`,
                    height: '3px',
                    backgroundColor: 'var(--accent-cyan)',
                    transition: 'width 0.1s linear'
                  }} />
                </div>
              ) : (
                /* Non-Camera Viewports (Before/After Slider) */
                <div style={{ 
                  width: '100%', 
                  height: '100%', 
                  overflow: 'hidden', 
                  position: 'relative' 
                }}>
                  <div style={{ 
                    width: '100%', 
                    height: '100%', 
                    transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)', 
                    ...zoomStyle 
                  }}>
                    {/* Source / Uploaded photo display */}
                    {!hasProcessed && !isProcessing && (
                      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                        <img 
                          src={getSourceImg()} 
                          alt="Source" 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                        />
                        <div style={{
                          position: 'absolute',
                          top: '16px',
                          left: '16px',
                          background: 'rgba(0, 0, 0, 0.6)',
                          padding: '6px 12px',
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-display)'
                        }}>
                          Source Photo
                        </div>
                      </div>
                    )}

                    {/* Loading / Processing State */}
                    {isProcessing && (
                      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                        <img 
                          src={getSourceImg()} 
                          alt="Source" 
                          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, filter: 'blur(2px)' }} 
                        />
                        <div className="scanner-line" />
                        
                        <div className="glass" style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                          padding: '24px',
                          borderRadius: '12px',
                          textAlign: 'center',
                          zIndex: 20
                        }}>
                          <div className="glowing-dot" style={{ margin: '0 auto 12px auto' }} />
                          <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                            Fitting Fit...
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            Calibrating fabric stretch & sizing
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Before/After Split Slider */}
                    {hasProcessed && !isProcessing && (
                      <div 
                        style={{ 
                          position: 'relative', 
                          width: '100%', 
                          height: '100%',
                          userSelect: 'none'
                        }}
                      >
                        {/* AFTER: Right side (Try-On Result) */}
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%'
                        }}>
                          {uploadedPhoto ? (
                            fitMode === 'graft' ? (
                              /* Face Graft on Model Body */
                              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                <img 
                                  src={getResultImg()} 
                                  alt="Model base" 
                                  style={{ 
                                    width: '100%', 
                                    height: '100%', 
                                    objectFit: 'cover',
                                    transform: Math.abs(yawAngle) > 90 ? 'scaleX(-1)' : 'none' 
                                  }} 
                                />
                                {Math.abs(yawAngle) <= 90 && (
                                  <div style={{
                                    position: 'absolute',
                                    top: `${selectedModel.headTop + faceY}%`,
                                    left: `${50 + faceX}%`,
                                    width: `${selectedModel.headWidth * faceScale}%`,
                                    aspectRatio: '1',
                                    transform: 'translateX(-50%)',
                                    borderRadius: '50% 50% 45% 45%',
                                    overflow: 'hidden',
                                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.6), 0 4px 8px rgba(0,0,0,0.3)',
                                    zIndex: 8
                                  }}>
                                    <img src={uploadedPhoto} alt="Face" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }} />
                                  </div>
                                )}
                              </div>
                            ) : (
                              /* Direct flat-lay overlay */
                              <div style={{ position: 'relative', width: '100%', height: '100%', background: '#000' }}>
                                <img 
                                  src={uploadedPhoto} 
                                  alt="User Photo" 
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                />
                                <img 
                                  src={selectedGarment.productImg} 
                                  alt="Overlaid Garment" 
                                  style={{
                                    position: 'absolute',
                                    left: '50%',
                                    top: `${fitY}%`,
                                    width: `${fitScale * 100}%`,
                                    transform: 'translateX(-50%)',
                                    filter: 'drop-shadow(0 15px 15px rgba(0,0,0,0.4))',
                                    pointerEvents: 'none',
                                    transition: 'top 0.1s ease, width 0.1s ease'
                                  }}
                                />
                              </div>
                            )
                          ) : (
                            /* 360-degree Model Spin presets */
                            <div style={{
                              position: 'relative',
                              width: '100%',
                              height: '100%',
                              transform: `rotateY(${yawAngle}deg)`,
                              transition: 'transform 0.1s ease-out',
                              transformStyle: 'preserve-3d'
                            }}>
                              <img 
                                src={getResultImg()} 
                                alt="After Try-On" 
                                style={{ 
                                  width: '100%', 
                                  height: '100%', 
                                  objectFit: 'cover',
                                  transform: Math.abs(yawAngle) > 90 ? 'scaleX(-1)' : 'none'
                                }} 
                              />
                            </div>
                          )}

                          <div style={{
                            position: 'absolute',
                            top: '16px',
                            right: '16px',
                            background: 'var(--accent-neon)',
                            color: '#000',
                            padding: '6px 12px',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            fontFamily: 'var(--font-display)',
                            zIndex: 10
                          }}>
                            {uploadedPhoto ? (fitMode === 'graft' ? 'Anatomical Face-Graft Fit' : 'Direct Fit') : '360° Try-On Fit'}
                          </div>
                        </div>

                        {/* BEFORE: Left side (Source Image, clipped by slider position) */}
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                          zIndex: 5,
                          transition: 'none'
                        }}>
                          <img 
                            src={getSourceImg()} 
                            alt="Before Try-On" 
                            style={{ 
                              width: '100%', 
                              height: '100%', 
                              objectFit: 'cover'
                            }} 
                          />
                          <div style={{
                            position: 'absolute',
                            top: '16px',
                            left: '16px',
                            background: 'rgba(0, 0, 0, 0.6)',
                            color: '#fff',
                            padding: '6px 12px',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            fontFamily: 'var(--font-display)',
                            zIndex: 10
                          }}>
                            Original
                          </div>
                        </div>

                        {/* Slider bar & handle */}
                        <div style={{
                          position: 'absolute',
                          top: 0,
                          left: `${sliderPosition}%`,
                          width: '2px',
                          height: '100%',
                          backgroundColor: 'var(--accent-neon)',
                          boxShadow: '0 0 10px var(--accent-neon)',
                          zIndex: 8,
                          pointerEvents: 'none'
                        }}>
                          <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundColor: '#000',
                            border: '2px solid var(--accent-neon)',
                            boxShadow: '0 0 10px rgba(0,0,0,0.5)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--accent-neon)',
                            fontSize: '12px',
                            fontWeight: 'bold'
                          }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="8 5 1 12 8 19"/><polyline points="16 5 23 12 16 19"/></svg>
                          </div>
                        </div>

                        {/* Drag scrub input */}
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={sliderPosition} 
                          onChange={(e) => setSliderPosition(e.target.value)}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: 0,
                            cursor: 'ew-resize',
                            zIndex: 10
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* 360° Perspective Spin Slider Bar */}
            {hasProcessed && !isProcessing && (!uploadedPhoto || fitMode === 'graft') && !storyVideoActive && (
              <div className="glass" style={{
                marginTop: '16px',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)'
              }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>360° Angle View (Yaw Spin)</span>
                  <span style={{ color: 'var(--accent-neon)', fontWeight: 600 }}>{yawAngle}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={yawAngle}
                  onChange={(e) => setYawAngle(parseInt(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: 'var(--accent-neon)',
                    cursor: 'ew-resize'
                  }}
                />
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  <span>Front View</span>
                  <span>Side Profile</span>
                  <span>Back View</span>
                  <span>Side Profile</span>
                  <span>Front View</span>
                </div>
              </div>
            )}

            {/* Runway Video Story description text panel */}
            {storyVideoActive && (
              <div className="glass" style={{
                marginTop: '16px',
                padding: '16px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)'
              }}>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '6px' }}>Runway Description</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {getStoryNarrative()}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Share Runway Story Modal */}
      {isShareModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <div className="glass-card" style={{ padding: '32px', maxWidth: '440px', width: '90%', textAlign: 'center', border: '1px solid var(--accent-cyan)' }}>
            <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '12px' }}>Share Your Runway Walk</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Your 8-second virtual fitting video is rendered and ready. Share the look directly with friends or on social media!
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <button 
                onClick={() => { alert('Shared to Instagram Stories!'); setIsShareModalOpen(false); }} 
                className="btn btn-secondary" 
                style={{ padding: '12px', fontSize: '0.85rem' }}
              >
                Instagram Story
              </button>
              <button 
                onClick={() => { alert('Shared to TikTok!'); setIsShareModalOpen(false); }} 
                className="btn btn-secondary" 
                style={{ padding: '12px', fontSize: '0.85rem' }}
              >
                TikTok Post
              </button>
              <button 
                onClick={() => { alert('Link copied to clipboard!'); setIsShareModalOpen(false); }} 
                className="btn btn-secondary" 
                style={{ padding: '12px', fontSize: '0.85rem', gridColumn: 'span 2' }}
              >
                Copy Video Link
              </button>
            </div>
            
            <button 
              onClick={() => setIsShareModalOpen(false)} 
              className="btn-text" 
              style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
