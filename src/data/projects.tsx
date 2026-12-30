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
				src="/case-studies/digital-kiosk/images/digital-kiosk-primary.png"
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
		id: 'grill-house',
		title: 'Grill House',
		category: 'Branding',
		year: '2025',
		role: 'Brand & Visual Designer',
		tools: 'Illustrator, InDesign, Photoshop',
		summary: 'Warm, contemporary restaurant identity spanning logo mark, print menus, packaging systems, and digital social templates.',
		objective: 'Elevate brand perception and direct-order conversion across physical packaging and digital menus.',
		challenge: 'The restaurant needed to evolve from a generic takeout spot into a memorable neighborhood dining destination.',
		solution: 'Created an editorial wordmark paired with terracotta accents, textured kraft packaging graphics, and scannable typographic menu hierarchies.',
		outcome: 'Launched a cohesive brand across signage, menus, and delivery packaging, helping lift direct online orders and brand recall.',
		learnings: 'Consistent typography between print menus and mobile order cards builds immediate trust at checkout.',
		artwork: () => (
			<div className="w-full h-full bg-gradient-to-br from-[#2C1A12] via-[#3F2317] to-[#1F120C] flex items-center justify-center p-4 sm:p-6 lg:p-8 text-[#FAFAFA]">
				<div className="w-full max-w-[210px] sm:max-w-[235px] border border-[#D97706]/40 bg-black/20 rounded-sm px-4 py-5 sm:px-6 sm:py-6 text-center shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1">
					<div className="text-[8px] sm:text-[9px] tracking-[0.28em] sm:tracking-[0.32em] uppercase text-[#F59E0B] mb-2">Est. 2025</div>
					<div className="text-3xl sm:text-4xl leading-none tracking-tight" style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}>
						Grill<br /><span className="italic text-[#FBBF24]">House</span>
					</div>
					<div className="mt-3 pt-2.5 border-t border-white/15 text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-white/65">Wood-Fired Kitchen</div>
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
				src="/case-studies/interlink-physiotherapy/images/interlink-storefront.png"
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
					src: '/case-studies/interlink-physiotherapy/images/interlink-branding.png',
					alt: 'Interlink Physiotherapy brand identity and visual system',
				},
			},
		],
	},
	{
		id: 'website-migration-redesign',
		title: 'Website Migration & Redesign',
		category: 'Web',
		year: '2024',
		role: 'Web & UX Designer',
		tools: 'Figma, WordPress, Webflow',
		summary: 'End-to-end architecture audit, visual redesign, and seamless platform migration for a content-heavy corporate website.',
		objective: 'Consolidate 40+ legacy pages into a faster, maintainable design system without losing search equity.',
		challenge: 'An outdated legacy site suffered from broken navigation, slow mobile load times, and inconsistent page templates across 40+ URLs.',
		solution: 'Consolidated the sitemap, designed a modular component library in Figma, preserved SEO equity with redirect mapping, and launched responsive layouts.',
		outcome: 'Improved mobile usability scores significantly, reduced bounce rates, and empowered the internal marketing team to publish pages independently.',
		learnings: 'Auditing content hierarchy before visual polish prevents carrying legacy clutter into the new system.',
		artwork: () => (
			<div className="w-full h-full bg-gradient-to-br from-[#F4F4F5] to-[#E4E4E7] flex items-center justify-center p-4 sm:p-6 lg:p-8">
				<div className="w-full max-w-[245px] sm:max-w-[275px] bg-white rounded-xl shadow-[0_20px_40px_-14px_rgba(0,0,0,0.14)] border border-black/5 overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1">
					<div className="h-5 sm:h-6 bg-[#FAFAFA] border-b border-[#E5E7EB] flex items-center px-3 gap-1.5"><span className="w-2 h-2 rounded-full bg-zinc-300" /><span className="w-2 h-2 rounded-full bg-zinc-300" /><span className="w-2 h-2 rounded-full bg-zinc-300" /></div>
					<div className="p-4 space-y-3"><div className="flex justify-between items-center"><div className="h-2 w-14 bg-[#111827] rounded" /><div className="flex gap-1.5"><div className="h-1.5 w-7 bg-zinc-200 rounded" /><div className="h-1.5 w-7 bg-zinc-200 rounded" /></div></div><div className="space-y-1.5 py-1"><div className="h-4 w-4/5 bg-[#111827] rounded" /><div className="h-4 w-3/5 bg-[#B45309]/85 rounded" /></div><div className="grid grid-cols-3 gap-2"><div className="h-11 rounded-lg bg-[#F4F4F5] border border-[#E5E7EB]" /><div className="h-11 rounded-lg bg-[#FEF3C7] border border-amber-200/70" /><div className="h-11 rounded-lg bg-[#F4F4F5] border border-[#E5E7EB]" /></div></div>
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
				src="/case-studies/trade-show-inventory-app/images/trade-show-inventory-main.png"
				alt="Trade show inventory app product interface"
				className="w-full h-full object-cover object-center"
			/>
		),
		thumbnailArtwork: () => (
			<div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#152333] via-[#24394A] to-[#111827] p-5 sm:p-7">
				<img
					src="/case-studies/trade-show-inventory-app/images/trade-show-inventory-main.png"
					alt=""
					aria-hidden="true"
					className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
				/>
				<div className="absolute -left-10 -top-12 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />
				<div className="absolute -bottom-14 -right-10 h-44 w-44 rounded-full bg-emerald-300/20 blur-3xl" />
				<div className="relative h-full w-full -rotate-1 rounded-2xl border border-white/70 bg-white/95 p-2 shadow-[0_24px_55px_-22px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.02] sm:p-2.5">
					<img
						src="/case-studies/trade-show-inventory-app/images/trade-show-inventory-main.png"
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
					src="/case-studies/marketing-inventory-app/images/marketing-inventory-items.png"
					alt="Marketing inventory items and branded promotional products"
					className="h-full w-full rounded-xl object-contain drop-shadow-[0_18px_22px_rgba(31,41,55,0.18)]"
				/>
			</div>
		),
		thumbnailArtwork: () => (
			<div className="relative flex h-full w-full items-center overflow-hidden bg-gradient-to-br from-[#DCEAF5] via-[#F8FBFE] to-[#C8DFF0] px-4 py-3 sm:px-6 sm:py-4">
				<div className="absolute -left-12 -top-16 h-44 w-44 rounded-full bg-[#005296]/15 blur-3xl" />
				<div className="relative z-10 flex w-[56%] flex-col justify-center pr-2 text-[#111827]">
					<h4 className="font-editorial text-xl leading-[0.95] tracking-tight sm:text-3xl">
						Good things,<br />
						<span className="italic text-[#93315E]">in good</span><br />
						order.
					</h4>
				</div>
				<div className="relative ml-auto h-[94%] w-[36%] -rotate-2 rounded-xl border border-white bg-white p-1.5 shadow-[0_18px_36px_-20px_rgba(17,24,39,0.32)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.03] sm:p-2">
					<img
						src="/case-studies/marketing-inventory-app/images/marketing-inventory-items.png"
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
] satisfies Project[];

export const CATEGORIES = ['All', 'UI/UX', 'Branding', 'Web'] as const;
export const CONTACT_EMAIL = 'khushbu.patel95@outlook.com';
export const HERO_INTRODUCTION =
	'I’m Khushbu Patel, a multidisciplinary UX/UI and graphics designer translating complex workflows into clear digital experiences, brand identities, and high-converting web platforms.';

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
