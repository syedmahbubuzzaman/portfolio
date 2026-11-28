import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { social } from '../../data/social';
import { srcSet, url } from '../../utils/paths';
import Icon from '../ui/Icon';
import { ExternalLink, ResumeLink } from '../ui/Links';

export default function Hero() {
  const { portrait } = profile;
  const facts = [...profile.facts, ['archive', `${projects.length} projects`]];

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <p className="hero__eyebrow meta">
          <span>00 — Engineering archive</span>
          <span className="hero__role">{profile.role}</span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">{profile.givenNames}</span>{' '}
          <span className="hero__line hero__line--family">
            {profile.familyName}
            <span className="hero__cursor" aria-hidden="true" />
          </span>
        </h1>

        <div className="hero__intro">
          <p className="hero__headline">{profile.headline}</p>
          <div className="actions">
            <a className="button button--solid" href="#projects">
              Explore My Work
              <Icon name="arrow" size={16} />
            </a>
            <ResumeLink className="button" />
          </div>
          <ul className="hero__social meta">
            {social.map((item) => (
              <li key={item.id}>
                <ExternalLink href={item.url}>{item.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <aside className="identity" aria-label="Profile summary">
          <figure className="identity__figure">
            <img
              src={url(portrait.src)}
              srcSet={srcSet(portrait.srcSet)}
              sizes="(min-width: 68rem) 26rem, (min-width: 44rem) 18rem, 90vw"
              width={portrait.width}
              height={portrait.height}
              alt={portrait.alt}
              fetchPriority="high"
            />
          </figure>
          <div className="identity__panel">
            <p className="identity__heading">At a glance</p>
            <dl className="identity__facts">
              {facts.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
