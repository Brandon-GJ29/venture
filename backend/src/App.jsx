import React, { useState } from 'react';
import BackgroundBlobs from './components/BackgroundBlobs';
import Header from './components/Header';
import Mascot from './components/Mascot';
import PromptBar from './components/PromptBar';
import FeatureStrip from './components/FeatureStrip';
import GeneratingOverlay from './components/GeneratingOverlay';
import PreviewPanel from './components/PreviewPanel';

export default function App() {
  const [view, setView] = useState('home');
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (text) => {
    setPrompt(text);
    setView('generating');
  };

  const handleGeneratingComplete = () => {
    setView('preview');
  };

  const handleReset = () => {
    setPrompt('');
    setView('home');
  };

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'var(--bg)',
      }}
    >
      <BackgroundBlobs />
      <Header />

      <main
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0,
          padding: '100px 20px 60px',
          width: '100%',
          maxWidth: 1000,
        }}
      >
        {view === 'home' && (
          <>
            {/* Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                background: 'rgba(99,14,212,0.08)',
                border: '1px solid rgba(99,14,212,0.2)',
                borderRadius: 999,
                padding: '5px 14px',
                marginBottom: 32,
                animation: 'fadeUp 0.6s ease both',
              }}
            >
              <span style={{ fontSize: 10, color: 'var(--primary)', fontFamily: 'var(--font-display)', letterSpacing: '0.08em', fontWeight: 700 }}>
                NUEVO
              </span>
              <div style={{ width: 1, height: 10, background: 'rgba(99,14,212,0.25)' }} />
              <span style={{ fontSize: 11.5, color: 'var(--secondary)', fontFamily: 'var(--font-display)', fontWeight: 400 }}>
                Páginas con IA en menos de 60 segundos
              </span>
            </div>

            {/* Mascot */}
            <div style={{ marginBottom: 32, animation: 'fadeUp 0.7s ease 0.1s both' }}>
              <Mascot isThinking={false} />
            </div>

            {/* Headline */}
            <div
              style={{
                textAlign: 'center',
                marginBottom: 14,
                animation: 'fadeUp 0.7s ease 0.15s both',
              }}
            >
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 'clamp(32px, 5.5vw, 58px)',
                  letterSpacing: '-0.04em',
                  lineHeight: 1.1,
                  color: 'var(--on-surface)',
                  marginBottom: 14,
                }}
              >
                Tu marca personal,
                <br />
                <span
                  style={{
                    background: 'linear-gradient(135deg, #630ed4 0%, #7c3aed 50%, #d2bbff 100%)',
                    backgroundSize: '200% 100%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'shimmer 4s linear infinite',
                  }}
                >
                  en segundos.
                </span>
              </h1>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: 16,
                  color: 'var(--secondary)',
                  letterSpacing: '-0.01em',
                  maxWidth: 440,
                  margin: '0 auto',
                  lineHeight: 1.65,
                }}
              >
                Describe quién eres. La IA diseña y despliega
                <br />
                tu sitio con dominio propio. Sin código.
              </p>
            </div>

            {/* Prompt bar */}
            <div style={{ width: '100%', maxWidth: 680, marginTop: 24, animation: 'fadeUp 0.7s ease 0.25s both' }}>
              <PromptBar onSubmit={handleSubmit} isLoading={false} />
            </div>

            {/* Feature strip */}
            <div style={{ marginTop: 40 }}>
              <FeatureStrip />
            </div>

            {/* Social proof */}
            <div
              style={{
                marginTop: 32,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                animation: 'fadeIn 0.8s ease 0.7s both',
              }}
            >
              <div style={{ display: 'flex' }}>
                {['#630ed4', '#7c3aed', '#a855f7', '#c084fc', '#d2bbff'].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: `radial-gradient(circle at 35% 35%, ${c}dd, ${c}66)`,
                      border: '2px solid var(--bg)',
                      marginLeft: i === 0 ? 0 : -8,
                      zIndex: 5 - i,
                    }}
                  />
                ))}
              </div>
              <p style={{ fontSize: 12, color: 'var(--secondary)', fontFamily: 'var(--font-display)', fontWeight: 400 }}>
                <span style={{ color: 'var(--on-surface)', fontWeight: 600 }}>+2,400</span> marcas creadas esta semana
              </p>
            </div>
          </>
        )}

        {view === 'preview' && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <div style={{ textAlign: 'center', marginBottom: 8 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.03em', color: 'var(--on-surface)', marginBottom: 6 }}>
                Tu página está lista
              </h2>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 13.5, color: 'var(--secondary)', fontWeight: 400 }}>
                Elige tu dominio para publicar
              </p>
            </div>
            <PreviewPanel prompt={prompt} onReset={handleReset} />
          </div>
        )}
      </main>

      {view === 'generating' && (
        <GeneratingOverlay prompt={prompt} onComplete={handleGeneratingComplete} />
      )}

      {view === 'home' && (
        <footer
          style={{
            position: 'relative',
            zIndex: 10,
            padding: '0 32px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
          }}
        >
          {['Privacidad', 'Términos', 'Contacto'].map((item) => (
            <button
              key={item}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--outline)',
                fontFamily: 'var(--font-display)',
                fontSize: 11.5,
                cursor: 'pointer',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--outline)')}
            >
              {item}
            </button>
          ))}
        </footer>
      )}
    </div>
  );
}
