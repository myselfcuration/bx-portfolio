import { ProjectCarousel } from '../components/ProjectCarousel';
import { TextLink } from '../components/TextLink';

export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="intro">
        <div className="wrap hero-copy">
          <p className="eyebrow">김영훈 · BX 디자이너</p>
          <h1 id="intro">어떤 브랜드로 기억될지 고민하고,<br className="hero-desktop-break" />{' '}그 인상을 만드는 접점을 디자인합니다.</h1>
          <TextLink to="/#work" className="button button-primary" lang="en">View Projects</TextLink>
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
