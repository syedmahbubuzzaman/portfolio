import { useEffect, useRef, useState } from 'react';
import { navSections, sectionIndex } from '../../data/navigation';
import { profile } from '../../data/profile';
import { social } from '../../data/social';
import { BASE, sectionUrl } from '../../utils/paths';
import { ExternalLink, ResumeLink } from '../ui/Links';
import ThemeToggle from './ThemeToggle';

/**
 * `active` is the section id to mark. On the home page links are plain hashes
 * so the browser scrolls without reloading.
 */
export default function Header({ active, onHome = false }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const href = (id) => (onHome ? `#${id}` : sectionUrl(id));

  useEffect(() => {
    if (!open) return undefined;

    // While the menu covers the page, take the rest out of the tab order.
    const covered = [...document.querySelectorAll('main, .footer, .skip-link')];
    covered.forEach((element) => element.setAttribute('inert', ''));
    document.body.classList.add('menu-open');

    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const desktop = window.matchMedia('(min-width: 68rem)');
    const onWiden = (event) => event.matches && setOpen(false);

    document.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onWiden);
    return () => {
      covered.forEach((element) => element.removeAttribute('inert'));
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onWiden);
    };
  }, [open]);

  return (
    <header className={`header ${open ? 'header--open' : ''}`}>
      <div className="shell header__bar">
        <a className="brand" href={onHome ? '#home' : BASE} onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">SMZ</span>
          <span className="brand__name" aria-hidden="true">{profile.name}</span>
          <span className="visually-hidden">{profile.name}, home</span>
        </a>

        <button
          ref={buttonRef}
          type="button"
          className="menu-button js-only"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
          <span className="menu-button__glyph" aria-hidden="true" />
        </button>

        <div id="site-menu" className="header__menu">
          <nav aria-label="Primary">
            <ul className="nav">
              {navSections.map((section) => (
                <li key={section.id}>
                  <a
                    className="nav__link"
                    href={href(section.id)}
                    aria-current={active === section.id ? (onHome ? 'location' : 'page') : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span className="nav__number" aria-hidden="true">{sectionIndex(section.id)}</span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__tools">
            {social.map((item) => (
              <ExternalLink key={item.id} href={item.url} className="tool-link" icon={false}>
                {item.label}
              </ExternalLink>
            ))}
            <ResumeLink className="tool-link tool-link--resume">Resume</ResumeLink>
          </div>
        </div>

        <div className="header__actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
