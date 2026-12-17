import '@fontsource-variable/geist';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles.css';

import { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { domAnimation, LazyMotion, useReducedMotion } from 'motion/react';
import * as m from "motion/react-m";
import { BrowserRouter, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TextLink } from './components/TextLink';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { projects } from './data/projects';

function NotFound() {
  return (
    <div className="wrap section-space route-empty">
      <h1 className="section-title">페이지를 찾을 수 없습니다.</h1>
      <TextLink to="/">홈으로 돌아가기</TextLink>
    </div>
  );
}

function ProjectRoute() {
  const { projectId } = useParams();
  const project = projects.find(({ id }) => id === projectId);
  return project ? <ProjectDetail project={project} /> : <NotFound />;
}

function App() {
  const { pathname, hash, key, state } = useLocation();
  const navigationType = useNavigationType();
  const reduceMotion = useReducedMotion();
  const previousLocation = useRef({ pathname, hash });
  const pagePath = pathname.replace(/\/$/, "") || "/";
  const projectTitle = projects.find(({ id }) => pagePath === `/projects/${id}`)?.title;
  const heroScrollKey = pagePath === '/' && hash === '#work' && state?.fromHomeHero && navigationType !== 'POP' ? key : null;

  useLayoutEffect(() => {
    const pageTitle = projectTitle ?? (pagePath === '/contact' ? 'Contact' : null);
    document.title = pageTitle ? `${pageTitle} | 김영훈` : '김영훈 | BX Designer';
    const changedPage = previousLocation.current.pathname !== pathname;
    const clearedHash = Boolean(previousLocation.current.hash && !hash);
    previousLocation.current = { pathname, hash };

    const target = hash && document.getElementById(hash.slice(1));
    if (target && heroScrollKey) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (target) {
      target.scrollIntoView();
      if (changedPage) target.focus({ preventScroll: true });
    } else if (changedPage || clearedHash) {
      window.scrollTo(0, 0);
      document.getElementById('content')?.focus({ preventScroll: true });
    }
  }, [hash, pathname, pagePath, projectTitle, heroScrollKey, reduceMotion]);

  const animateEntrance = !reduceMotion && pagePath !== '/' && !projectTitle;

  return (
    <>
      <a className="skip-link" href="#content">본문으로 건너뛰기</a>
      <Header />
      <m.main
        id="content"
        tabIndex={-1}
        key={pathname}
        initial={animateEntrance ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: animateEntrance ? 0.4 : 0, ease: 'easeOut' }}
      >
        <Routes>
          <Route index element={<Home />} />
          <Route path="contact" element={<Contact />} />
          <Route path="projects/:projectId" element={<ProjectRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </m.main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}><LazyMotion features={domAnimation} strict><App /></LazyMotion></BrowserRouter>,
);
