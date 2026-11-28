import { useState } from 'react';
import { skillGroups } from '../../data/skills';
import Section from '../ui/Section';

const total = skillGroups.reduce((sum, group) => sum + group.items.length, 0);

export default function Skills() {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? skillGroups : skillGroups.filter((group) => group.id === filter);
  const count = visible.reduce((sum, group) => sum + group.items.length, 0);

  const filters = [{ id: 'all', title: 'Everything' }, ...skillGroups];

  return (
    <Section
      id="skills"
      label="Skills"
      title="Technical inventory."
      note="Tools I have used at work, in research or in projects. No percentage bars."
    >
      <div className="filters js-only" role="group" aria-label="Filter skills by category">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className="filter"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        Showing {count} of {total} skills
      </p>
      <div className="inventory">
        {visible.map((group) => (
          <div key={group.id} className="ledger inventory__group">
            <h3 className="ledger__rail meta">
              {group.title}
              <span className="inventory__count" aria-hidden="true">{String(group.items.length).padStart(2, '0')}</span>
            </h3>
            <ul className="ledger__body inventory__list">
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
