import { useEffect, type RefObject } from 'react';
import { ArrowRight, X } from 'lucide-react';
import CaseStudyMedia from './CaseStudyMedia';
import { getFinishedGallery } from '../content/case-study-schema';
import type { Project } from '../types/project';

interface CaseStudyModalProps {
  project: Project;
  isClosing: boolean;
  modalRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  titleRef: RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
  onNextProject: () => void;
}

export default function CaseStudyModal({
  project,
  isClosing,
  modalRef,
  closeButtonRef,
  titleRef,
  onClose,
  onNextProject,
}: CaseStudyModalProps) {
  const finishedGallery = getFinishedGallery(project.gallery);

  useEffect(() => {
    titleRef.current?.focus();
  }, [project.id, titleRef]);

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
            {project.category} — {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 min-h-11 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E5E7EB] bg-white text-xs font-medium text-[#111827] hover:border-[#111827] transition-colors"
            aria-label="Close case study"
            ref={closeButtonRef}
          >
            <span>Close</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-14">
          <h2
            id="modal-title"
            ref={titleRef}
            tabIndex={-1}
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
          </div>

          <div className="mb-8 sm:mb-10 space-y-2.5">
            <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">Objective</h3>
            <p className="text-sm sm:text-base text-[#111827]/90 leading-relaxed max-w-3xl">
              {project.objective}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-14">
            <article className="space-y-2.5">
              <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">01 — Challenge</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{project.challenge}</p>
            </article>
            <article className="space-y-2.5">
              <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">02 — Solution</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{project.solution}</p>
            </article>
            <article className="space-y-2.5">
              <h3 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">03 — Outcome</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{project.outcome}</p>
            </article>
          </div>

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

          {finishedGallery.length > 0 && (
          <div className="space-y-5 sm:space-y-6 mb-10 sm:mb-14">
            <h3 className="heading-3 text-xs font-medium uppercase tracking-[0.2em] text-[#52525B]">Process &amp; Screens</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {finishedGallery.map((item) => (
                <CaseStudyMedia
                  key={`${project.id}-${item.label}`}
                  label={item.label}
                  bg={item.bg}
                  media={item.media}
                />
              ))}
            </div>
          </div>
          )}

          <div className="pt-6 sm:pt-8 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-[#52525B] hover:text-[#111827] transition-colors text-left sm:text-center py-2"
            >
              ← Back to work
            </button>
            <button
              type="button"
              onClick={onNextProject}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#93315E] text-white text-sm font-medium hover:bg-[#93315E]/90 transition-colors"
            >
              Next Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
