/** Page sections in document order; the order sets their numbers. */
export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const navSections = sections;

export const sectionIndex = (id) => String(sections.findIndex((s) => s.id === id)).padStart(2, '0');
