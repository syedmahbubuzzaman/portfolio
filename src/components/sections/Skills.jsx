import { skillGroups } from '../../data/skills';
import { projectUrl, sectionUrl, url } from '../../utils/paths';
import Icon from '../ui/Icon';
import Section from '../ui/Section';

export default function Skills() {
  return (
    <Section
      id="skills"
      label="Skills"
      title="What I can do."
      note="Six kinds of work in plain words, with the tools I use for each."
    >
      <ul className="skills">
        {skillGroups.map((group) => (
          <li key={group.id} className="card skill" data-reveal>
            <Icon name={group.icon} size={32} className="card__icon" />
            <h3 className="card__title">{group.title}</h3>
            <p className="card__body">{group.summary}</p>
            <ul className="skill__tools" aria-label="Main tools">
              {group.tools.map((tool) => (
                <li key={tool.name}>
                  <span className="skill__logo">
                    <img src={url(`images/skills/${tool.logo}.svg`)} alt="" width="32" height="32" loading="lazy" />
                  </span>
                  {tool.name}
                </li>
              ))}
            </ul>
            <p className="skill__also">
              <strong>Also:</strong> {group.also.join(', ')}
            </p>
            {group.proof.length > 0 && (
              <p className="skill__proof">
                <span className="meta">See it in</span>
                {group.proof.map((item) => (
                  <a key={item.label} href={item.project ? projectUrl(item.project) : sectionUrl(item.section)}>
                    {item.label}
                  </a>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
