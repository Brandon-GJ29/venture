import React, { useState } from 'react';

const DOMAIN_SUGGESTIONS = (name) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
  return [
    { domain: `${slug}.com`, price: '$12/año', taken: false, badge: null },
    { domain: `${slug}.co`, price: '$8/año', taken: false, badge: 'Popular' },
    { domain: `${slug}.design`, price: '$22/año', taken: false, badge: null },
    { domain: `${slug}.me`, price: '$10/año', taken: false, badge: 'Personal' },
    { domain: `${slug}.io`, price: '$34/año', taken: true, badge: null },
  ];
};

const glass = {
  background: 'rgba(255,255,255,0.7)',
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)',
  border: '1px solid rgba(255,255,255,0.9)',
  borderTop: '1px solid rgba(255,255,255,0.95)',
  boxShadow: '0 20px 40px rgba(99,14,212,0.05)',
};

export default function PreviewPanel({ prompt, onReset }) {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [published, setPublished] = useState(false);

  const slug = prompt.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12) || 'mibrand';
  const domains = DOMAIN_SUGGESTIONS(slug);

  const handlePublish = () => {
    if (!selectedDomain) return;
    setPublished(true);
  };

  if (published) {
    return <SuccessScreen domain={selectedDomain} onReset={onReset} />;
  }

  return (
    <div
      style={{
        width: '100%',
        maxWidth: 900,
        display: 'flex',
        gap: 20,
        animation: 'fadeUp 0.6s ease both',
        flexWrap: 'wrap',
      }}
    >
      {/* Preview mockup */}
      <div style={{ flex: '1 1 340px', minWidth: 300 }}>
        <div
          style={{
            ...glass,
            borderRadius: 20,
            overflow: 'hidden',
          }}
        >
          {/* Browser chrome */}
          <div
            style={{
              padding: '10px 16px',
              borderBottom: '1px solid rgba(99,14,212,0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,255,255,0.5)',
            }}
          >
            {['#ff5f56', '#ffbd2e', '#27c93f'].map((c, i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
            ))}
            <div
              style={{
                flex: 1,
                background: 'var(--surface-container-low)',
                borderRadius: 6,
                padding: '4px 10px',
                fontSize: 10.5,
                fontFamily: 'monospace',
                color: 'var(--secondary)',
                marginLeft: 8,
              }}
            >
              {selectedDomain ? `https://${selectedDomain}` : `https://${slug}.com`}
            </div>
          </div>

          <MockPage prompt={prompt} />
        </div>

        <p style={{ fontSize: 11, color: 'var(--outline)', marginTop: 10, textAlign: 'center', fontFamily: 'var(--font-display)' }}>
          Vista previa generada por IA
        </p>
      </div>

      {/* Domain picker */}
      <div
        style={{
          flex: '1 1 260px',
          minWidth: 260,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            ...glass,
            borderRadius: 20,
            padding: 20,
          }}
        >
          <p
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--on-surface)',
              fontFamily: 'var(--font-display)',
              marginBottom: 14,
              letterSpacing: '-0.01em',
            }}
          >
            Elige tu dominio
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {domains.map((d, i) => (
              <DomainOption
                key={i}
                domain={d}
                selected={selectedDomain === d.domain}
                onSelect={() => !d.taken && setSelectedDomain(d.domain)}
              />
            ))}
          </div>
        </div>

        {/* Publish button */}
        <button
          onClick={handlePublish}
          disabled={!selectedDomain}
          style={{
            width: '100%',
            padding: '14px 20px',
            borderRadius: 16,
            border: 'none',
            background: selectedDomain ? 'var(--primary)' : 'var(--surface-container)',
            color: selectedDomain ? 'white' : 'var(--outline)',
            fontFamily: 'var(--font-display)',
            fontSize: 14,
            fontWeight: 600,
            cursor: selectedDomain ? 'pointer' : 'default',
            transition: 'all 0.25s ease',
            boxShadow: selectedDomain ? '0 8px 24px rgba(99,14,212,0.3)' : 'none',
            letterSpacing: '-0.01em',
          }}
          onMouseEnter={(e) => {
            if (!selectedDomain) return;
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(99,14,212,0.45)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = selectedDomain ? '0 8px 24px rgba(99,14,212,0.3)' : 'none';
          }}
        >
          {selectedDomain ? `Publicar en ${selectedDomain}` : 'Selecciona un dominio'}
        </button>

        <button
          onClick={onReset}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--outline)',
            fontFamily: 'var(--font-display)',
            fontSize: 12.5,
            cursor: 'pointer',
            padding: '6px',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--on-surface-variant)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--outline)')}
        >
          ← Volver a generar
        </button>
      </div>
    </div>
  );
}

function DomainOption({ domain, selected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 14px',
        borderRadius: 12,
        border: `1px solid ${selected ? 'rgba(99,14,212,0.4)' : domain.taken ? 'var(--outline-variant)' : 'rgba(255,255,255,0.8)'}`,
        background: selected
          ? 'rgba(99,14,212,0.08)'
          : domain.taken
          ? 'var(--surface-container)'
          : 'rgba(255,255,255,0.5)',
        cursor: domain.taken ? 'default' : 'pointer',
        transition: 'all 0.2s ease',
        opacity: domain.taken ? 0.5 : 1,
      }}
      onMouseEnter={(e) => {
        if (domain.taken || selected) return;
        e.currentTarget.style.background = 'rgba(99,14,212,0.05)';
        e.currentTarget.style.borderColor = 'rgba(99,14,212,0.2)';
      }}
      onMouseLeave={(e) => {
        if (domain.taken || selected) return;
        e.currentTarget.style.background = 'rgba(255,255,255,0.5)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.8)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            border: `2px solid ${selected ? 'var(--primary)' : 'var(--outline-variant)'}`,
            background: selected ? 'var(--primary)' : 'transparent',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {selected && <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />}
        </div>
        <span style={{ fontFamily: 'monospace', fontSize: 12, color: domain.taken ? 'var(--outline)' : 'var(--on-surface)' }}>
          {domain.domain}
        </span>
        {domain.badge && !domain.taken && (
          <span
            style={{
              fontSize: 9.5,
              fontFamily: 'var(--font-display)',
              padding: '2px 7px',
              borderRadius: 999,
              background: 'rgba(99,14,212,0.1)',
              color: 'var(--primary)',
              fontWeight: 600,
              letterSpacing: '0.04em',
            }}
          >
            {domain.badge}
          </span>
        )}
      </div>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 11.5, color: domain.taken ? 'var(--outline)' : 'var(--secondary)' }}>
        {domain.taken ? 'No disponible' : domain.price}
      </span>
    </div>
  );
}

function MockPage({ prompt }) {
  return (
    <div
      style={{
        height: 360,
        background: 'linear-gradient(135deg, #f9f9f9 0%, #eaddff 100%)',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Ambient blobs */}
      <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: '#d2bbff', filter: 'blur(60px)', opacity: 0.5 }} />
      <div style={{ position: 'absolute', bottom: -30, left: -20, width: 140, height: 140, borderRadius: '50%', background: '#eaddff', filter: 'blur(50px)', opacity: 0.4 }} />

      {/* Nav mockup */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: 0.7, position: 'relative', zIndex: 1 }}>
        <div style={{ width: 48, height: 7, borderRadius: 4, background: 'var(--primary)', opacity: 0.7 }} />
        <div style={{ display: 'flex', gap: 10 }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ width: 26, height: 5, borderRadius: 3, background: 'var(--outline-variant)' }} />
          ))}
        </div>
      </div>

      {/* Hero */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12, position: 'relative', zIndex: 1 }}>
        <div style={{ width: 36, height: 36, borderRadius: 12, background: 'linear-gradient(135deg, #630ed4, #d2bbff)', marginBottom: 4 }} />
        <div style={{ width: '70%', height: 12, borderRadius: 6, background: 'var(--on-surface)', opacity: 0.8 }} />
        <div style={{ width: '50%', height: 8, borderRadius: 4, background: 'var(--secondary)', opacity: 0.5 }} />
        <div style={{ width: '55%', height: 6, borderRadius: 3, background: 'var(--outline-variant)' }} />
        <div
          style={{
            width: 80,
            height: 24,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #630ed4, #7c3aed)',
            marginTop: 8,
          }}
        />
      </div>

      {/* Cards row */}
      <div style={{ display: 'flex', gap: 8, position: 'relative', zIndex: 1 }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 54,
              borderRadius: 10,
              background: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.9)',
              backdropFilter: 'blur(12px)',
              padding: 10,
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
            }}
          >
            <div style={{ width: '60%', height: 5, borderRadius: 3, background: 'var(--primary)', opacity: 0.4 }} />
            <div style={{ width: '80%', height: 4, borderRadius: 2, background: 'var(--outline-variant)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SuccessScreen({ domain, onReset }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        padding: '48px 32px',
        background: 'rgba(255,255,255,0.85)',
        border: '1px solid rgba(255,255,255,0.9)',
        borderTop: '1px solid rgba(255,255,255,0.95)',
        borderRadius: 28,
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)',
        maxWidth: 460,
        width: '100%',
        animation: 'fadeUp 0.5s ease both',
        textAlign: 'center',
        boxShadow: '0 40px 80px rgba(99,14,212,0.08)',
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #630ed4, #d2bbff)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(99,14,212,0.3)',
        }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.03em', marginBottom: 8 }}>
          ¡Página publicada!
        </h2>
        <p style={{ fontFamily: 'monospace', fontSize: 13, color: 'var(--primary)', marginBottom: 12 }}>
          https://{domain}
        </p>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--secondary)', fontWeight: 400, lineHeight: 1.6, maxWidth: 300 }}>
          Tu sitio ya está en vivo. Recibirás un correo con los detalles de pago y acceso a tu panel de control.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          style={{
            padding: '10px 22px',
            borderRadius: 12,
            border: 'none',
            background: 'var(--primary)',
            color: 'white',
            fontFamily: 'var(--font-display)',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(99,14,212,0.3)',
          }}
        >
          Ver mi sitio
        </button>
        <button
          onClick={onReset}
          style={{
            padding: '10px 22px',
            borderRadius: 12,
            border: '1px solid var(--outline-variant)',
            background: 'rgba(255,255,255,0.7)',
            color: 'var(--secondary)',
            fontFamily: 'var(--font-display)',
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Crear otro
        </button>
      </div>
    </div>
  );
}
