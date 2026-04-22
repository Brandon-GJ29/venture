/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"DM Mono"', 'monospace'],
      },
      colors: {
        primary:              '#630ed4',
        'primary-container':  '#7c3aed',
        'primary-fixed':      '#eaddff',
        'primary-fixed-dim':  '#d2bbff',
        'inverse-primary':    '#d2bbff',
        secondary:            '#5a5e69',
        'on-surface':         '#1a1c1c',
        'on-surface-variant': '#4a4455',
        surface:              '#f9f9f9',
        outline:              '#7b7487',
        'outline-variant':    '#ccc3d8',
        'surface-container':          '#eeeeee',
        'surface-container-low':      '#f3f3f4',
        'surface-container-lowest':   '#ffffff',
      },
      backdropBlur: {
        xs:   '2px',
        '3xl': '64px',
        '4xl': '96px',
      },
      animation: {
        float:            'float 6s ease-in-out infinite',
        'float-slow':     'float 9s ease-in-out infinite',
        'float-fast':     'float 4s ease-in-out infinite',
        blob:             'blob 12s ease-in-out infinite',
        'blob-slow':      'blob 18s ease-in-out infinite',
        shimmer:          'shimmer 3s ease-in-out infinite',
        blink:            'blink 3s ease-in-out infinite',
        breathe:          'breathe 4s ease-in-out infinite',
        'spin-slow':      'spin 8s linear infinite',
        'pulse-soft':     'pulseSoft 3s ease-in-out infinite',
        'slide-up':       'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in':        'fadeIn 1s ease forwards',
        'ring-rotate':    'ringRotate 6s linear infinite',
        'progress-slide': 'progressSlide 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%':       { transform: 'translateY(-14px) rotate(1deg)' },
          '66%':       { transform: 'translateY(-7px) rotate(-1deg)' },
        },
        blob: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%', transform: 'scale(1)' },
          '25%':       { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%', transform: 'scale(1.05)' },
          '50%':       { borderRadius: '50% 60% 40% 50% / 70% 30% 60% 40%', transform: 'scale(0.95)' },
          '75%':       { borderRadius: '40% 70% 60% 30% / 40% 50% 60% 50%', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%, 100%': { opacity: 0.4 },
          '50%':       { opacity: 1 },
        },
        blink: {
          '0%, 90%, 100%': { scaleY: 1 },
          '95%':            { scaleY: 0.05 },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':       { transform: 'scale(1.03)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 0.6, transform: 'scale(1)' },
          '50%':       { opacity: 1,   transform: 'scale(1.08)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        ringRotate: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        progressSlide: {
          from: { transform: 'translateX(-100%)' },
          to:   { transform: 'translateX(200%)' },
        },
        eyeShimmer: {
          '0%, 100%': { opacity: 0.35 },
          '50%':       { opacity: 0.85 },
        },
        mascotFloat: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '30%':       { transform: 'translateY(-12px) rotate(0.8deg)' },
          '60%':       { transform: 'translateY(-6px) rotate(-0.6deg)' },
        },
        auraGlow: {
          '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
          '50%':       { opacity: 1,   transform: 'scale(1.12)' },
        },
      },
      boxShadow: {
        glass:        '0 8px 32px rgba(99,14,212,0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
        'glass-lg':   '0 24px 64px rgba(99,14,212,0.08), inset 0 1px 0 rgba(255,255,255,0.95)',
        glow:         '0 0 40px rgba(99,14,212,0.15)',
        'glow-strong':'0 0 80px rgba(99,14,212,0.25)',
        'inner-glow': 'inset 0 0 30px rgba(210,187,255,0.15)',
        primary:      '0 4px 16px rgba(99,14,212,0.25)',
        'primary-lg': '0 8px 32px rgba(99,14,212,0.35)',
      },
    },
  },
  plugins: [],
}
