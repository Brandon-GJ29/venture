import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Smartphone, RotateCcw, Globe, Lock, Check, X, ArrowRight } from 'lucide-react';

const DOMAIN_SUGGESTIONS = ['mipagina.com', 'mimarca.io', 'portfolio.mx', 'studio.co'];
const ease = [0.16, 1, 0.3, 1];

export default function PreviewResult({ prompt, onReset }) {
  const [domainInput, setDomainInput] = useState('');
  const [step, setStep]               = useState('preview');
  const [activeDevice, setActiveDevice] = useState('desktop');

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col"
      style={{
        background: 'rgba(249,249,249,0.95)',
        backdropFilter: 'blur(40px)',
        WebkitBackdropFilter: 'blur(40px)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{ borderColor: 'rgba(204,195,216,0.4)', background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[rgba(255,95,87,0.8)]" />
            <div className="w-3 h-3 rounded-full bg-[rgba(255,188,46,0.8)]" />
            <div className="w-3 h-3 rounded-full bg-[rgba(40,200,66,0.8)]" />
          </div>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#f3f3f4] border border-[#ccc3d8]/50 min-w-[220px]">
            <Lock size={10} className="text-[#7b7487]" />
            <span className="font-mono text-[12px] text-[#7b7487]">preview.pageforge.app</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Device toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#f3f3f4] border border-[#ccc3d8]/50">
            {[
              { id: 'desktop', Icon: Monitor  },
              { id: 'mobile',  Icon: Smartphone },
            ].map(({ id, Icon }) => (
              <button
                key={id}
                onClick={() => setActiveDevice(id)}
                className={`px-2 py-1.5 rounded-lg transition-all duration-200 ${
                  activeDevice === id
                    ? 'text-primary bg-white shadow-sm'
                    : 'text-[#7b7487]'
                }`}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>

          <button
            onClick={onReset}
            className="btn-glass px-4 py-1.5 rounded-xl flex items-center gap-2"
          >
            <RotateCcw size={12} className="text-[#5a5e69]" />
            <span className="text-[12px] text-[#5a5e69]">Nuevo</span>
          </button>

          <button
            onClick={() => setStep('domain')}
            className="btn-primary px-5 py-2 rounded-xl flex items-center gap-2 text-[13px] font-medium"
          >
            Publicar sitio
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 flex items-stretch overflow-hidden">

        {/* Mock page */}
        <div className="flex-1 relative overflow-hidden">
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #f9f9f9 0%, #eaddff 100%)' }}
          >
            <div className="w-full max-w-3xl px-12 py-16 space-y-8">

              {/* Mock hero */}
              <div className="space-y-4">
                <div className="h-3 rounded-full w-24 bg-primary/40" style={{ animation: 'shimmer 2s ease-in-out infinite' }} />
                <div className="h-10 rounded-xl w-3/4 bg-[#1a1c1c]/10" style={{ animation: 'shimmer 2.2s ease-in-out 0.2s infinite' }} />
                <div className="h-10 rounded-xl w-1/2 bg-[#1a1c1c]/06" />
                <div className="h-4 rounded-full w-2/3 mt-4 bg-[#ccc3d8]" />
                <div className="h-4 rounded-full w-1/2 bg-[#eeeeee]" />
                <div className="flex gap-3 mt-6">
                  <div className="h-10 w-32 rounded-xl bg-primary" />
                  <div className="h-10 w-28 rounded-xl bg-white border border-[#ccc3d8]" />
                </div>
              </div>

              {/* Mock cards */}
              <div className="grid grid-cols-3 gap-4 mt-12">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-5"
                    style={{
                      background: 'rgba(255,255,255,0.7)',
                      border: '1px solid rgba(255,255,255,0.9)',
                      backdropFilter: 'blur(12px)',
                      animation: `shimmer ${2 + i * 0.3}s ease-in-out ${i * 0.3}s infinite`,
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg mb-3 bg-primary/20" />
                    <div className="h-3 rounded-full w-3/4 mb-2 bg-[#1a1c1c]/20" />
                    <div className="h-2 rounded-full w-full mb-1 bg-[#ccc3d8]" />
                    <div className="h-2 rounded-full w-5/6 bg-[#eeeeee]" />
                  </div>
                ))}
              </div>
            </div>

            {/* Generated badge */}
            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full flex items-center gap-2"
              style={{
                background: 'rgba(255,255,255,0.8)',
                border: '1px solid rgba(99,14,212,0.2)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary" style={{ animation: 'pulseSoft 1.5s ease-in-out infinite' }} />
              <span className="text-[11px] text-primary tracking-[0.04em] font-medium">Vista previa generada</span>
            </div>
          </div>
        </div>

        {/* Customization panel */}
        <div
          className="w-72 border-l flex flex-col"
          style={{ borderColor: 'rgba(204,195,216,0.4)', background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
        >
          <div className="p-4 border-b" style={{ borderColor: 'rgba(204,195,216,0.3)' }}>
            <p className="text-[12px] text-[#7b7487] tracking-[0.06em] uppercase font-medium">Personalizar</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {/* Palette */}
            <div className="space-y-2">
              <p className="text-[11px] text-[#7b7487] tracking-[0.04em] font-medium">PALETA</p>
              <div className="flex gap-2">
                {['#630ed4', '#7c3aed', '#d2bbff', '#eaddff', '#f9f9f9'].map((c, i) => (
                  <button
                    key={i}
                    className="w-8 h-8 rounded-lg border-2 transition-transform hover:scale-110"
                    style={{ background: c, borderColor: i === 0 ? 'rgba(99,14,212,0.5)' : 'rgba(204,195,216,0.5)' }}
                  />
                ))}
              </div>
            </div>

            {/* Typography */}
            <div className="space-y-2">
              <p className="text-[11px] text-[#7b7487] tracking-[0.04em] font-medium">TIPOGRAFÍA</p>
              {['Inter', 'Playfair Display', 'Syne'].map((font, i) => (
                <button
                  key={font}
                  className={`w-full px-3 py-2.5 rounded-xl text-left transition-all duration-200 text-[13px] border ${
                    i === 0
                      ? 'bg-primary/08 border-primary/25 text-primary'
                      : 'bg-white/60 border-[#ccc3d8]/50 text-[#5a5e69]'
                  }`}
                  style={{ fontFamily: font }}
                >
                  {font}
                </button>
              ))}
            </div>

            {/* Style */}
            <div className="space-y-2">
              <p className="text-[11px] text-[#7b7487] tracking-[0.04em] font-medium">ESTILO</p>
              {[
                { name: 'Glass & Light',    active: true  },
                { name: 'Minimalista',      active: false },
                { name: 'Vibrante & Bold',  active: false },
              ].map(({ name, active }) => (
                <button
                  key={name}
                  className={`w-full px-3 py-2.5 rounded-xl text-left transition-all duration-200 text-[13px] border ${
                    active
                      ? 'bg-primary/08 border-primary/25 text-primary'
                      : 'bg-white/60 border-[#ccc3d8]/50 text-[#5a5e69]'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            {/* Regenerate */}
            <button className="w-full py-3 rounded-xl flex items-center justify-center gap-2 mt-2 bg-white/70 border border-[#ccc3d8]/50 text-[#5a5e69] text-[13px] transition-all duration-200 hover:bg-white hover:text-[#1a1c1c]">
              <RotateCcw size={13} />
              Regenerar diseño
            </button>
          </div>

          <div className="p-4 border-t" style={{ borderColor: 'rgba(204,195,216,0.3)' }}>
            <button
              onClick={() => setStep('domain')}
              className="btn-primary w-full py-3 rounded-xl flex items-center justify-center gap-2 text-[14px] font-medium"
            >
              Elegir dominio
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Domain selector overlay */}
      <AnimatePresence>
        {step === 'domain' && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(249,249,249,0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="w-full max-w-lg glass-strong rounded-3xl p-8 relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease }}
            >
              {/* Highlight */}
              <div
                className="absolute top-0 left-8 right-8 h-px"
                style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.9), transparent)' }}
              />

              <button
                onClick={() => setStep('preview')}
                className="absolute top-5 right-5 w-8 h-8 rounded-xl flex items-center justify-center bg-[#eeeeee] text-[#5a5e69] transition-all duration-200 hover:bg-[#ccc3d8] hover:text-[#1a1c1c]"
              >
                <X size={12} />
              </button>

              <h3 className="text-[22px] font-semibold text-[#1a1c1c] tracking-[-0.02em] mb-1">Elige tu dominio</h3>
              <p className="text-[13px] text-[#5a5e69] mb-6">Tu sitio estará en vivo en minutos</p>

              {/* Domain input */}
              <div className="relative mb-4">
                <div className="glass-input rounded-2xl flex items-center px-5 py-4 gap-3">
                  <Globe size={16} className="text-[#7b7487] flex-shrink-0" />
                  <input
                    type="text"
                    value={domainInput}
                    onChange={(e) => setDomainInput(e.target.value)}
                    placeholder="tunombre.com"
                    className="flex-1 bg-transparent text-[#1a1c1c] font-mono text-[14px]"
                  />
                  <span className="text-[11px] text-[#7b7487] font-mono">verificar →</span>
                </div>
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-2 mb-6">
                {DOMAIN_SUGGESTIONS.map((d) => (
                  <button key={d} onClick={() => setDomainInput(d)} className="suggestion-chip">
                    {d}
                  </button>
                ))}
              </div>

              {/* Pricing */}
              <div
                className="rounded-2xl p-4 mb-6"
                style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(204,195,216,0.5)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[13px] text-[#5a5e69] font-medium">Plan Básico</span>
                  <span className="font-mono text-[18px] text-[#1a1c1c] font-medium">
                    $9<span className="text-[12px] text-[#7b7487]">/mes</span>
                  </span>
                </div>
                {['Dominio incluido', 'Deploy automático', 'SSL gratis', 'Edición ilimitada'].map((f) => (
                  <div key={f} className="flex items-center gap-2 mb-1.5">
                    <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center">
                      <Check size={9} className="text-primary" strokeWidth={2.5} />
                    </div>
                    <span className="text-[12px] text-[#5a5e69]">{f}</span>
                  </div>
                ))}
              </div>

              <button className="btn-primary w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 text-[14px] font-medium">
                Continuar al pago
                <ArrowRight size={14} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
