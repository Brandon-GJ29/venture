export default function Background() {
  return (
    <div className="fixed inset-0 bg-[#f9f9f9] overflow-hidden">

      {/* Ambient blob 1 — top left, primary-fixed-dim */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '45vw',
          height: '45vw',
          top: '-5%',
          left: '-10%',
          background: '#d2bbff',
          filter: 'blur(100px)',
          opacity: 0.5,
          mixBlendMode: 'multiply',
          animation: 'blob 18s ease-in-out infinite',
        }}
      />

      {/* Ambient blob 2 — bottom right, primary-fixed */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '40vw',
          height: '40vw',
          bottom: '-8%',
          right: '-8%',
          background: '#eaddff',
          filter: 'blur(90px)',
          opacity: 0.45,
          mixBlendMode: 'multiply',
          animation: 'blob 22s ease-in-out infinite reverse',
        }}
      />

      {/* Ambient blob 3 — center, tertiary-fixed */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '30vw',
          height: '30vw',
          top: '40%',
          left: '45%',
          background: '#ffdcc6',
          filter: 'blur(80px)',
          opacity: 0.3,
          mixBlendMode: 'multiply',
          animation: 'blob 14s ease-in-out infinite',
          animationDelay: '3s',
        }}
      />

    </div>
  );
}
