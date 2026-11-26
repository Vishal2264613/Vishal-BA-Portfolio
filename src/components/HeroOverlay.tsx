import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO_COPY, type SectionId } from '../data/projects';

/**
 * Hero character image with:
 * - radial-gradient CSS mask that dissolves the studio blue backdrop into transparency
 * - mouse-reactive 2.5D parallax tilt
 * - subtle floating animation
 */
function CharacterPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const handleMove = (e: PointerEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;   // -1 … 1
      const dy = (e.clientY - cy) / cy;   // -1 … 1
      el.style.transform = `perspective(900px) rotateY(${dx * 8}deg) rotateX(${-dy * 5}deg) translateZ(0)`;
    };
    const reset = () => {
      el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-end justify-center w-full h-full"
      style={{ minHeight: '460px' }}
    >
      {/* Soft teal glow disc behind character */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 65% at 50% 62%, rgba(20,184,166,0.28) 0%, rgba(56,189,248,0.10) 45%, transparent 72%)',
        }}
      />

      {/* Thin analytical orbit ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="absolute pointer-events-none"
        style={{
          width: '340px',
          height: '340px',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -44%)',
          border: '1px solid rgba(45,212,191,0.28)',
          borderRadius: '50%',
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="absolute pointer-events-none"
        style={{
          width: '400px',
          height: '400px',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -44%) rotateX(68deg)',
          border: '1px solid rgba(56,189,248,0.18)',
          borderRadius: '50%',
        }}
      />

      {/* Character portrait with CSS mask to dissolve the studio blue BG */}
      <div
        ref={containerRef}
        style={{
          transition: 'transform 180ms ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <img
            src="/images/character-reference.png"
            alt="Vishal Pawar — 3D Business Analyst Character"
            draggable={false}
            style={{
              width: 'clamp(280px, 32vw, 460px)',
              height: 'auto',
              display: 'block',
              filter: 'drop-shadow(0 32px 64px rgba(14,165,233,0.40)) drop-shadow(0 8px 24px rgba(0,0,0,0.60))',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          />
          {/* Subtle bottom reflection ghost */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '-18px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '55%',
              height: '18px',
              background:
                'radial-gradient(ellipse 100% 100% at 50% 0%, rgba(20,184,166,0.22), transparent 80%)',
              filter: 'blur(6px)',
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function HeroOverlay({
  onExplore,
}: {
  onExplore: (id: SectionId) => void;
}) {
  return (
    <section
      id="hero"
      data-section-index="0"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-24 pb-8 overflow-hidden"
    >
      {/* Subtle radial spotlight behind center 3D character */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(20, 184, 166, 0.14) 0%, rgba(15, 23, 42, 0.25) 38%, transparent 70%)',
        }}
      />

      {/* Main 3-Column Hero Composition (Center left clear for 3D Character) */}
      <div className="my-auto mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 text-left z-10"
        >
          <p className="font-mono-code text-xs sm:text-sm tracking-[0.26em] text-teal-300/90 uppercase mb-3">
            {HERO_COPY.leftEyebrow}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[0.94] text-white">
            <span className="block">{HERO_COPY.firstName}</span>
            <span className="block bg-gradient-to-r from-slate-100 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
              {HERO_COPY.lastName}
            </span>
          </h1>
          <p className="mt-5 max-w-sm text-sm sm:text-base text-slate-300/90 leading-relaxed">
            {HERO_COPY.leftSupport}
          </p>
        </motion.div>

        {/* CENTER — Your 3D Character Portrait */}
        <div className="lg:col-span-4 flex items-center justify-center min-h-[320px] sm:min-h-[400px] lg:min-h-[520px]">
          <CharacterPortrait />
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 text-left lg:text-right z-10"
        >
          <p className="font-mono-code text-xs sm:text-sm tracking-[0.26em] text-cyan-300/90 uppercase mb-3">
            {HERO_COPY.rightEyebrow}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[0.96] text-white">
            <span className="block">{HERO_COPY.roleLineOne}</span>
            <span className="block text-teal-300">{HERO_COPY.roleLineTwo}</span>
          </h2>
          <p className="mt-5 lg:ml-auto max-w-sm text-sm sm:text-base text-slate-300/90 leading-relaxed">
            {HERO_COPY.rightSupport}
          </p>
          <div className="mt-5 flex flex-wrap lg:justify-end gap-1.5">
            {HERO_COPY.targetRoles.map((role) => (
              <span
                key={role}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium text-slate-300 bg-slate-900/60 border border-slate-700/60 backdrop-blur-md"
              >
                {role}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* BOTTOM SCROLL CUE */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="mx-auto flex flex-col items-center z-10"
      >
        <button
          type="button"
          onClick={() => onExplore('excel')}
          className="group flex flex-col items-center gap-2 text-xs font-mono-code tracking-[0.25em] text-slate-300/80 hover:text-teal-300 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2">
            {HERO_COPY.scrollCue}
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-teal-300" />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
