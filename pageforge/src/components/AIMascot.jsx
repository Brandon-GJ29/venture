import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* ── Neural network geometry (40 spokes + 20 arcs + 60 data points) ── */

const NEURAL_LINES = [
  // Primary radials (16) — thicker, brighter
  [100, 100, 32, 52], [100, 100, 22, 100], [100, 100, 34, 150],
  [100, 100, 58, 172], [100, 100, 100, 178], [100, 100, 144, 170],
  [100, 100, 168, 148], [100, 100, 178, 100], [100, 100, 170, 58],
  [100, 100, 145, 30], [100, 100, 100, 22], [100, 100, 56, 30],
  [100, 100, 68, 68], [100, 100, 132, 68], [100, 100, 68, 132],
  [100, 100, 132, 132],
  // Intermediate spokes (8) — 45° offsets
  [100, 100, 44, 72], [100, 100, 44, 128],
  [100, 100, 156, 72], [100, 100, 156, 128],
  [100, 100, 72, 42], [100, 100, 128, 42],
  [100, 100, 72, 158], [100, 100, 128, 158],
  // Secondary branches from midpoints (16) — ultra-fine
  [66, 76, 50, 64], [66, 76, 55, 90],
  [134, 76, 150, 64], [134, 76, 145, 90],
  [66, 124, 50, 136], [66, 124, 55, 110],
  [134, 124, 150, 136], [134, 124, 145, 110],
  [61, 100, 44, 87], [61, 100, 44, 113],
  [139, 100, 156, 87], [139, 100, 156, 113],
  [100, 60, 86, 45], [100, 60, 114, 45],
  [100, 140, 86, 155], [100, 140, 114, 155],
];

const CROSS_PATHS = [
  'M 46 64 Q 60 42 80 33',
  'M 38 128 Q 50 158 72 170',
  'M 162 128 Q 155 158 130 172',
  'M 162 72 Q 155 45 132 33',
  'M 30 82 Q 28 100 34 118',
  'M 170 82 Q 172 100 167 118',
  'M 64 36 Q 82 26 100 23',
  'M 138 36 Q 120 26 100 23',
  'M 60 74 Q 54 60 68 52',
  'M 140 74 Q 146 60 132 52',
  'M 60 126 Q 54 140 68 148',
  'M 140 126 Q 146 140 132 148',
  'M 72 70 Q 86 62 100 64',
  'M 128 70 Q 114 62 100 64',
  'M 72 130 Q 86 138 100 136',
  'M 128 130 Q 114 138 100 136',
  'M 48 80 Q 56 68 68 68',
  'M 152 80 Q 144 68 132 68',
  'M 48 120 Q 56 132 68 132',
  'M 152 120 Q 144 132 132 132',
];

const DATA_POINTS = [
  // Inner ring r≈18 (8)
  { cx: 118, cy: 100, r: 0.9 }, { cx: 113, cy: 113, r: 0.9 },
  { cx: 100, cy: 118, r: 0.9 }, { cx: 87, cy: 113, r: 0.9 },
  { cx: 82, cy: 100, r: 0.9 }, { cx: 87, cy: 87, r: 0.9 },
  { cx: 100, cy: 82, r: 0.9 }, { cx: 113, cy: 87, r: 0.9 },
  // Mid-inner ring r≈32 (12)
  { cx: 132, cy: 100, r: 1.1 }, { cx: 128, cy: 116, r: 1.1 },
  { cx: 116, cy: 128, r: 1.1 }, { cx: 100, cy: 132, r: 1.1 },
  { cx: 84, cy: 128, r: 1.1 }, { cx: 72, cy: 116, r: 1.1 },
  { cx: 68, cy: 100, r: 1.1 }, { cx: 72, cy: 84, r: 1.1 },
  { cx: 84, cy: 72, r: 1.1 }, { cx: 100, cy: 68, r: 1.1 },
  { cx: 116, cy: 72, r: 1.1 }, { cx: 128, cy: 84, r: 1.1 },
  // Mid ring r≈50 (16)
  { cx: 150, cy: 100, r: 1.3 }, { cx: 146, cy: 119, r: 1.3 },
  { cx: 135, cy: 135, r: 1.3 }, { cx: 119, cy: 146, r: 1.3 },
  { cx: 100, cy: 150, r: 1.3 }, { cx: 81, cy: 146, r: 1.3 },
  { cx: 65, cy: 135, r: 1.3 }, { cx: 54, cy: 119, r: 1.3 },
  { cx: 50, cy: 100, r: 1.3 }, { cx: 54, cy: 81, r: 1.3 },
  { cx: 65, cy: 65, r: 1.3 }, { cx: 81, cy: 54, r: 1.3 },
  { cx: 100, cy: 50, r: 1.3 }, { cx: 119, cy: 54, r: 1.3 },
  { cx: 135, cy: 65, r: 1.3 }, { cx: 146, cy: 81, r: 1.3 },
  // Outer nodes r≈70-78
  { cx: 38, cy: 68, r: 1.8 }, { cx: 24, cy: 100, r: 1.5 }, { cx: 40, cy: 142, r: 1.6 },
  { cx: 65, cy: 170, r: 1.8 }, { cx: 100, cy: 176, r: 1.5 }, { cx: 138, cy: 168, r: 1.8 },
  { cx: 162, cy: 144, r: 1.5 }, { cx: 174, cy: 100, r: 1.6 }, { cx: 164, cy: 60, r: 1.8 },
  { cx: 142, cy: 33, r: 1.5 }, { cx: 100, cy: 25, r: 1.6 }, { cx: 60, cy: 33, r: 1.8 },
  // Extra edge nodes
  { cx: 28, cy: 74, r: 1.2 }, { cx: 28, cy: 126, r: 1.2 },
  { cx: 172, cy: 74, r: 1.2 }, { cx: 172, cy: 126, r: 1.2 },
  { cx: 74, cy: 28, r: 1.2 }, { cx: 126, cy: 28, r: 1.2 },
  { cx: 74, cy: 172, r: 1.2 }, { cx: 126, cy: 172, r: 1.2 },
  // Quadrant intersections
  { cx: 56, cy: 56, r: 1.0 }, { cx: 144, cy: 56, r: 1.0 },
  { cx: 56, cy: 144, r: 1.0 }, { cx: 144, cy: 144, r: 1.0 },
];

export default function AIMascot({ mood = 'idle', size = 180, isGenerating = false }) {
  const [eyeX, setEyeX] = useState(0);
  const [eyeY, setEyeY] = useState(0);
  const containerRef = useRef(null);

  const isThinking = mood === 'thinking' || mood === 'generating' || isGenerating;

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const factor = Math.min(dist / 300, 1) * 2.5;
      setEyeX((dx / dist) * factor);
      setEyeY((dy / dist) * factor);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        inset: -44,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(233,30,140,0.20) 0%, rgba(255,152,50,0.12) 45%, transparent 70%)',
        animation: 'auraGlow 3.5s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      {/* 4 satellite spheres — magenta, turquoise, yellow, coral */}
      <SatelliteSphere color="#e91e8c" sizePx={Math.round(size * 0.075)} ox={-Math.round(size * 0.28)} oy={-Math.round(size * 0.16)} delay="0s" />
      <SatelliteSphere color="#00bcd4" sizePx={Math.round(size * 0.055)} ox={ Math.round(size * 0.29)} oy={-Math.round(size * 0.11)} delay="0.8s" />
      <SatelliteSphere color="#fdd835" sizePx={Math.round(size * 0.045)} ox={-Math.round(size * 0.11)} oy={ Math.round(size * 0.31)} delay="2.0s" />
      <SatelliteSphere color="#ff7043" sizePx={Math.round(size * 0.040)} ox={ Math.round(size * 0.27)} oy={ Math.round(size * 0.15)} delay="1.4s" />

      {/* Floating wrapper */}
      <motion.div
        animate={
          mood === 'excited'
            ? { y: [0, -18, -8, 0], rotate: [0, 2, -2, 0] }
            : { y: [0, -12, -5, 0], rotate: [0, 0.8, -0.6, 0] }
        }
        transition={{ duration: mood === 'excited' ? 4 : 5.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="pf-sphereMain" x1="0%" y1="0%" x2="100%" y2="15%">
              <stop offset="0%"   stopColor="#ad0f68" />
              <stop offset="18%"  stopColor="#e91e8c" />
              <stop offset="48%"  stopColor="#ff6030" />
              <stop offset="76%"  stopColor="#ffaa00" />
              <stop offset="100%" stopColor="#ffd54f" />
            </linearGradient>

            <radialGradient id="pf-depth" cx="50%" cy="44%" r="68%">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.06)" />
              <stop offset="50%"  stopColor="rgba(255,255,255,0.01)" />
              <stop offset="82%"  stopColor="rgba(0,0,0,0.14)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.36)" />
            </radialGradient>

            <radialGradient id="pf-neonCyan" cx="18%" cy="50%" r="42%">
              <stop offset="0%"   stopColor="rgba(0,224,255,0.25)" />
              <stop offset="55%"  stopColor="rgba(0,224,255,0.07)" />
              <stop offset="100%" stopColor="rgba(0,224,255,0)" />
            </radialGradient>

            <radialGradient id="pf-neonMag" cx="80%" cy="74%" r="38%">
              <stop offset="0%"   stopColor="rgba(255,0,128,0.18)" />
              <stop offset="55%"  stopColor="rgba(255,0,128,0.05)" />
              <stop offset="100%" stopColor="rgba(255,0,128,0)" />
            </radialGradient>

            <radialGradient id="pf-spec1" cx="33%" cy="25%" r="40%">
              <stop offset="0%"   stopColor="rgba(255,255,255,1.0)" />
              <stop offset="18%"  stopColor="rgba(255,255,255,0.88)" />
              <stop offset="48%"  stopColor="rgba(255,255,255,0.38)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>

            <radialGradient id="pf-spec2" cx="66%" cy="70%" r="16%">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.58)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>

            <radialGradient id="pf-spec3" cx="38%" cy="26%" r="7%">
              <stop offset="0%"   stopColor="rgba(255,255,255,1.0)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>

            <radialGradient id="pf-faceGlow" cx="50%" cy="52%" r="40%">
              <stop offset="0%"   stopColor="rgba(255,242,130,0.80)" />
              <stop offset="38%"  stopColor="rgba(255,200,70,0.32)" />
              <stop offset="70%"  stopColor="rgba(255,170,50,0.10)" />
              <stop offset="100%" stopColor="rgba(255,160,50,0)" />
            </radialGradient>

            <radialGradient id="pf-eyeGrad" cx="38%" cy="30%" r="65%">
              <stop offset="0%"   stopColor="#fffde7" />
              <stop offset="30%"  stopColor="#ffe57f" />
              <stop offset="100%" stopColor="#ffb300" stopOpacity="0.75" />
            </radialGradient>

            <filter id="pf-faceGlowFx" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="pf-neuralFx" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="0.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="pf-shadow" x="-25%" y="-20%" width="150%" height="200%">
              <feDropShadow dx="0" dy="10" stdDeviation="18" floodColor="rgba(175,15,95,0.38)" />
            </filter>

            <clipPath id="pf-clip">
              <circle cx="100" cy="100" r="78" />
            </clipPath>
          </defs>

          {/* Ground shadow */}
          <ellipse cx="100" cy="190" rx="55" ry="8" fill="rgba(180,40,120,0.08)" />

          {/* Base sphere */}
          <circle cx="100" cy="100" r="80" fill="url(#pf-sphereMain)" filter="url(#pf-shadow)" />

          {/* Neural network */}
          <g clipPath="url(#pf-clip)" filter="url(#pf-neuralFx)">
            {NEURAL_LINES.map(([x1, y1, x2, y2], i) => (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={i < 16 ? 'rgba(255,255,255,0.48)' : i < 24 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.20)'}
                strokeWidth={i < 16 ? '0.55' : i < 24 ? '0.42' : '0.30'}
                style={{ animation: `eyeShimmer ${1.8 + (i % 6) * 0.38}s ease-in-out ${(i % 9) * 0.22}s infinite` }}
              />
            ))}
            {CROSS_PATHS.map((d, i) => (
              <path
                key={i}
                d={d}
                stroke={i < 8 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.20)'}
                strokeWidth={i < 8 ? '0.44' : '0.32'}
                fill="none"
                style={{ animation: `eyeShimmer ${2.2 + (i % 5) * 0.44}s ease-in-out ${(i % 7) * 0.20}s infinite` }}
              />
            ))}
            {DATA_POINTS.map(({ cx, cy, r }, i) => (
              <circle
                key={i}
                cx={cx} cy={cy} r={r}
                fill={i < 8 ? 'rgba(255,255,255,0.72)' : i < 20 ? 'rgba(255,255,255,0.88)' : i < 36 ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.90)'}
                style={{ animation: `eyeShimmer ${1.4 + (i % 5) * 0.30}s ease-in-out ${(i % 9) * 0.15}s infinite` }}
              />
            ))}
          </g>

          {/* Glass depth */}
          <circle cx="100" cy="100" r="80" fill="url(#pf-depth)" />

          {/* Neon reflections */}
          <circle cx="100" cy="100" r="80" fill="url(#pf-neonCyan)" clipPath="url(#pf-clip)" />
          <circle cx="100" cy="100" r="80" fill="url(#pf-neonMag)"  clipPath="url(#pf-clip)" />

          {/* Inner warm golden face glow */}
          <circle cx="100" cy="103" r="46" fill="url(#pf-faceGlow)" />

          {/* Left eye */}
          <ellipse cx={88 + eyeX} cy={96 + eyeY} rx={10} ry={13}   fill="rgba(255,218,80,0.32)" filter="url(#pf-faceGlowFx)" />
          <ellipse cx={88 + eyeX} cy={96 + eyeY} rx={5.5} ry={8}   fill="url(#pf-eyeGrad)"      filter="url(#pf-faceGlowFx)" />
          <ellipse cx={86.5 + eyeX} cy={93 + eyeY} rx={2} ry={2.8} fill="rgba(255,255,255,0.96)" />

          {/* Right eye */}
          <ellipse cx={112 + eyeX} cy={96 + eyeY} rx={10} ry={13}    fill="rgba(255,218,80,0.32)" filter="url(#pf-faceGlowFx)" />
          <ellipse cx={112 + eyeX} cy={96 + eyeY} rx={5.5} ry={8}    fill="url(#pf-eyeGrad)"      filter="url(#pf-faceGlowFx)" />
          <ellipse cx={110.5 + eyeX} cy={93 + eyeY} rx={2} ry={2.8}  fill="rgba(255,255,255,0.96)" />

          {/* Smile */}
          {isThinking ? (
            <>
              <path d="M 88 113 Q 100 113 112 113" stroke="rgba(255,225,120,0.75)" strokeWidth="2.2" strokeLinecap="round" fill="none" filter="url(#pf-faceGlowFx)" />
              <circle cx="86" cy="113" r="1.5" fill="rgba(255,200,80,0.65)" />
              <circle cx="114" cy="113" r="1.5" fill="rgba(255,200,80,0.65)" />
            </>
          ) : (
            <path
              d={mood === 'excited' ? 'M 82 110 Q 100 130 118 110' : 'M 85 111 Q 100 126 115 111'}
              stroke="rgba(255,230,120,0.96)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#pf-faceGlowFx)"
            />
          )}

          {/* Generating pulse ring */}
          {isGenerating && (
            <circle
              cx="100" cy="100" r="84"
              fill="none"
              stroke="rgba(233,30,140,0.35)"
              strokeWidth="1.5"
              style={{ animation: 'pulseSoft 1s ease-in-out infinite' }}
            />
          )}

          {/* Specular highlights */}
          <ellipse cx="72" cy="65" rx="22" ry="13" fill="url(#pf-spec1)" transform="rotate(-30 72 65)" />
          <ellipse cx="132" cy="138" rx="11" ry="7"  fill="url(#pf-spec2)" transform="rotate(18 132 138)" />
          <ellipse cx="64" cy="56"  rx="5"  ry="4"  fill="url(#pf-spec3)" transform="rotate(-22 64 56)" />

          {/* Rim */}
          <circle cx="100" cy="100" r="79.5" fill="none" stroke="rgba(255,255,255,0.36)" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="79"   fill="none" stroke="url(#pf-sphereMain)" strokeWidth="2" strokeOpacity="0.40" />

          {/* Neon rim accents */}
          <path d="M 22 88 Q 20 100 22 112"      stroke="rgba(0,224,255,0.50)"  strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M 170 115 Q 176 132 162 150"  stroke="rgba(255,0,128,0.38)"  strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  );
}

function SatelliteSphere({ color, sizePx, ox, oy, delay }) {
  return (
    <div style={{
      position: 'absolute',
      width: sizePx,
      height: sizePx,
      borderRadius: '50%',
      background: `radial-gradient(circle at 35% 32%, ${color}ff, ${color}66)`,
      boxShadow: `0 0 ${sizePx * 1.2}px ${sizePx * 0.5}px ${color}55, 0 0 ${sizePx * 0.5}px ${color}99`,
      top: '50%',
      left: '50%',
      transform: `translate(calc(-50% + ${ox}px), calc(-50% + ${oy}px))`,
      animation: `mascotFloat ${4.5 + parseFloat(delay) * 0.8}s ease-in-out ${delay} infinite`,
      pointerEvents: 'none',
    }} />
  );
}
