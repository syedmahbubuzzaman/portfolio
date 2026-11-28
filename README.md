# Syed Mahbubuz Zaman — portfolio

Source for https://syedmahbubuzzaman.github.io/portfolio/

React and SCSS, built with Vite and prerendered to static HTML for GitHub Pages.

## Run locally

Requires Node 22.12 or newer.

```bash
npm ci
npm run dev        # http://localhost:5173/portfolio/
```

Check the production build:

```bash
npm run build
npm run preview    # http://localhost:4173/portfolio/
```

`npm run lint` and `npm test` run the same checks as CI. The preview server
needs the trailing slash on nested URLs (`/portfolio/resume/`); GitHub Pages
adds it automatically.

## Update content

| What | File |
| --- | --- |
| Name, intro, about, education, recognition | `src/data/profile.js` |
| Work experience | `src/data/experience.js` |
| Projects and case studies | `src/data/projects.js` |
| Publications and thesis | `src/data/research.js` |
| Skills | `src/data/skills.js` |
| Email, social links, contact form key | `src/data/social.js` |
| Resume summary and skill lines | `src/data/resume.js` |

- **New project:** add an object to `projects`. Its case-study page, index row
  and sitemap line are generated. Case studies show only the
  fields you provide. Put images in `public/images/`, or add a drawing to
  `src/components/ui/Diagram.jsx`.
- **Resume PDF:** after editing experience, education or resume data, run
  `npm run resume` (needs Google Chrome) and commit `public/resume.pdf`.
- **Social preview image:** `public/og.png` is a static 1200×630 image.
- Open content questions are kept in `CONTENT_TODO.md`, which is local and ignored by Git.

## Contact form

The form sends through [Web3Forms](https://web3forms.com). Enter your email
there to get an access key; it is set as `web3formsKey` in `src/data/social.js`.
The key is designed to be public. If it is emptied, the form opens a
pre-filled email instead.

## Structure

```
src/
  data/         content
  components/   layout, sections, ui, contact
  pages/        home, case study, resume, not found
  hooks/        active section, entrance transition
  styles/       design tokens and styles
scripts/        prerender, resume PDF
```

## Deploy

Pushing to `main` runs `.github/workflows/github-pages.yml`: lint, test, build,
then publish `build/` to the `gh-pages` branch. Pull requests run the checks
without publishing. To publish from your machine instead: `npm run deploy`.

The base path `/portfolio/` is set in `vite.config.js` and
`scripts/prerender.mjs`; the full address is `siteUrl` in `src/data/profile.js`.

## License

MIT, see [LICENSE](LICENSE). Earlier versions of this repository were based on
[mldangelo/personal-site](https://github.com/mldangelo/personal-site).
