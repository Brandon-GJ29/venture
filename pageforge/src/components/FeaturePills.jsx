import { motion } from 'framer-motion';
import { Zap, Palette, Globe, Rocket } from 'lucide-react';

const FEATURES = [
  { icon: Zap,     label: 'Generado en segundos' },
  { icon: Palette, label: 'Diseño personalizado'  },
  { icon: Globe,   label: 'Dominio incluido'       },
  { icon: Rocket,  label: 'Deploy automático'      },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.6 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function FeaturePills() {
  return (
    <motion.div
      className="flex flex-wrap justify-center gap-2"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {FEATURES.map(({ icon: Icon, label }, i) => (
        <motion.div
          key={i}
          className="flex items-center gap-2 px-4 py-2 rounded-full"
          style={{
            background: 'rgba(255,255,255,0.7)',
            border: '1px solid rgba(255,255,255,0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 2px 8px rgba(99,14,212,0.04)',
          }}
          variants={item}
        >
          <Icon size={13} className="text-primary" />
          <span className="text-[#5a5e69] text-xs font-medium tracking-[0.02em]">{label}</span>
        </motion.div>
      ))}
    </motion.div>
  );
}
