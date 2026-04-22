# PageForge 🪄

> Describe tu marca con palabras. La IA crea tu sitio, tú eliges el dominio.

## Stack

- **React 18** + Vite
- **Tailwind CSS v3** — con utilidades custom `glass`, `btn-glass`, `text-gradient`
- **Framer Motion** — para animaciones avanzadas (disponible, úsalo en extensiones)
- **DM Sans / DM Serif Display / DM Mono** — tipografía desde Google Fonts

## Setup

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

## Estructura

```
src/
├── components/
│   ├── Background.jsx        # Orbs animados + cursor glow + estrellas
│   ├── AIMascot.jsx          # Mascota SVG con parpadeo y moods
│   ├── PromptBar.jsx         # Input principal con sugerencias
│   ├── Header.jsx            # Nav con glass morphism
│   ├── FeaturePills.jsx      # Feature chips de confianza
│   ├── GenerationModal.jsx   # Steps de generación animados
│   └── PreviewResult.jsx     # Preview + selector de dominio
├── App.jsx                   # Orquestador principal de vistas
├── main.jsx                  # Entry point
└── index.css                 # Variables CSS + utilities glass
```

## Vistas / Flujo

1. **HOME** — Mascota + prompt bar
2. **GENERATING** — Modal con pasos animados
3. **PREVIEW** — Preview del sitio + panel de edición + selector de dominio

## Personalización

### Colores del tema (en `index.css`)
```css
--orb-violet: #7b5ea7;
--orb-indigo: #3d5afe;
--orb-cyan: #00bcd4;
```

### Sugerencias del prompt (en `PromptBar.jsx`)
```js
const SUGGESTIONS = [
  'Portfolio de fotógrafo creativo',
  ...
]
```

### Precios (en `PreviewResult.jsx`)
Ajusta el `$9/mes` y los features incluidos.

## Próximos pasos

- [ ] Conectar con Anthropic API para generación real
- [ ] Integrar Stripe para cobros
- [ ] API de dominios (Namecheap, Cloudflare)
- [ ] Deploy en Vercel/Netlify con preview automático
- [ ] Auth con Supabase o Clerk
