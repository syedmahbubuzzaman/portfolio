import { experience } from '../../data/experience';
import Section from '../ui/Section';
import TagList from '../ui/TagList';

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Enterprise backends, built and kept running.">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.id} className="ledger job" data-reveal>
            <div className="ledger__rail job__rail">
              <p className="job__period meta">
                <time dateTime={job.start}>{job.period.split(' – ')[0]}</time>
                {' – '}
                <time dateTime={job.end}>{job.period.split(' – ')[1]}</time>
              </p>
              <p className="meta job__place">{job.place}</p>
            </div>
            <article className="ledger__body">
              <h3 className="job__org">{job.organisation}</h3>
              <p className="job__role">{job.role}</p>
              <p className="job__summary">{job.summary}</p>
              <ul className="job__points">
                {job.contributions.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <TagList items={job.technologies} label={`Technologies used at ${job.organisation}`} />
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
