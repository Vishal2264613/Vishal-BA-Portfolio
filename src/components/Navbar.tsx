import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SectionId } from '../data/projects';

interface NavItem {
  id: SectionId;
  label: string;
  code: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', code: '00' },
  { id: 'excel', label: 'Excel', code: '01' },
  { id: 'sql', label: 'SQL', code: '02' },
  { id: 'powerbi', label: 'Power BI', code: '03' },
  { id: 'tableau', label: 'Tableau', code: '04' },
];

export function Navbar({
  activeSection,
  onNavigate,
}: {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Top Floating Minimal Navigation */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="mx-auto max-w-7xl flex items-center justify-between glass-pill rounded-full px-5 py-2.5 pointer-events-auto"
        >
          <button
            type="button"
            onClick={() => handleClick('hero')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.85)] group-hover:scale-110 transition-transform" />
            <span className="font-display text-sm sm:text-base font-semibold tracking-[0.18em] text-slate-100">
              VISHAL PAWAR
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleClick(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all cursor-pointer ${
                      isActive
                        ? 'bg-teal-400/15 text-teal-200 border border-teal-400/35 shadow-[0_0_18px_rgba(20,184,166,0.18)]'
                        : 'text-slate-300/80 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-1.5 rounded-full text-slate-200 hover:bg-white/10 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden mt-2 mx-auto max-w-7xl glass-panel rounded-2xl p-3 pointer-events-auto">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleClick(item.id)}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-teal-400/15 text-teal-200 border border-teal-400/30'
                          : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-code text-xs text-slate-500">{item.code}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </header>

      {/* Vertical Section Progress Indicator (Right Edge) */}
      <aside
        aria-label="Section progress"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClick(item.id)}
              className="group flex items-center gap-3 py-0.5 cursor-pointer"
              aria-label={`Jump to ${item.label}`}
            >
              <span
                className={`text-[11px] font-mono-code tracking-widest uppercase transition-all ${
                  isActive
                    ? 'text-teal-300 opacity-100 translate-x-0'
                    : 'text-slate-400 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 h-7 bg-teal-400 shadow-[0_0_14px_rgba(45,212,191,0.85)]'
                    : 'w-2 h-2 bg-slate-500/60 group-hover:bg-slate-300 group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
