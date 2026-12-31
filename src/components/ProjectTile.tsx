import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';
import { AppLink } from '../routing/AppRouter';
import Tagline from './Tagline';
import type { Project } from '../types/project';

interface ProjectTileProps {
  project: Project;
  wide?: boolean;
  eager?: boolean;
  onQuickLook: (project: Project) => void;
}

export default function ProjectTile({ project, wide = false, eager = false, onQuickLook }: ProjectTileProps) {
  return (
    <article className={`tile tile-${project.id}${wide ? ' tile-wide' : ''}`}>
      <Reveal className="tile-copy">
        <h3>{project.title}</h3>
        <p><Tagline project={project} /></p>
        <div className="actions">
          <AppLink to={`/case-studies/${project.id}/`} className="button" aria-label={`Read full case study: ${project.title}`}>Case study</AppLink>
          <button type="button" className="button button-outline" aria-haspopup="dialog" aria-label={`Quick look: ${project.title}`} onClick={() => onQuickLook(project)}>Quick look</button>
        </div>
      </Reveal>
      <div className="tile-visual"><ProjectVisual project={project} eager={eager} /></div>
    </article>
  );
}
