export type CaseStudyMediaType = 'image' | 'video';

export interface CaseStudyMedia {
  type: CaseStudyMediaType;
  src: string;
  alt: string;
  caption?: string;
  poster?: string;
  autoplay?: boolean;
}

export interface CaseStudyGalleryItem {
  label: string;
  bg: string;
  /** Spans both gallery columns, for images with fine detail. */
  wide?: boolean;
  media?: CaseStudyMedia;
}

export interface CaseStudyDetailSection {
  title: string;
  points: string[];
}

export interface CaseStudyDecisionGroup {
  title: string;
  decisions: { title: string; text: string }[];
}

export interface CaseStudyComparison {
  before: { label: string; text: string };
  after: { label: string; text: string };
}

export interface CaseStudyContent {
  objective: string;
  challenge: string;
  solution: string;
  outcome: string;
  learnings: string;
  gallery: CaseStudyGalleryItem[];
  detailSections?: CaseStudyDetailSection[];
  /** Short key decisions in two groups. Use these instead of detailSections, not with them. */
  decisionGroups?: CaseStudyDecisionGroup[];
  scope?: string;
  /** Replaces "Designed with <tools>" under "My contribution". */
  contributionNote?: string;
  /** Shown under the Process & Screens heading, so it needs at least one finished gallery item. */
  comparison?: CaseStudyComparison;
}

export type FinishedGalleryItem = CaseStudyGalleryItem & { media: CaseStudyMedia };

/** Gallery items stay hidden until real media has been added to them. */
export function getFinishedGallery(gallery: CaseStudyGalleryItem[]): FinishedGalleryItem[] {
  return gallery.filter((item): item is FinishedGalleryItem => item.media !== undefined);
}
