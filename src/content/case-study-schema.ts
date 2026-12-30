export type CaseStudyMediaType = 'image' | 'video';

export interface CaseStudyMedia {
  type: CaseStudyMediaType;
  src: string;
  alt: string;
  caption?: string;
  poster?: string;
  autoplay?: boolean;
}

export interface CaseStudyContentBlock {
  type: 'heading' | 'paragraph' | 'quote' | 'callout';
  text: string;
  emphasis?: 'normal' | 'accent' | 'bold';
}

export interface CaseStudyGalleryItem {
  label: string;
  bg: string;
  media?: CaseStudyMedia;
}

export interface CaseStudyContent {
  objective: string;
  challenge: string;
  solution: string;
  outcome: string;
  learnings: string;
  blocks?: CaseStudyContentBlock[];
  gallery: CaseStudyGalleryItem[];
}
