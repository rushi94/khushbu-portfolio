import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AppLink } from '../routing/AppRouter';
import type { Project } from '../types/project';

interface ProjectPagerProps {
  previousProject: Project;
  nextProject: Project;
}

/** Artwork is laid out at card size, then scaled down so its details stay in proportion. */
function ProjectThumbnail({ project, tilt }: { project: Project; tilt: string }) {
  const artwork = project.thumbnailArtwork ?? project.artwork;

  return (
    <span
      aria-hidden="true"
      className={`relative block h-[60px] w-20 shrink-0 overflow-hidden rounded-lg bg-white shadow-[0_8px_18px_-8px_rgba(17,24,39,0.45)] transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:scale-105 motion-reduce:transition-none ${tilt}`}
    >
      <span className="absolute left-0 top-0 block h-[360px] w-[480px] origin-top-left scale-[0.16667]">
        {artwork()}
      </span>
    </span>
  );
}

export default function ProjectPager({ previousProject, nextProject }: ProjectPagerProps) {
  // w-fit keeps the empty space between the two links unclickable.
  const linkClass = 'group flex w-fit min-w-0 max-w-full items-center gap-4';
  const labelClass = 'flex items-center gap-1.5 text-xs font-medium text-[#52525B]';
  const titleClass = 'mt-1 block font-editorial text-lg leading-tight tracking-tight text-[#111827] transition-colors group-hover:text-[#93315E] sm:text-xl';
  const arrowClass = 'h-3.5 w-3.5 text-[#93315E] transition-transform duration-300 motion-reduce:transform-none';

  return (
    <nav aria-label="Other case studies" className="mt-14 grid gap-8 sm:mt-[4.25rem] sm:mb-5 sm:grid-cols-2">
      <AppLink to={`/case-studies/${previousProject.id}/`} className={linkClass}>
        <ProjectThumbnail project={previousProject} tilt="-rotate-3" />
        <span className="min-w-0">
          <span className={labelClass}>
            <ArrowLeft className={`${arrowClass} group-hover:-translate-x-1`} aria-hidden="true" />
            Previous project
          </span>
          <span className={titleClass}>{previousProject.title}</span>
        </span>
      </AppLink>

      <AppLink to={`/case-studies/${nextProject.id}/`} className={`${linkClass} justify-self-end text-right`}>
        <span className="min-w-0">
          <span className={`${labelClass} justify-end`}>
            Next project
            <ArrowRight className={`${arrowClass} group-hover:translate-x-1`} aria-hidden="true" />
          </span>
          <span className={titleClass}>{nextProject.title}</span>
        </span>
        <ProjectThumbnail project={nextProject} tilt="rotate-3" />
      </AppLink>
    </nav>
  );
}
