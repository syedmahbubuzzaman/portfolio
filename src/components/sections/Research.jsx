import { interests, research, selfAuthor } from '../../data/research';
import { ExternalLink } from '../ui/Links';
import Section from '../ui/Section';

function Authors({ names }) {
  return (
    <p className="paper__authors">
      {names.map((name, index) => (
        <span key={name}>
          {index > 0 && ', '}
          {name === selfAuthor ? <strong>{name}</strong> : name}
        </span>
      ))}
    </p>
  );
}

export default function Research() {
  return (
    <Section
      id="research"
      label="Research"
      title="Research and publications."
      note="Two peer-reviewed IEEE conference papers and an undergraduate thesis on how machines classify text."
    >
      <ol className="papers">
        {research.map((item, index) => (
          <li key={item.id} className="ledger paper" data-reveal>
            <div className="ledger__rail paper__rail">
              <p className="meta">[{index + 1}] {item.type}</p>
              <p className="status meta" data-status={item.status}>{item.status}</p>
              <p className="meta">{item.date}</p>
            </div>
            <article className="ledger__body">
              <h3 className="paper__title">{item.title}</h3>
              {item.authors && <Authors names={item.authors} />}
              <p className="paper__venue">
                <em>{item.venue}</em>, {item.place}
                {item.pages && `, pp. ${item.pages}`}
              </p>
              <p className="paper__overview">{item.overview}</p>
              <p className="paper__link">
                <ExternalLink href={item.url} className="arrow-link">
                  {item.doi ? `doi: ${item.doi}` : item.linkLabel}
                </ExternalLink>
              </p>
            </article>
          </li>
        ))}
      </ol>
      <div className="ledger" data-reveal>
        <h3 className="ledger__rail meta">Research interests</h3>
        <ul className="ledger__body inline-list">
          {interests.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
