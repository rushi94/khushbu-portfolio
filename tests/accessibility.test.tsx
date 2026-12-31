// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import useRevealOnScroll from '../src/hooks/useRevealOnScroll';
import PortfolioHeader from '../src/components/PortfolioHeader';
import { ContactFooter, WorkSection } from '../src/components/PortfolioSections';
import CaseStudyMedia from '../src/components/CaseStudyMedia';
import { resetIntroSeen } from '../src/hooks/introSeen';
import PortfolioPage from '../src/pages/PortfolioPage';
import CaseStudyPage from '../src/pages/CaseStudyPage';
import { AppLink, AppRouter, useAppRouter } from '../src/routing/AppRouter';
import { PROJECTS, CATEGORIES, CONTACT_EMAIL } from '../src/data/projects';

beforeEach(() => {
  resetIntroSeen();
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)' ? false : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  if (!HTMLElement.prototype.animate) {
    Object.defineProperty(HTMLElement.prototype, 'animate', {
      configurable: true,
      value: vi.fn(() => ({ finished: Promise.resolve(), cancel: vi.fn() })),
    });
  }
});

afterEach(() => {
  cleanup();
  window.history.replaceState({}, '', '/');
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('accessibility behavior', () => {
  it('navigates between portfolio routes without reload and responds to browser history', async () => {
    function RouteHarness() {
      const { location } = useAppRouter();
      return <><output>{location}</output><AppLink to="/case-studies/digital-kiosk/">Open project</AppLink></>;
    }
    const user = userEvent.setup();
    render(<AppRouter><RouteHarness /></AppRouter>);
    await user.click(screen.getByRole('link', { name: 'Open project' }));
    expect(screen.getByText('/case-studies/digital-kiosk/')).toBeTruthy();
    expect(window.location.pathname).toBe('/case-studies/digital-kiosk/');

    window.history.replaceState({}, '', '/');
    fireEvent.popState(window);
    await waitFor(() => expect(screen.getByText('/')).toBeTruthy());
  });

  it('reveals intersecting content without requiring a minimum viewport percentage', async () => {
    let options: IntersectionObserverInit | undefined;
    let callback: IntersectionObserverCallback | undefined;
    let observed: Element | undefined;
    class TestIntersectionObserver {
      constructor(observerCallback: IntersectionObserverCallback, observerOptions?: IntersectionObserverInit) {
        callback = observerCallback;
        options = observerOptions;
      }
      observe(target: Element) {
        observed = target;
      }
      unobserve() {}
      disconnect() {}
      takeRecords() { return []; }
      root = null;
      rootMargin = '0px';
      thresholds = [0];
    }
    vi.stubGlobal('IntersectionObserver', TestIntersectionObserver);
    function RevealHarness() {
      const [ref, visible] = useRevealOnScroll<HTMLDivElement>();
      return <div ref={ref} data-visible={visible} />;
    }
    render(<RevealHarness />);

    expect(options?.threshold).toBe(0);
    expect(options?.rootMargin).toBeUndefined();
    expect(observed).toBeInstanceOf(HTMLDivElement);
    callback?.([{ isIntersecting: true, target: observed! } as IntersectionObserverEntry], {} as IntersectionObserver);
    await waitFor(() => expect(document.querySelector('[data-visible]')?.getAttribute('data-visible')).toBe('true'));
  });

  it('uses ordinary pressed buttons for filters and announces the result count', async () => {
    function FilterHarness() {
      const [active, setActive] = useState<string>('All');
      const projects = active === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === active);
      return (
        <AppRouter>
          <WorkSection
            sectionRef={{ current: null }}
            isVisible
            activeFilter={active}
            onFilterChange={setActive}
            projects={projects}
            onOpenProject={() => undefined}
          />
        </AppRouter>
      );
    }
    const user = userEvent.setup();
    render(<FilterHarness />);

    const uiUxFilter = screen.getByRole('button', { name: 'UI/UX' });
    expect(uiUxFilter.getAttribute('aria-pressed')).toBe('false');
    expect(screen.queryByRole('tab')).toBeNull();
    await user.click(uiUxFilter);
    expect(uiUxFilter.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('status').textContent).toContain('projects in UI/UX');
    expect(screen.getByText('2024').className).not.toContain('/80');
    expect(screen.getByRole('link', { name: 'Read full case study: Digital Kiosk' }).className).toContain('min-h-11');
  });

  it('shows a live copy confirmation and names the email action', async () => {
    function CopyHarness() {
      const [copied, setCopied] = useState(false);
      return <ContactFooter copied={copied} onCopyEmail={() => setCopied(true)} />;
    }
    const user = userEvent.setup();
    render(<CopyHarness />);
    const copyButton = screen.getByRole('button', { name: `Copy email: ${CONTACT_EMAIL}` });
    expect(screen.getByRole('status').textContent).toBe('');
    await user.click(copyButton);
    expect(screen.getByRole('status').textContent).toBe('Copied to clipboard');
    expect(copyButton.textContent).toContain(CONTACT_EMAIL);
  });

  it('returns focus to the mobile menu button after Escape', async () => {
    function HeaderHarness() {
      const [open, setOpen] = useState(false);
      return <PortfolioHeader mobileMenuOpen={open} onToggleMenu={() => setOpen((value) => !value)} onCloseMenu={() => setOpen(false)} />;
    }
    const user = userEvent.setup();
    render(<HeaderHarness />);
    expect(screen.getByRole('link', { name: 'Khushbu Patel home' }).getAttribute('href')).toBe('/');
    expect(screen.getByRole('banner').className).toContain('sticky top-0');
    const menuButton = screen.getByRole('button', { name: 'Open menu' });
    await user.click(menuButton);
    const mobileNavigation = screen.getByRole('navigation', { name: 'Mobile navigation' });
    mobileNavigation.querySelector('a')?.focus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).toBeNull();
    expect(document.activeElement).toBe(menuButton);
  });

  it('lets the skip link and Escape dismiss the logo intro without trapping focus', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    const skipLink = screen.getByRole('link', { name: 'Skip to main content' });
    expect(document.getElementById('capabilities')?.className).toContain('scroll-mt-20');
    expect(document.getElementById('work')?.className).toContain('scroll-mt-20');
    expect(document.getElementById('about')?.className).toContain('scroll-mt-20');
    expect(document.getElementById('contact')?.className).toContain('scroll-mt-20');
    expect(skipLink.parentElement?.hasAttribute('inert')).toBe(false);
    const hiddenProjectAction = screen.getByRole('button', { name: 'Preview case study: Digital Kiosk' });
    expect(hiddenProjectAction.closest('[inert]')?.hasAttribute('inert')).toBe(true);
    await user.click(skipLink);
    await waitFor(() => {
      expect(screen.getByRole('main').hasAttribute('inert')).toBe(false);
      expect(document.activeElement).toBe(screen.getByRole('main'));
    });

    // A fresh mount verifies the overlay's Escape dismissal independently.
    cleanup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.getByRole('main').hasAttribute('inert')).toBe(false));
  });

  it('keeps Space activation native for the intro button', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    const introButton = screen.getByRole('button', { name: 'Scroll to explore' });
    // jsdom does not enforce inert, so check for it explicitly.
    expect(introButton.closest('[inert]')).toBeNull();
    introButton.focus();
    await user.keyboard(' ');
    await waitFor(() => {
      expect(screen.getByRole('main').hasAttribute('inert')).toBe(false);
      expect(document.activeElement).toBe(screen.getByRole('main'));
    });
  });

  it('plays the intro on each fresh visit, not on in-site returns or section links', () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    expect(screen.getByRole('main').closest('[inert]')).not.toBeNull();
    fireEvent.keyDown(window, { key: 'Escape' });
    cleanup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    expect(screen.getByRole('main').closest('[inert]')).toBeNull();

    // A reload forgets that the intro was seen.
    cleanup();
    resetIntroSeen();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    expect(screen.getByRole('main').closest('[inert]')).not.toBeNull();

    cleanup();
    resetIntroSeen();
    window.history.replaceState({}, '', '/#contact');
    Element.prototype.scrollIntoView ??= () => undefined;
    render(<AppRouter><PortfolioPage /></AppRouter>);
    expect(screen.getByRole('main').closest('[inert]')).toBeNull();
  });

  it('replays the intro after a refresh on a homepage section, but not after one on a case study', async () => {
    vi.stubGlobal('performance', { getEntriesByType: () => [{ type: 'reload' }] });
    const loadAt = async (url: string) => {
      window.history.replaceState({}, '', url);
      vi.resetModules();
      return import('../src/hooks/introSeen');
    };

    const home = await loadAt('/#about');
    expect(home.shouldSkipIntro()).toBe(false);
    home.rememberIntroSeen();
    expect(home.shouldSkipIntro()).toBe(true);

    const caseStudy = await loadAt('/case-studies/digital-kiosk/');
    window.history.replaceState({}, '', '/#work');
    expect(caseStudy.shouldSkipIntro()).toBe(true);
    window.history.replaceState({}, '', '/');
    expect(caseStudy.shouldSkipIntro()).toBe(true);
  });

  it('scrolls to the top from the header name without reloading or replaying the intro', () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'Escape' });
    window.history.replaceState({}, '', '/#about');
    vi.mocked(window.scrollTo).mockClear();
    // fireEvent returns false when the browser's own navigation was prevented.
    expect(fireEvent.click(screen.getByRole('link', { name: 'Khushbu Patel home' }))).toBe(false);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    expect(window.location.hash).toBe('');
    expect(screen.getByRole('main').closest('[inert]')).toBeNull();
  });

  it('shows the homepage menu on case studies, with links back to the homepage sections', () => {
    render(<AppRouter><CaseStudyPage project={PROJECTS[0]} /></AppRouter>);
    const menu = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect([...menu.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual(['/#work', '/#capabilities', '/#about', '/#contact']);
    expect([...menu.querySelectorAll('[aria-current]')].map((link) => link.textContent)).toEqual(['Projects']);
    fireEvent.click(screen.getByRole('link', { name: 'Khushbu Patel home' }));
    expect(window.location.pathname).toBe('/');
  });

  it('offers a floating case-study navigation that follows the page and lists only its sections', () => {
    const migration = PROJECTS.find((project) => project.id === 'website-migration-redesign')!;
    render(<AppRouter><CaseStudyPage project={migration} /></AppRouter>);
    const nav = document.querySelector<HTMLElement>('nav[aria-label="Case study sections"]')!;
    const links = [...nav.querySelectorAll('a')];
    expect(links.map((link) => link.textContent)).toEqual(['Overview', 'Brief', 'Story', 'Screens', 'Decisions', 'Learnings']);
    for (const link of links) expect(document.querySelector(link.getAttribute('href')!)).not.toBeNull();
    // It is there from the top of the page.
    expect(nav.hasAttribute('inert')).toBe(false);
    expect(nav.querySelector('[aria-current]')?.textContent).toBe('Overview');
    const sections = [...document.querySelectorAll('main > section[id]')].map((section) => `#${section.id}`);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(sections);

    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(900);
    for (const id of ['overview', 'brief', 'story', 'screens', 'decisions', 'learnings']) {
      const top = ['overview', 'brief', 'story'].includes(id) ? 0 : 5000;
      vi.spyOn(document.getElementById(id)!, 'getBoundingClientRect').mockReturnValue({ top } as DOMRect);
    }
    fireEvent.scroll(window);
    expect(nav.querySelector('[aria-current]')?.textContent).toBe('Story');
  });

  it('hides unfinished galleries and falls back when a video fails', () => {
    const kiosk = PROJECTS.find((project) => project.id === 'digital-kiosk')!;
    const { container, unmount } = render(<AppRouter><CaseStudyPage project={kiosk} /></AppRouter>);
    expect(container.querySelector('figure')).toBeNull();
    expect(screen.queryByText('Process & Screens')).toBeNull();
    unmount();

    render(<CaseStudyMedia label="Demo" bg="" media={{ type: 'video', src: '/missing.mp4', alt: 'Demo video' }} />);
    fireEvent.error(screen.getByLabelText('Demo video'));
    expect(screen.queryByLabelText('Demo video')).toBeNull();
  });

  it('moves focus into the page when keyboard scrolling completes the intro', async () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'End' });
    fireEvent.keyDown(window, { key: 'End' });
    await waitFor(() => {
      expect(screen.getByRole('main').hasAttribute('inert')).toBe(false);
      expect(document.activeElement).toBe(screen.getByRole('main'));
    });
  });

  it('passes automated axe checks on the case-study overlay', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'Escape' });
    const preview = await screen.findByRole('button', { name: 'Preview case study: Digital Kiosk' });
    await user.click(preview);
    const modalResults = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
    expect(modalResults.violations.map(({ id, help }) => `${id}: ${help}`)).toEqual([]);
    expect(screen.queryByRole('button', { name: 'Next Project' })).toBeNull();
    expect(screen.queryByRole('button', { name: /Back to work/ })).toBeNull();
  });

  it('expands the overlay into the full case-study page', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'Escape' });
    await user.click(await screen.findByRole('button', { name: 'Preview case study: Digital Kiosk' }));
    const expand = screen.getByRole('link', { name: 'Expand to full case study: Digital Kiosk' });
    expect(expand.getAttribute('href')).toBe('/case-studies/digital-kiosk/');
    expect(screen.getByRole('button', { name: 'Close case study' })).toBeTruthy();
    await user.click(expand);
    await waitFor(() => expect(window.location.pathname).toBe('/case-studies/digital-kiosk/'));
  });

  it('opens the pop-up from the Quick look button and returns focus to it', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'Escape' });
    const quickLook = await screen.findByRole('button', { name: 'Quick look: Digital Kiosk' });
    await user.click(quickLook);
    expect(screen.getByRole('dialog')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Close case study' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.activeElement).toBe(quickLook);
  });

  it('keeps focus on the opener when the pop-up closes before its opening frame runs', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'Escape' });
    const quickLook = await screen.findByRole('button', { name: 'Quick look: Digital Kiosk' });

    // Hold every frame back until focus returns to the opener.
    const frames = new Map<number, FrameRequestCallback>();
    let nextFrame = 1;
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      frames.set(nextFrame, callback);
      return nextFrame++;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation((id) => { frames.delete(id); });

    await user.click(quickLook);
    quickLook.addEventListener('focus', () => frames.forEach((callback) => callback(0)), { once: true });
    await user.click(screen.getByRole('button', { name: 'Close case study' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.activeElement).toBe(quickLook);
  });

  it('leads the landing page with the two main case studies and leaves out the map', () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    const titles = [...document.querySelectorAll('#work h3')].map((heading) => heading.textContent);
    expect(titles).toEqual([
      'Accessible Web Platform Migration',
      'Digital Kiosk',
      'Interlink Physiotherapy',
      'Trade Show Inventory App',
      'Marketing Inventory App',
    ]);
  });

  it('never links to the hidden map from the previous and next links', () => {
    for (const project of PROJECTS) {
      const { unmount } = render(<AppRouter><CaseStudyPage project={project} /></AppRouter>);
      const links = [...screen.getByRole('navigation', { name: 'Other case studies' }).querySelectorAll('a')].map((link) => link.getAttribute('href'));
      expect(links).toHaveLength(2);
      expect(links).not.toContain('/case-studies/map-infographic/');
      expect(links).not.toContain(`/case-studies/${project.id}/`);
      unmount();
    }
  });

  it('does not expose an invalid aria-label on the hero heading', () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.getAttribute('aria-label')).toBeNull();
    expect(heading.textContent).toContain('Designing calm, intuitive interfaces for real-world products.');
  });

  it('passes automated axe checks on the interactive portfolio', async () => {
    document.documentElement.lang = 'en';
    render(<AppRouter><PortfolioPage /></AppRouter>);
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(screen.getByRole('main').hasAttribute('inert')).toBe(false));
    const results = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
    expect(results.violations.map(({ id, help }) => `${id}: ${help}`)).toEqual([]);
  });

  it('passes automated axe checks on a standalone case-study page', async () => {
    document.documentElement.lang = 'en';
    render(<AppRouter><CaseStudyPage project={PROJECTS[0]} /></AppRouter>);
    expect(screen.getByRole('heading', { level: 1, name: PROJECTS[0].title })).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' }).textContent).toContain(PROJECTS[0].title);
    expect(screen.getByRole('navigation', { name: 'Other case studies' }).querySelectorAll('a')).toHaveLength(2);
    const results = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
    expect(results.violations.map(({ id, help }) => `${id}: ${help}`)).toEqual([]);
  });
});
