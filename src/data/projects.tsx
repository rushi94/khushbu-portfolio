import type { Project } from '../types/project';
import { Gauge, Layers, Sparkles } from 'lucide-react';

export const PROJECTS = [
	{
		id: 'digital-kiosk',
		title: 'Digital Kiosk',
		category: 'UI/UX',
		year: '2024',
		role: 'Product Designer',
		tools: 'Figma, Photoshop, Illustrator',
		summary: 'A high-fidelity touchscreen experience that presents product information, strengthens brand identity, and supports engaging trade show and sales presentations.',
		objective: 'Design a visually engaging, intuitive, and scalable touchscreen interface that communicates product information, reinforces brand identity, and enhances customer engagement during trade shows and sales presentations.',
		challenge: 'The interface needed to make product information easy to explore, remain visually consistent with the brand, and support fast-paced sales conversations while staying adaptable for future updates.',
		solution: 'Created high-fidelity layouts with clear visual hierarchy, consistent brand colours, typography and iconography, and reusable UI components. Balanced marketing storytelling with intuitive touchscreen interactions, refining concepts with marketing and sales stakeholders.',
		outcome: 'Delivered a polished, brand-consistent digital kiosk interface that supports product engagement at trade shows and demos, strengthens sales conversations through clear visual storytelling, and provides a scalable foundation for future updates.',
		learnings: 'Reusable components maintained consistency across kiosk screens and reduced future design effort. The final design balanced accessibility, clarity, and brand storytelling in a real-world marketing environment.',
		detailSections: [
			{
				title: 'Visual UI Focus',
				points: [
					'Designed high-fidelity UI layouts optimized for large touchscreen displays.',
					'Applied brand colour systems, typography, and iconography to ensure visual consistency.',
					'Established a clear visual hierarchy to guide users through product information.',
					'Created reusable UI components aligned with brand standards.',
					'Balanced marketing storytelling with usability.',
				],
			},
			{
				title: 'Accessibility & Design Considerations',
				points: [
					'Optimized colour contrast and typography for readability and alignment with WCAG principles.',
					'Designed large touch targets for ease of interaction across diverse users.',
					'Maintained consistent spacing and layout structure to reduce cognitive load.',
				],
			},
			{
				title: 'Collaboration & Process',
				points: [
					'Partnered with marketing and sales teams to align design with campaign messaging and product priorities.',
					'Presented concepts to internal stakeholders and incorporated feedback through iterative design reviews.',
					'Worked within an agile workflow, refining UI layouts as requirements and timelines evolved.',
				],
			},
		],
		artwork: () => (
			<img
				src="/case-studies/digital-kiosk/images/digital-kiosk-primary.webp"
				alt="Digital kiosk product and packaging presentation"
				className="w-full h-full object-cover object-center"
			/>
		),
		gallery: [
			{ label: 'Touch-Target Wireframe System', bg: 'from-[#F4F4F5] to-[#E4E4E7]' },
			{ label: 'High-Contrast Accessibility States', bg: 'from-[#FEF3C7] to-[#FDE68A]' },
		],
	},
	{
		id: 'interlink-physiotherapy',
		title: 'Interlink Physiotherapy',
		category: 'Branding',
		year: '2025',
		role: 'Brand Designer',
		tools: 'Illustrator, Photoshop',
		summary: 'A cohesive, patient-centered healthcare brand identity designed from scratch to build trust and scale across digital and print applications.',
		objective: 'Design a cohesive brand identity from scratch that builds trust, supports patient engagement, and scales across digital and print applications.',
		challenge: 'As a new brand, Interlink had no visual system. The identity needed to balance clinical professionalism with a warm, human-friendly tone, scale with the business, and remain consistent across marketing, digital, and clinic materials.',
		solution: 'Established a clear brand direction using calm, cool colours to communicate trust and care, clean typography and spacing for clarity and structure, and minimal forms with balanced layouts to feel approachable. Applied the visual system across marketing and clinic touchpoints.',
		outcome: 'Successfully launched a cohesive healthcare brand, established recognition from day one, contributed to a 20% increase in customer awareness, and delivered a scalable system to support future expansion.',
		learnings: 'Working with Interlink Physiotherapy to build a cohesive brand identity showed how a thoughtful visual system can communicate care, energy, and expertise while capturing the essence of a patient-centered approach to physiotherapy.',
		detailSections: [
			{
				title: 'Brand Direction & Identity Highlights',
				points: [
					'Used calm, cool colours to communicate trust and care.',
					'Applied clean typography and considered spacing to create clarity and structure.',
					'Used minimal forms and balanced layouts to keep the identity approachable.',
					'Created a credible, welcoming visual identity that is easy to recognize.',
				],
			},
			{
				title: 'Brand Applications',
				points: [
					'Marketing collateral and promotional materials.',
					'Social media graphics and templates.',
					'Clinic signage and printed materials.',
				],
			},
		],
		artwork: () => (
			<img
				src="/case-studies/interlink-physiotherapy/images/interlink-storefront.webp"
				alt="Interlink Physiotherapy storefront branding mockup"
				className="w-full h-full object-cover object-center"
			/>
		),
		gallery: [
			{ label: 'Interlink Clinic Storefront', bg: 'from-[#E0E7FF] to-[#C7D2FE]' },
			{
				label: 'Brand Identity & Visual System',
				bg: 'from-[#FAFAFA] to-[#E5E7EB]',
				media: {
					type: 'image',
					src: '/case-studies/interlink-physiotherapy/images/interlink-branding.webp',
					alt: 'Interlink Physiotherapy brand identity and visual system',
				},
			},
		],
	},
	{
		id: 'website-migration-redesign',
		title: 'Accessible Web Platform Migration',
		category: 'Web',
		year: '2026',
		role: 'Product Designer',
		tools: 'Figma, WordPress (Elementor), HTML, CSS, JavaScript',
		contributionNote: 'Figma, WordPress Elementor, HTML/CSS/JS, WCAG 2.0 Audit',
		scope: 'Kentico to WordPress Migration, WCAG 2.0, Core Page Redesign',
		summary: 'Migrating Van der Graaf from Kentico to WordPress while designing new, WCAG 2.0 compliant templates for core pages.',
		objective: 'Move Van der Graaf off an outdated, inflexible Kentico site and onto WordPress. Along with the migration, redesign four key templates (Homepage banner and grid, Careers, Literature, and Trade Show Detail) with built in WCAG 2.0 accessibility across English, French, and Spanish.',
		challenge: 'Kentico had become a bottleneck: rigid, carrying security risks, and dependent on IT for even small updates. Customers, engineers, and applicants met disconnected layouts and inconsistent accessibility, while the Literature page offered no search, filters, or language options.',
		solution: 'I focused the redesign on four high-traffic templates and moved lower-traffic pages over largely as they were, so we could leave Kentico sooner. Reusable Elementor templates carried WCAG 2.0 checks from the start. For Literature, I designed and coded a searchable table with filters for language, type, and industry.',
		outcome: 'Kentico is retired, along with its security risks. Marketing and HR now publish without waiting on IT, and visitors can find literature, trade shows, and open roles with less effort in English, French, and Spanish.',
		comparison: {
			before: {
				label: 'Legacy Kentico',
				text: 'Crowded layouts, heavy text blocks, uneven color contrast, and a static Literature page with no search, language options, or filters.',
			},
			after: {
				label: 'WordPress Block System',
				text: 'Consistent UI built from reusable Elementor cards and grids, WCAG 2.0 color contrast and readable type, and a custom coded Literature table with search plus Language, Type, and Industry filters.',
			},
		},
		detailLabel: 'Migration notes',
		detailDotColor: 'rose',
		detailSections: [
			{
				title: 'Scope, Seamless UI & WCAG 2.0',
				points: [
					'Prioritized four templates for launch: Homepage (banner and grid), Careers, Literature, and Trade Show Detail. Lower traffic pages moved over as is after a content cleanup so we could get off Kentico sooner.',
					'Built WCAG 2.0 Level AA checks into every template and verified them with contrast checker tools and full keyboard walkthroughs covering focus states, skip to content navigation, and A- / 100% / A+ text scaling.',
					'Tuned responsive logo scaling and header spacing for both desktop and mobile viewports so the brand mark stayed crisp, legible, and balanced alongside multilingual navigation and accessibility controls.',
					'Used the same spacing, cards, and button styles across every redesigned page so switching between products, Literature downloads, Trade Shows, and Careers feels unified.',
					'Reviewed layouts and language flows with sales, engineers, and clients across global regions so English, French, and Spanish copy and filtering worked smoothly without breaking the grid.',
				],
			},
			{
				title: 'System, Trade Offs & Collaboration',
				points: [
					'Built reusable page templates in Elementor on WordPress so non technical marketing and HR staff can update banners, jobs, and trade show details (dates, venues, booth numbers) without breaking layout spacing or accessibility.',
					'Replaced a static Literature page that had no filters or language options with a custom HTML, CSS, and JavaScript table inside WordPress, letting visitors search and filter brochures, catalogs, white papers, and manuals by Language, Type, and Industry.',
					"Designed around Elementor's native widgets and grid structure rather than custom coded legacy layouts to keep ongoing maintenance low and editing fast.",
					'Removed outdated content during the move instead of copying old clutter into the new site.',
					'Worked with internal stakeholders and IT to keep Trade Show Detail pages aligned with booth materials like the Digital Kiosk.',
				],
			},
		],
		learnings: 'A good migration is not a copy and paste job. It is a chance to clear out old clutter, build WCAG 2.0 accessibility right into the templates, validate real workflows with global teams, and leave behind a site the business can actually update and maintain.',
		artwork: () => (
			<img
				src="/case-studies/website-migration-redesign/images/website-migration-main.webp"
				alt="Van der Graaf website homepage shown in a desktop browser and on a phone"
				className="w-full h-full object-cover object-center"
			/>
		),
		thumbnailArtwork: () => (
			<img
				src="/case-studies/website-migration-redesign/images/website-migration-card.webp"
				alt="Van der Graaf website homepage shown in a desktop browser and on a phone"
				className="w-full h-full object-cover object-center"
			/>
		),
		gallery: [
			{
				label: 'Literature Table & Filters',
				bg: 'from-[#F1F0EC] to-[#DDDCD6]',
				wide: true,
				media: {
					type: 'image',
					src: '/case-studies/website-migration-redesign/images/website-migration-literature.webp',
					alt: 'Literature table with language checkboxes, plus open Type and Industry menus for filtering documents',
					caption: 'Literature: a custom coded table with searchable, multi-select filters for type and industry.',
				},
			},
			{
				label: 'Trade Show Detail Template',
				bg: 'from-[#F1F0EC] to-[#DDDCD6]',
				media: {
					type: 'image',
					src: '/case-studies/website-migration-redesign/images/website-migration-event.webp',
					alt: 'Trade show page with event details, a map, a countdown, and buttons to book a meeting, save, and share',
					caption: 'Trade Show Detail: event facts on one side, actions on the other.',
				},
			},
			{
				label: 'Careers Page',
				bg: 'from-[#F1F0EC] to-[#DDDCD6]',
				media: {
					type: 'image',
					src: '/case-studies/website-migration-redesign/images/website-migration-careers.webp',
					alt: 'Careers page design with a Build Your Career With Van der Graaf banner and a Join Our Team button',
					caption: 'Careers: a clear message and one primary action up front.',
				},
			},
			{
				label: 'Careers Page Modules',
				bg: 'from-[#F1F0EC] to-[#DDDCD6]',
				wide: true,
				media: {
					type: 'image',
					src: '/case-studies/website-migration-redesign/images/website-migration-careers-modules.webp',
					alt: 'Careers page sections showing career areas, team photos, reasons to join, and employee benefits',
					caption: 'Careers modules: reusable cards for career areas, team culture, and benefits.',
				},
			},
		],
	},
	{
		id: 'trade-show-inventory-app',
		title: 'Trade Show Inventory App',
		category: 'UI/UX',
		year: '2025',
		role: 'UX/UI Designer',
		tools: 'Figma',
		summary: 'A mobile-first tracking app helping event teams scan, reserve, and monitor booths, banners, and promo assets across trade shows.',
		objective: 'Eliminate missing booth hardware and spreadsheet drift across concurrent expo schedules.',
		challenge: 'Teams relied on fragile spreadsheets to manage shipping crates across multiple events, leading to missing hardware and last-minute stress.',
		solution: 'Designed a clean barcode-scan check-in/out workflow, real-time asset status badges, and event calendar views optimized for one-handed use.',
		outcome: 'Streamlined pre-event packing workflows and gave operations leads instant visibility into asset availability across simultaneous shows.',
		learnings: 'High-contrast status chips and thumb-zone actions matter most when crews work in dim convention halls.',
		artwork: () => (
			<img
				src="/case-studies/trade-show-inventory-app/images/trade-show-inventory-main.webp"
				alt="Trade show inventory app product interface"
				className="w-full h-full object-cover object-center"
			/>
		),
		thumbnailArtwork: () => (
			<div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#152333] via-[#24394A] to-[#111827] p-5 sm:p-7">
				<img
					src="/case-studies/trade-show-inventory-app/images/trade-show-inventory-main.webp"
					alt=""
					aria-hidden="true"
					className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
				/>
				<div className="absolute -left-10 -top-12 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />
				<div className="absolute -bottom-14 -right-10 h-44 w-44 rounded-full bg-emerald-300/20 blur-3xl" />
				<div className="relative h-full w-full -rotate-1 rounded-2xl border border-white/70 bg-white/95 p-2 shadow-[0_24px_55px_-22px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.02] sm:p-2.5">
					<img
						src="/case-studies/trade-show-inventory-app/images/trade-show-inventory-main.webp"
						alt="Trade show inventory app interface shown in a floating preview"
						className="h-full w-full rounded-xl object-contain"
					/>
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
		year: '2025',
		role: 'UX/UI Designer',
		tools: 'Figma',
		summary: 'An internal web dashboard centralizing print collateral, swag requests, vendor approvals, and regional stock alerts.',
		objective: 'Give regional marketers a single source of truth for print stock and 2-click reorder approvals.',
		challenge: 'Regional marketing managers had no single source of truth for collateral quantities, causing over-ordering and inconsistent brand assets.',
		solution: 'Designed a calm, low-clutter SaaS workspace with scannable inventory tables, low-stock threshold alerts, and a 2-click reorder modal.',
		outcome: 'Reduced duplicate print orders and cut internal asset request turnaround time from days to hours.',
		learnings: 'Proactive stock thresholds prevent emergency rush-print surcharges far better than post-hoc reports.',
		artwork: () => (
			<div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F4F1EA] via-[#ECEBE4] to-[#DCE5DD] p-3 sm:p-5 lg:p-7">
				<img
					src="/case-studies/marketing-inventory-app/images/marketing-inventory-items.webp"
					alt="Marketing inventory items and branded promotional products"
					className="h-full w-full rounded-xl object-contain drop-shadow-[0_18px_22px_rgba(31,41,55,0.18)]"
				/>
			</div>
		),
		thumbnailArtwork: () => (
			<div className="relative flex h-full w-full items-center overflow-hidden bg-gradient-to-br from-[#DCEAF5] via-[#F8FBFE] to-[#C8DFF0] px-4 py-3 sm:px-6 sm:py-4">
				<div className="absolute -left-12 -top-16 h-44 w-44 rounded-full bg-[#005296]/15 blur-3xl" />
				<div className="relative z-10 flex w-[56%] flex-col justify-center pr-2 text-[#111827]">
					<p className="font-editorial text-xl leading-[0.95] tracking-tight sm:text-3xl">
						Good things,<br />
						<span className="italic text-[#93315E]">in good</span><br />
						order.
					</p>
				</div>
				<div className="relative ml-auto h-[94%] w-[36%] -rotate-2 rounded-xl border border-white bg-white p-1.5 shadow-[0_18px_36px_-20px_rgba(17,24,39,0.32)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.03] sm:p-2">
					<img
						src="/case-studies/marketing-inventory-app/images/marketing-inventory-items.webp"
						alt=""
						aria-hidden="true"
						className="h-full w-full rounded-lg bg-[#FAFAFA] object-contain object-center"
					/>
				</div>
			</div>
		),
		gallery: [
			{ label: 'Table Density & Filter Patterns', bg: 'from-[#FAFAFA] to-[#E7E5E4]' },
			{ label: 'Low-Stock Reorder Workflow', bg: 'from-[#FEF3C7] to-[#FFEDD5]' },
		],
	},
	{
		id: 'map-infographic',
		title: 'Map Infographic',
		category: 'Branding',
		year: '2026',
		role: 'Product Designer',
		tools: 'Adobe Illustrator',
		summary: 'A clear, colour-coded map infographic showing Van der Graaf client presence across the Food Processing, Mining, and Packaging industries.',
		objective: 'Clearly show where Van der Graaf (VDG) clients are located across Food Processing, Mining, and Packaging so prospective customers and partners can quickly understand VDG’s reach in each sector.',
		challenge: 'VDG serves clients across geographically dispersed regions and three distinct industries. The core design challenge was showing all locations on one map without visual clutter, overlapping pins, or confusing labels, while keeping the artwork clean and scalable for print and web.',
		solution: 'Created a clean, colour-coded map infographic in Adobe Illustrator using organized vector layers and distinct markers for Food Processing, Mining, and Packaging. Balanced spacing, legends, and typographic hierarchy to keep dense regions readable across formats.',
		outcome: 'Delivered an easy-to-scan map infographic that communicates VDG client locations across all three industries. The scalable vector asset gives sales and marketing teams a practical visual that builds credibility by showing real-world client presence in each sector.',
		learnings: 'Keeping the focus on client locations made the data faster to scan. High-contrast sector colours paired with a simple legend separated industries clearly, while organizing regions, markers, and labels into Illustrator layers kept edits and exports efficient.',
		detailSections: [
			{
				title: 'Map Design Principles',
				points: [
					'Keep the focus narrow: removing unnecessary decorative details helped visitors scan client locations faster.',
					'Design for colour clarity first: distinct, high-contrast colours and a simple legend separate Food Processing, Mining, and Packaging clients.',
					'Structure vector layers early: organizing regions, markers, and labels in Illustrator keeps edits and exports fast and accurate.',
				],
			},
		],
		artwork: () => (
			<div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F4F7F5] p-5 text-[#173B35] sm:p-8">
				<div className="absolute inset-0 opacity-35" aria-hidden="true" style={{ backgroundImage: 'linear-gradient(rgba(23,59,53,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(23,59,53,0.08) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
				<div className="relative z-10 flex items-start justify-between gap-4">
					<div>
						<p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#55776D] sm:text-[10px]">Van der Graaf · Client footprint</p>
						<p className="mt-2 font-editorial text-2xl leading-none tracking-tight sm:text-4xl">Where industry<br />meets place.</p>
					</div>
					<span className="rounded-full border border-[#C8D6CF] bg-white/75 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[0.16em] text-[#55776D] sm:text-[9px]">Map infographic</span>
				</div>
				<div className="relative z-10 mx-auto flex w-full max-w-lg items-center justify-center py-2 sm:py-3" aria-hidden="true">
					<svg viewBox="0 0 520 210" className="w-full drop-shadow-sm" fill="none">
						<path d="M35 69l24-20 39-7 21 12 28-3 17 18 28 3 18 15-14 18-25 2-11 17-24 8-7 21-17 4-10-16-22-3-10-18-20-7-10-21-18-5-5-18 18-10z" fill="#DCE8E2" stroke="#AFC5BA" strokeWidth="2" />
						<path d="M216 58l18-13 27 5 12 13 24 4 12 20-10 15-20 4-8 17-19-2-11-16-17-5-11-18 3-24z" fill="#DCE8E2" stroke="#AFC5BA" strokeWidth="2" />
						<path d="M329 65l25-12 31 4 20-9 38 10 19 17 28 4 13 17-17 12-24-4-13 14-20-3-14 19-18-6-13-18-22-4-7-15-23-2-10-14-18-1-12-9z" fill="#DCE8E2" stroke="#AFC5BA" strokeWidth="2" />
						<path d="M274 128l17-7 19 9 9 19-11 25-17 12-13-13-12-28 8-17z" fill="#DCE8E2" stroke="#AFC5BA" strokeWidth="2" />
						<path d="M130 160l21-8 24 5 14 13-13 10-25-2-21-8v-10z" fill="#DCE8E2" stroke="#AFC5BA" strokeWidth="2" />
					</svg>
				</div>
				<p className="relative z-10 -mt-3 mb-3 text-center text-[8px] text-[#55776D] sm:text-[9px]">Illustrative visual-system preview · not source location data</p>
				<div className="relative z-10 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#C8D6CF] pt-3 text-[8px] font-medium text-[#46665B] sm:gap-x-6 sm:pt-4 sm:text-[10px]">
					<span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#93315E]" />Food Processing</span>
					<span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#147D73]" />Mining</span>
					<span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#D18435]" />Packaging</span>
				</div>
			</div>
		),
		gallery: [
			{ label: 'Industry Colour & Legend System', bg: 'from-[#F4F7F5] to-[#DCE8E2]' },
			{ label: 'Scalable Illustrator Vector Artwork', bg: 'from-[#EFF3F1] to-[#D6E2DC]' },
		],
	},
] satisfies Project[];

export const CATEGORIES = ['All', 'UI/UX', 'Branding', 'Web'] as const;
export const CONTACT_EMAIL = 'khushbu.patel95@outlook.com';
export const HERO_INTRODUCTION =
	'Hello! I’m Khushbu Patel, a multidisciplinary UX/UI and graphic designer creating brand-aligned digital experiences through visual storytelling. Experience across marketing, in-house, and digital teams, with a background in psychology and media studies.';

export const CAPABILITIES = [
	{
		icon: Layers,
		title: 'Product & UX Architecture',
		description: 'Translating ambiguous workflows, kiosk touchpoints, and internal tools into intuitive user flows and validated prototypes.',
	},
	{
		icon: Sparkles,
		title: 'Design Systems & Visual Craft',
		description: 'Building accessible component libraries, editorial typography, and cohesive brand identities that scale cleanly across platforms.',
	},
	{
		icon: Gauge,
		title: 'Outcome-Driven Execution',
		description: 'Partnering closely with engineering and stakeholders to ship measurable improvements in speed, clarity, and conversion.',
	},
];
