import ProjectVisual from './ProjectVisual';
import { AppLink } from '../routing/AppRouter';
import type { Project } from '../types/project';

export default function ProjectPager({ previousProject, nextProject }: { previousProject: Project; nextProject: Project }) {
  return (
    <nav className="pager" aria-label="Other case studies">
      {[{ label: 'Previous', project: previousProject }, { label: 'Next', project: nextProject }].map(({ label, project }) => (
        <AppLink key={label} to={`/case-studies/${project.id}/`} className={`pager-card tile-${project.id}`}>
          <div className="pager-copy"><small>{label}</small><strong>{project.title}</strong></div>
          <div className="pager-visual" aria-hidden="true"><ProjectVisual project={project} /></div>
        </AppLink>
      ))}
    </nav>
  );
}
