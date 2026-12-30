import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  X,
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  FileText,
  Layers,
  Sparkles,
  Gauge,
  Mail,
  Copy,
  Check,
  Globe,
} from 'lucide-react';
import PortfolioHeader from '../components/PortfolioHeader';
import ProjectCard from '../components/ProjectCard';
import CaseStudyMedia from '../components/CaseStudyMedia';
import type { CaseStudyGalleryItem } from '../content/case-study-schema';

const PROJECTS = [
  {
    id: 'digital-kiosk',
    title: 'Digital Smart Kiosk',
    category: 'UI/UX',
    year: '2025',
    role: 'Sr. Lead UX/UI Designer',
    tools: 'Figma, Prototyping, Usability Testing',
    summary:
      'A touch-first self-service ordering and wayfinding kiosk designed to reduce queue times and eliminate checkout friction.',
    objective:
      'Cut average self-serve ordering time and eliminate queue bottlenecks during lunch and dinner rushes.',
    challenge:
      'First-time visitors struggled with dense multi-level menus and small touch targets, causing frequent walk-aways during peak hours.',
    solution:
      'Redesigned the flow around large visual cards, progressive customization steps, clear price anchors, and an accessible bottom-reach action bar.',
    outcome:
      'Cut average ordering time by 38% in usability sessions and achieved a 96% first-attempt task completion rate across all age groups.',
    learnings:
      'Bottom-anchored primary CTAs and upfront modifier counts dramatically lower hesitation for first-time kiosk users.',
    artwork: () => (
      <div className="w-full h-full bg-gradient-to-br from-[#F3F0EA] to-[#E6DFD3] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-36 sm:w-44 lg:w-48 max-w-full bg-[#111827] rounded-[1.5rem] p-2 sm:p-2.5 shadow-[0_24px_50px_-14px_rgba(17,24,39,0.28)] border border-black/10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="bg-[#FAFAFA] rounded-[1.1rem] p-2.5 sm:p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="h-2 w-11 rounded-full bg-[#B45309]" />
              <span className="h-2 w-5 rounded-full bg-[#E5E7EB]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="aspect-square rounded-lg bg-[#FEF3C7] border border-[#F59E0B]/25 flex flex-col justify-end p-2">
                <span className="h-1.5 w-8 bg-[#B45309]/70 rounded" />
              </div>
              <div className="aspect-square rounded-lg bg-[#E5E7EB] flex flex-col justify-end p-2">
                <span className="h-1.5 w-8 bg-[#111827]/35 rounded" />
              </div>
              <div className="aspect-square rounded-lg bg-[#F4F4F5] flex flex-col justify-end p-2">
                <span className="h-1.5 w-10 bg-[#111827]/25 rounded" />
              </div>
              <div className="aspect-square rounded-lg bg-[#111827] flex flex-col justify-end p-2">
                <span className="h-1.5 w-8 bg-white/80 rounded" />
              </div>
            </div>
            <div className="h-7 w-full rounded-lg bg-[#111827] flex items-center justify-center">
              <span className="h-1.5 w-14 rounded-full bg-white/90" />
            </div>
          </div>
        </div>
      </div>
    ),
    gallery: [
      { label: 'Touch-Target Wireframe System', bg: 'from-[#F4F4F5] to-[#E4E4E7]' },
      { label: 'High-Contrast Accessibility States', bg: 'from-[#FEF3C7] to-[#FDE68A]' },
    ],
  },
  {
    id: 'grill-house',
    title: 'Grill House',
    category: 'Branding',
    year: '2025',
    role: 'Brand & Visual Designer',
    tools: 'Illustrator, InDesign, Photoshop',
    summary:
      'Warm, contemporary restaurant identity spanning logo mark, print menus, packaging systems, and digital social templates.',
    objective:
      'Elevate brand perception and direct-order conversion across physical packaging and digital menus.',
    challenge:
      'The restaurant needed to evolve from a generic takeout spot into a memorable neighborhood dining destination.',
    solution:
      'Created an editorial wordmark paired with terracotta accents, textured kraft packaging graphics, and scannable typographic menu hierarchies.',
    outcome:
      'Launched a cohesive brand across signage, menus, and delivery packaging, helping lift direct online orders and brand recall.',
    learnings:
      'Consistent typography between print menus and mobile order cards builds immediate trust at checkout.',
    artwork: () => (
      <div className="w-full h-full bg-gradient-to-br from-[#2C1A12] via-[#3F2317] to-[#1F120C] flex items-center justify-center p-4 sm:p-6 lg:p-8 text-[#FAFAFA]">
        <div className="w-full max-w-[210px] sm:max-w-[235px] border border-[#D97706]/40 bg-black/20 rounded-sm px-4 py-5 sm:px-6 sm:py-6 text-center shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="text-[8px] sm:text-[9px] tracking-[0.28em] sm:tracking-[0.32em] uppercase text-[#F59E0B] mb-2">
            Est. 2025
          </div>
          <div
            className="text-3xl sm:text-4xl leading-none tracking-tight"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Grill
            <br />
            <span className="italic text-[#FBBF24]">House</span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/15 text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-white/65">
            Wood-Fired Kitchen
          </div>
        </div>
      </div>
    ),
    gallery: [
      { label: 'Menu Typography & Grid', bg: 'from-[#3F2317] to-[#2C1A12]' },
      { label: 'Takeout Packaging Suite', bg: 'from-[#E7E5E4] to-[#D6D3D1]' },
    ],
  },
  {
    id: 'interlink-physiotherapy',
    title: 'Interlink Physiotherapy Branding',
    category: 'Branding',
    year: '2024',
    role: 'Brand Identity Designer',
    tools: 'Illustrator, Figma, InDesign',
    summary:
      'Calm, clinical-yet-human visual identity for a multidisciplinary physiotherapy clinic focused on mobility and recovery.',
    objective:
      'Replace a clinical, fragmented look with a reassuring identity system and clearer intake collateral.',
    challenge:
      'Healthcare clinics often feel sterile or intimidating; Interlink wanted to communicate expertise while feeling welcoming and reassuring.',
    solution:
      'Developed a balanced geometric mark symbolizing connected movement, paired with calm slate-indigo tones, clean sans-serif type, and patient guides.',
    outcome:
      'Delivered a full brand guideline book, clinic signage, business stationery, and modular social graphics used across all patient touchpoints.',
    learnings:
      'Pairing clinical clarity with warm accent tokens reduces intake anxiety for first-time patients.',
    artwork: () => (
      <div className="w-full h-full bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-[230px] sm:max-w-[255px] bg-white rounded-xl border border-indigo-100 shadow-[0_20px_40px_-14px_rgba(30,27,75,0.16)] p-4 sm:p-5 space-y-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <svg className="w-9 h-9 text-indigo-950 shrink-0" viewBox="0 0 40 40" fill="none">
              <circle cx="15" cy="20" r="10" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="25" cy="20" r="10" stroke="#B45309" strokeWidth="2.5" />
            </svg>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold tracking-tight text-[#111827] truncate">
                INTERLINK
              </div>
              <div className="text-[9px] uppercase tracking-[0.18em] text-[#52525B] truncate">
                Physiotherapy
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            <span className="h-5 rounded bg-indigo-950" />
            <span className="h-5 rounded bg-indigo-200" />
            <span className="h-5 rounded bg-[#B45309]" />
            <span className="h-5 rounded bg-[#F4F4F5] border border-[#E5E7EB]" />
          </div>
        </div>
      </div>
    ),
    gallery: [
      { label: 'Logo Construction & Clear Space', bg: 'from-[#E0E7FF] to-[#C7D2FE]' },
      { label: 'Stationery & Patient Welcome Kit', bg: 'from-[#FAFAFA] to-[#E5E7EB]' },
    ],
  },
  {
    id: 'website-migration-redesign',
    title: 'Website Migration & Redesign',
    category: 'Web',
    year: '2024',
    role: 'Web & UX Designer',
    tools: 'Figma, WordPress, Webflow',
    summary:
      'End-to-end architecture audit, visual redesign, and seamless platform migration for a content-heavy corporate website.',
    objective:
      'Consolidate 40+ legacy pages into a faster, maintainable design system without losing search equity.',
    challenge:
      'An outdated legacy site suffered from broken navigation, slow mobile load times, and inconsistent page templates across 40+ URLs.',
    solution:
      'Consolidated the sitemap, designed a modular component library in Figma, preserved SEO equity with redirect mapping, and launched responsive layouts.',
    outcome:
      'Improved mobile usability scores significantly, reduced bounce rates, and empowered the internal marketing team to publish pages independently.',
    learnings:
      'Auditing content hierarchy before visual polish prevents carrying legacy clutter into the new system.',
    artwork: () => (
      <div className="w-full h-full bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-[245px] sm:max-w-[275px] bg-white rounded-xl shadow-[0_20px_40px_-14px_rgba(0,0,0,0.14)] border border-black/5 overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="h-5 sm:h-6 bg-[#FAFAFA] border-b border-[#E5E7EB] flex items-center px-3 gap-1.5">
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
          </div>
          <div className="p-4 space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-2 w-14 bg-[#111827] rounded" />
              <div className="flex gap-1.5">
                <div className="h-1.5 w-7 bg-zinc-200 rounded" />
                <div className="h-1.5 w-7 bg-zinc-200 rounded" />
              </div>
            </div>
            <div className="space-y-1.5 py-1">
              <div className="h-4 w-4/5 bg-[#111827] rounded" />
              <div className="h-4 w-3/5 bg-[#B45309]/85 rounded" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-11 rounded-lg bg-[#F4F4F5] border border-[#E5E7EB]" />
              <div className="h-11 rounded-lg bg-[#FEF3C7] border border-amber-200/70" />
              <div className="h-11 rounded-lg bg-[#F4F4F5] border border-[#E5E7EB]" />
            </div>
          </div>
        </div>
      </div>
    ),
    gallery: [
      { label: 'Before/After Sitemap Architecture', bg: 'from-[#F4F4F5] to-[#E5E7EB]' },
      { label: 'Responsive Component Library', bg: 'from-[#E0E7FF] to-[#F3F4F6]' },
    ],
  },
  {
    id: 'trade-show-inventory-app',
    title: 'Trade Show Inventory App',
    category: 'UI/UX',
    year: '2024',
    role: 'Product Designer (UI/UX)',
    tools: 'Figma, Design Systems, Mobile UX',
    summary:
      'A mobile-first tracking app helping event teams scan, reserve, and monitor booths, banners, and promo assets across trade shows.',
    objective:
      'Eliminate missing booth hardware and spreadsheet drift across concurrent expo schedules.',
    challenge:
      'Teams relied on fragile spreadsheets to manage shipping crates across multiple events, leading to missing hardware and last-minute stress.',
    solution:
      'Designed a clean barcode-scan check-in/out workflow, real-time asset status badges, and event calendar views optimized for one-handed use.',
    outcome:
      'Streamlined pre-event packing workflows and gave operations leads instant visibility into asset availability across simultaneous shows.',
    learnings:
      'High-contrast status chips and thumb-zone actions matter most when crews work in dim convention halls.',
    artwork: () => (
      <div className="w-full h-full bg-gradient-to-br from-[#18181B] to-[#27272A] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-32 sm:w-40 max-w-full bg-white rounded-[1.5rem] p-2 shadow-2xl border border-white/10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="w-9 sm:w-10 h-1 bg-zinc-200 rounded-full mx-auto mb-2" />
          <div className="px-1 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold text-[#111827]">Booth Assets</span>
              <span className="px-1.5 py-0.5 text-[7px] rounded bg-emerald-100 text-emerald-800 font-medium">
                24 Ready
              </span>
            </div>
            <div className="p-1.5 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] space-y-1">
              <div className="h-1.5 w-16 bg-[#111827]/80 rounded" />
              <div className="h-1 w-10 bg-zinc-300 rounded" />
            </div>
            <div className="p-1.5 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] space-y-1">
              <div className="h-1.5 w-20 bg-[#111827]/80 rounded" />
              <div className="h-1 w-12 bg-[#B45309]/70 rounded" />
            </div>
            <div className="h-7 rounded-lg bg-[#111827] flex items-center justify-center">
              <span className="text-[8px] text-white font-medium tracking-wide">Scan Asset QR</span>
            </div>
          </div>
        </div>
      </div>
    ),
    gallery: [
      { label: 'One-Handed Mobile Flow', bg: 'from-[#27272A] to-[#18181B]' },
      { label: 'Status Badge Token System', bg: 'from-[#ECFDF5] to-[#D1FAE5]' },
    ],
  },
  {
    id: 'marketing-inventory-app',
    title: 'Marketing Inventory App',
    category: 'Web',
    year: '2023',
    role: 'UX/UI Designer',
    tools: 'Figma, Data Visualization, Dashboard UI',
    summary:
      'An internal web dashboard centralizing print collateral, swag requests, vendor approvals, and regional stock alerts.',
    objective:
      'Give regional marketers a single source of truth for print stock and 2-click reorder approvals.',
    challenge:
      'Regional marketing managers had no single source of truth for collateral quantities, causing over-ordering and inconsistent brand assets.',
    solution:
      'Designed a calm, low-clutter SaaS workspace with scannable inventory tables, low-stock threshold alerts, and a 2-click reorder modal.',
    outcome:
      'Reduced duplicate print orders and cut internal asset request turnaround time from days to hours.',
    learnings:
      'Proactive stock thresholds prevent emergency rush-print surcharges far better than post-hoc reports.',
    artwork: () => (
      <div className="w-full h-full bg-gradient-to-br from-[#F5F5F4] to-[#E7E5E4] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-[245px] sm:max-w-[275px] bg-white rounded-xl border border-[#E5E7EB] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.12)] p-3.5 sm:p-4 space-y-3 transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2">
            <div className="h-2 w-20 bg-[#111827] rounded" />
            <div className="h-4 w-14 rounded-full bg-[#FEF3C7] border border-amber-200/80" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB]">
              <div className="text-[8px] text-[#52525B]">SKUs</div>
              <div className="text-xs font-semibold text-[#111827]">148</div>
            </div>
            <div className="p-2 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB]">
              <div className="text-[8px] text-[#52525B]">Low</div>
              <div className="text-xs font-semibold text-[#B45309]">09</div>
            </div>
            <div className="p-2 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB]">
              <div className="text-[8px] text-[#52525B]">Queue</div>
              <div className="text-xs font-semibold text-[#111827]">12</div>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-full bg-[#F4F4F5] rounded overflow-hidden">
              <div className="h-full w-3/4 bg-[#111827]" />
            </div>
            <div className="h-2.5 w-full bg-[#F4F4F5] rounded overflow-hidden">
              <div className="h-full w-2/5 bg-[#B45309]" />
            </div>
          </div>
        </div>
      </div>
    ),
    gallery: [
      { label: 'Table Density & Filter Patterns', bg: 'from-[#FAFAFA] to-[#E7E5E4]' },
      { label: 'Low-Stock Reorder Workflow', bg: 'from-[#FEF3C7] to-[#FFEDD5]' },
    ],
  },
];

const CATEGORIES = ['All', 'UI/UX', 'Branding', 'Web'];
const CONTACT_EMAIL = 'khushbu.patel95@outlook.com';

const CAPABILITIES = [
  {
    icon: Layers,
    title: 'Product & UX Architecture',
    description:
      'Translating ambiguous workflows, kiosk touchpoints, and internal tools into intuitive user flows and validated prototypes.',
  },
  {
    icon: Sparkles,
    title: 'Design Systems & Visual Craft',
    description:
      'Building accessible component libraries, editorial typography, and cohesive brand identities that scale cleanly across platforms.',
  },
  {
    icon: Gauge,
    title: 'Outcome-Driven Execution',
    description:
      'Partnering closely with engineering and stakeholders to ship measurable improvements in speed, clarity, and conversion.',
  },
];

function useRevealOnScroll(): [React.RefObject<HTMLElement | null>, boolean] {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

type Project = (typeof PROJECTS)[number];

const HERO_INTRODUCTION =
  'I’m Khushbu Patel, a multidisciplinary UX/UI and graphics designer translating complex workflows into clear digital experiences, brand identities, and high-converting web platforms.';

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [typedIntroduction, setTypedIntroduction] = useState('');
  const [introProgress, setIntroProgress] = useState(0);
  const introProgressRef = useRef(0);
  const projectOpenerRef = useRef<HTMLElement | null>(null);
  const projectArtworkRectRef = useRef<DOMRect | null>(null);
  const shouldAnimateFromArtworkRef = useRef(false);
  const modalAnimationRef = useRef<Animation | null>(null);
  const modalClosingRef = useRef(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const [capRef, capVisible] = useRevealOnScroll();
  const [workRef, workVisible] = useRevealOnScroll();
  const [aboutRef, aboutOpen] = useRevealOnScroll();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const openProject = useCallback((project: Project, artworkElement: HTMLElement) => {
    projectOpenerRef.current = document.activeElement as HTMLElement;
    projectArtworkRectRef.current = artworkElement.getBoundingClientRect();
    shouldAnimateFromArtworkRef.current = true;
    modalClosingRef.current = false;
    setIsModalClosing(false);
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(async () => {
    if (modalClosingRef.current) return;
    modalClosingRef.current = true;
    setIsModalClosing(true);
    const modal = modalRef.current;
    const artwork = projectArtworkRectRef.current;
    const modalRect = modal?.getBoundingClientRect();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (modal && artwork && modalRect && !prefersReducedMotion) {
      const currentClipPath = window.getComputedStyle(modal).clipPath;
      const right = modalRect.right - artwork.right;
      const bottom = modalRect.bottom - artwork.bottom;
      const targetClipPath = `inset(${artwork.top - modalRect.top}px ${right}px ${bottom}px ${artwork.left - modalRect.left}px round 16px)`;
      modalAnimationRef.current?.cancel();
      const animation = modal.animate(
        [
          { clipPath: currentClipPath, opacity: 1 },
          { clipPath: targetClipPath, opacity: 0 },
        ],
        { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
      );
      modalAnimationRef.current = animation;
      try {
        await animation.finished;
      } catch {
        // The animation may be canceled if another project is opened immediately.
      }
    }

    setSelectedProject(null);
    setIsModalClosing(false);
    modalClosingRef.current = false;
    projectArtworkRectRef.current = null;
    shouldAnimateFromArtworkRef.current = false;
    modalAnimationRef.current = null;
    projectOpenerRef.current?.focus();
  }, []);

  const goToNextProject = useCallback(() => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
    if (modalRef.current) modalRef.current.scrollTop = 0;
    setSelectedProject(nextProject);
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const modal = modalRef.current;
    const artworkRect = projectArtworkRectRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => modalCloseRef.current?.focus());

    if (modal && artworkRect && shouldAnimateFromArtworkRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      modalAnimationRef.current?.cancel();
      const modalRect = modal.getBoundingClientRect();
      const animation = modal.animate(
        [
          {
            clipPath: `inset(${artworkRect.top - modalRect.top}px ${modalRect.right - artworkRect.right}px ${modalRect.bottom - artworkRect.bottom}px ${artworkRect.left - modalRect.left}px round 16px)`,
            opacity: 0.98,
          },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 },
        ],
        { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' },
      );
      modalAnimationRef.current = animation;
    }
    shouldAnimateFromArtworkRef.current = false;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeProject();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => !element.hasAttribute('hidden'));

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, closeProject]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleMenuEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleMenuEscape);
    return () => window.removeEventListener('keydown', handleMenuEscape);
  }, [mobileMenuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const input = document.createElement('input');
      input.value = CONTACT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      introProgressRef.current = 1;
      setIntroProgress(1);
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    let touchStartY = 0;

    const updateIntroProgress = (amount: number) => {
      const revealDistance = window.innerHeight * 0.15;
      const nextProgress = Math.min(
        Math.max(introProgressRef.current + amount / revealDistance, 0),
        1,
      );

      introProgressRef.current = nextProgress;
      setIntroProgress(nextProgress);

      if (nextProgress >= 1) {
        document.body.style.overflow = previousBodyOverflow;
        document.documentElement.style.overflow = previousHtmlOverflow;
        window.scrollTo(0, 0);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (introProgressRef.current >= 1) return;
      event.preventDefault();
      updateIntroProgress(event.deltaY);
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (introProgressRef.current >= 1) return;
      event.preventDefault();
      const touchY = event.touches[0]?.clientY ?? touchStartY;
      updateIntroProgress(touchStartY - touchY);
      touchStartY = touchY;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (introProgressRef.current >= 1) return;
      if (['ArrowDown', 'PageDown', ' ', 'End'].includes(event.key)) {
        event.preventDefault();
        updateIntroProgress(window.innerHeight * 0.1);
      }
      if (['ArrowUp', 'PageUp', 'Home'].includes(event.key)) {
        event.preventDefault();
        updateIntroProgress(window.innerHeight * -0.1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedIntroduction(HERO_INTRODUCTION);
      return;
    }

    let characterIndex = 0;
    let typingTimeout: number | undefined;
    const typeNextCharacter = () => {
      characterIndex += 1;
      const character = HERO_INTRODUCTION[characterIndex - 1];
      setTypedIntroduction(HERO_INTRODUCTION.slice(0, characterIndex));

      if (characterIndex >= HERO_INTRODUCTION.length) return;

      const naturalVariation = 24 + Math.random() * 18;
      const wordPause = character === ' ' ? 12 : 0;
      const punctuationPause = character === ',' ? 120 : character === '.' ? 300 : 0;
      typingTimeout = window.setTimeout(
        typeNextCharacter,
        naturalVariation + wordPause + punctuationPause,
      );
    };
    const startDelay = window.setTimeout(typeNextCharacter, 400);

    return () => {
      window.clearTimeout(startDelay);
      if (typingTimeout !== undefined) window.clearTimeout(typingTimeout);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] antialiased selection:bg-[#B45309]/15 selection:text-[#111827] overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Fonts & Tactile Motion Keyframes */}
      {/* Portfolio presentation styles are loaded from src/styles/portfolio.css. */}

      {/* ===================================================================== */}
      {/* 1. STICKY MINIMAL TOP NAV                                             */}
      {/* ===================================================================== */}
      <PortfolioHeader
        mobileMenuOpen={mobileMenuOpen}
        onToggleMenu={() => setMobileMenuOpen((previous) => !previous)}
        onCloseMenu={() => setMobileMenuOpen(false)}
      />

      <div
        className="logo-intro"
        style={{
          opacity: 1,
          pointerEvents: introProgress >= 0.98 ? 'none' : 'auto',
          visibility: introProgress >= 1 ? 'hidden' : 'visible',
        }}
        aria-hidden={introProgress >= 1}
      >
        <div
          className="logo-intro-mark"
          style={{
            transform: `scale(${1 + Math.pow(introProgress, 1.35) * 12})`,
            opacity: Math.max(0, 1 - introProgress * 1.18),
          }}
        >
          <img
            src="/assets/khushbu-badhiwala-logo.png"
            alt=""
            className="logo-intro-image"
          />
        </div>

        <button
          type="button"
          className="logo-intro-scroll"
          onClick={() => {
            introProgressRef.current = 1;
            setIntroProgress(1);
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
            window.scrollTo(0, 0);
          }}
        >
          <span>Scroll to explore</span>
          <ArrowDownRight className="w-4 h-4" />
        </button>
      </div>

      <main id="main-content" tabIndex={-1}>
        {/* =================================================================== */}
        {/* 2. REFINED EDITORIAL HERO                                           */}
        {/* =================================================================== */}
        <section className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-24 sm:pb-24 border-b border-[#E5E7EB]">
          <div className="max-w-3xl xl:max-w-4xl hero-animate">
            <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#B45309] mb-4 sm:mb-5">
              UX/UI &amp; Graphics Designer — Toronto
            </p>
            <h1 className="font-editorial fluid-hero-title tracking-tight text-[#111827] mb-5 sm:mb-6">
              Designing calm, intuitive interfaces for{' '}
              <em className="italic font-normal text-[#B45309]">real-world</em> products.
            </h1>
            <p
              className="text-sm sm:text-base lg:text-lg text-[#52525B] leading-relaxed max-w-2xl mb-8 sm:mb-10"
              aria-label={HERO_INTRODUCTION}
            >
              <span aria-hidden="true">
                {typedIntroduction}
                {typedIntroduction !== HERO_INTRODUCTION && (
                  <span className="typewriter-caret" aria-hidden="true" />
                )}
              </span>
            </p>
            <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-[#93315E] text-white text-sm font-medium hover:bg-[#93315E]/90 hover:font-semibold transition-all duration-200"
              >
                View Selected Work
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 3. "WHAT I BRING TO PRODUCT TEAMS" (3-Pillar Section)               */}
        {/* =================================================================== */}
        <section
          id="capabilities"
          ref={capRef}
          className={`max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-[#E5E7EB] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            capVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#52525B] mb-2">
              Capabilities
            </p>
            <h2 className="font-editorial fluid-section-title tracking-tight text-[#111827]">
              What I bring to product teams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {CAPABILITIES.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                style={{ transitionDelay: `${index * 90}ms` }}
                className={`rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7 space-y-4 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(17,24,39,0.1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                  capVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#93315E]/10 text-[#93315E] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold tracking-tight text-[#111827]">
                  {title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 4. 2-COLUMN FILTERABLE WORK GRID WITH IMPACT METRICS                */}
        {/* =================================================================== */}
        <section
          id="work"
          ref={workRef}
          className={`max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            workVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#52525B] mb-2">
                Selected Case Studies
              </p>
              <h2 className="font-editorial fluid-section-title tracking-tight text-[#111827]">
                Featured Projects
              </h2>
            </div>

            {/* Responsive Category Filter Pills (horizontal scroll on 320px, wrap on wider) */}
            <div
              className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onKeyDown={(event) => {
                      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                      event.preventDefault();
                      const tabs = Array.from(
                        (event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('button[role="tab"]') ?? []),
                      );
                      const currentIndex = tabs.indexOf(event.currentTarget);
                      const direction = event.key === 'ArrowRight' ? 1 : -1;
                      const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
                      tabs[nextIndex].click();
                      tabs[nextIndex].focus();
                    }}
                    onClick={() => setActiveFilter(category)}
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

          {/* 2-Column Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-10 sm:gap-y-12">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={`${activeFilter}-${project.id}`}
                project={project}
                activeFilter={activeFilter}
                index={index}
                onOpen={(cardProject, artworkElement) =>
                  openProject(cardProject as Project, artworkElement)
                }
              />
            ))}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 5. ABOUT STRIP                                                      */}
        {/* =================================================================== */}
        <section
          id="about"
          ref={aboutRef}
          className={`border-t border-[#E5E7EB] bg-white transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
            aboutOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
            <div className="md:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B45309] mb-3">
                About
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl tracking-tight text-[#111827]">
                Clarity over clutter.
              </h2>
            </div>
            <div className="md:col-span-8 space-y-6 text-[#52525B] leading-relaxed">
              <p className="text-base sm:text-lg text-[#111827]/90">
                My work bridges human-centered product thinking with sharp graphic craft—whether
                designing a touch-first kiosk flow, untangling an internal inventory tool, or
                refreshing a brand&apos;s digital presence.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E7EB]">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827] mb-2">
                    UX / UI
                  </h3>
                  <p className="text-sm">
                    User flows, wireframing, interactive prototypes, design systems, usability
                    testing.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827] mb-2">
                    Visual &amp; Brand
                  </h3>
                  <p className="text-sm">
                    Identity systems, typography, print &amp; packaging collateral, digital
                    campaign assets.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827] mb-2">
                    Toolkit
                  </h3>
                  <p className="text-sm">
                    Figma, Adobe Creative Suite, Webflow, WordPress, HTML/CSS foundations.
                  </p>
                </div>
              </div>
              <a
                href="https://www.linkedin.com/in/khushbupatel95"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#93315E] hover:underline underline-offset-4"
                aria-label="Visit Khushbu Patel's LinkedIn profile (opens in a new tab)"
              >
                Let’s connect on LinkedIn
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================================== */}
      {/* 6. COPY-TO-CLIPBOARD CONTACT FOOTER                                   */}
      {/* ===================================================================== */}
      <footer id="contact" className="border-t border-[#E5E7EB] bg-[#FAFAFA]">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10 pb-12 sm:pb-14 border-b border-[#E5E7EB]">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B45309] mb-4">
                Get in touch
              </p>
              <h2 className="font-editorial fluid-section-title tracking-tight text-[#111827] mb-4 sm:mb-5">
                Let’s work together.
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                Available for full-time UX/UI roles, brand refreshes, and selective freelance
                collaborations.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3.5 rounded-full bg-[#111827] text-[#FAFAFA] text-xs sm:text-sm font-medium hover:bg-[#374151] transition-colors duration-200 break-all sm:break-normal"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{CONTACT_EMAIL}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 shrink-0 text-emerald-300" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0 opacity-75 group-hover:opacity-100" />
                )}
              </button>
              <span
                className={`text-xs text-[#B45309] font-medium transition-opacity duration-200 ${
                  copied ? 'opacity-100' : 'opacity-0'
                }`}
                role="status"
                aria-live="polite"
              >
                Copied to clipboard
              </span>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#52525B]">
            <p>&copy; 2027 Khushbu Patel. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <a
                href="https://www.linkedin.com/in/khushbupatel95"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#111827] transition-colors inline-flex items-center gap-1.5"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* 7. FULL-SCREEN CASE STUDY MODAL (with smooth enter/exit & ESC close)  */}
      {/* ===================================================================== */}
      {selectedProject && (
        <div
          onClick={closeProject}
          className={`fixed inset-0 z-50 bg-[#111827]/40 backdrop-blur-sm ${
            isModalClosing ? 'backdrop-out' : 'backdrop-in'
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-summary"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            role="document"
            className="modal-scroll fixed inset-0 sm:inset-4 md:inset-6 bg-[#FAFAFA] sm:rounded-2xl overflow-y-auto shadow-2xl border border-[#E5E7EB] pb-[env(safe-area-inset-bottom)]"
          >
            {/* Sticky Modal Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-8 lg:px-10 h-16 pt-[env(safe-area-inset-top)] bg-[#FAFAFA]/95 backdrop-blur border-b border-[#E5E7EB]">
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#B45309] truncate">
                {selectedProject.category} — {selectedProject.year}
              </span>
              <button
                type="button"
                onClick={closeProject}
                className="shrink-0 min-h-11 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E5E7EB] bg-white text-xs font-medium text-[#111827] hover:border-[#111827] transition-colors"
                aria-label="Close case study"
                ref={modalCloseRef}
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Modal Content Body */}
            <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-14">
              <h2
                id="modal-title"
                className="font-editorial fluid-section-title tracking-tight text-[#111827] mb-3 sm:mb-4"
              >
                {selectedProject.title}
              </h2>
              <p
                id="modal-summary"
                className="text-sm sm:text-base lg:text-lg text-[#52525B] leading-relaxed max-w-2xl mb-8 sm:mb-10"
              >
                {selectedProject.summary}
              </p>

              {/* Hero Visual Mockup */}
              <div className="w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-[#E5E7EB] mb-8 sm:mb-10">
                {selectedProject.artwork()}
              </div>

              {/* Metadata Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 py-6 border-y border-[#E5E7EB] mb-10 sm:mb-12 text-sm">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] mb-1">
                    Role
                  </p>
                  <p className="text-[#111827] font-medium">{selectedProject.role}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] mb-1">
                    Year
                  </p>
                  <p className="text-[#111827] font-medium">{selectedProject.year}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] mb-1">
                    Tools
                  </p>
                  <p className="text-[#111827] font-medium">{selectedProject.tools}</p>
                </div>
              </div>

              {/* Objective */}
              <div className="mb-8 sm:mb-10 space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                  Objective
                </h3>
                <p className="text-sm sm:text-base text-[#111827]/90 leading-relaxed max-w-3xl">
                  {selectedProject.objective}
                </p>
              </div>

              {/* Challenge / Solution / Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-14">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                    01 — Challenge
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                    02 — Solution
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                    03 — Outcome
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              {/* Key Learnings */}
              <div className="rounded-xl bg-white border border-[#E5E7EB] p-5 sm:p-6 mb-10 sm:mb-14 space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                  Key Learnings
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {selectedProject.learnings}
                </p>
              </div>

              {/* Visual Gallery Stack */}
              <div className="space-y-5 sm:space-y-6 mb-10 sm:mb-14">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#52525B]">
                  Process &amp; Screens
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {selectedProject.gallery.map((item, index) => (
                    <CaseStudyMedia
                      key={item.label}
                      projectId={selectedProject.id}
                      slot={index + 1}
                      label={item.label}
                      bg={item.bg}
                    />
                  ))}
                </div>
              </div>

              {/* Modal Footer Navigation ("Next Project →") */}
              <div className="pt-6 sm:pt-8 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={closeProject}
                  className="text-sm font-medium text-[#52525B] hover:text-[#111827] transition-colors text-left sm:text-center py-2"
                >
                  ← Back to work
                </button>
                <button
                  type="button"
                  onClick={goToNextProject}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-full bg-[#93315E] text-white text-sm font-medium hover:bg-[#93315E]/90 transition-colors"
                >
                  Next Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}