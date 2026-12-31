// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import useRevealOnScroll from '../src/hooks/useRevealOnScroll';
import PortfolioHeader from '../src/components/PortfolioHeader';
import ContactFooter from '../src/components/ContactFooter';
import CaseStudyMedia from '../src/components/CaseStudyMedia';
import PortfolioPage from '../src/pages/PortfolioPage';
import CaseStudyPage from '../src/pages/CaseStudyPage';
import { AppLink, AppRouter, useAppRouter } from '../src/routing/AppRouter';
import { TAGLINES } from '../src/data/taglines';
import { PROJECTS, CONTACT_EMAIL } from '../src/data/projects';

beforeEach(() => {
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

  it('lists every project with a case-study link, a quick look and a tagline', () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    for (const project of PROJECTS) {
      expect(screen.getByRole('link', { name: `Read full case study: ${project.title}` }).getAttribute('href')).toBe(`/case-studies/${project.id}/`);
      expect(screen.getByRole('button', { name: `Quick look: ${project.title}` })).toBeTruthy();
      expect(TAGLINES[project.id]).toBeTruthy();
    }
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
    render(<AppRouter><HeaderHarness /></AppRouter>);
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

  it('offers a skip link and keeps sections clear of the sticky navigation', () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    expect(screen.getByRole('link', { name: 'Skip to main content' }).getAttribute('href')).toBe('#main-content');
    expect(screen.getByRole('main').id).toBe('main-content');
    for (const id of ['work', 'capabilities', 'about']) {
      expect(document.getElementById(id)?.className).toContain('scroll-mt-12');
    }
    expect(document.getElementById('contact')).not.toBeNull();
  });

  it('scrolls to a linked section when arriving from another page', () => {
    window.history.replaceState({}, '', '/#contact');
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    render(<AppRouter><PortfolioPage /></AppRouter>);
    expect(scrollIntoView.mock.instances[0]).toBe(document.getElementById('contact'));
  });

  it('hides unfinished galleries and falls back when a video fails', () => {
    const { container, unmount } = render(<AppRouter><CaseStudyPage project={PROJECTS[0]} /></AppRouter>);
    expect(container.querySelector('figure')).toBeNull();
    expect(screen.queryByText('Process & Screens')).toBeNull();
    unmount();

    render(<CaseStudyMedia label="Demo" bg="" media={{ type: 'video', src: '/missing.mp4', alt: 'Demo video' }} />);
    fireEvent.error(screen.getByLabelText('Demo video'));
    expect(screen.queryByLabelText('Demo video')).toBeNull();
  });

  it('passes automated axe checks on the case-study overlay', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    const preview = await screen.findByRole('button', { name: 'Quick look: Digital Kiosk' });
    await user.click(preview);
    const modalResults = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } });
    expect(modalResults.violations.map(({ id, help }) => `${id}: ${help}`)).toEqual([]);
  });

  it('expands the overlay into the full case-study page', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    await user.click(await screen.findByRole('button', { name: 'Quick look: Digital Kiosk' }));
    const expand = screen.getByRole('link', { name: 'Expand to full case study: Digital Kiosk' });
    expect(expand.getAttribute('href')).toBe('/case-studies/digital-kiosk/');
    expect(screen.getByRole('button', { name: 'Close case study' })).toBeTruthy();
    await user.click(expand);
    await waitFor(() => expect(window.location.pathname).toBe('/case-studies/digital-kiosk/'));
  });

  it('opens the pop-up from the Quick look button and returns focus to it', async () => {
    const user = userEvent.setup();
    render(<AppRouter><PortfolioPage /></AppRouter>);
    const quickLook = await screen.findByRole('button', { name: 'Quick look: Digital Kiosk' });
    await user.click(quickLook);
    expect(screen.getByRole('dialog')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Close case study' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.activeElement).toBe(quickLook);
  });

  it('does not expose an invalid aria-label on the hero heading', () => {
    render(<AppRouter><PortfolioPage /></AppRouter>);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.getAttribute('aria-label')).toBeNull();
    expect(heading.textContent).toContain('Complex work.');
  });

  it('passes automated axe checks on the interactive portfolio', async () => {
    document.documentElement.lang = 'en';
    render(<AppRouter><PortfolioPage /></AppRouter>);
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
