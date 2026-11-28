import { navSections } from '../../data/navigation';
import { profile } from '../../data/profile';
import { mailto, social } from '../../data/social';
import { sectionUrl, url } from '../../utils/paths';
import Icon from '../ui/Icon';
import Signature from './Signature';

export default function Footer({ onHome = false }) {
  const href = (id) => (onHome ? `#${id}` : sectionUrl(id));
  const icons = [
    ...social.map((item) => ({ ...item, external: true })),
    { id: 'mail', label: 'Email', url: mailto },
    { id: 'resume', label: 'Resume', url: url('resume/') },
  ];

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <p className="footer__name">{profile.name}</p>
          <ul className="footer__icons">
            {icons.map((item) => (
              <li key={item.id}>
                <a
                  className="icon-button"
                  href={item.url}
                  aria-label={item.external ? `${item.label} (opens in a new tab)` : item.label}
                  title={item.label}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon name={item.id} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="footer__nav">
            {navSections.map((section) => (
              <li key={section.id}>
                <a href={href(section.id)}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__base meta">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
          <Signature />
        </div>
      </div>
    </footer>
  );
}
