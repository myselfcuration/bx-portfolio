import { CopyButton } from '../components/CopyButton';
import { TextLink } from '../components/TextLink';
import { projects, type Project } from '../data/projects';

export function ProjectDetail({ project }: { project: Project }) {
  const { id, title, category, overview, role, problem } = project;
  const next = projects[(projects.findIndex((item) => item.id === id) + 1) % projects.length];

  return (
    <article className="wrap project-detail">
      <header className="project-intro">
        <TextLink to="/#work" state={{ projectId: id }} className="quiet-link" lang="en">All Projects</TextLink>
        <p className="eyebrow" lang="en">{category}</p>
        <h1>{title}</h1>
        <div className="project-summary">
          {role && <p><strong>담당 역할</strong> {role}</p>}
          <CopyButton label="Copy Link" value={window.location.href} confirmation="프로젝트 링크를 복사했어요." />
        </div>
      </header>
      {overview && <section className="case-section"><h2>개요</h2><p>{overview}</p></section>}
      {problem && <section className="case-section"><h2>문제 정의</h2><p>{problem}</p></section>}
      <div className="page-close">
        <TextLink to={`/projects/${next.id}`} className="button" lang="en" aria-label={`Next Project: ${next.title}`}>Next Project</TextLink>
        <TextLink to="/contact" className="button button-primary" lang="en">Contact</TextLink>
      </div>
    </article>
  );
}
