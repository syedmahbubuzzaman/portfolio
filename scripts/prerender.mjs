// Turns the built single-page shell into static HTML for every route.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'build');
const base = '/portfolio/';

const server = await import(pathToFileURL(join(root, 'build-ssr', 'entry-server.js')));
const { render, profile, projects, research, social, email } = server;
let template = await readFile(join(outDir, 'index.html'), 'utf8');

// Inline the one small stylesheet so first paint does not wait on a request.
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/);
if (stylesheet) {
  const css = await readFile(join(outDir, stylesheet[1].slice(base.length)), 'utf8');
  template = template.replace(stylesheet[0], () => `<style>${css}</style>`);
}
const origin = new URL(profile.siteUrl).origin;

const escape = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Preload the two fonts that paint the first screen.
const assets = await readdir(join(outDir, 'assets'));
const preloads = [/^newsreader-latin-wght-normal-.*\.woff2$/, /^instrument-sans-latin-wght-normal-.*\.woff2$/]
  .map((pattern) => assets.find((file) => pattern.test(file)))
  .filter(Boolean)
  .map((file) => `<link rel="preload" href="${base}assets/${file}" as="font" type="font/woff2" crossorigin />`);

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  email: `mailto:${email}`,
  image: `${profile.siteUrl}${profile.portrait.src}`,
  sameAs: social.map((item) => item.url),
  alumniOf: ['Concordia University', 'BRAC University'].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
  subjectOf: research
    .filter((item) => item.doi)
    .map((item) => ({ '@type': 'ScholarlyArticle', headline: item.title, sameAs: item.url })),
};

function head({ title, description, path, noindex = false, jsonLd }) {
  const canonical = `${profile.siteUrl}${path}`;
  const image = `${profile.siteUrl}og.png`;
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonical}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escape(profile.name)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${escape(`${profile.name}, ${profile.role}`)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '',
    ...preloads,
  ]
    .filter(Boolean)
    .join('\n    ');
}

async function write(file, contents) {
  const target = join(outDir, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents);
}

function page(route, meta) {
  return template
    .replace(/<!--head:start-->[\s\S]*<!--head:end-->/, () => head(meta))
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${route.page}">${render(route)}</div>`);
}

const redirect = (hash) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Moved — ${escape(profile.name)}</title>
    <meta name="robots" content="noindex" />
    <link rel="canonical" href="${profile.siteUrl}" />
    <script>location.replace('${base}' + location.search + '#${hash}');</script>
    <meta http-equiv="refresh" content="0; url=${base}#${hash}" />
  </head>
  <body>
    <p>This page has moved to <a href="${base}#${hash}">${base}#${hash}</a>.</p>
  </body>
</html>
`;

const pages = [
  {
    file: 'index.html',
    route: { page: 'home' },
    meta: { title: `${profile.name} — ${profile.role}`, description: profile.description, path: '', jsonLd: personLd },
  },
  {
    file: 'resume/index.html',
    route: { page: 'resume' },
    meta: {
      title: `Resume — ${profile.name}`,
      description: `Resume of ${profile.name}: experience, technical skills and education.`,
      path: 'resume/',
    },
  },
  ...projects.map((project) => ({
    file: `projects/${project.slug}/index.html`,
    route: { page: 'project', slug: project.slug },
    meta: {
      title: `${project.title} — ${profile.name}`,
      description: project.summary,
      path: `projects/${project.slug}/`,
    },
  })),
];

for (const item of pages) await write(item.file, page(item.route, item.meta));

await write(
  '404.html',
  page({ page: 'notFound' }, { title: `Not found — ${profile.name}`, description: 'Page not found.', path: '', noindex: true }),
);

// Keep the old site's URLs working.
await write('about/index.html', redirect('about'));
await write('projects/index.html', redirect('projects'));
await write('contact/index.html', redirect('contact'));

await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((item) => `  <url><loc>${profile.siteUrl}${item.meta.path}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
await write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}${base}sitemap.xml\n`);
await write('.nojekyll', '');
await rm(join(root, 'build-ssr'), { recursive: true, force: true });

console.log(`Prerendered ${pages.length + 4} pages into build/`);
