import type { Dispatch, RefObject, SetStateAction } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { CAPABILITIES, CATEGORIES, CONTACT_EMAIL } from '../data/projects';
import type { Project } from '../types/project';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

interface RevealSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  isVisible: boolean;
}

interface WorkSectionProps extends RevealSectionProps {
  activeFilter: string;
  onFilterChange: Dispatch<SetStateAction<string>>;
  projects: Project[];
  onOpenProject: (project: Project, artworkElement: HTMLElement) => void;
}

export function CapabilitiesSection({ sectionRef, isVisible }: RevealSectionProps) {
  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className={`scroll-mt-20 max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-[#E5E7EB] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="mb-10 sm:mb-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#52525B] mb-2">Capabilities</p>
        <h2 className="heading-2 font-editorial fluid-section-title tracking-tight text-[#111827]">What I bring to design teams</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        {CAPABILITIES.map((capability, index) => (
          <CapabilityTile key={capability.title} capability={capability} index={index} />
        ))}
      </div>
    </section>
  );
}

type Capability = (typeof CAPABILITIES)[number];

function CapabilityTile({ capability, index }: { capability: Capability; index: number }) {
  const [tileRef, isVisible] = useRevealOnScroll<HTMLDivElement>();
  const { icon: Icon, title, description } = capability;

  return (
    <div
      ref={tileRef}
      style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
      className={`rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7 space-y-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(17,24,39,0.1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#93315E]/10 text-[#93315E] flex items-center justify-center shrink-0">
        <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.8} aria-hidden="true" />
      </div>
      <h3 className="heading-3 text-base font-semibold tracking-tight text-[#111827]">{title}</h3>
      <p className="text-sm text-[#52525B] leading-relaxed">{description}</p>
    </div>
  );
}

export function WorkSection({
  sectionRef,
  isVisible,
  activeFilter,
  onFilterChange,
  projects,
  onOpenProject,
}: WorkSectionProps) {
  const [headingRef, headingVisible] = useRevealOnScroll<HTMLDivElement>();
  const [filtersRef, filtersVisible] = useRevealOnScroll<HTMLDivElement>();
  const featured = projects.filter((project) => project.featured);
  const tiles = projects.filter((project) => !project.featured);

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`scroll-mt-20 max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div ref={headingRef} className={`scroll-reveal lg:shrink-0 ${headingVisible ? 'is-visible' : ''}`}>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#52525B] mb-2">Selected Case Studies</p>
          <h2 className="heading-2 font-editorial fluid-section-title tracking-tight text-[#111827]">Featured Projects</h2>
        </div>
        <div
          ref={filtersRef}
          className={`scroll-reveal flex w-full lg:w-auto min-w-0 max-w-full items-center gap-2 overflow-x-auto sm:flex-wrap pb-2 sm:pb-0 no-scrollbar ${filtersVisible ? 'is-visible' : ''}`}
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(category)}
                className={`relative shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#93315E] text-white border-[#93315E] shadow-sm font-semibold'
                    : 'bg-white text-[#52525B] border-[#E5E7EB] hover:border-[#93315E] hover:text-[#93315E] hover:font-semibold'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
      <div className="space-y-14 sm:space-y-20">
        {featured.map((project) => (
          <ProjectCard key={`${activeFilter}-${project.id}`} project={project} layout="featured" onOpen={onOpenProject} />
        ))}
        {tiles.length > 0 && (
          <div className={`grid grid-cols-1 gap-x-6 gap-y-10 sm:gap-y-12 ${tiles.length > 1 ? 'md:grid-cols-2' : ''} ${tiles.length > 2 ? 'lg:grid-cols-3' : ''}`}>
            {tiles.map((project, index) => (
              <ProjectCard
                key={`${activeFilter}-${project.id}`}
                project={project}
                index={index}
                layout={tiles.length === 1 ? 'wide' : 'tile'}
                onOpen={onOpenProject}
              />
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        Showing {projects.length} {projects.length === 1 ? 'project' : 'projects'}{activeFilter === 'All' ? '' : ` in ${activeFilter}`}.
      </p>
    </section>
  );
}

export function AboutSection({ sectionRef, isVisible }: RevealSectionProps) {
  const [aboutHeadingRef, aboutHeadingVisible] = useRevealOnScroll<HTMLDivElement>();
  const [aboutContentRef, aboutContentVisible] = useRevealOnScroll<HTMLDivElement>();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-canvas scroll-mt-20 border-t border-[#E5E7EB] bg-white transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="relative max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
        <div ref={aboutHeadingRef} className={`scroll-reveal md:col-span-4 ${aboutHeadingVisible ? 'is-visible' : ''}`}>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#93315E] mb-3">About</p>
          <h2 className="heading-2 font-editorial text-3xl sm:text-4xl tracking-tight text-[#111827]">Clarity over clutter.</h2>
          <figure className="mt-8 w-full max-w-[240px] sm:max-w-[280px] -rotate-2 border border-[#E5E7EB] bg-white p-3 shadow-xl transition-transform duration-300 hover:rotate-0 motion-reduce:transition-none">
            <img
              src="/assets/khushbu-patel.webp"
              alt="Khushbu Patel"
              width={408}
              height={510}
              loading="lazy"
              decoding="async"
              className="w-full h-auto"
            />
            <figcaption aria-hidden="true" className="pt-5 pb-4 text-center">
              <span className="relative inline-block border-[1.5px] border-[#93315E] px-3 py-1 font-editorial italic text-lg text-[#111827]">
                the human layer
                <span className="absolute -top-1 -left-1 h-[7px] w-[7px] border-[1.5px] border-[#93315E] bg-white" />
                <span className="absolute -top-1 -right-1 h-[7px] w-[7px] border-[1.5px] border-[#93315E] bg-white" />
                <span className="absolute -bottom-1 -left-1 h-[7px] w-[7px] border-[1.5px] border-[#93315E] bg-white" />
                <span className="absolute -bottom-1 -right-1 h-[7px] w-[7px] border-[1.5px] border-[#93315E] bg-white" />
                <span className="absolute left-[calc(100%-6px)] top-[calc(100%-4px)] whitespace-nowrap rounded-[2px_10px_10px_10px] bg-[#93315E] px-2 py-1 font-sans text-[11px] not-italic leading-none text-white">
                  Khushbu
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
        <div ref={aboutContentRef} className={`scroll-reveal md:col-span-8 space-y-6 text-[#52525B] leading-relaxed ${aboutContentVisible ? 'is-visible' : ''}`}>
          <p className="text-base sm:text-lg text-[#111827]/90">
            I bring product design and graphic design together. I&apos;ve worked on touch-screen kiosks, internal inventory tools, and brand refreshes, always looking for ways to make things easier to understand and use.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E7EB]">
            <div><h3 className="heading-3 text-xs font-semibold uppercase tracking-wider text-[#111827] mb-2">UX / UI</h3><p className="text-sm">User flows, wireframing, interactive prototypes, design systems, usability testing.</p></div>
            <div><h3 className="heading-3 text-xs font-semibold uppercase tracking-wider text-[#111827] mb-2">Visual &amp; Brand</h3><p className="text-sm">Identity systems, typography, print &amp; packaging collateral, digital campaign assets.</p></div>
            <div><h3 className="heading-3 text-xs font-semibold uppercase tracking-wider text-[#111827] mb-2">Toolkit</h3><p className="text-sm">Figma, Adobe Creative Suite, Webflow, WordPress, HTML/CSS foundations.</p></div>
          </div>
          <a
            href="https://www.linkedin.com/in/khushbupatel95"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#93315E] hover:underline underline-offset-4"
            aria-label="Let’s connect on LinkedIn (opens in a new tab)"
          >
            Let’s connect on LinkedIn
            <ArrowUpRight aria-hidden="true" className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function ContactFooter({ copied, onCopyEmail }: ContactFooterProps) {
  const [contactContentRef, contactContentVisible] = useRevealOnScroll<HTMLDivElement>();
  const [footerMetaRef, footerMetaVisible] = useRevealOnScroll<HTMLDivElement>();

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-[#E5E7EB] bg-[#FAFAFA]">
      <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div ref={contactContentRef} className={`scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10 pb-12 sm:pb-14 border-b border-[#E5E7EB] ${contactContentVisible ? 'is-visible' : ''}`}>
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#93315E] mb-4">Get in touch</p>
            <h2 className="heading-2 font-editorial fluid-section-title tracking-tight text-[#111827] mb-4 sm:mb-5">Let’s work together.</h2>
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Open to senior visual design and product design roles, brand refreshes, and selective freelance work.
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              aria-label={`Copy email: ${CONTACT_EMAIL}`}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3.5 rounded-full bg-[#111827] text-[#FAFAFA] text-xs sm:text-sm font-medium hover:bg-[#374151] transition-colors duration-200 break-all sm:break-normal"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{CONTACT_EMAIL}</span>
              {copied ? <Check className="w-3.5 h-3.5 shrink-0 text-emerald-300" /> : <Copy className="w-3.5 h-3.5 shrink-0 opacity-75 group-hover:opacity-100" />}
            </button>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-medium text-[#93315E] hover:underline underline-offset-4">
              Open in your email app
            </a>
            <span className="text-xs text-[#93315E] font-medium" role="status" aria-live="polite" aria-atomic="true">
              {copied ? 'Copied to clipboard' : ''}
            </span>
          </div>
        </div>
        <div ref={footerMetaRef} className={`scroll-reveal pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#52525B] ${footerMetaVisible ? 'is-visible' : ''}`}>
          <p>&copy; 2027 Khushbu Patel. All rights reserved.</p>
          <a
            href="https://www.linkedin.com/in/khushbupatel95"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111827] transition-colors inline-flex items-center gap-1.5"
          >
            LinkedIn
            <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
