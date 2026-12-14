import type { Project } from '../data/projects';
import { TextLink } from './TextLink';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <TextLink to={`/projects/${project.id}`} className="project-card">
      <span className="eyebrow" lang="en">{project.category}</span>
      <h3>{project.title}</h3>
    </TextLink>
  );
}
