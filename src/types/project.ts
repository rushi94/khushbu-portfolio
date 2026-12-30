import type { ReactNode } from 'react';
import type { CaseStudyContent } from '../content/case-study-schema';

export type ProjectCategory = 'UI/UX' | 'Branding' | 'Web';

export interface Project extends CaseStudyContent {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  tools: string;
  summary: string;
  artwork: () => ReactNode;
  thumbnailArtwork?: () => ReactNode;
}
