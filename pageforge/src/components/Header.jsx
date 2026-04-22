import { motion } from 'framer-motion';

const NAV_LINKS = ['Ejemplos', 'Precios', 'Docs', 'Blog'];
const ease = [0.16, 1, 0.3, 1];

export default function Header() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-16"
      style={{
        background: 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.4)',
        boxShadow: '0 20px 50px rgba(124,58,237,0.05)',
      }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1, ease }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center border border-white/40"
          style={{ background: 'linear-gradient(135deg, #630ed4, #d2bbff)', boxShadow: '0 4px 16px rgba(99,14,212,0.3)' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L14 8L20 10L14 12L12 18L10 12L4 10L10 8L12 2Z" fill="white" />
          </svg>
        </div>
        <span className="text-[17px] font-black text-[#1a1c1c] tracking-[-0.03em]">
          PageForge
        </span>
      </div>

      {/* Nav links */}
      <nav className="hidden md:flex items-center gap-1">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            className="px-3 py-1.5 rounded-xl text-[13px] text-[#5a5e69] font-medium tracking-[0.01em] transition-all duration-200 hover:text-[#1a1c1c] hover:bg-white/50"
          >
            {link}
          </a>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <a
          href="#"
          className="hidden md:block text-[13px] text-[#5a5e69] font-medium transition-colors duration-200 hover:text-[#1a1c1c]"
        >
          Iniciar sesión
        </a>
        <div className="h-4 w-px bg-[#ccc3d8] mx-1" />
        <button
          className="btn-primary rounded-xl px-4 py-2 text-[13px] font-medium tracking-[0.01em]"
        >
          Registrarse
        </button>
      </div>
    </motion.header>
  );
}
