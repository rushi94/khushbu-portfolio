import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import CaseStudyMedia from '../components/CaseStudyMedia';
import { PROJECTS } from '../data/projects';
import type { Project } from '../types/project';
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
  const projectIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const previousProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAFA] text-[#111827] antialiased selection:bg-[#B45309]/15 selection:text-[#111827]">
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB]/80 bg-[#FAFAFA]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <AppLink to="/#work" className="group inline-flex min-w-0 items-center gap-3" aria-label="Back to Khushbu Patel portfolio">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#93315E] font-editorial text-lg text-white">K</span>
            <span className="truncate text-sm font-semibold tracking-tight">Khushbu Patel <span className="hidden font-normal text-[#71717A] sm:inline">/ {project.title}</span></span>
          </AppLink>
          <AppLink to="/#work" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-medium text-[#52525B] transition-colors hover:border-[#93315E] hover:text-[#93315E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93315E]">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to portfolio</span>
            <span className="sm:hidden">Portfolio</span>
          </AppLink>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-7xl px-4 pb-16 pt-7 sm:px-8 sm:pb-24 sm:pt-10">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
          <AppLink to="/#work" className="transition-colors hover:text-[#93315E]">Portfolio</AppLink>
          <span aria-hidden="true">/</span>
          <span className="text-[#52525B]">{project.title}</span>
        </nav>

        <section className="grid items-end gap-8 pb-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12 lg:pb-10">
          <div className="max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#93315E] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B45309]" />
              {project.category} <span className="text-[#C4C4C8]">·</span> {project.year} <span className="text-[#C4C4C8]">·</span> Case study
            </p>
            <h1 className="font-editorial text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.92] tracking-[-0.055em] text-[#111827]">{project.title}</h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#52525B] sm:mt-7 sm:text-xl">{project.summary}</p>
          </div>
          <div className="hidden border-l border-[#E5E7EB] pl-6 pb-1 lg:block">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93315E]">My contribution</p>
            <p className="mt-2 text-sm font-medium text-[#111827]">{project.role}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#71717A]">Designed with {project.tools}</p>
          </div>
        </section>

        <ProjectArtwork project={project} />

        <section className="grid gap-8 border-b border-[#E5E7EB] py-8 sm:grid-cols-[minmax(0,1.4fr)_minmax(15rem,0.6fr)] sm:items-start sm:py-10">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93315E]">The brief</p>
            <h2 className="max-w-3xl font-editorial text-2xl leading-tight tracking-tight sm:text-3xl">{project.objective}</h2>
          </div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-5 sm:border-l sm:border-[#E5E7EB] sm:pl-7">
            <div><dt className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">Role</dt><dd className="mt-1.5 text-sm font-medium">{project.role}</dd></div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">Year</dt><dd className="mt-1.5 text-sm font-medium">{project.year}</dd></div>
            <div className="col-span-2"><dt className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">Tools</dt><dd className="mt-1.5 text-sm font-medium">{project.tools}</dd></div>
          </dl>
        </section>

        <section className="grid gap-8 py-10 sm:grid-cols-3 sm:gap-10 sm:py-14">
          {[
            { number: '01', title: 'The challenge', content: project.challenge },
            { number: '02', title: 'The approach', content: project.solution },
            { number: '03', title: 'The outcome', content: project.outcome },
          ].map((item) => (
            <article key={item.number} className="border-t border-[#D8D8DC] pt-4">
              <p className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93315E]"><span>{item.number}</span><span className="h-px w-6 bg-[#D8D8DC]" /></p>
              <h2 className="mb-3 font-editorial text-2xl tracking-tight">{item.title}</h2>
              <p className="text-sm leading-relaxed text-[#52525B]">{item.content}</p>
            </article>
          ))}
        </section>

        {project.detailSections && (
          <section className="grid gap-8 border-t border-[#E5E7EB] py-10 sm:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1.35fr)] sm:py-14">
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93315E]">Design notes</p>
              <h2 className="font-editorial text-3xl tracking-tight">Details that make it work.</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {project.detailSections.map((section) => (
                <article key={section.title}>
                  <h3 className="mb-4 text-sm font-semibold">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-relaxed text-[#52525B]"><span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" aria-hidden="true" />{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="grid gap-8 border-t border-[#E5E7EB] py-10 sm:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1.35fr)] sm:py-14">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93315E]">Behind the screens</p>
            <h2 className="font-editorial text-3xl tracking-tight">Process &amp; craft.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.gallery.map((item, index) => (
              <CaseStudyMedia key={`${project.id}-${item.label}`} projectId={project.id} slot={index + 1} label={item.label} bg={item.bg} media={item.media} />
            ))}
          </div>
        </section>

        <section className="grid gap-8 rounded-[1.5rem] border border-[#E5E7EB] bg-white p-6 sm:grid-cols-[minmax(12rem,0.65fr)_minmax(0,1.35fr)] sm:p-9">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#93315E]">Reflection</p>
            <h2 className="font-editorial text-3xl tracking-tight">What I learned.</h2>
          </div>
          <p className="max-w-3xl self-center text-sm leading-relaxed text-[#52525B] sm:text-base">{project.learnings}</p>
        </section>

        <nav aria-label="Other case studies" className="mt-10 grid overflow-hidden rounded-[1.5rem] border border-[#E5E7EB] bg-[#F4F1EA] sm:mt-14 sm:grid-cols-2">
          <AppLink to={`/case-studies/${previousProject.id}/`} className="group border-b border-[#E5E7EB] p-5 transition-colors hover:bg-white sm:border-b-0 sm:border-r sm:p-7">
            <span className="mb-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A]"><ArrowLeft className="h-3.5 w-3.5" />Previous project</span>
            <span className="block font-editorial text-2xl tracking-tight transition-colors group-hover:text-[#93315E]">{previousProject.title}</span>
          </AppLink>
          <AppLink to={`/case-studies/${nextProject.id}/`} className="group p-5 text-left transition-colors hover:bg-white sm:p-7 sm:text-right">
            <span className="mb-6 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#71717A] sm:justify-end">Next project<ArrowRight className="h-3.5 w-3.5" /></span>
            <span className="block font-editorial text-2xl tracking-tight transition-colors group-hover:text-[#93315E]">{nextProject.title}</span>
          </AppLink>
        </nav>

        <footer className="mt-10 flex flex-col gap-5 border-t border-[#E5E7EB] pt-7 text-xs text-[#71717A] sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <span>Khushbu Patel · UX/UI &amp; Graphic Designer · Toronto</span>
          <AppLink to="/#work" className="group inline-flex items-center gap-2 font-medium text-[#93315E] hover:text-[#111827]">Explore all selected work <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></AppLink>
        </footer>
      </main>
    </div>
  );
}
