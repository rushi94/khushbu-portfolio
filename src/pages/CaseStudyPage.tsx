import { useCallback, useState } from 'react';
import PortfolioHeader from '../components/PortfolioHeader';
import CaseStudyMedia from '../components/CaseStudyMedia';
import ProjectPager from '../components/ProjectPager';
import ProjectVisual from '../components/ProjectVisual';
import Reveal from '../components/Reveal';
import { SiteLegal } from '../components/ContactFooter';
import { PROJECTS } from '../data/projects';
import Tagline from '../components/Tagline';
import { getFinishedGallery } from '../content/case-study-schema';
import { AppLink } from '../routing/AppRouter';
import type { Project } from '../types/project';

export default function CaseStudyPage({ project }: { project: Project }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);
  const gallery = getFinishedGallery(project.gallery);
  const index = PROJECTS.findIndex((item) => item.id === project.id);
  const previousProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="site case">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <PortfolioHeader isHome={false} mobileMenuOpen={mobileMenuOpen} onToggleMenu={() => setMobileMenuOpen((open) => !open)} onCloseMenu={closeMenu} />

      <nav className="case-nav" aria-label="Breadcrumb">
        <div>
          <strong aria-current="page">{project.title}</strong>
          <span className="case-nav-links">
            <a href="#overview">Overview</a>
            <a href="#approach">Approach</a>
            <a href="#outcome">Outcome</a>
          </span>
          <AppLink to="/#work" className="button button-small">All work</AppLink>
        </div>
      </nav>

      <main id="main-content" tabIndex={-1}>
        <section className="case-hero">
          <h1>{project.title}</h1>
          <p className="case-tagline"><Tagline project={project} /></p>
          <p className="hero-lede">{project.summary}</p>
        </section>
        <div className={`stage stage-full stage-${project.id}`}><ProjectVisual project={project} eager /></div>

        <dl className="specs">
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          <div><dt>Focus</dt><dd>{project.category}</dd></div>
          <div><dt>Tools</dt><dd>{project.tools}</dd></div>
        </dl>

        <section id="overview" className="story scroll-mt-14">
          <Reveal>
            <h2>The brief</h2>
            <p className="story-lead">{project.objective}</p>
          </Reveal>
          <Reveal>
            <h2>The challenge</h2>
            <p>{project.challenge}</p>
          </Reveal>
        </section>

        <section id="approach" className="story story-alt scroll-mt-14">
          <Reveal>
            <h2>The approach</h2>
            <p className="story-lead">{project.solution}</p>
          </Reveal>
          {project.detailSections && (
            <div className="notes">
              {project.detailSections.map((section) => (
                <Reveal key={section.title} className="note">
                  <h3>{section.title}</h3>
                  <ul>{section.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {gallery.length > 0 && (
          <section className="gallery" aria-labelledby="gallery-title">
            <h2 id="gallery-title">Process &amp; Screens</h2>
            {gallery.map((item) => <CaseStudyMedia key={item.label} label={item.label} bg={item.bg} media={item.media} />)}
          </section>
        )}

        <section id="outcome" className="story story-dark scroll-mt-14">
          <Reveal>
            <h2>The outcome</h2>
            <p className="story-lead">{project.outcome}</p>
          </Reveal>
          <Reveal>
            <h2>What I learned</h2>
            <p>{project.learnings}</p>
          </Reveal>
        </section>

        <ProjectPager previousProject={previousProject} nextProject={nextProject} />
      </main>
      <footer className="case-footer"><SiteLegal /></footer>
    </div>
  );
}
