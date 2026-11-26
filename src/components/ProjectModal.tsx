import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Database, Download, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [activeQueryIdx, setActiveQueryIdx] = useState(0);

  useEffect(() => {
    setActiveQueryIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.projectTitle}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl p-5 sm:p-8 border border-slate-700/60"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-800">
              <div>
                <p className="font-mono-code text-xs tracking-[0.22em] text-teal-300 uppercase">
                  {project.indexLabel} — {project.sectionTitle}
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                  {project.projectTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full-Resolution Screenshot */}
            <div className="mt-6 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* KPIs */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl bg-slate-900/75 border border-slate-800 px-4 py-3"
                >
                  <div className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
                    {kpi.label}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-white">
                    {kpi.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Analytical Breakdown */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.details.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-slate-900/55 border border-slate-800/90 p-4"
                >
                  <h3 className="font-mono-code text-[11px] uppercase tracking-wider text-teal-300">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive SQL Case Study Explorer (only for SQL project) */}
            {project.sqlArtifacts && (
              <div className="mt-8 pt-6 border-t border-slate-800 space-y-5">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-300" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Interactive SQL Queries &amp; Actual Terminal Outputs
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.sqlArtifacts.queries.map((q, idx) => (
                    <button
                      key={q.title}
                      type="button"
                      onClick={() => setActiveQueryIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        activeQueryIdx === idx
                          ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
                          : 'bg-slate-900/70 text-slate-300 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      {q.title}
                    </button>
                  ))}
                </div>

                {project.sqlArtifacts.queries[activeQueryIdx] && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-2xl bg-slate-950/75 border border-slate-800 p-4">
                    <div>
                      <pre className="font-mono-code text-xs text-cyan-200 bg-slate-900/90 p-4 rounded-xl overflow-x-auto border border-slate-800 leading-relaxed">
                        {project.sqlArtifacts.queries[activeQueryIdx].sql}
                      </pre>
                      <p className="mt-3 text-xs text-slate-300">
                        {project.sqlArtifacts.queries[activeQueryIdx].caption}
                      </p>
                    </div>
                    <div className="rounded-xl overflow-hidden bg-slate-900 p-2 border border-slate-800 flex items-center justify-center">
                      <img
                        src={project.sqlArtifacts.queries[activeQueryIdx].outputImage}
                        alt={project.sqlArtifacts.queries[activeQueryIdx].title}
                        className="max-h-72 w-auto object-contain"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
                    <div className="font-mono-code text-[11px] uppercase tracking-wider text-cyan-300 mb-2">
                      Relational Schema DDL
                    </div>
                    <pre className="font-mono-code text-xs text-slate-200 overflow-x-auto leading-relaxed">
                      {project.sqlArtifacts.schemaSql}
                    </pre>
                  </div>
                  <div className="rounded-2xl bg-white p-4 flex flex-col justify-center">
                    <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-600 mb-2">
                      Entity-Relationship Diagram
                    </div>
                    <img
                      src={project.sqlArtifacts.erDiagram}
                      alt="Employees and Evaluations ER Diagram"
                      className="max-h-48 w-auto mx-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Footer Links */}
            <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full text-xs bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {project.downloadFile && (
                  <a
                    href={project.downloadFile.href}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-400/40 transition-colors"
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/15 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
