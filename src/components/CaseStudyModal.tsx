import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import { AppLink } from '../routing/AppRouter';
import Tagline from './Tagline';
import type { Project } from '../types/project';

interface CaseStudyModalProps {
  project: Project;
  onClose: () => void;
}

/** The short version of a case study. "Expand" opens the full page. */
export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const items = sheetRef.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-labelledby="sheet-title" onClick={onClose}>
      <div ref={sheetRef} className="sheet" onClick={(event) => event.stopPropagation()}>
        <div className="sheet-bar">
          <AppLink to={`/case-studies/${project.id}/`} className="button" aria-label={`Expand to full case study: ${project.title}`}>Expand</AppLink>
          <button ref={closeRef} type="button" className="sheet-close" aria-label="Close case study" onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        <div className="sheet-copy">
          <p className="sheet-kicker">{project.title}</p>
          <h2 id="sheet-title"><Tagline project={project} /></h2>
          <p>{project.summary}</p>
        </div>
        <div className={`stage stage-${project.id}`}><ProjectVisual project={project} eager /></div>
        <div className="sheet-story">
          {[['Challenge', project.challenge], ['Approach', project.solution], ['Outcome', project.outcome]].map(([title, body]) => (
            <section key={title}><h3>{title}</h3><p>{body}</p></section>
          ))}
        </div>
      </div>
    </div>
  );
}
