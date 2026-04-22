import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, ArrowUp } from 'lucide-react';

const SUGGESTIONS = [
  'Portfolio de fotógrafo creativo',
  'Marca personal de coach de vida',
  'Agencia de diseño minimalista',
  'Consultor de negocios premium',
  'Chef y gastronomía artesanal',
  'Estudio de arquitectura moderno',
  'Músico independiente y productor',
  'Startup de tecnología fintech',
];

const PLACEHOLDER_ROTATIONS = [
  'Describe tu marca… "Soy diseñadora UX y quiero un portfolio elegante"',
  '"Tengo una cafetería artesanal, quiero algo cálido y minimalista"',
  '"Soy coach ejecutivo, quiero una web sobria con toques modernos"',
  '"Startup de IA, necesito una landing page sofisticada"',
  '"Fotógrafa de bodas, quiero algo romántico y refinado"',
];

export default function PromptBar({ onSubmit, isGenerating }) {
  const [value, setValue]               = useState('');
  const [focused, setFocused]           = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [charCount, setCharCount]       = useState(0);
  const textareaRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDER_ROTATIONS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  }, [value]);

  const handleChange = (e) => {
    setValue(e.target.value);
    setCharCount(e.target.value.length);
  };

  const handleSubmit = () => {
    if (!value.trim() || isGenerating) return;
    onSubmit?.(value.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSuggestion = (text) => {
    setValue(text);
    setCharCount(text.length);
    textareaRef.current?.focus();
  };

  const MAX_CHARS   = 400;
  const isOverLimit = charCount > MAX_CHARS;

  return (
    <div className="w-full flex flex-col items-center gap-4">

      {/* Suggestion chips */}
      <div
        className="w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div
          className="flex gap-2 pb-1 overflow-x-auto"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex gap-2 flex-nowrap px-4">
            {SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                className="suggestion-chip flex-shrink-0"
                onClick={() => handleSuggestion(s)}
                disabled={isGenerating}
              >
                <span className="mr-1.5 text-primary opacity-70">✦</span>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main input */}
      <div
        className={`w-full relative rounded-[28px] glass-input ${isOverLimit ? 'border-red-400/50' : ''}`}
      >
        {/* Top specular highlight */}
        <div
          className="absolute top-0 left-8 right-8 h-px rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.9), transparent)',
          }}
        />

        <div className="flex items-end gap-3 px-5 py-4">

          {/* Sparkle icon */}
          <div className={`flex-shrink-0 mb-0.5 transition-colors duration-300 ${focused ? 'text-primary' : 'text-[#7b7487]'}`}>
            <Sparkles size={20} />
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={PLACEHOLDER_ROTATIONS[placeholderIdx]}
            disabled={isGenerating}
            rows={1}
            className="flex-1 resize-none bg-transparent text-[#1a1c1c] font-sans font-normal text-[15px] tracking-[0.01em] leading-relaxed min-h-[24px] max-h-[160px] caret-primary"
            style={{ scrollbarWidth: 'none' }}
          />

          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">

            {/* Char counter */}
            {charCount > 200 && (
              <span className={`font-mono text-[10px] tabular-nums ${isOverLimit ? 'text-red-500' : 'text-[#7b7487]'}`}>
                {MAX_CHARS - charCount}
              </span>
            )}

            {/* Clear button */}
            {value && !isGenerating && (
              <button
                onClick={() => { setValue(''); setCharCount(0); }}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-[#eeeeee] text-[#5a5e69] transition-all duration-200 hover:bg-[#ccc3d8] hover:text-[#1a1c1c]"
              >
                <X size={10} />
              </button>
            )}

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={!value.trim() || isGenerating || isOverLimit}
              className="btn-primary rounded-full w-10 h-10 flex items-center justify-center"
              style={{ opacity: !value.trim() || isGenerating || isOverLimit ? 0.4 : 1 }}
            >
              {isGenerating ? (
                <span className="flex gap-0.5 items-center">
                  {[0, 0.15, 0.3].map((d, i) => (
                    <span
                      key={i}
                      className="w-1 h-1 rounded-full bg-white"
                      style={{ animation: `pulseSoft 1s ease-in-out ${d}s infinite` }}
                    />
                  ))}
                </span>
              ) : (
                <ArrowUp size={16} />
              )}
            </button>

          </div>
        </div>

        {/* Generation progress bar */}
        {isGenerating && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-[28px] overflow-hidden bg-[#eeeeee]">
            <div
              className="h-full animate-progress-slide"
              style={{
                width: '40%',
                background: 'linear-gradient(to right, transparent, rgba(99,14,212,0.6), transparent)',
              }}
            />
          </div>
        )}
      </div>

      {/* Hint */}
      <p className="text-center text-[11px] text-[#7b7487] tracking-[0.04em] font-light">
        ↵ Enter para generar · Shift+Enter nueva línea
      </p>

    </div>
  );
}
