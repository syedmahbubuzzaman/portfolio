import { sectionIndex } from '../../data/navigation';

/**
 * Numbered page section. Odd-numbered sections sit on a tinted band so the
 * start and end of each one are easy to see.
 */
export default function Section({ id, label, title, note, children, className = '' }) {
  const headingId = `${id}-title`;
  const number = sectionIndex(id);
  const band = Number(number) % 2 === 1 ? 'section--band' : '';

  return (
    <section id={id} className={`section ${band} ${className}`} aria-labelledby={headingId}>
      <div className="shell">
        <header className="section__head" data-reveal>
          <p className="section__index">
            <span className="section__number">{number}</span>
            <span className="section__label meta">{label}</span>
          </p>
          <h2 id={headingId} className="section__title" tabIndex={-1}>
            {title}
          </h2>
          {note && <p className="section__note">{note}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
