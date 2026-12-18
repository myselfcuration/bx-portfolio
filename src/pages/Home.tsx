import { useState } from 'react';
import { ProjectCarousel } from '../components/ProjectCarousel';
import { TextLink } from '../components/TextLink';
import { projects } from '../data/projects';
import { projectVisuals } from '../data/projectVisuals';

export function Home() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <>
      <section className="hero" aria-labelledby="intro">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">김영훈 · BX 디자이너</p>
            <h1 id="intro">사용자가 어디서 막히는지 살피고, 쓰기 편한 브랜드 경험을 설계합니다.</h1>
            <TextLink to="/#work" state={{ fromHomeHero: true }} className="button button-primary">프로젝트 전체 보기</TextLink>
          </div>
          <div className="hero-showcase">
            <ul className="hero-stage" data-paused={motionPaused} aria-label="대표 프로젝트 미리보기">
              {projects.map((project) => {
                const visual = projectVisuals[project.id];
                if (!visual) return null;

                return (
                  <li key={project.id} className={`hero-object hero-object--${project.id}`}>
                    <TextLink to={`/projects/${project.id}`} className="hero-mockup">
                      <span className="hero-window-bar" aria-hidden="true"><i /><i /><i /></span>
                      <img {...visual} sizes="(max-width: 640px) 180px, 420px" alt="" />
                      <span className="hero-mockup-title">{project.title}</span>
                    </TextLink>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className="hero-motion-toggle"
              onClick={() => setMotionPaused(!motionPaused)}
            >
              <span
                aria-hidden="true"
                className={`hero-motion-icon ${motionPaused ? 'hero-motion-icon--play' : 'hero-motion-icon--pause'}`}
              />
              <span>{motionPaused ? '모션 재생' : '모션 일시정지'}</span>
            </button>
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
