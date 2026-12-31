import { useRef, type MouseEvent, type RefObject } from 'react';
import { X } from 'lucide-react';
import BeforeAfterNotes from './BeforeAfterNotes';
import KeyDecisions from './KeyDecisions';
import CaseStudyMedia from './CaseStudyMedia';
import { AppLink, useAppRouter } from '../routing/AppRouter';
import { getFinishedGallery } from '../content/case-study-schema';
import type { Project } from '../types/project';

interface CaseStudyModalProps {
  project: Project;
  isClosing: boolean;
  modalRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

/** Two corner arrows that pull apart on hover, hinting at the overlay growing. */
function ExpandIcon() {
  const arrowClass = 'transition-transform duration-300 ease-out motion-reduce:transform-none';

  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 overflow-visible" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.5 2H14v4.5M14 2 9 7" className={`${arrowClass} group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
      <path d="M6.5 14H2V9.5M2 14l5-5" className={`${arrowClass} group-hover:-translate-x-0.5 group-hover:translate-y-0.5`} />
    </svg>
  );
}

export default function CaseStudyModal({
  project,
  isClosing,
  modalRef,
  closeButtonRef,
  onClose,
}: CaseStudyModalProps) {
  const finishedGallery = getFinishedGallery(project.gallery);
  const { navigate } = useAppRouter();
  const isExpandingRef = useRef(false);
  const casePath = `/case-studies/${project.id}/`;

  const handleExpand = async (event: MouseEvent<HTMLAnchorElement>) => {
    // Leave new-tab and new-window clicks to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (isExpandingRef.current || isClosing) return;
    isExpandingRef.current = true;

    const modal = modalRef.current;
    if (modal && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { top, right, bottom, left } = window.getComputedStyle(modal);
      try {
        await modal.animate(
          [
            { top, right, bottom, left },
            { top: '0px', right: '0px', bottom: '0px', left: '0px', borderRadius: '0px' },
          ],
          { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
        ).finished;
      } catch {
        // A cancelled animation should not block navigation.
      }
      // The overlay was closed while it was expanding.
      if (!modalRef.current) return;
    }
    navigate(casePath);
  };

  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 bg-[#111827]/40 backdrop-blur-sm ${
        isClosing ? 'backdrop-out' : 'backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-summary"
    >
      <div
        ref={modalRef}
        onClick={(event) => event.stopPropagation()}
        role="document"
        className="modal-scroll fixed inset-0 sm:inset-4 md:inset-6 bg-[#FAFAFA] sm:rounded-2xl overflow-y-auto shadow-2xl border border-[#E5E7EB] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-8 lg:px-10 h-16 pt-[env(safe-area-inset-top)] bg-[#FAFAFA]/95 backdrop-blur border-b border-[#E5E7EB]">
          <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#93315E] truncate">
            {project.category} · {project.year}
          </span>
          <div className="flex shrink-0 items-center gap-2">
            <AppLink
              to={casePath}
              onClick={handleExpand}
              aria-label={`Expand to full case study: ${project.title}`}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#93315E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#7A274D]"
            >
              <span>Expand</span>
              <ExpandIcon />
            </AppLink>
            <button
              type="button"
              onClick={onClose}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-medium text-[#111827] transition-colors hover:border-[#111827]"
              aria-label="Close case study"
              ref={closeButtonRef}
            >
              <span>Close</span>
              <X className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90 motion-reduce:transform-none" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto [&>*:last-child]:mb-0 px-4 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-14">
          <h2
            id="modal-title"
            className="heading-2 font-editorial fluid-section-title tracking-tight text-[#111827] mb-3 sm:mb-4"
          >
            {project.title}
          </h2>
          <p
            id="modal-summary"
            className="w-full text-sm sm:text-base lg:text-lg text-[#52525B] leading-relaxed mb-8 sm:mb-10"
          >
            {project.summary}
          </p>

          <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-[#E5E7EB] mb-8 sm:mb-10">
            {project.artwork()}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 py-6 border-y border-[#E5E7EB] mb-10 sm:mb-12 text-sm">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] mb-1">Role</p>
              <p className="text-[#111827] font-medium">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] mb-1">Year</p>
              <p className="text-[#111827] font-medium">{project.year}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] mb-1">Tools</p>
              <p className="text-[#111827] font-medium">{project.tools}</p>
            </div>
            {project.scope && (
              <div className="sm:col-span-3">
                <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] mb-1">Scope</p>
                <p className="text-[#111827] font-medium">{project.scope}</p>
              </div>
            )}
          </div>

          <div className="mb-8 sm:mb-10 space-y-2.5">
            <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">Objective</h3>
            <p className="text-sm sm:text-base text-[#111827]/90 leading-relaxed max-w-3xl">
              {project.objective}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-14">
            <article className="space-y-2.5">
              <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">01. Challenge</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{project.challenge}</p>
            </article>
            <article className="space-y-2.5">
              <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">02. Solution</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{project.solution}</p>
            </article>
            <article className="space-y-2.5">
              <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">03. Outcome</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{project.outcome}</p>
            </article>
          </div>

          {finishedGallery.length > 0 && (
          <div className="space-y-5 sm:space-y-6 mb-10 sm:mb-14">
            <h3 className="heading-3 text-xs font-medium uppercase tracking-[0.2em] text-[#52525B]">Process &amp; Screens</h3>
            {project.comparison && <BeforeAfterNotes comparison={project.comparison} className="grid gap-5 sm:grid-cols-2 sm:gap-6" />}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {finishedGallery.map((item) => (
                <CaseStudyMedia
                  key={`${project.id}-${item.label}`}
                  label={item.label}
                  bg={item.bg}
                  media={item.media}
                  wide={item.wide}
                />
              ))}
            </div>
          </div>
          )}

          {project.decisionGroups && (
            <div className="mb-10 space-y-5 sm:mb-14">
              <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">Key decisions</h3>
              <KeyDecisions groups={project.decisionGroups} headingLevel={4} />
            </div>
          )}

          {project.detailSections && (
            <div className="space-y-8 mb-10 sm:mb-14">
              {project.detailSections.map((section) => (
                <section key={section.title} className="space-y-3">
                  <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">
                    {section.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#52525B] leading-relaxed">
                    {section.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}

          <div className="rounded-xl bg-white border border-[#E5E7EB] p-5 sm:p-6 mb-10 sm:mb-14 space-y-2">
            <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">Key Learnings</h3>
            <p className="text-sm text-[#52525B] leading-relaxed">{project.learnings}</p>
          </div>

        </div>
      </div>
    </div>
  );
}
