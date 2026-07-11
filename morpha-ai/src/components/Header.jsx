import React from 'react';

export default function Header({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'product', label: 'Explore the Product' },
    { id: 'team', label: 'Meet the Team' },
    { id: 'partner', label: 'Become a Partner' }
  ];

  return (
    <header className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      borderBottom: '1px solid var(--border-color)',
      padding: '16px 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Logo */}
        <div 
          onClick={() => setCurrentPage('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer'
          }}
        >
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.6rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            color: 'var(--text-primary)'
          }}>
            AuraModa <span className="text-neon">AI</span>
          </span>
        </div>

        {/* Navigation */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px'
        }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`nav-link btn-text ${currentPage === item.id ? 'active' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.95rem',
                fontWeight: 500,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                padding: '4px 0'
              }}
            >
              {item.label}
              {currentPage === item.id && (
                <span style={{
                  position: 'absolute',
                  bottom: '-6px',
                  left: 0,
                  width: '100%',
                  height: '2px',
                  backgroundColor: 'var(--accent-neon)',
                  boxShadow: 'var(--shadow-neon)'
                }} />
              )}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px'
        }}>
          <button 
            onClick={() => setCurrentPage('partner')}
            className="btn-text" 
            style={{ fontSize: '0.95rem', fontWeight: 500 }}
          >
            Portal Login
          </button>
          
          <button 
            onClick={() => setCurrentPage('partner')}
            className="btn btn-primary"
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem'
            }}
          >
            Start a Pilot
          </button>
        </div>
      </div>
    </header>
  );
}
