import { ProjectCarousel } from '../components/ProjectCarousel';
import { TextLink } from '../components/TextLink';
import { sierraProject } from '../data/projects';
import { sierraVisual } from '../data/projectVisuals';

export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="intro">
        <img className="hero-visual" {...sierraVisual} sizes="(max-width: 640px) 1600px, 100vw" alt="" fetchPriority="high" />
        <div className="wrap hero-copy">
          <p className="eyebrow">김영훈 · BX 디자이너</p>
          <h1 id="intro">사용자가 어디서 막히는지 살피고, 쓰기 편한 브랜드 경험을 설계합니다.</h1>
          <div className="hero-actions">
            <TextLink to="/#work" state={{ fromHomeHero: true }} className="button hero-primary">프로젝트 전체 보기</TextLink>
            <TextLink to={`/projects/${sierraProject.id}`} className="hero-feature quiet-link">
              {sierraProject.title} 보기 <span aria-hidden="true">→</span>
            </TextLink>
          </div>
        </div>
      </section>
      <section id="work" className="wrap project-section" aria-labelledby="work-heading" tabIndex={-1}>
        <h2 id="work-heading">대표 프로젝트</h2>
        <ProjectCarousel />
      </section>
      <section className="wrap page-close" aria-label="채용 및 협업 문의">
        <p>채용·면접 제안 및 프로젝트 협업 문의</p>
        <TextLink to="/contact" className="button" lang="en">Contact</TextLink>
      </section>
    </>
  );
}
