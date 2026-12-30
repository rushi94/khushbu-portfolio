import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { ArrowDownRight } from 'lucide-react';
import PortfolioHeader from '../components/PortfolioHeader';
import CaseStudyModal from '../components/CaseStudyModal';
import { PROJECTS, CONTACT_EMAIL, HERO_INTRODUCTION } from '../data/projects';
import type { Project } from '../types/project';
import { CapabilitiesSection, WorkSection, AboutSection, ContactFooter } from '../components/PortfolioSections';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

const HERO_HEADLINE_PREFIX = 'Designing calm, intuitive interfaces for ';
const HERO_HEADLINE_EMPHASIS = 'real-world';
const HERO_HEADLINE_SUFFIX = ' products.';
const HERO_HEADLINE = `${HERO_HEADLINE_PREFIX}${HERO_HEADLINE_EMPHASIS}${HERO_HEADLINE_SUFFIX}`;

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [typedHeadline, setTypedHeadline] = useState('');
  const [introProgress, setIntroProgress] = useState(() => window.location.hash === '#work' ? 1 : 0);
  const introHasCompleted = introProgress >= 1;
  const introProgressRef = useRef(0);
  const projectOpenerRef = useRef<HTMLElement | null>(null);
  const projectArtworkRectRef = useRef<DOMRect | null>(null);
  const shouldAnimateFromArtworkRef = useRef(false);
  const modalAnimationRef = useRef<Animation | null>(null);
  const modalClosingRef = useRef(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const [capRef, capVisible] = useRevealOnScroll();
  const [workRef, workVisible] = useRevealOnScroll();
  const [aboutRef, aboutOpen] = useRevealOnScroll();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const openProject = useCallback((project: Project, artworkElement: HTMLElement) => {
    projectOpenerRef.current = document.activeElement as HTMLElement;
    projectArtworkRectRef.current = artworkElement.getBoundingClientRect();
    shouldAnimateFromArtworkRef.current = true;
    modalClosingRef.current = false;
    setIsModalClosing(false);
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(async () => {
    if (modalClosingRef.current) return;
    modalClosingRef.current = true;
    setIsModalClosing(true);
    const modal = modalRef.current;
    const artwork = projectArtworkRectRef.current;
    const modalRect = modal?.getBoundingClientRect();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (modal && artwork && modalRect && !prefersReducedMotion) {
      const currentClipPath = window.getComputedStyle(modal).clipPath;
      const right = modalRect.right - artwork.right;
      const bottom = modalRect.bottom - artwork.bottom;
      const targetClipPath = `inset(${artwork.top - modalRect.top}px ${right}px ${bottom}px ${artwork.left - modalRect.left}px round 16px)`;
      modalAnimationRef.current?.cancel();
      const animation = modal.animate(
        [
          { clipPath: currentClipPath, opacity: 1 },
          { clipPath: targetClipPath, opacity: 0 },
        ],
        { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      );
      modalAnimationRef.current = animation;
      try {
        await animation.finished;
      } catch {
        // The animation may be canceled if another project is opened immediately.
      }
    }

    setSelectedProject(null);
    setIsModalClosing(false);
    modalClosingRef.current = false;
    projectArtworkRectRef.current = null;
    shouldAnimateFromArtworkRef.current = false;
    modalAnimationRef.current = null;
    projectOpenerRef.current?.focus();
  }, []);

  const goToNextProject = useCallback(() => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
    if (modalRef.current) modalRef.current.scrollTop = 0;
    setSelectedProject(nextProject);
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const modal = modalRef.current;
    const artworkRect = projectArtworkRectRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => modalCloseRef.current?.focus());

    if (modal && artworkRect && shouldAnimateFromArtworkRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      modalAnimationRef.current?.cancel();
      const modalRect = modal.getBoundingClientRect();
      const animation = modal.animate(
        [
          {
            clipPath: `inset(${artworkRect.top - modalRect.top}px ${modalRect.right - artworkRect.right}px ${modalRect.bottom - artworkRect.bottom}px ${artworkRect.left - modalRect.left}px round 16px)`,
            opacity: 0.98,
          },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 },
        ],
        { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' },
      );
      modalAnimationRef.current = animation;
    }
    shouldAnimateFromArtworkRef.current = false;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProject();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], audio[controls], [contenteditable="true"], [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => !element.hasAttribute('hidden') && element.getAttribute('aria-hidden') !== 'true');

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, closeProject]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleMenuEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleMenuEscape);
    return () => window.removeEventListener('keydown', handleMenuEscape);
  }, [mobileMenuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const input = document.createElement('input');
      input.value = CONTACT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  useEffect(() => {
    if (window.location.hash === '#work') {
      introProgressRef.current = 1;
      window.requestAnimationFrame(() => document.getElementById('work')?.scrollIntoView({ behavior: 'instant' }));
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      introProgressRef.current = 1;
      setIntroProgress(1);
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    let touchStartY = 0;

    const updateIntroProgress = (amount: number) => {
      const revealDistance = window.innerHeight * 0.15;
      const nextProgress = Math.min(
        Math.max(introProgressRef.current + amount / revealDistance, 0),
        1,
      );

      introProgressRef.current = nextProgress;
      setIntroProgress(nextProgress);

      if (nextProgress >= 1) {
        document.body.style.overflow = previousBodyOverflow;
        document.documentElement.style.overflow = previousHtmlOverflow;
        window.scrollTo(0, 0);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (introProgressRef.current >= 1) return;
      event.preventDefault();
      updateIntroProgress(event.deltaY);
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (introProgressRef.current >= 1) return;
      event.preventDefault();
      const touchY = event.touches[0]?.clientY ?? touchStartY;
      updateIntroProgress(touchStartY - touchY);
      touchStartY = touchY;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (introProgressRef.current >= 1) return;
      if (['ArrowDown', 'PageDown', ' ', 'End'].includes(event.key)) {
        event.preventDefault();
        updateIntroProgress(window.innerHeight * 0.1);
      }
      if (['ArrowUp', 'PageUp', 'Home'].includes(event.key)) {
        event.preventDefault();
        updateIntroProgress(window.innerHeight * -0.1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!introHasCompleted) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedHeadline(HERO_HEADLINE);
      return;
    }

    let characterIndex = 0;
    let typingTimeout: number | undefined;
    const typeNextCharacter = () => {
      characterIndex += 1;
      const character = HERO_HEADLINE[characterIndex - 1];
      setTypedHeadline(HERO_HEADLINE.slice(0, characterIndex));

      if (characterIndex >= HERO_HEADLINE.length) return;

      const naturalVariation = 24 + Math.random() * 18;
      const wordPause = character === ' ' ? 12 : 0;
      const punctuationPause = character === ',' ? 120 : character === '.' ? 300 : 0;
      typingTimeout = window.setTimeout(
        typeNextCharacter,
        naturalVariation + wordPause + punctuationPause,
      );
    };
    const startDelay = window.setTimeout(typeNextCharacter, 400);

    return () => {
      window.clearTimeout(startDelay);
      if (typingTimeout !== undefined) window.clearTimeout(typingTimeout);
    };
  }, [introHasCompleted]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] antialiased selection:bg-[#B45309]/15 selection:text-[#111827] overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Fonts & Tactile Motion Keyframes */}
      {/* Portfolio presentation styles are loaded from src/styles/portfolio.css. */}

      {/* ===================================================================== */}
      {/* 1. STICKY MINIMAL TOP NAV                                             */}
      {/* ===================================================================== */}
      <PortfolioHeader
        mobileMenuOpen={mobileMenuOpen}
        onToggleMenu={() => setMobileMenuOpen((previous) => !previous)}
        onCloseMenu={() => setMobileMenuOpen(false)}
      />

      <div
        className="logo-intro"
        style={{
          opacity: 1,
          pointerEvents: introProgress >= 0.98 ? 'none' : 'auto',
          visibility: introProgress >= 1 ? 'hidden' : 'visible',
        }}
        aria-hidden={introProgress >= 1}
      >
        <div
          className="logo-intro-mark"
          style={{
            transform: `scale(${1 + Math.pow(introProgress, 1.35) * 12})`,
            opacity: Math.max(0, 1 - introProgress * 1.18),
          }}
        >
          <img
            src="/assets/khushbu-badhiwala-logo.png"
            alt=""
            className="logo-intro-image"
          />
        </div>

        <button
          type="button"
          className="logo-intro-scroll"
          onClick={() => {
            introProgressRef.current = 1;
            setIntroProgress(1);
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
            window.scrollTo(0, 0);
          }}
        >
          <span>Scroll to explore</span>
          <ArrowDownRight className="w-4 h-4" />
        </button>
      </div>

      <main id="main-content" tabIndex={-1}>
        {/* =================================================================== */}
        {/* 2. REFINED EDITORIAL HERO                                           */}
        {/* =================================================================== */}
        <section className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-24 sm:pb-24 border-b border-[#E5E7EB]">
          <div className="max-w-6xl hero-animate">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#B45309] mb-4 sm:mb-5 inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#93315E]" aria-hidden="true" />
              UX/UI &amp; Graphics Designer — Toronto
            </p>
            <h1
              className="max-w-3xl font-editorial fluid-hero-title tracking-tight text-[#111827] mb-5 sm:mb-6"
              aria-label={HERO_HEADLINE}
            >
              <span aria-hidden="true">
                {typedHeadline.slice(0, HERO_HEADLINE_PREFIX.length)}
                {typedHeadline.length > HERO_HEADLINE_PREFIX.length && (
                  <em className="italic font-normal text-[#B45309]">
                    {typedHeadline.slice(
                      HERO_HEADLINE_PREFIX.length,
                      HERO_HEADLINE_PREFIX.length + HERO_HEADLINE_EMPHASIS.length,
                    )}
                  </em>
                )}
                {typedHeadline.slice(HERO_HEADLINE_PREFIX.length + HERO_HEADLINE_EMPHASIS.length)}
                {typedHeadline !== HERO_HEADLINE && (
                  <span className="typewriter-caret" aria-hidden="true" />
                )}
              </span>
            </h1>
            <p
              className="w-full text-sm sm:text-base lg:text-lg text-[#52525B] leading-relaxed mb-8 sm:mb-10"
            >
              {HERO_INTRODUCTION}
            </p>
            <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-[#93315E] text-white text-sm font-medium hover:bg-[#93315E]/90 hover:font-semibold transition-all duration-200"
              >
                View Selected Work
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 3. "WHAT I BRING TO PRODUCT TEAMS" (3-Pillar Section)               */}
        {/* =================================================================== */}
        <CapabilitiesSection sectionRef={capRef} isVisible={capVisible} />

        {/* =================================================================== */}
        {/* 4. 2-COLUMN FILTERABLE WORK GRID WITH IMPACT METRICS                */}
        {/* =================================================================== */}
        <WorkSection
          sectionRef={workRef}
          isVisible={workVisible}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          projects={filteredProjects}
          onOpenProject={openProject}
        />

        {/* =================================================================== */}
        {/* 5. ABOUT STRIP                                                      */}
        {/* =================================================================== */}
        <AboutSection sectionRef={aboutRef} isVisible={aboutOpen} />
      </main>

      {/* ===================================================================== */}
      {/* 6. COPY-TO-CLIPBOARD CONTACT FOOTER                                   */}
      {/* ===================================================================== */}
      <ContactFooter copied={copied} onCopyEmail={handleCopyEmail} />

      {/* ===================================================================== */}
      {/* 7. FULL-SCREEN CASE STUDY MODAL (with smooth enter/exit & ESC close)  */}
      {/* ===================================================================== */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          isClosing={isModalClosing}
          modalRef={modalRef}
          closeButtonRef={modalCloseRef}
          onClose={closeProject}
          onNextProject={goToNextProject}
        />
      )}
    </div>
  );
}