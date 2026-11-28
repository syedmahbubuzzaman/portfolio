import { about, education, recognition } from '../../data/profile';
import Icon from '../ui/Icon';
import { ExternalLink } from '../ui/Links';
import Section from '../ui/Section';
import TagList from '../ui/TagList';

const [masters, bachelors, ...schools] = education;
const [award, ...credentials] = recognition;

const highlights = [
  ...[masters, bachelors].map((item) => ({
    icon: 'cap',
    when: item.period,
    title: item.degree,
    detail: item.school,
    url: item.url,
  })),
  { icon: 'award', when: award.year, title: award.title, detail: award.detail },
];

export default function About() {
  return (
    <Section id="about" label="About me" title={about.statement}>
      <p className="about__story" data-reveal>{about.story}</p>

      <h3 className="visually-hidden">What I do</h3>
      <ul className="cards" data-reveal>
        {about.strengths.map((item) => (
          <li key={item.title} className="card">
            <span className="card__icon">
              <Icon name={item.icon} size={26} />
            </span>
            <h4 className="card__title">{item.title}</h4>
            <p className="card__body">{item.body}</p>
            <TagList items={item.tools} label={`${item.title} tools`} />
          </li>
        ))}
      </ul>

      <h3 className="about__subhead meta">Education and recognition</h3>
      <ul className="cards cards--compact" data-reveal>
        {highlights.map((item) => (
          <li key={item.title} className="card">
            <p className="card__when meta">
              <Icon name={item.icon} size={20} />
              {item.when}
            </p>
            <h4 className="card__title">{item.title}</h4>
            <p className="card__body">
              {item.url ? (
                <ExternalLink href={item.url} className="quiet-link">{item.detail}</ExternalLink>
              ) : (
                item.detail
              )}
            </p>
          </li>
        ))}
      </ul>
      <ul className="about__also meta" data-reveal>
        {credentials.map((item) => (
          <li key={item.title}>{item.title} ({item.year})</li>
        ))}
        {schools.map((item) => (
          <li key={item.school}>{item.degree}, {item.school} ({item.period})</li>
        ))}
      </ul>

      <h3 className="about__subhead meta">Off the clock</h3>
      <ul className="chips" data-reveal>
        {about.interests.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Section>
  );
}
