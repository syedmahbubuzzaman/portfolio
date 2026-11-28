import { projects } from '../../data/projects';
import { projectUrl } from '../../utils/paths';
import Icon from '../ui/Icon';
import { ExternalLink } from '../ui/Links';
import ProjectVisual from '../ui/ProjectVisual';
import Section from '../ui/Section';
import TagList from '../ui/TagList';

export const projectNumber = (index) => `P-${String(projects.length - index).padStart(2, '0')}`;

function ProjectEntry({ project, index }) {
  const href = projectUrl(project.slug);

  return (
    <li id={`project-${project.slug}`} className="project" data-reveal>
      <div className="project__bar meta">
        <span className="project__number">{projectNumber(index)}</span>
        <span>{project.category}</span>
        <span className="project__year">{project.year}</span>
      </div>
      <div className="project__grid">
        {/* Duplicate of the title link, so it is hidden from keyboard and screen readers. */}
        <a className="project__visual" href={href} tabIndex={-1} aria-hidden="true">
          <ProjectVisual visual={project.visual} sizes="(min-width: 68rem) 42rem, 92vw" />
        </a>
        <div className="project__text">
          <h3 className="project__title">
            <a href={href}>{project.title}</a>
          </h3>
          {(project.award ?? project.context) && (
            <p className="project__award meta">{project.award ?? project.context}</p>
          )}
          <p className="project__summary">{project.summary}</p>
          <TagList items={project.technologies} label={`Technologies used in ${project.title}`} />
          <div className="project__links">
            <a className="arrow-link" href={href}>
              Read case study<span className="visually-hidden">: {project.title}</span>
              <Icon name="arrow" size={15} />
            </a>
            {project.links.map((item) => (
              <ExternalLink key={item.url} href={item.url} className="arrow-link arrow-link--quiet">
                {item.label}
                <span className="visually-hidden"> for {project.title}</span>
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      label="Projects"
      title="The project archive."
      note="From microcontrollers and augmented reality to neural networks and retrieval. Each entry opens a case study."
    >
      <nav className="project-index" aria-label="Project index" data-reveal>
        <ol>
          {projects.map((project, index) => (
            <li key={project.slug}>
              <a href={`#project-${project.slug}`}>
                <span className="meta">{projectNumber(index)}</span>
                <span className="project-index__title">{project.title}</span>
                <span className="meta project-index__category">{project.category}</span>
                <span className="meta">{project.year}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ol className="projects">
        {projects.map((project, index) => (
          <ProjectEntry key={project.slug} project={project} index={index} />
        ))}
      </ol>
    </Section>
  );
}
