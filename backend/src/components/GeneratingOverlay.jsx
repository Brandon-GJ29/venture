import React, { useEffect, useState } from 'react';

const PHASES = [
  'Leyendo tu descripción...',
  'Diseñando la identidad visual...',
  'Componiendo el layout...',
  'Ajustando tipografía y color...',
  'Puliendo los últimos detalles...',
  'Casi listo...',
];

export default function GeneratingOverlay({ prompt, onComplete }) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const total = 4200;
    const start = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(elapsed / total, 1);
      setProgress(Math.round(pct * 100));
      setPhase(Math.min(Math.floor(pct * PHASES.length), PHASES.length - 1));

      if (pct >= 1) {
        clearInterval(interval);
        setTimeout(onComplete, 400);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(249,249,249,0.8)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        animation: 'fadeIn 0.4s ease both',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          padding: '48px 56px',
          background: 'rgba(255,255,255,0.85)',
          border: '1px solid rgba(255,255,255,0.9)',
          borderTop: '1px solid rgba(255,255,255,0.95)',
          borderRadius: 32,
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          maxWidth: 420,
          width: '90%',
          boxShadow: '0 40px 80px rgba(99,14,212,0.08)',
        }}
      >
        {/* Animated rings */}
        <div style={{ position: 'relative', width: 80, height: 80 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                inset: i * 10,
                borderRadius: '50%',
                border: `1.5px solid rgba(99,14,212,${0.45 - i * 0.12})`,
                animation: `spin ${1.2 + i * 0.4}s linear infinite ${i % 2 ? 'reverse' : ''}`,
              }}
            />
          ))}
          <div
            style={{
              position: 'absolute',
              inset: 28,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #7c3aed, #630ed4)',
              boxShadow: '0 0 20px rgba(99,14,212,0.4)',
            }}
          />
        </div>

        <div style={{ textAlign: 'center' }}>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 16,
              fontWeight: 500,
              color: 'var(--on-surface)',
              marginBottom: 8,
              letterSpacing: '-0.01em',
            }}
          >
            {PHASES[phase]}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 12,
              color: 'var(--secondary)',
              fontWeight: 400,
              maxWidth: 260,
              lineHeight: 1.6,
            }}
          >
            "{prompt.length > 60 ? prompt.slice(0, 60) + '…' : prompt}"
          </p>
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: 3,
            background: 'var(--outline-variant)',
            borderRadius: 999,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              borderRadius: 999,
              background: 'linear-gradient(90deg, #630ed4, #7c3aed, #d2bbff)',
              backgroundSize: '200% 100%',
              width: `${progress}%`,
              transition: 'width 0.15s ease',
              animation: 'shimmer 2s linear infinite',
            }}
          />
        </div>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 11,
            color: 'var(--outline)',
            letterSpacing: '0.08em',
          }}
        >
          {progress}%
        </p>
      </div>
    </div>
  );
}
