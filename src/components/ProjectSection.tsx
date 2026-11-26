import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Download } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

const ACCENT_STYLES: Record<
  string,
  {
    eyebrow: string;
    border: string;
    button: string;
    glow: string;
    pill: string;
  }
> = {
  emerald: {
    eyebrow: 'text-emerald-300',
    border: 'border-emerald-400/25 hover:border-emerald-400/50',
    button:
      'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border-emerald-400/40',
    glow: 'shadow-[0_30px_90px_-20px_rgba(16,185,129,0.28)]',
    pill: 'bg-emerald-500/10 text-emerald-200 border-emerald-400/25',
  },
  cyan: {
    eyebrow: 'text-cyan-300',
    border: 'border-cyan-400/25 hover:border-cyan-400/50',
    button: 'bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border-cyan-400/40',
    glow: 'shadow-[0_30px_90px_-20px_rgba(6,182,212,0.28)]',
    pill: 'bg-cyan-500/10 text-cyan-200 border-cyan-400/25',
  },
  amber: {
    eyebrow: 'text-amber-300',
    border: 'border-amber-400/25 hover:border-amber-400/50',
    button:
      'bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border-amber-400/40',
    glow: 'shadow-[0_30px_90px_-20px_rgba(245,158,11,0.25)]',
    pill: 'bg-amber-500/10 text-amber-200 border-amber-400/25',
  },
  orange: {
    eyebrow: 'text-orange-300',
    border: 'border-orange-400/25 hover:border-orange-400/50',
    button:
      'bg-orange-500/15 hover:bg-orange-500/25 text-orange-200 border-orange-400/40',
    glow: 'shadow-[0_30px_90px_-20px_rgba(249,115,22,0.26)]',
    pill: 'bg-orange-500/10 text-orange-200 border-orange-400/25',
  },
};

export function ProjectSection({
  project,
  sectionIndex,
  onSelectProject,
}: {
  project: ProjectItem;
  sectionIndex: number;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const styles = ACCENT_STYLES[project.accentColor] ?? ACCENT_STYLES.cyan;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 6, ry: nx * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id={project.id}
      data-section-index={sectionIndex}
      className="relative min-h-screen w-full flex items-center px-6 sm:px-10 lg:px-16 py-24 overflow-hidden"
    >
      {/* Subtle oversized HTML backdrop echo for WebGL fallback & extra depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display font-bold tracking-tighter text-[18vw] leading-none text-white/[0.025] -z-10"
      >
        {project.backdropWord}
      </div>

      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        {/* LEFT SIDE — Structured Analytical Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-5 z-10"
        >
          <div>
            <p
              className={`font-mono-code text-xs tracking-[0.24em] uppercase ${styles.eyebrow}`}
            >
              {project.indexLabel}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-white">
              {project.sectionTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium">
              {project.subtitle}
            </p>
          </div>

          {/* Concise Project Overview */}
          <div className="glass-panel rounded-2xl p-5 space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold text-white tracking-wide">
                {project.projectTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
              {project.summary}
            </p>

            {/* Real KPI Highlights */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {project.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl bg-slate-950/60 border border-slate-800/80 px-3 py-2"
                >
                  <div className="text-[10px] font-mono-code uppercase tracking-wider text-slate-400">
                    {kpi.label}
                  </div>
                  <div className="text-sm sm:text-base font-display font-semibold text-slate-100 mt-0.5">
                    {kpi.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Structured Analytical Details */}
            <dl className="space-y-2.5 pt-2 border-t border-slate-800/80 text-xs">
              {project.details.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono-code uppercase tracking-wider text-[10px] text-slate-400">
                    {item.label}
                  </dt>
                  <dd className="text-slate-200/90 leading-relaxed mt-0.5">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Tools */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${styles.pill}`}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE — Floating 3D-Perspective Glass Display Frame */}
        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 perspective-frame z-10"
        >
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry - 3}deg)`,
              transition: 'transform 220ms ease-out',
            }}
            className={`glass-panel rounded-3xl p-3 sm:p-4 border transition-colors ${styles.border} ${styles.glow}`}
          >
            {/* Window Top Chrome */}
            <div className="flex items-center justify-between px-2 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80" />
              </div>
              <span className="font-mono-code text-[11px] text-slate-400 truncate max-w-[240px] sm:max-w-none">
                {project.projectTitle}
              </span>
              <span className={`font-mono-code text-[10px] uppercase ${styles.eyebrow}`}>
                {project.navLabel}
              </span>
            </div>

            {/* Real Project Screenshot */}
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-slate-950 border border-white/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                loading="lazy"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                <span className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900/90 text-white border border-white/15">
                  Click to inspect full resolution
                </span>
              </div>
            </button>

            {/* Action Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase border transition-all cursor-pointer ${styles.button}`}
              >
                <span>VIEW PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {project.downloadFile && (
                  <a
                    href={project.downloadFile.href}
                    download
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{project.downloadFile.label}</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
