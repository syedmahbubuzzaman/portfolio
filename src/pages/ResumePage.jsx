import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import { ResumeLink } from '../components/ui/Links';
import { experience } from '../data/experience';
import { education, profile } from '../data/profile';
import { resumeEducationCount, resumeSkills, resumeSummary } from '../data/resume';
import { email, social } from '../data/social';

export default function ResumePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="resume">
        <div className="resume__actions">
          <ResumeLink className="button button--solid" />
          <button type="button" className="button js-only" onClick={() => window.print()}>
            Print
          </button>
        </div>
        <article className="sheet">
          <header className="sheet__head">
            <h1>{profile.name}</h1>
            <p className="sheet__role">{profile.role}</p>
            <ul className="sheet__contact">
              <li><a href={`mailto:${email}`}>{email}</a></li>
              {social.map((item) => (
                <li key={item.id}>
                  <a href={item.url}>{item.url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>
                </li>
              ))}
              <li><a href={profile.siteUrl}>{profile.siteUrl.replace(/^https:\/\//, '').replace(/\/$/, '')}</a></li>
            </ul>
          </header>

          <section>
            <h2>Professional summary</h2>
            <p>{resumeSummary}</p>
          </section>

          <section>
            <h2>Technical skills</h2>
            <dl className="sheet__skills">
              {resumeSkills.map(([label, list]) => (
                <div key={label}>
                  <dt>{label}: </dt>
                  <dd>{list}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2>Professional experience</h2>
            {experience.map((job) => (
              <div key={job.id} className="sheet__entry">
                <h3>
                  {job.role}, {job.organisation}
                </h3>
                <p className="sheet__when">{job.place} · {job.period}</p>
                <ul>
                  {job.contributions.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h2>Education</h2>
            {education.slice(0, resumeEducationCount).map((item) => (
              <div key={item.school} className="sheet__entry">
                <h3>{item.degree}</h3>
                <p className="sheet__when">{item.school} · {item.place} · {item.period}</p>
              </div>
            ))}
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
