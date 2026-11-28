import Icon from '../ui/Icon';

export const THEME_KEY = 'theme';

function toggleTheme() {
  const root = document.documentElement;
  const current =
    root.dataset.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {
    // Storage can be unavailable (private mode); the choice lasts for this page.
  }
}

// Both icons are rendered and CSS picks one, so server and client markup match.
export default function ThemeToggle() {
  return (
    <button type="button" className="icon-button theme-toggle js-only" onClick={toggleTheme} aria-label="Switch colour theme" title="Switch colour theme">
      <Icon name="sun" size={17} className="theme-toggle__sun" />
      <Icon name="moon" size={17} className="theme-toggle__moon" />
    </button>
  );
}
