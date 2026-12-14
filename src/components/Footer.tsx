import { socialLinks } from '../data/contact';
import { TextLink } from './TextLink';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>김영훈 · BX 디자이너</span>
        <ul className="nav-links" aria-label="소셜 링크" lang="en">
          {socialLinks.map(({ label, href }) => (
            <li key={label}><TextLink href={href}>{label}</TextLink></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
