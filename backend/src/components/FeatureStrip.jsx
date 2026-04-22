import React from 'react';

const steps = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L14 8L20 10L14 12L12 18L10 12L4 10L10 8L12 2Z" fill="#630ed4" />
      </svg>
    ),
    label: 'Describe',
    desc: 'Escribe tu visión y quién eres',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="#7c3aed" strokeWidth="2" />
        <path d="M8 12h8M8 8h5M8 16h3" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    label: 'Genera',
    desc: 'IA diseña tu página al instante',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#630ed4" strokeWidth="2" />
        <path d="M12 8v4l3 3" stroke="#630ed4" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    label: 'Publica',
    desc: 'Elige tu dominio y lanza en vivo',
  },
];

export default function FeatureStrip() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 2,
        background: 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.9)',
        borderTop: '1px solid rgba(255,255,255,0.95)',
        borderRadius: 24,
        padding: '4px',
        boxShadow: '0 20px 40px rgba(99,14,212,0.05)',
        animation: 'fadeUp 0.8s ease 0.6s both',
      }}
    >
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 20px',
              borderRadius: 20,
              cursor: 'default',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(99,14,212,0.05)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 11,
                background: 'rgba(99,14,212,0.08)',
                border: '1px solid rgba(99,14,212,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {step.icon}
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--on-surface)',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.01em',
                }}
              >
                {step.label}
              </div>
              <div
                style={{
                  fontSize: 11.5,
                  color: 'var(--secondary)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  marginTop: 2,
                }}
              >
                {step.desc}
              </div>
            </div>
          </div>

          {i < steps.length - 1 && (
            <div
              style={{
                width: 1,
                alignSelf: 'stretch',
                margin: '8px 0',
                background: 'var(--outline-variant)',
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
