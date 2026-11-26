import type { SectionId } from '../data/projects';

const ACCENT_BY_SECTION: Record<SectionId, string> = {
  hero: 'radial-gradient(circle at 50% 45%, rgba(20, 184, 166, 0.22), rgba(15, 23, 42, 0.8) 45%, #030712 80%)',
  excel: 'radial-gradient(circle at 65% 45%, rgba(16, 185, 129, 0.22), rgba(15, 23, 42, 0.85) 50%, #030712 82%)',
  sql: 'radial-gradient(circle at 65% 45%, rgba(6, 182, 212, 0.22), rgba(15, 23, 42, 0.85) 50%, #030712 82%)',
  powerbi: 'radial-gradient(circle at 65% 45%, rgba(245, 158, 11, 0.18), rgba(15, 23, 42, 0.85) 50%, #030712 82%)',
  tableau: 'radial-gradient(circle at 65% 45%, rgba(249, 115, 22, 0.2), rgba(15, 23, 42, 0.85) 50%, #030712 82%)',
};

export function WebGLFallback({ activeSection }: { activeSection: SectionId }) {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none transition-all duration-700"
      style={{ background: ACCENT_BY_SECTION[activeSection] }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
}
