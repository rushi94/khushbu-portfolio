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
  media?: CaseStudyMedia;
}

export interface CaseStudyDetailSection {
  title: string;
  points: string[];
}

export interface CaseStudyContent {
  objective: string;
  challenge: string;
  solution: string;
  outcome: string;
  learnings: string;
  gallery: CaseStudyGalleryItem[];
  detailSections?: CaseStudyDetailSection[];
}

export type FinishedGalleryItem = CaseStudyGalleryItem & { media: CaseStudyMedia };

/** Gallery items stay hidden until real media has been added to them. */
export function getFinishedGallery(gallery: CaseStudyGalleryItem[]): FinishedGalleryItem[] {
  return gallery.filter((item): item is FinishedGalleryItem => item.media !== undefined);
}
