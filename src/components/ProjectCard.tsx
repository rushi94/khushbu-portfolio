import { ArrowRight, Eye } from 'lucide-react';
import type { Project } from '../types/project';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { AppLink } from '../routing/AppRouter';

interface ProjectCardProps {
  project: Project;
  index?: number;
  /** featured: one full-row card, text on the left and artwork flush to the right. wide: artwork beside the text. tile: a column in the grid. */
  layout?: 'featured' | 'wide' | 'tile';
  onOpen: (project: Project, artworkElement: HTMLElement) => void;
}

export default function ProjectCard({ project, index = 0, layout = 'tile', onOpen }: ProjectCardProps) {
  const [cardRef, cardVisible] = useRevealOnScroll();
  const isFeatured = layout === 'featured';
  const artwork = project.thumbnailArtwork ?? project.artwork;
  const articleLayout = {
    featured: 'overflow-hidden border border-[#E5E7EB] bg-white shadow-[0_8px_24px_-16px_rgba(17,24,39,0.12)] hover:shadow-[0_24px_48px_-20px_rgba(17,24,39,0.22)] sm:rounded-[1.75rem] lg:flex-row-reverse',
    wide: 'md:flex-row md:items-center md:gap-10 lg:gap-14',
    // With two columns, a leftover third tile fills its row instead of leaving a gap.
    tile: 'md:max-lg:last:odd:col-span-2 md:max-lg:last:odd:flex-row md:max-lg:last:odd:items-center md:max-lg:last:odd:gap-6',
  }[layout];
  const artworkLayout = {
    featured: 'aspect-[16/10] lg:w-[60%] lg:shrink-0 focus-visible:ring-inset',
    wide: 'aspect-[4/3] mb-4 sm:mb-5 md:mb-0 md:w-1/2 md:shrink-0',
    tile: 'aspect-[4/3] mb-4 sm:mb-5 md:max-lg:group-[:last-child:nth-child(odd)]:mb-0 md:max-lg:group-[:last-child:nth-child(odd)]:w-1/2 md:max-lg:group-[:last-child:nth-child(odd)]:shrink-0',
  }[layout];

  // A featured card frames its artwork; the others frame the artwork itself.
  const artworkFrame = isFeatured ? '' : 'rounded-2xl border border-[#E5E7EB] shadow-[0_8px_24px_-16px_rgba(17,24,39,0.12)] group-hover:shadow-[0_20px_40px_-18px_rgba(17,24,39,0.2)] focus-visible:ring-offset-2';

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: cardVisible ? `${(index % 3) * 90}ms` : '0ms' }}
      className={`project-card scroll-reveal group flex flex-col min-w-0 rounded-2xl ${articleLayout} ${cardVisible ? 'is-visible' : ''}`}
    >
      <button
        type="button"
        onClick={(event) => onOpen(project, event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`Preview case study: ${project.title}`}
        className={`project-artwork-trigger relative w-full ${artworkLayout} ${artworkFrame} overflow-hidden bg-white transition-shadow duration-500 cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-[#93315E]`}
      >
        <div className="card-zoom w-full h-full">
          {artwork()}
        </div>
      </button>

      <div className={`flex min-w-0 flex-1 flex-col ${isFeatured ? 'p-5 sm:p-8 lg:justify-center lg:p-9 xl:p-12' : ''}`}>
        <div>
          <p className="flex items-center gap-2 text-xs text-[#52525B]">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-[#E5E7EB] bg-white">
              {project.category}
            </span>
            <span className="font-mono">{project.year}</span>
          </p>
          <h3 className={`heading-3 mt-2.5 tracking-tight text-[#111827] group-hover:text-[#93315E] transition-colors ${
            isFeatured ? 'text-2xl sm:text-3xl xl:text-4xl leading-tight' : 'text-base sm:text-xl font-medium'
          }`}>
            {project.title}
          </h3>
        </div>
        <div className={isFeatured ? 'mt-3 lg:mt-4' : 'mt-1.5 flex flex-1 flex-col'}>
          <p className={isFeatured ? 'text-sm lg:text-base text-[#52525B] leading-relaxed' : `text-xs sm:text-sm text-[#52525B] ${layout === 'tile' ? 'line-clamp-3' : ''}`}>
            {project.summary}
          </p>
          <div className={`flex items-center justify-between gap-3 pt-3.5 border-t border-[#E5E7EB]/80 ${isFeatured ? 'mt-5 lg:mt-7' : 'mt-4'}`}>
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
        </div>
      </div>
    </article>
  );
}
