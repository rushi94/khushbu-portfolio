import { useCallback, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import BeforeAfterNotes from '../components/BeforeAfterNotes';
import CaseStudyMedia from '../components/CaseStudyMedia';
import CaseStudyNav, { type CaseStudyNavItem } from '../components/CaseStudyNav';
import KeyDecisions from '../components/KeyDecisions';
import ProjectPager from '../components/ProjectPager';
import { HOME_PROJECTS } from '../data/projects';
import { getFinishedGallery } from '../content/case-study-schema';
import type { Project } from '../types/project';
import PortfolioHeader from '../components/PortfolioHeader';
import { AppLink } from '../routing/AppRouter';

interface CaseStudyPageProps {
  project: Project;
}

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-[#E5E7EB] bg-white shadow-[0_24px_70px_-40px_rgba(17,24,39,0.35)] sm:aspect-[16/9]">
      <div className="absolute inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>div]:h-full [&>div]:w-full">
        {project.artwork()}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111827]/15 via-transparent to-white/10" />
    </div>
  );
}

export default function CaseStudyPage({ project }: CaseStudyPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  const finishedGallery = getFinishedGallery(project.gallery);
  // Projects hidden on the landing page are skipped. On a hidden project's own page the index is -1,
  // so its links go to the last and first visible projects.
  const projectIndex = HOME_PROJECTS.findIndex((item) => item.id === project.id);
  const previousProject = HOME_PROJECTS.at(projectIndex > 0 ? projectIndex - 1 : -1)!;
  const nextProject = HOME_PROJECTS[(projectIndex + 1) % HOME_PROJECTS.length];

  const navItems: CaseStudyNavItem[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'brief', label: 'Brief' },
    { id: 'story', label: 'Story' },
    ...(finishedGallery.length > 0 ? [{ id: 'screens', label: 'Screens' }] : []),
    ...(project.decisionGroups ? [{ id: 'decisions', label: 'Decisions' }] : []),
    ...(project.detailSections ? [{ id: 'notes', label: 'Notes' }] : []),
    { id: 'learnings', label: 'Learnings' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] text-[#111827] antialiased selection:bg-[#B45309]/15 selection:text-[#111827]">
      <PortfolioHeader
        onHomepage={false}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMenu={() => setMobileMenuOpen((previous) => !previous)}
        onCloseMenu={closeMobileMenu}
      />

      <main id="main-content" className="case-study-main mx-auto max-w-6xl px-4 pb-28 pt-7 sm:px-6 lg:px-8 2xl:max-w-7xl sm:pt-10 lg:pb-16">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
          <AppLink to="/#work" className="transition-colors hover:text-[#93315E]">Portfolio</AppLink>
          <span aria-hidden="true">/</span>
          <span className="text-[#52525B]">{project.title}</span>
        </nav>

        <section id="overview" className="scroll-mt-40 grid items-end gap-8 pb-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12 lg:pb-10">
          <div className="max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#93315E] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B45309]" />
              {project.category} <span className="text-[#C4C4C8]">·</span> {project.year} <span className="text-[#C4C4C8]">·</span> Case study
            </p>
            <h1 className="heading-1 case-study-page-title fluid-section-title tracking-tight text-[#111827]">{project.title}</h1>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#52525B] sm:mt-7 sm:text-base lg:text-lg">{project.summary}</p>
          </div>
          <div className="hidden border-l border-[#E5E7EB] pl-6 pb-1 lg:block">
            <p className="text-xs font-medium uppercase tracking-wider text-[#52525B]">My contribution</p>
            <p className="mt-2 text-sm font-medium text-[#111827]">{project.role}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#71717A]">{project.contributionNote ?? `Designed with ${project.tools}`}</p>
          </div>
        </section>

        <ProjectArtwork project={project} />

        <section id="brief" className="scroll-mt-20 grid gap-8 border-b border-[#E5E7EB] py-8 sm:grid-cols-[minmax(0,1.4fr)_minmax(15rem,0.6fr)] sm:items-start sm:py-10">
          <div>
            <h2 className="heading-3 mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">The brief</h2>
            <p className="max-w-3xl text-sm leading-relaxed text-[#111827]/90 sm:text-base">{project.objective}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-5 sm:border-l sm:border-[#E5E7EB] sm:pl-7">
            <div><dt className="text-xs font-medium uppercase tracking-wider text-[#52525B]">Role</dt><dd className="mt-1.5 text-sm font-medium">{project.role}</dd></div>
            <div><dt className="text-xs font-medium uppercase tracking-wider text-[#52525B]">Year</dt><dd className="mt-1.5 text-sm font-medium">{project.year}</dd></div>
            <div className="col-span-2"><dt className="text-xs font-medium uppercase tracking-wider text-[#52525B]">Tools</dt><dd className="mt-1.5 text-sm font-medium">{project.tools}</dd></div>
            {project.scope && <div className="col-span-2"><dt className="text-xs font-medium uppercase tracking-wider text-[#52525B]">Scope</dt><dd className="mt-1.5 text-sm font-medium">{project.scope}</dd></div>}
          </dl>
        </section>

        <section id="story" className="scroll-mt-20 grid gap-8 py-10 sm:grid-cols-3 sm:gap-10 sm:py-14">
          {[
            { number: '01', title: 'Challenge', content: project.challenge },
            { number: '02', title: 'Approach', content: project.solution },
            { number: '03', title: 'Outcome', content: project.outcome },
          ].map((item) => (
            <article key={item.number} className="border-t border-[#D8D8DC] pt-4">
              <h2 className="heading-3 mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">
                {item.number}. {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#52525B]">{item.content}</p>
            </article>
          ))}
        </section>

        {finishedGallery.length > 0 && (
        <section id="screens" className="scroll-mt-20 grid gap-8 border-t border-[#E5E7EB] py-10 sm:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1.35fr)] sm:py-14">
          {/* Stays in view beside the taller gallery. */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="heading-3 text-xs font-medium uppercase tracking-[0.2em] text-[#52525B]">Process &amp; Screens</h2>
            {project.comparison && <BeforeAfterNotes comparison={project.comparison} className="mt-5 max-w-sm space-y-6" />}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {finishedGallery.map((item) => (
              <CaseStudyMedia key={`${project.id}-${item.label}`} label={item.label} bg={item.bg} media={item.media} wide={item.wide} />
            ))}
          </div>
        </section>
        )}

        {project.decisionGroups && (
          <section id="decisions" className="scroll-mt-20 border-t border-[#E5E7EB] py-10 sm:py-14">
            <h2 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E] mb-6 sm:mb-8">Key decisions</h2>
            <KeyDecisions groups={project.decisionGroups} headingLevel={3} />
          </section>
        )}

        {project.detailSections && (
          <section id="notes" className="scroll-mt-20 grid gap-8 border-t border-[#E5E7EB] py-10 sm:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1.35fr)] sm:py-14">
            <div>
              <h2 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">Design notes</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {project.detailSections.map((section) => (
                <article key={section.title}>
                  <h3 className="heading-3 mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#52525B]"><span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" aria-hidden="true" />{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )}

        <section id="learnings" className="scroll-mt-28 grid gap-8 rounded-[1.5rem] border border-[#E5E7EB] bg-white p-6 sm:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1.35fr)] sm:p-9">
          <div>
            <h2 className="heading-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">Key Learnings</h2>
          </div>
          <p className="max-w-3xl self-center text-sm leading-relaxed text-[#52525B]">{project.learnings}</p>
        </section>

        <ProjectPager previousProject={previousProject} nextProject={nextProject} />

        <footer className="mt-10 flex flex-col gap-5 border-t border-[#E5E7EB] pt-7 text-xs text-[#71717A] sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <span>Khushbu Patel · UX/UI &amp; Graphic Designer · Toronto</span>
          <AppLink to="/#work" className="group inline-flex items-center gap-2 font-medium text-[#93315E] hover:text-[#111827]">Explore all selected work <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></AppLink>
        </footer>
      </main>

      {/* Remounts with each project, so it starts again from the overview. */}
      <CaseStudyNav key={project.id} items={navItems} />
    </div>
  );
}
