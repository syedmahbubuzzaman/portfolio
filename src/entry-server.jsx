import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { profile } from './data/profile';
export { projects } from './data/projects';
export { research } from './data/research';
export { email, social } from './data/social';

export const render = (route) =>
  renderToString(
    <StrictMode>
      <App route={route} />
    </StrictMode>,
  );
