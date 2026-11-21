import React, { useEffect, useRef } from 'react';
import { ProjectDemoItem } from '../data/valenceData';

interface ProjectsSectionProps {
  onSelectProjectDemo?: (project: ProjectDemoItem) => void;
  onPrefillService?: (serviceTitle: string) => void;
}

const HEADING_WORDS = ['BUILT', 'TO', 'MAKE', 'AN', 'IMPRESSION.'];

const LIVE_PROJECT_LINKS = [
  {
    number: '01',
    label: 'herbunic.com',
    href: 'https://herbunic.com',
  },
  {
    number: '02',
    label: 'leapx.studio',
    href: 'https://leapx.studio',
  },
] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let isInView = false;
    let scrollRafId = 0;
    let pointerRafId = 0;
    let pendingPointerX = 0;
    let pendingPointerY = 0;

    // Immediate reveal if IntersectionObserver is unavailable or reduced motion is preferred
    if (reducedMotionQuery.matches || typeof IntersectionObserver === 'undefined') {
      section.classList.add('is-revealed');
      section.style.setProperty('--underline-progress', '1');
      section.style.setProperty('--projects-parallax', '0px');
    }

    const revealObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries, observer) => {
              if (entries[0]?.isIntersecting) {
                section.classList.add('is-revealed');
                observer.disconnect();
              }
            },
            { threshold: 0.16 }
          )
        : null;

    const viewportObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isInView = Boolean(entries[0]?.isIntersecting);
              if (isInView) {
                scheduleScrollUpdate();
              }
            },
            { rootMargin: '120px 0px 120px 0px', threshold: 0 }
          )
        : null;

    const updateScrollEffects = () => {
      scrollRafId = 0;
      if (reducedMotionQuery.matches) {
        section.style.setProperty('--underline-progress', '1');
        section.style.setProperty('--projects-parallax', '0px');
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Subtle background parallax shift on desktop
      const isDesktop = window.innerWidth >= 768;
      if (isDesktop) {
        const centerOffset = (vh * 0.5 - (rect.top + rect.height * 0.5)) / Math.max(1, vh);
        const clampedOffset = Math.max(-1, Math.min(1, centerOffset));
        section.style.setProperty('--projects-parallax', `${(clampedOffset * 26).toFixed(2)}px`);
      } else {
        section.style.setProperty('--projects-parallax', '0px');
      }

      // Smooth heading underline draw driven by scroll entrance progress
      const drawStart = vh * 0.92;
      const drawEnd = vh * 0.36;
      const rawDraw = (drawStart - rect.top) / Math.max(1, drawStart - drawEnd);
      const clampedDraw = Math.max(0, Math.min(1, rawDraw));
      section.style.setProperty('--underline-progress', clampedDraw.toFixed(3));
    };

    const scheduleScrollUpdate = () => {
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(updateScrollEffects);
      }
    };

    const handleScroll = () => {
      if (isInView) {
        scheduleScrollUpdate();
      }
    };

    // Ambient section pointer-tracking light (desktop fine pointer only)
    const applySectionPointer = () => {
      pointerRafId = 0;
      const rect = section.getBoundingClientRect();
      const localX = pendingPointerX - rect.left;
      const localY = pendingPointerY - rect.top;
      section.style.setProperty('--section-mx', `${localX.toFixed(1)}px`);
      section.style.setProperty('--section-my', `${localY.toFixed(1)}px`);
    };

    const handleSectionPointerMove = (e: MouseEvent) => {
      if (reducedMotionQuery.matches || !finePointerQuery.matches) return;
      pendingPointerX = e.clientX;
      pendingPointerY = e.clientY;
      section.classList.add('is-pointer-active');
      if (!pointerRafId) {
        pointerRafId = window.requestAnimationFrame(applySectionPointer);
      }
    };

    const handleSectionPointerLeave = () => {
      section.classList.remove('is-pointer-active');
    };

    // Card-level 3D tilt, pointer light & magnetic arrow (desktop fine pointer only)
    const cardCleanups: Array<() => void> = [];

    cardRefs.current.forEach((card) => {
      if (!card) return;
      let cardRafId = 0;
      let cx = 0;
      let cy = 0;

      const applyCardInteraction = () => {
        cardRafId = 0;
        const rect = card.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const relX = (cx - rect.left) / rect.width;
        const relY = (cy - rect.top) / rect.height;
        const centeredX = relX - 0.5; // -0.5 to 0.5
        const centeredY = relY - 0.5;

        const rotY = (centeredX * 7.5).toFixed(2);
        const rotX = (-centeredY * 6.5).toFixed(2);
        const magX = (centeredX * 8).toFixed(2);
        const magY = (centeredY * 6).toFixed(2);

        card.style.setProperty('--card-mx', `${(cx - rect.left).toFixed(1)}px`);
        card.style.setProperty('--card-my', `${(cy - rect.top).toFixed(1)}px`);
        card.style.setProperty('--card-rx', `${rotX}deg`);
        card.style.setProperty('--card-ry', `${rotY}deg`);
        card.style.setProperty('--arrow-mx', `${magX}px`);
        card.style.setProperty('--arrow-my', `${magY}px`);
      };

      const onMove = (e: MouseEvent) => {
        if (reducedMotionQuery.matches || !finePointerQuery.matches) return;
        cx = e.clientX;
        cy = e.clientY;
        if (!cardRafId) {
          cardRafId = window.requestAnimationFrame(applyCardInteraction);
        }
      };

      const onLeave = () => {
        if (cardRafId) {
          window.cancelAnimationFrame(cardRafId);
          cardRafId = 0;
        }
        card.style.setProperty('--card-rx', '0deg');
        card.style.setProperty('--card-ry', '0deg');
        card.style.setProperty('--arrow-mx', '0px');
        card.style.setProperty('--arrow-my', '0px');
      };

      card.addEventListener('mousemove', onMove, { passive: true });
      card.addEventListener('mouseleave', onLeave, { passive: true });

      cardCleanups.push(() => {
        if (cardRafId) window.cancelAnimationFrame(cardRafId);
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    revealObserver?.observe(section);
    viewportObserver?.observe(section);
    scheduleScrollUpdate();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
    section.addEventListener('mousemove', handleSectionPointerMove, { passive: true });
    section.addEventListener('mouseleave', handleSectionPointerLeave, { passive: true });

    return () => {
      revealObserver?.disconnect();
      viewportObserver?.disconnect();
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (pointerRafId) window.cancelAnimationFrame(pointerRafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleScrollUpdate);
      section.removeEventListener('mousemove', handleSectionPointerMove);
      section.removeEventListener('mouseleave', handleSectionPointerLeave);
      cardCleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="vl-projects-section"
      aria-labelledby="projects-heading"
    >
      {/* Ambient Technical Grid & Electric-Blue Radial Diffusion Layer */}
      <div className="vl-projects-bg" aria-hidden="true">
        <div className="vl-projects-grid" />
        <div className="vl-projects-orb-wrap">
          <div className="vl-projects-orb-primary" />
          <div className="vl-projects-orb-secondary" />
        </div>
        <div className="vl-projects-pointer-glow" />
      </div>

      <div className="vl-projects-inner">
        <header className="vl-projects-header">
          <div className="vl-projects-eyebrow">04. OUR WORK</div>

          <h2 id="projects-heading" className="vl-projects-heading">
            {HEADING_WORDS.map((word, idx) => (
              <span key={word} className="vl-projects-word-mask">
                <span
                  className="vl-projects-word"
                  style={{ transitionDelay: `${idx * 65}ms` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>

          <div className="vl-projects-underline-track" aria-hidden="true">
            <div className="vl-projects-underline-fill" />
          </div>
        </header>

        <div className="vl-projects-cards">
          {LIVE_PROJECT_LINKS.map((project, index) => (
            <div
              key={project.label}
              className="vl-project-card-slot"
              style={{ transitionDelay: `${160 + index * 120}ms` }}
            >
              <a
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="vl-project-card"
              >
                <div className="vl-project-meta">
                  <span className="vl-project-num">{project.number}</span>
                  <span className="vl-project-name">{project.label}</span>
                </div>

                <span className="vl-project-arrow-btn" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="vl-project-arrow-svg"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
