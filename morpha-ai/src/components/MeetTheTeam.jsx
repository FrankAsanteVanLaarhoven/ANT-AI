import React from 'react';

const TEAM = [
  {
    name: 'Dr. Evelyn Vane',
    role: 'Co-Founder & Chief Scientist',
    specialty: 'Generative Graphics & Motion Systems',
    bio: 'Formerly research lead at Google DeepMind. Specialized in generative video synthesis and the original architect of our proprietary motion draping systems.',
    avatar: 'EV'
  },
  {
    name: 'Julian Thorne',
    role: 'Co-Founder & CEO',
    specialty: 'Fashion-Tech Commerce Systems',
    bio: 'Serial entrepreneur with 15+ years in luxury e-commerce integrations. Focused on removing friction between customer choice and merchant inventory.',
    avatar: 'JT'
  },
  {
    name: 'Aria Chen',
    role: 'Head of Virtual Fitting',
    specialty: 'Apparel Styling Calibration',
    bio: 'Pioneered custom segment-anything pipelines for real-time apparel parsing. Directing our multi-layer outfit styling recommendations.',
    avatar: 'AC'
  },
  {
    name: 'Liam Vance',
    role: 'Lead Graphics Pipeline Architect',
    specialty: 'WebGL & Real-Time Shader Fitting',
    bio: 'Author of open-source cloth physics simulators. Directing real-time browser tension mappings and SVG wireframe renders.',
    avatar: 'LV'
  }
];

export default function MeetTheTeam() {
  return (
    <section id="meet-the-team" style={{
      padding: '80px 0',
      borderBottom: '1px solid var(--border-color)',
      position: 'relative'
    }}>
      <div className="bg-grid" />
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="badge" style={{ marginBottom: '16px' }}>Our Team</div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#fff' }}>
            Meet the Minds Behind AuraModa
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
            A collaborative team of computer vision scientists, luxury retail experts, and graphics engineers pioneering the future of digital commerce.
          </p>
        </div>

        {/* Team Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px',
          marginBottom: '56px'
        }}>
          {TEAM.map((member, i) => (
            <div key={i} className="glass-card" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
              {/* Avatar circle */}
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                color: 'var(--accent-cyan)',
                letterSpacing: '0.05em',
                marginBottom: '20px',
                boxShadow: 'inset 0 0 10px rgba(0, 243, 255, 0.05)'
              }}>
                {member.avatar}
              </div>

              <span className="badge badge-cyan" style={{ fontSize: '0.65rem', marginBottom: '8px' }}>
                {member.specialty}
              </span>
              
              <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '4px', fontWeight: 700 }}>
                {member.name}
              </h3>
              
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-neon)', fontWeight: 600, display: 'block', marginBottom: '16px' }}>
                {member.role}
              </span>
              
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {member.bio}
              </p>
            </div>
          ))}
        </div>

        {/* Lab Info Banner */}
        <div className="glass-card" style={{
          padding: '40px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.01) 0%, rgba(212,255,95,0.01) 100%)',
          border: '1px solid rgba(212, 255, 95, 0.1)'
        }}>
          <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '12px' }}>
            Interested in pushing the boundaries of virtual fitting?
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '600px', margin: '0 auto 24px auto', lineHeight: '1.6' }}>
            We are always looking for CVPR/ICCV authors, cloth physics specialists, and WebGL engineers to join our remote research labs.
          </p>
          <button className="btn btn-secondary">
            View Research Roles
          </button>
        </div>
      </div>
    </section>
  );
}
