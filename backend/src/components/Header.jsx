import React from 'react';

export default function Header() {
  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.4)',
        boxShadow: '0 20px 50px rgba(124,58,237,0.05)',
        animation: 'fadeIn 0.8s ease both',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #630ed4, #d2bbff)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(99,14,212,0.3)',
            border: '1px solid rgba(255,255,255,0.4)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L14 8L20 10L14 12L12 18L10 12L4 10L10 8L12 2Z" fill="white" />
          </svg>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: '-0.03em',
            color: 'var(--on-surface)',
          }}
        >
          lumina
        </span>
      </div>

      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {['Ejemplos', 'Precios', 'Blog'].map((item) => (
          <button
            key={item}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--secondary)',
              fontFamily: 'var(--font-display)',
              fontSize: 13.5,
              fontWeight: 500,
              cursor: 'pointer',
              padding: '6px 12px',
              borderRadius: 10,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--on-surface)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--secondary)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            {item}
          </button>
        ))}

        <div style={{ width: 1, height: 16, background: 'var(--outline-variant)', margin: '0 8px' }} />

        <button
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--secondary)',
            fontFamily: 'var(--font-display)',
            fontSize: 13.5,
            fontWeight: 500,
            cursor: 'pointer',
            padding: '6px 12px',
            borderRadius: 10,
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--on-surface)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--secondary)'; }}
        >
          Iniciar sesión
        </button>

        <button
          style={{
            background: 'var(--primary)',
            border: 'none',
            color: 'white',
            fontFamily: 'var(--font-display)',
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            padding: '8px 18px',
            borderRadius: 10,
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 12px rgba(99,14,212,0.25)',
            marginLeft: 4,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(99,14,212,0.4)';
            e.currentTarget.style.transform = 'scale(0.98)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(99,14,212,0.25)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Registrarse
        </button>
      </nav>
    </header>
  );
}
