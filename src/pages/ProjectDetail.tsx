import { CopyButton } from '../components/CopyButton';
import { TextLink } from '../components/TextLink';
import { projects, type Project } from '../data/projects';
import { projectVisuals } from '../data/projectVisuals';

export function ProjectDetail({ project }: { project: Project }) {
  const { id, title, category, overview, role, problem, type, direction } = project;
  const visual = projectVisuals[id];
  const next = projects[(projects.findIndex((item) => item.id === id) + 1) % projects.length];

  return (
    <article className="wrap project-detail">
      <header className="project-intro">
        <TextLink to="/#work" state={{ projectId: id }} className="quiet-link">
          <span aria-hidden="true">←</span> 프로젝트 목록
        </TextLink>
        {type ? <p className="eyebrow">{type}</p> : <p className="eyebrow" lang="en">{category}</p>}
        <h1>{title}</h1>
        {direction && <p className="project-direction">{direction}</p>}
        <div className="project-summary">
          {role && <p><strong>담당 역할</strong> {role}</p>}
          <CopyButton label="링크 복사" value={window.location.href} confirmation="프로젝트 링크를 복사했어요." />
        </div>
      </header>
      {visual && (
        <figure className={`project-key-visual${visual.width < visual.height ? ' project-key-visual-portrait' : ''}`}>
          <img
            {...visual}
            sizes={visual.width < visual.height
              ? '(min-width: 680px) 608px, calc(100vw - 40px)'
              : '(min-width: 1408px) 1280px, (min-width: 1200px) calc(100vw - 128px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)'}
            fetchPriority="high"
          />
          <figcaption>키비주얼 구성 확인용 임시 이미지</figcaption>
        </figure>
      )}
      {overview && <section className="case-section"><h2>개요</h2><p>{overview}</p></section>}
      {problem && <section className="case-section"><h2>문제 정의</h2><p>{problem}</p></section>}
      <div className="page-close">
        <TextLink to={`/projects/${next.id}`} className="button" aria-label={`다음 프로젝트: ${next.title}`}>다음 프로젝트</TextLink>
        <TextLink to="/contact" className="button button-primary">문의하기</TextLink>
      </div>
    </article>
  );
}
