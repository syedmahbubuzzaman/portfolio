export const BASE = import.meta.env.BASE_URL;

/** Prefix a site-relative path with the deployment base (`/portfolio/`). */
export const url = (path = '') => `${BASE}${path.replace(/^\//, '')}`;

export const sectionUrl = (id) => (id === 'home' ? BASE : `${BASE}#${id}`);

export const projectUrl = (slug) => url(`projects/${slug}/`);

export const srcSet = (entries) => entries?.map(([path, width]) => `${url(path)} ${width}w`).join(', ');

/**
 * Map a pathname to a page. Shared by the prerender step and the browser so
 * that both render the same tree.
 */
export function resolveRoute(pathname, base = BASE) {
  const path = (pathname.startsWith(base) ? pathname.slice(base.length) : pathname)
    .replace(/index\.html$/, '')
    .replace(/^\/+|\/+$/g, '');

  if (path === '') return { page: 'home' };
  if (path === 'resume') return { page: 'resume' };
  if (['about', 'projects', 'contact'].includes(path)) return { page: 'redirect', hash: path };

  const match = path.match(/^projects\/([a-z0-9-]+)$/);
  if (match) return { page: 'project', slug: match[1] };

  return { page: 'notFound' };
}
