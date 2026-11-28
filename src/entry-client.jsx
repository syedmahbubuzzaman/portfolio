import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/newsreader/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './styles/index.scss';
import App from './App';
import { BASE, resolveRoute, sectionUrl } from './utils/paths';

const route = resolveRoute(window.location.pathname);

if (route.page === 'redirect') {
  // Only reached in development; production serves a static redirect file.
  window.location.replace(sectionUrl(route.hash) || BASE);
} else {
  const container = document.getElementById('root');
  const app = (
    <StrictMode>
      <App route={route} />
    </StrictMode>
  );

  // GitHub Pages serves 404.html at arbitrary URLs, so trust the markup's route.
  const prerendered = container.dataset.page;
  if (prerendered && prerendered === route.page) hydrateRoot(container, app);
  else createRoot(container).render(app);
}
