import { useCallback, useEffect, useState } from 'react';
import PortfolioHeader from '../components/PortfolioHeader';
import ProjectTile from '../components/ProjectTile';
import ScrollStatement from '../components/ScrollStatement';
import CaseStudyModal from '../components/CaseStudyModal';
import ContactFooter from '../components/ContactFooter';
import Reveal from '../components/Reveal';
import { CAPABILITIES, CONTACT_EMAIL, PROJECTS } from '../data/projects';
import type { Project } from '../types/project';

// The kiosk opens the page and Interlink follows full width; the rest sit in pairs.
const TILE_ORDER = ['digital-kiosk', 'interlink-physiotherapy', 'trade-show-inventory-app', 'marketing-inventory-app', 'website-migration-redesign', 'map-infographic'];
const TILES = [...PROJECTS].sort((a, b) => TILE_ORDER.indexOf(a.id) - TILE_ORDER.indexOf(b.id));

const STATEMENT = 'I bring product design and graphic design together. Touchscreen kiosks. Internal inventory tools. Brand refreshes. Always looking for ways to make things easier to understand and use.';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard access needs a secure page; fall back to a temporary field.
    const focused = document.activeElement as HTMLElement | null;
    const input = document.createElement('input');
    input.value = text;
    input.readOnly = true;
    input.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(input);
    input.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    input.remove();
    focused?.focus();
    return copied;
  }
}

export default function PortfolioPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickLook, setQuickLook] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);
  const closeQuickLook = useCallback(() => setQuickLook(null), []);

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <div className="site">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <PortfolioHeader mobileMenuOpen={mobileMenuOpen} onToggleMenu={() => setMobileMenuOpen((open) => !open)} onCloseMenu={closeMenu} />

      <main id="main-content" tabIndex={-1}>
        <section className="hero">
          <p className="hero-kicker">UX/UI &amp; Graphic Designer</p>
          <h1>Complex work.<br /><span>Made calm.</span></h1>
          <p className="hero-lede">I’m Khushbu Patel. I design interfaces, brands and websites that people understand the first time.</p>
        </section>

        <section id="work" className="work scroll-mt-12" aria-labelledby="work-title">
          <h2 id="work-title" className="sr-only">Selected work</h2>
          {TILES.map((project, index) => (
            <ProjectTile key={project.id} project={project} wide={index < 2} eager={index === 0} onQuickLook={setQuickLook} />
          ))}
        </section>

        <section className="statement-section" aria-label="How I work">
          <ScrollStatement text={STATEMENT} />
        </section>

        <section id="capabilities" className="section scroll-mt-12">
          <Reveal><h2>From first idea to <br className="desktop-only" />finished product.</h2></Reveal>
          <div className="capabilities">
            {CAPABILITIES.map(({ icon: Icon, title, description }) => (
              <Reveal key={title} className="capability">
                <Icon aria-hidden="true" strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="section section-alt scroll-mt-12">
          <Reveal><h2>Meet the designer.</h2></Reveal>
          <div className="bento">
            <Reveal className="bento-photo"><img src="/assets/khushbu-patel.webp" alt="Khushbu Patel" width={408} height={510} loading="lazy" /></Reveal>
            <Reveal className="bento-years"><p><strong>6+</strong> years of experience</p></Reveal>
            <Reveal className="bento-projects"><p><strong>20+</strong> graphic, interface and website projects</p></Reveal>
            <Reveal className="bento-b2b"><p><strong>B2B</strong> industries, from design to delivery</p></Reveal>
            <Reveal className="bento-background">
              <h3>A psychology and media studies background.</h3>
              <p>Experience across marketing, in-house, and digital teams.</p>
              <a href="https://www.linkedin.com/in/khushbupatel95" target="_blank" rel="noopener noreferrer" className="button">Connect on LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            </Reveal>
            <Reveal className="bento-skills">
              <dl>
                <div><dt>UX / UI</dt><dd>User flows, wireframing, interactive prototypes, design systems, usability testing.</dd></div>
                <div><dt>Visual &amp; Brand</dt><dd>Identity systems, typography, print &amp; packaging collateral, digital campaign assets.</dd></div>
                <div><dt>Toolkit</dt><dd>Figma, Adobe Creative Suite, Webflow, WordPress, HTML/CSS foundations.</dd></div>
              </dl>
            </Reveal>
          </div>
        </section>
      </main>

      <ContactFooter copied={copied} onCopyEmail={async () => setCopied(await copyText(CONTACT_EMAIL))} />
      {quickLook && <CaseStudyModal project={quickLook} onClose={closeQuickLook} />}
    </div>
  );
}
