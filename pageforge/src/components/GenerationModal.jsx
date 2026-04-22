import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const STEPS = [
  { label: 'Analizando tu descripción…',   duration: 1200 },
  { label: 'Eligiendo paleta de colores…',  duration: 900  },
  { label: 'Diseñando layout…',             duration: 1100 },
  { label: 'Generando contenido…',          duration: 1400 },
  { label: 'Puliendo detalles visuales…',   duration: 900  },
  { label: 'Preparando preview…',           duration: 600  },
];

const ease = [0.16, 1, 0.3, 1];

function StepItem({ label, state }) {
  const isDone   = state === 'done';
  const isActive = state === 'active';

  return (
    <div className="flex items-center gap-3">
      <div
        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
        style={{
          background: isDone
            ? 'linear-gradient(135deg, #630ed4, #7c3aed)'
            : isActive
              ? 'rgba(99,14,212,0.15)'
              : 'var(--surface-container)',
          border: isActive ? '1.5px solid rgba(99,14,212,0.3)' : 'none',
        }}
      >
        {isDone   && <Check size={10} className="text-white" strokeWidth={2.5} />}
        {isActive && (
          <div
            className="w-2 h-2 rounded-full bg-primary"
            style={{ animation: 'pulseSoft 0.8s ease-in-out infinite' }}
          />
        )}
        {!isDone && !isActive && (
          <div className="w-1.5 h-1.5 rounded-full bg-[#ccc3d8]" />
        )}
      </div>

      <span
        className={`text-[13px] tracking-[0.01em] transition-all duration-300 ${
          isDone    ? 'text-[#5a5e69]'
          : isActive ? 'text-[#1a1c1c] font-medium'
          :            'text-[#7b7487]'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export default function GenerationModal({ prompt, onClose, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let total = 0;
    STEPS.forEach((step, i) => {
      setTimeout(() => setCurrentStep(i), total);
      total += step.duration;
    });
    setTimeout(() => setTimeout(onComplete, 600), total + 200);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(249,249,249,0.8)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="w-full max-w-md glass-strong rounded-3xl p-8 relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease }}
      >
        {/* Top specular highlight */}
        <div
          className="absolute top-0 left-8 right-8 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.9), transparent)' }}
        />

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-[20px] font-semibold text-[#1a1c1c] tracking-[-0.02em]">
              Creando tu sitio
            </h3>
            <p className="mt-1 text-[12px] text-[#5a5e69] italic max-w-[280px] line-clamp-2">
              "{prompt}"
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center bg-[#eeeeee] text-[#5a5e69] transition-all duration-200 hover:bg-[#ccc3d8] hover:text-[#1a1c1c]"
          >
            <X size={12} />
          </button>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-3.5 mb-7">
          {STEPS.map((step, i) => (
            <StepItem
              key={i}
              label={step.label}
              state={i < currentStep ? 'done' : i === currentStep ? 'active' : 'pending'}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="h-1 rounded-full overflow-hidden bg-[#eeeeee]">
          <div
            className="h-full rounded-full transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              width: `${(currentStep / STEPS.length) * 100}%`,
              background: 'linear-gradient(to right, #630ed4, #7c3aed)',
              boxShadow: '0 0 12px rgba(99,14,212,0.4)',
            }}
          />
        </div>

        <p className="mt-4 text-center text-[11px] text-[#7b7487] tracking-[0.03em]">
          Tu página será única y lista para publicar
        </p>
      </motion.div>
    </motion.div>
  );
}
