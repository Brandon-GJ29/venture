import React, { useState, useRef } from 'react';

const SUGGESTIONS = [
  'Portfolio minimalista para fotógrafo de moda en NYC',
  'Landing page para consultoría de marca personal',
  'Sitio de arquitecto con galería de proyectos',
  'Página para coach de vida y mindfulness',
  'Portfolio creativo para diseñador UI/UX',
];

export default function PromptBar({ onSubmit, isLoading }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeSugg, setActiveSugg] = useState(null);
  const inputRef = useRef(null);

  const handleSubmit = () => {
    if (!value.trim() || isLoading) return;
    onSubmit(value.trim());
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const pickSuggestion = (s) => {
    setValue(s);
    setActiveSugg(s);
    inputRef.current?.focus();
  };

  return (
    <div style={{ width: '100%', maxWidth: 700, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Suggestions */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap',
          justifyContent: 'center',
          opacity: focused || value ? 0.7 : 1,
          transition: 'opacity 0.3s ease',
        }}
      >
        {SUGGESTIONS.map((s, i) => (
          <button
            key={i}
            onClick={() => pickSuggestion(s)}
            style={{
              background: activeSugg === s ? 'rgba(99,14,212,0.1)' : 'rgba(255,255,255,0.7)',
              border: `1px solid ${activeSugg === s ? 'rgba(99,14,212,0.35)' : 'rgba(255,255,255,0.8)'}`,
              borderRadius: 999,
              padding: '5px 14px',
              color: activeSugg === s ? 'var(--primary)' : 'var(--secondary)',
              fontSize: 11.5,
              fontFamily: 'var(--font-display)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              boxShadow: '0 2px 8px rgba(99,14,212,0.04)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(99,14,212,0.3)';
              e.currentTarget.style.color = 'var(--primary)';
              e.currentTarget.style.background = 'rgba(99,14,212,0.06)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = activeSugg === s ? 'rgba(99,14,212,0.35)' : 'rgba(255,255,255,0.8)';
              e.currentTarget.style.color = activeSugg === s ? 'var(--primary)' : 'var(--secondary)';
              e.currentTarget.style.background = activeSugg === s ? 'rgba(99,14,212,0.1)' : 'rgba(255,255,255,0.7)';
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Main input bar */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          border: `1.5px solid ${focused ? 'rgba(99,14,212,0.3)' : 'rgba(255,255,255,0.9)'}`,
          borderTop: '1px solid rgba(255,255,255,0.95)',
          borderRadius: 9999,
          padding: '6px 6px 6px 22px',
          boxShadow: focused
            ? '0 0 0 4px rgba(99,14,212,0.08), 0 20px 50px rgba(99,14,212,0.08)'
            : '0 20px 40px rgba(99,14,212,0.05)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <SparkleIcon focused={focused} />

        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={handleKey}
          placeholder="Describe tu marca personal..."
          disabled={isLoading}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--on-surface)',
            fontSize: 15,
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            letterSpacing: '0.01em',
            padding: '12px 12px 12px 10px',
            caretColor: 'var(--primary)',
          }}
        />

        {/* Mic button */}
        <button
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--secondary)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--primary)';
            e.currentTarget.style.background = 'rgba(99,14,212,0.06)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--secondary)';
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect x="9" y="2" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
            <path d="M5 10a7 7 0 0014 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="12" y1="20" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <SubmitButton onClick={handleSubmit} isLoading={isLoading} hasValue={!!value.trim()} />
      </div>

      {/* Hint */}
      <p
        style={{
          textAlign: 'center',
          fontSize: 11.5,
          color: 'var(--outline)',
          letterSpacing: '0.04em',
          fontFamily: 'var(--font-display)',
          fontWeight: 400,
        }}
      >
        Tu página, tu dominio, en menos de 60 segundos
      </p>
    </div>
  );
}

function SparkleIcon({ focused }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{
        flexShrink: 0,
        opacity: focused ? 1 : 0.5,
        transition: 'opacity 0.3s ease',
      }}
    >
      <path
        d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z"
        fill={focused ? '#630ed4' : '#7b7487'}
        style={{ transition: 'fill 0.3s ease' }}
      />
      <path
        d="M19 3L19.8 5.2L22 6L19.8 6.8L19 9L18.2 6.8L16 6L18.2 5.2L19 3Z"
        fill={focused ? '#7c3aed' : '#ccc3d8'}
        style={{ transition: 'fill 0.3s ease' }}
      />
    </svg>
  );
}

function SubmitButton({ onClick, isLoading, hasValue }) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading || !hasValue}
      style={{
        flexShrink: 0,
        width: 44,
        height: 44,
        borderRadius: '50%',
        border: 'none',
        background: hasValue ? 'var(--primary)' : 'var(--surface-container)',
        cursor: hasValue ? 'pointer' : 'default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.25s ease',
        boxShadow: hasValue ? '0 4px 16px rgba(99,14,212,0.3)' : 'none',
        animation: hasValue ? 'pulseRing 2s infinite' : 'none',
      }}
      onMouseEnter={(e) => {
        if (!hasValue) return;
        e.currentTarget.style.transform = 'scale(1.06)';
        e.currentTarget.style.boxShadow = '0 6px 24px rgba(99,14,212,0.45)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = hasValue ? '0 4px 16px rgba(99,14,212,0.3)' : 'none';
      }}
    >
      {isLoading ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ animation: 'spin 0.8s linear infinite' }}>
          <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" />
          <path d="M12 3a9 9 0 019 9" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 19V5M5 12l7-7 7 7"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
