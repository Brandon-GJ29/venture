import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Background from './components/Background';
import Header from './components/Header';
import AIMascot from './components/AIMascot';
import PromptBar from './components/PromptBar';
import FeaturePills from './components/FeaturePills';
import GenerationModal from './components/GenerationModal';
import PreviewResult from './components/PreviewResult';

const VIEWS = { HOME: 'home', GENERATING: 'generating', PREVIEW: 'preview' };
const ease = [0.16, 1, 0.3, 1];

export default function App() {
  const [view, setView] = useState(VIEWS.HOME);
  const [prompt, setPrompt] = useState('');
  const [mascotMood, setMascotMood] = useState('idle');

  const handlePromptChange = (val) => {
    if (val.length > 0 && mascotMood === 'idle') setMascotMood('thinking');
    if (val.length === 0) setMascotMood('idle');
  };

  const handleSubmit = (val) => {
    setPrompt(val);
    setMascotMood('excited');
    setTimeout(() => setView(VIEWS.GENERATING), 300);
  };

  const handleGenerationComplete = () => setView(VIEWS.PREVIEW);

  const handleReset = () => {
    setView(VIEWS.HOME);
    setPrompt('');
    setMascotMood('idle');
  };

  return (
    <div className="relative w-full h-full overflow-hidden">

      <Background />

      <div className="relative z-10 w-full h-full flex flex-col">
        <Header />

        <main className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
          <div className="w-full max-w-2xl flex flex-col items-center">

            {/* Badge */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
                style={{
                  background: 'rgba(99,14,212,0.08)',
                  border: '1px solid rgba(99,14,212,0.2)',
                }}
              >
                <span className="text-[10px] tracking-[0.12em] text-primary uppercase font-semibold">
                  ✦ Powered by AI
                </span>
              </div>
            </motion.div>

            {/* Mascot */}
            <motion.div
              className="mb-2"
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease }}
            >
              <AIMascot
                mood={mascotMood}
                size={160}
                isGenerating={view === VIEWS.GENERATING}
              />
            </motion.div>

            {/* Headline */}
            <motion.div
              className="text-center mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease }}
            >
              <h1
                className="text-gradient font-display leading-[1.1] tracking-[-0.03em] mb-3"
                style={{ fontSize: 'clamp(32px,5vw,52px)' }}
              >
                Tu marca personal,
                <br />
                <em>en segundos.</em>
              </h1>
              <p
                className="text-[#5a5e69] font-light tracking-[0.01em] leading-relaxed max-w-[460px] mx-auto"
                style={{ fontSize: 'clamp(14px,1.6vw,16px)' }}
              >
                Describe tu marca con palabras.
                La IA crea tu sitio, tú eliges el dominio,
                nosotros lo desplegamos.
              </p>
            </motion.div>

            {/* Prompt bar */}
            <motion.div
              className="w-full mt-7"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease }}
            >
              <PromptBar
                onSubmit={handleSubmit}
                onChange={handlePromptChange}
                isGenerating={view === VIEWS.GENERATING}
              />
            </motion.div>

            {/* Feature pills */}
            <motion.div
              className="w-full mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <FeaturePills />
            </motion.div>

          </div>
        </main>

        {/* Footer */}
        <motion.footer
          className="text-center pb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <p className="text-[11px] text-[#7b7487] tracking-[0.04em]">
            © 2025 PageForge · Términos · Privacidad · Contacto
          </p>
        </motion.footer>
      </div>

      {/* Generation modal */}
      <AnimatePresence>
        {view === VIEWS.GENERATING && (
          <GenerationModal
            key="modal"
            prompt={prompt}
            onClose={handleReset}
            onComplete={handleGenerationComplete}
          />
        )}
      </AnimatePresence>

      {/* Preview */}
      <AnimatePresence>
        {view === VIEWS.PREVIEW && (
          <PreviewResult
            key="preview"
            prompt={prompt}
            onReset={handleReset}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
