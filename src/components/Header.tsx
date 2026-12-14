import { useLocation } from 'react-router';
import { TextLink } from './TextLink';

export function Header() {
  const { pathname, hash } = useLocation();
  const projectActive = pathname.startsWith('/projects/') || (pathname === '/' && hash === '#work');

  return (
    <header id="top" className="site-header">
      <div className="wrap header-inner" lang="en">
        <TextLink to="/" className="wordmark">Younghoon Kim</TextLink>
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            <li><TextLink to="/#work" aria-current={projectActive ? (pathname === '/' ? 'location' : 'true') : undefined}>Project</TextLink></li>
            <li><TextLink to="/contact" aria-current={pathname === '/contact' ? 'page' : undefined}>Contact</TextLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
