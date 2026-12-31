import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { ArrowDownRight } from 'lucide-react';
import PortfolioHeader from '../components/PortfolioHeader';
import CaseStudyModal from '../components/CaseStudyModal';
import { HOME_PROJECTS, CONTACT_EMAIL, HERO_INTRODUCTION } from '../data/projects';
import type { Project } from '../types/project';
import { CapabilitiesSection, WorkSection, AboutSection, ContactFooter } from '../components/PortfolioSections';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { rememberIntroSeen, shouldSkipIntro } from '../hooks/introSeen';

const HERO_HEADLINE_PREFIX = 'Designing calm, intuitive interfaces for ';
const HERO_HEADLINE_EMPHASIS = 'real-world';
const HERO_HEADLINE_SUFFIX = ' products.';
const HERO_HEADLINE = `${HERO_HEADLINE_PREFIX}${HERO_HEADLINE_EMPHASIS}${HERO_HEADLINE_SUFFIX}`;
const HEADLINE_PARTS = [
  { text: HERO_HEADLINE_PREFIX, start: 0, emphasized: false },
  { text: HERO_HEADLINE_EMPHASIS, start: HERO_HEADLINE_PREFIX.length, emphasized: true },
  { text: HERO_HEADLINE_SUFFIX, start: HERO_HEADLINE_PREFIX.length + HERO_HEADLINE_EMPHASIS.length, emphasized: false },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [introProgress, setIntroProgress] = useState(() => shouldSkipIntro() ? 1 : 0);
  const [typedCharacters, setTypedCharacters] = useState(0);
  const introHasCompleted = introProgress >= 1;
  const introProgressRef = useRef(0);
  const projectOpenerRef = useRef<HTMLElement | null>(null);
  const projectArtworkRectRef = useRef<DOMRect | null>(null);
  const shouldAnimateFromArtworkRef = useRef(false);
  const modalAnimationRef = useRef<Animation | null>(null);
  const modalClosingRef = useRef(false);
  const modalFocusFrameRef = useRef(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const [capRef, capVisible] = useRevealOnScroll();
  const [workRef, workVisible] = useRevealOnScroll();
  const [aboutRef, aboutOpen] = useRevealOnScroll();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return HOME_PROJECTS;
    return HOME_PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    if (introHasCompleted) rememberIntroSeen();
  }, [introHasCompleted]);

  useEffect(() => {
    if (!introHasCompleted) {
      setTypedCharacters(0);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedCharacters(HERO_HEADLINE.length);
      return;
    }

    setTypedCharacters(0);
    const interval = window.setInterval(() => {
      setTypedCharacters((current) => {
        if (current >= HERO_HEADLINE.length) {
          window.clearInterval(interval);
          return current;
        }
        return current + 1;
      });
    }, 42);

    return () => window.clearInterval(interval);
  }, [introHasCompleted]);

  const isTypingHeadline = typedCharacters < HERO_HEADLINE.length;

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
    // A late opening frame must not take focus back from the opener.
    window.cancelAnimationFrame(modalFocusFrameRef.current);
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

  useEffect(() => {
    if (!selectedProject) return;
    const modal = modalRef.current;
    const artworkRect = projectArtworkRectRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalFocusFrameRef.current = window.requestAnimationFrame(() => {
      modalCloseRef.current?.focus();
    });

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

  const handleCopyEmail = async () => {
    let copiedSuccessfully = false;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      copiedSuccessfully = true;
    } catch {
      const previouslyFocusedElement = document.activeElement as HTMLElement | null;
      const input = document.createElement('input');
      input.value = CONTACT_EMAIL;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      try {
        copiedSuccessfully = document.execCommand('copy');
      } catch {
        copiedSuccessfully = false;
      }
      document.body.removeChild(input);
      previouslyFocusedElement?.focus();
    }
    setCopied(copiedSuccessfully);
    if (copiedSuccessfully) window.setTimeout(() => setCopied(false), 2200);
  };

  const dismissIntro = useCallback((focusMain = false) => {
    introProgressRef.current = 1;
    setIntroProgress(1);
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    window.scrollTo(0, 0);
    if (focusMain) {
      window.requestAnimationFrame(() => {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      });
    }
  }, []);

  useEffect(() => {
    if (shouldSkipIntro()) {
      introProgressRef.current = 1;
      const sectionId = window.location.hash.slice(1);
      if (sectionId) {
        window.requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' }));
      }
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
    // Set by the swipe that opens the intro, so the rest of it does not scroll past the hero.
    let holdSwipe = false;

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
        window.requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }));
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (introProgressRef.current >= 1) return;
      event.preventDefault();
      updateIntroProgress(event.deltaY);
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
      holdSwipe = false;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (introProgressRef.current >= 1) {
        if (holdSwipe) event.preventDefault();
        return;
      }
      holdSwipe = true;
      event.preventDefault();
      const touchY = event.touches[0]?.clientY ?? touchStartY;
      updateIntroProgress(touchStartY - touchY);
      touchStartY = touchY;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (introProgressRef.current >= 1) return;
      if (event.key === 'Escape') {
        dismissIntro(true);
        return;
      }
      const target = event.target;
      const isSpaceTargetInteractive = target instanceof Element && Boolean(target.closest(
        'button, a[href], input, select, textarea, [role="button"], [contenteditable="true"]',
      ));
      if (event.key === ' ' && isSpaceTargetInteractive) return;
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
  }, [dismissIntro]);

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#111827] antialiased selection:bg-[#B45309]/15 selection:text-[#111827]">
      <a href="#main-content" className="skip-link" onClick={(event) => { event.preventDefault(); dismissIntro(true); }}>
        Skip to main content
      </a>

      {/* Kept outside the inert wrapper so its button stays clickable. */}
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
          onClick={() => dismissIntro(true)}
        >
          <span>Scroll to explore</span>
          <ArrowDownRight className="w-4 h-4" />
        </button>
      </div>

      <div inert={!introHasCompleted}>
      {/* Fonts & Tactile Motion Keyframes */}
      {/* Portfolio presentation styles are loaded from src/styles/portfolio.css. */}

      {/* ===================================================================== */}
      {/* 1. STICKY MINIMAL TOP NAV                                             */}
      {/* ===================================================================== */}
      <PortfolioHeader
        ready={introHasCompleted}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMenu={() => setMobileMenuOpen((previous) => !previous)}
        onCloseMenu={closeMobileMenu}
      />

      <main id="main-content" tabIndex={-1}>
        {/* =================================================================== */}
        {/* 2. REFINED EDITORIAL HERO                                           */}
        {/* =================================================================== */}
        <section className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-24 sm:pb-24 border-b border-[#E5E7EB]">
          <div className="max-w-6xl hero-animate">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#93315E] mb-4 sm:mb-5 inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#93315E]" aria-hidden="true" />
              UX/UI &amp; Graphic Designer · Toronto
            </p>
            <h1
              className="heading-1 max-w-5xl text-balance font-display fluid-hero-title tracking-tight text-[#111827] mb-5 sm:mb-6"
            >
              <span className="sr-only">{HERO_HEADLINE}</span>
              <span aria-hidden="true">
                {/* Untyped text is rendered invisibly so the page does not shift while typing. */}
                {HEADLINE_PARTS.map(({ text, start, emphasized }) => {
                  const typedInPart = Math.min(Math.max(typedCharacters - start, 0), text.length);
                  const hasCursor = isTypingHeadline && typedCharacters >= start && typedCharacters < start + text.length;
                  const content = (
                    <>
                      {text.slice(0, typedInPart)}
                      {hasCursor && <span className="typewriter-cursor" />}
                      <span className="invisible">{text.slice(typedInPart)}</span>
                    </>
                  );
                  return emphasized
                    ? <em key={start} className="whitespace-nowrap italic font-normal text-[#93315E]">{content}</em>
                    : <span key={start}>{content}</span>;
                })}
              </span>
            </h1>
            <p
              className="w-full text-sm sm:text-base lg:text-lg text-[#52525B] leading-relaxed mb-8 sm:mb-10"
            >
              {HERO_INTRODUCTION}
            </p>
            <div className="flex flex-col lg:flex-row items-stretch sm:items-start lg:items-center gap-8 lg:gap-12">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-[#93315E] text-white text-sm font-medium hover:bg-[#93315E]/90 hover:font-semibold transition-all duration-200"
              >
                View Selected Work
                <ArrowDownRight className="w-4 h-4" />
              </a>
              {/* Experience shares the button's row, so it reads as part of the introduction. */}
              <dl className="flex flex-col sm:flex-row gap-4 sm:gap-8 lg:gap-10">
                {[
                  { figure: '6+', label: 'Years of experience' },
                  { figure: '20+', label: 'Graphic, interface and website projects' },
                  { figure: 'B2B', label: 'Industries, from design to delivery' },
                ].map(({ figure, label }) => (
                  <div key={figure} className="flex flex-row-reverse items-center justify-end gap-3">
                    <dt className="text-sm sm:text-[13px] leading-snug text-[#52525B] sm:max-w-36">{label}</dt>
                    <dd className="w-16 shrink-0 sm:w-auto font-display italic text-4xl lg:text-[2.75rem] leading-none text-[#93315E]">{figure}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 4. FILTERABLE WORK: FEATURED ROWS, THEN TILES                       */}
        {/* =================================================================== */}
        <WorkSection
          sectionRef={workRef}
          isVisible={workVisible}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          projects={filteredProjects}
          onOpenProject={openProject}
        />

        <CapabilitiesSection sectionRef={capRef} isVisible={capVisible} />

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
        />
      )}
      </div>
    </div>
  );
}