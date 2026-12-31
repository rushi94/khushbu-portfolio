import { ArrowRight, Eye } from 'lucide-react';
import type { Project } from '../types/project';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { AppLink } from '../routing/AppRouter';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project, artworkElement: HTMLElement) => void;
}

export default function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const [cardRef, cardVisible] = useRevealOnScroll();

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: cardVisible ? `${Math.min(index % 2, 1) * 90}ms` : '0ms' }}
      className={`project-card scroll-reveal group flex flex-col min-w-0 rounded-2xl ${cardVisible ? 'is-visible' : ''}`}
    >
      <button
        type="button"
        onClick={(event) => onOpen(project, event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`Preview case study: ${project.title}`}
        className="project-artwork-trigger relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white mb-4 sm:mb-5 shadow-[0_8px_24px_-16px_rgba(17,24,39,0.12)] transition-shadow duration-500 group-hover:shadow-[0_20px_40px_-18px_rgba(17,24,39,0.2)] cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-[#93315E] focus-visible:ring-offset-2"
      >
        <div className="card-zoom w-full h-full">
          {project.thumbnailArtwork ? project.thumbnailArtwork() : project.artwork()}
        </div>
      </button>

      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h3 className="heading-3 text-base sm:text-xl font-medium tracking-tight text-[#111827] group-hover:text-[#93315E] transition-colors">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#52525B] mt-1 line-clamp-2">
            {project.summary}
          </p>
        </div>
        <div className="flex flex-col items-end shrink-0 gap-1.5 pt-0.5">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-[#E5E7EB] bg-white text-[#52525B]">
            {project.category}
          </span>
          <span className="text-xs text-[#52525B] font-mono">{project.year}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 mt-4 pt-3.5 border-t border-[#E5E7EB]/80">
        <button
          type="button"
          onClick={(event) => onOpen(project, event.currentTarget.closest('article')!.querySelector<HTMLElement>('.project-artwork-trigger')!)}
          aria-haspopup="dialog"
          aria-label={`Quick look: ${project.title}`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-4 text-xs font-medium text-[#111827] transition-colors hover:border-[#93315E] hover:text-[#93315E]"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          Quick look
        </button>
        <AppLink
          to={`/case-studies/${project.id}/`}
          aria-label={`Read full case study: ${project.title}`}
          className="ml-auto inline-flex min-h-11 items-center gap-1 px-2 text-xs font-medium text-[#111827] hover:text-[#93315E] focus-visible:ring-2 focus-visible:ring-[#93315E] focus-visible:ring-offset-2 rounded-md transition-colors"
        >
          Read case study
          <ArrowRight className="w-3.5 h-3.5" />
        </AppLink>
      </div>
    </article>
  );
}
