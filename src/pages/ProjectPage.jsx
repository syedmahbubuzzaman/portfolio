import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import { projectNumber } from '../components/sections/Projects';
import Icon from '../components/ui/Icon';
import { ExternalLink } from '../components/ui/Links';
import ProjectVisual from '../components/ui/ProjectVisual';
import TagList from '../components/ui/TagList';
import { projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import { projectUrl, sectionUrl, url } from '../utils/paths';

const Paragraphs = ({ items }) => items.map((text) => <p key={text}>{text}</p>);

const Bullets = ({ items }) => (
  <ul className="job__points">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

/** Only sections with real content are listed, and numbering follows them. */
function caseSections(project) {
  return [
    project.overview && ['overview', 'Overview', <Paragraphs key="c" items={project.overview} />],
    project.problem && ['problem', 'Problem', <p key="c">{project.problem}</p>],
    project.approach && ['approach', 'Technical approach', <Bullets key="c" items={project.approach} />],
    project.architecture && [
      'architecture',
      'Implementation',
      <ol key="c" className="flow">
        {project.architecture.map(([step, detail]) => (
          <li key={step}>
            <strong>{step}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ol>,
    ],
    project.features && ['features', 'Key features', <Bullets key="c" items={project.features} />],
    ['technologies', 'Technologies', <TagList key="c" items={project.technologies} />],
    project.results && [
      'results',
      'Results',
      <div key="c">
        <dl className="results">
          {project.results.items.map(([value, label]) => (
            <div key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
        <p className="meta">{project.results.caption}</p>
      </div>,
    ],
    project.learnings && [
      'learnings',
      project.learningsTitle ?? 'Learnings',
      <Bullets key="c" items={project.learnings} />,
    ],
    project.screenshots && [
      'screenshots',
      'Screenshots',
      project.screenshots.map((shot) => (
        <figure key={shot.src} className="shot">
          <img src={url(shot.src)} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
          <figcaption className="meta">{shot.caption}</figcaption>
        </figure>
      )),
    ],
    project.links.length > 0 && [
      'links',
      'Links',
      <div key="c" className="project__links">
        {project.links.map((item) => (
          <ExternalLink key={item.url} href={item.url} className="button">
            {item.label}
          </ExternalLink>
        ))}
      </div>,
    ],
  ].filter(Boolean);
}

export default function ProjectPage({ slug }) {
  useReveal();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header active="projects" />
      <main id="main" tabIndex={-1} className="case">
        <article className="shell">
          <header className="case__head">
            <a className="arrow-link arrow-link--back" href={sectionUrl('projects')}>
              <Icon name="arrow" size={15} />
              Project archive
            </a>
            <p className="project__bar meta">
              <span className="project__number">{projectNumber(index)}</span>
              <span>{project.category}</span>
              <span className="project__year">{project.year}</span>
            </p>
            <h1 className="case__title">{project.title}</h1>
            {(project.award ?? project.context) && (
            <p className="project__award meta">{project.award ?? project.context}</p>
          )}
            <p className="case__summary">{project.summary}</p>
          </header>
          <div className="case__visual">
            <ProjectVisual visual={project.visual} sizes="(min-width: 90rem) 84rem, 94vw" priority />
          </div>
          {caseSections(project).map(([id, title, content], position) => (
            <section key={id} className="ledger case__section" aria-labelledby={`case-${id}`} data-reveal>
              <h2 id={`case-${id}`} className="ledger__rail meta">
                <span className="section__number">{String(position + 1).padStart(2, '0')}</span> {title}
              </h2>
              <div className="ledger__body prose">{content}</div>
            </section>
          ))}
        </article>
        <nav className="shell pager" aria-label="More projects">
          <a href={projectUrl(previous.slug)} rel="prev">
            <span className="meta">Previous</span>
            <span className="pager__title">{previous.title}</span>
          </a>
          <a href={projectUrl(next.slug)} rel="next">
            <span className="meta">Next</span>
            <span className="pager__title">{next.title}</span>
          </a>
        </nav>
      </main>
      <Footer />
    </>
  );
}
