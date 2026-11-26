import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type ProjectItem, type SectionId } from './data/projects';
import { ExperienceCanvas } from './three/ExperienceCanvas';
import { sceneScrollState } from './three/scrollState';
import { Navbar } from './components/Navbar';
import { HeroOverlay } from './components/HeroOverlay';
import { ProjectSection } from './components/ProjectSection';
import { ProjectModal } from './components/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

const SECTION_ORDER: SectionId[] = ['hero', 'excel', 'sql', 'powerbi', 'tableau'];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      sceneScrollState.reducedMotion = media.matches;
    };
    syncMotion();
    media.addEventListener('change', syncMotion);

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      sceneScrollState.pointerX = nx;
      sceneScrollState.pointerY = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const ctx = gsap.context(() => {
      // Master continuous scroll progress driving the 3D camera & environments
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.65,
        onUpdate: (self) => {
          sceneScrollState.globalProgress = self.progress;
          sceneScrollState.sectionFloat = self.progress * (SECTION_ORDER.length - 1);
        },
      });

      // Active section tracking for Navbar & vertical dot indicator
      SECTION_ORDER.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      media.removeEventListener('change', syncMotion);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  const handleNavigate = (id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: sceneScrollState.reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div ref={containerRef} className="relative min-h-screen w-full text-slate-100">
      {/* Persistent 3D Analytical World */}
      <ExperienceCanvas activeSection={activeSection} />

      {/* Minimal Floating Navigation + Right Progress Dots */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* 5 Full-Screen Analytical Sections */}
      <main className="relative z-10">
        <HeroOverlay onExplore={handleNavigate} />

        {PROJECTS.map((project, idx) => (
          <ProjectSection
            key={project.id}
            project={project}
            sectionIndex={idx + 1}
            onSelectProject={setSelectedProject}
          />
        ))}
      </main>

      {/* Subtle Bottom Attribution Bar */}
      <footer className="relative z-10 border-t border-slate-800/60 bg-slate-950/60 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span className="font-display tracking-wider text-slate-200">
            VISHAL PAWAR • BUSINESS &amp; DATA ANALYTICS PORTFOLIO
          </span>
          <span className="font-mono-code text-[11px] text-slate-400">
            Business Analyst • Data Analyst • MIS Executive • Reporting &amp; Operations
          </span>
        </div>
      </footer>

      {/* Detailed Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
