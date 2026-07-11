import React, { useState } from 'react';

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubsubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      padding: '80px 0 48px 0',
      borderTop: '1px solid var(--border-color)',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '64px'
        }}>
          {/* Brand block */}
          <div style={{ gridColumn: 'span 2' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
              display: 'block',
              marginBottom: '16px'
            }}>
              AuraModa <span className="text-neon">AI</span>
            </span>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '0.95rem',
              lineHeight: '1.6',
              maxWidth: '320px',
              marginBottom: '24px'
            }}>
              Redefining virtual fitting and styling experiences for high-conversion retail. Powered by high-fidelity synthesis models.
            </p>
            {/* Status dot */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="glowing-dot" />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                AuraModa Engine v3.5
              </span>
            </div>
          </div>

          {/* Company links */}
          <div>
            <h4 style={{
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '20px'
            }}>
              Platform
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '12px' }}>
                <button onClick={() => setCurrentPage('product')} className="btn-text" style={{ fontSize: '0.9rem' }}>Explore the Product</button>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <button onClick={() => setCurrentPage('team')} className="btn-text" style={{ fontSize: '0.9rem' }}>Meet the Team</button>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <button onClick={() => setCurrentPage('partner')} className="btn-text" style={{ fontSize: '0.9rem' }}>Become a Partner</button>
              </li>
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 style={{
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '20px'
            }}>
              Corporate
            </h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '12px' }}>
                <a href="#terms" className="btn-text" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>Terms & Conditions</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#privacy" className="btn-text" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>Privacy Policy</a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#cookies" className="btn-text" style={{ fontSize: '0.9rem', textDecoration: 'none' }}>Cookie Policy</a>
              </li>
            </ul>
          </div>

          {/* Newsletter block */}
          <div style={{ minWidth: '260px' }}>
            <h4 style={{
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '20px'
            }}>
              Stay Ahead
            </h4>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
              lineHeight: '1.5',
              marginBottom: '16px'
            }}>
              Subscribe for sizing insights, retail conversion benchmarks, and feature releases.
            </p>
            {subscribed ? (
              <div className="badge" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                ✓ Subscribed Successfully
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="email"
                  required
                  placeholder="Enter work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '10px 16px',
                    color: '#fff',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.9rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    padding: '10px 16px',
                    fontSize: '0.9rem',
                    fontWeight: 600
                  }}
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom footer */}
        <div style={{
          paddingTop: '32px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} AuraModa AI Corp. All rights reserved.
          </p>

          {/* Socials */}
          <div style={{ display: 'flex', gap: '16px' }}>
            {['LinkedIn', 'Instagram', 'X', 'YouTube', 'TikTok'].map((social) => (
              <a
                key={social}
                href={`#${social.toLowerCase()}`}
                className="btn-text"
                style={{
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  color: 'var(--text-muted)'
                }}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
