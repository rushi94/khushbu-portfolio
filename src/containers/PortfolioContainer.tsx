import PortfolioPage from '../pages/PortfolioPage';
import CaseStudyPage from '../pages/CaseStudyPage';
import { PROJECTS } from '../data/projects';
import { AppRouter, AppLink, useAppRouter } from '../routing/AppRouter';
import { useEffect } from 'react';

function RoutedPortfolio() {
  const { location } = useAppRouter();
  const pathname = location.split(/[?#]/, 1)[0].replace(/\/$/, '') || '/';
  const match = pathname.match(/^\/case-studies\/([^/]+)$/);
  const project = match ? PROJECTS.find((item) => item.id === match[1]) : undefined;

  useEffect(() => {
    const currentProject = project;
    const title = currentProject
      ? `${currentProject.title} | UX/UI & Graphic Design Case Study | Khushbu Patel`
      : 'Khushbu Patel | Graphic, Visual & UX/UI Designer';
    const description = currentProject
      ? `${currentProject.title}: ${currentProject.summary} Case study by Toronto-based UX/UI and graphic designer Khushbu Patel.`
      : 'Khushbu Patel is a Toronto-based UX/UI and graphic designer creating brand-aligned digital experiences for teams across the Greater Toronto Area. Explore her portfolio.';
    document.title = title;

    const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', window.location.href.split('#')[0]);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', currentProject ? 'summary_large_image' : 'summary');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let routeStructuredData = document.head.querySelector<HTMLScriptElement>('script[data-route-structured-data]');
    if (currentProject) {
      if (!routeStructuredData) {
        routeStructuredData = document.createElement('script');
        routeStructuredData.type = 'application/ld+json';
        routeStructuredData.dataset.routeStructuredData = 'true';
        document.head.appendChild(routeStructuredData);
      }
      routeStructuredData.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: currentProject.title,
        description: currentProject.summary,
        creator: { '@type': 'Person', name: 'Khushbu Patel', jobTitle: 'UX/UI and Graphic Designer' },
        dateCreated: currentProject.year,
        genre: currentProject.category,
        keywords: [currentProject.role, currentProject.tools, 'UX/UI design', 'graphic design', 'Toronto'].join(', '),
        url: `${window.location.origin}${pathname}/`,
      });
    } else {
      routeStructuredData?.remove();
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${pathname === '/' ? '/' : `${pathname}/`}`;
  }, [pathname, project]);

  useEffect(() => {
    if (!match) return;
    // A shared link such as /case-studies/x/#screens opens on that section.
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) {
      section.scrollIntoView({ behavior: 'instant' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  if (project) return <CaseStudyPage project={project} />;
  if (pathname !== '/') {
    return (
      <main className="grid min-h-screen place-items-center bg-[#FAFAFA] px-6 text-center text-[#111827]">
        <div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#93315E]">Page not found</p><h1 className="heading-1 font-editorial text-4xl">This project has moved.</h1><AppLink to="/" className="mt-6 inline-flex rounded-full bg-[#93315E] px-5 py-3 text-sm font-medium text-white">Return to portfolio</AppLink></div>
      </main>
    );
  }
  return <PortfolioPage />;
}

export default function PortfolioContainer() {
  return <AppRouter><RoutedPortfolio /></AppRouter>;
}
