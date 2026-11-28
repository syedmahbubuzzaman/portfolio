// @vitest-environment jsdom
import { existsSync } from 'node:fs';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import Signature, { INTERVAL } from '../components/layout/Signature';
import { commitMessages } from '../data/signature';
import ContactForm, { ENDPOINT } from '../components/contact/ContactForm';
import { diagramIds } from '../components/ui/Diagram';
import { navSections } from '../data/navigation';
import { education, profile } from '../data/profile';
import { projects } from '../data/projects';
import { research } from '../data/research';
import { skillGroups } from '../data/skills';
import { social } from '../data/social';
import { resolveRoute } from '../utils/paths';

const inPublic = (path) => existsSync(`public/${path}`);

afterEach(cleanup);

describe('content data', () => {
  it('references only files that exist', () => {
    const files = [
      profile.resumeFile,
      profile.portrait.src,
      ...profile.portrait.srcSet.map(([path]) => path),
      ...projects.flatMap((project) => [
        ...(project.visual.type === 'photo'
          ? [project.visual.src, ...project.visual.srcSet.map(([path]) => path)]
          : []),
        ...(project.screenshots ?? []).map((shot) => shot.src),
      ]),
      ...skillGroups.flatMap((group) => group.tools.map((tool) => `images/skills/${tool.logo}.svg`)),
      'favicon.svg',
      'favicon-32.png',
      'apple-touch-icon.png',
      'icon-192.png',
      'icon-512.png',
      'og.png',
      'site.webmanifest',
    ];
    expect(files.filter((file) => !inPublic(file))).toEqual([]);
  });

  it('gives every project a unique slug and a valid visual', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    projects.forEach((project) => {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      if (project.visual.type === 'diagram') expect(diagramIds).toContain(project.visual.id);
      else expect(project.visual.alt.length).toBeGreaterThan(20);
    });
  });

  it('uses secure external links', () => {
    const links = [
      ...social.map((item) => item.url),
      ...education.map((item) => item.url),
      ...projects.flatMap((project) => project.links.map((link) => link.url)),
    ];
    links.forEach((link) => expect(link).toMatch(/^https:\/\//));
  });

  it('only calls a paper published when it has a DOI', () => {
    research
      .filter((item) => item.status === 'Published')
      .forEach((item) => expect(item.url).toBe(`https://doi.org/${item.doi}`));
  });

  it('contains no template leftovers or phone numbers', () => {
    const everything = JSON.stringify({ projects, research, skillGroups, profile });
    expect(everything).not.toMatch(/NearestDollar|TechCrunch|devpost/i);
    // No phone numbers are published.
    expect(everything).not.toMatch(/\+\d[\d ().-]{7,}\d/);
  });
});

describe('contact form', () => {
  const type = (label, value) =>
    fireEvent.change(screen.getByRole('textbox', { name: label }), { target: { value } });

  const fill = () => {
    type('Name', 'Ada');
    type('Email', 'ada@example.com');
    type('Subject', 'Role & question');
    type('Message', 'Hello there');
  };

  const submit = () => fireEvent.submit(screen.getByRole('textbox', { name: 'Name' }).closest('form'));

  afterEach(() => vi.unstubAllGlobals());

  it('requires every field', () => {
    render(<ContactForm formKey="key" />);
    screen.getAllByRole('textbox').forEach((field) => expect(field.required).toBe(true));
    expect(screen.getAllByRole('textbox')).toHaveLength(4);
  });

  it('opens an email draft, and says so, when no key is configured', () => {
    const openDraft = vi.fn();
    const request = vi.fn();
    vi.stubGlobal('fetch', request);
    render(<ContactForm formKey="" openDraft={openDraft} />);
    fill();
    expect(screen.getByRole('button').textContent).toContain('Open email draft');
    submit();
    expect(openDraft.mock.calls[0][0]).toContain('subject=Role%20%26%20question');
    expect(screen.getByRole('status').textContent).toContain('email app');
    expect(request).not.toHaveBeenCalled();
  });

  it('sends through Web3Forms and clears the form', async () => {
    const request = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    vi.stubGlobal('fetch', request);
    render(<ContactForm formKey="key" />);
    fill();
    submit();
    await screen.findByText(/Message sent/);
    const [target, options] = request.mock.calls[0];
    expect(target).toBe(ENDPOINT);
    expect(JSON.parse(options.body)).toMatchObject({ access_key: 'key', email: 'ada@example.com' });
    expect(screen.getByRole('textbox', { name: 'Message' }).value).toBe('');
  });

  it.each([
    ['a rejected request', () => Promise.resolve({ ok: false, json: async () => ({ success: false }) })],
    ['a network failure', () => Promise.reject(new Error('offline'))],
  ])('reports %s and keeps the text', async (_, reply) => {
    vi.stubGlobal('fetch', vi.fn(reply));
    render(<ContactForm formKey="key" />);
    fill();
    submit();
    await screen.findByText(/was not sent/);
    expect(screen.getByRole('textbox', { name: 'Message' }).value).toBe('Hello there');
  });

  it('ignores submissions that fill the hidden bot field', () => {
    const request = vi.fn();
    vi.stubGlobal('fetch', request);
    const { container } = render(<ContactForm formKey="key" />);
    fill();
    fireEvent.click(container.querySelector('[name="botcheck"]'));
    submit();
    expect(request).not.toHaveBeenCalled();
  });
});

describe('footer signature', () => {
  afterEach(() => vi.useRealTimers());

  it('has at least 15 distinct messages', () => {
    expect(new Set(commitMessages).size).toBeGreaterThanOrEqual(15);
  });

  it('changes every 3.5 seconds, loops, and holds on hover', () => {
    vi.useFakeTimers();
    const { container } = render(<Signature />);
    const shown = () => container.querySelector('.signature__message').textContent;
    const wait = (steps) => act(() => vi.advanceTimersByTime(INTERVAL * steps));

    expect(INTERVAL).toBe(3500);
    expect(shown()).toBe(commitMessages[0]);
    wait(1);
    expect(shown()).toBe(commitMessages[1]);
    fireEvent.mouseEnter(container.firstChild);
    wait(3);
    expect(shown()).toBe(commitMessages[1]);
    fireEvent.mouseLeave(container.firstChild);
    wait(commitMessages.length - 1);
    expect(shown()).toBe(commitMessages[0]);
  });
});

describe('pages', () => {
  it('renders every navigation target on the home page, with one h1', () => {
    const { container } = render(<App route={{ page: 'home' }} />);
    navSections.forEach(({ id }) => expect(container.querySelector(`#${id}`)).not.toBeNull());
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('shows every skill group with its tools and working proof links', () => {
    render(<App route={{ page: 'home' }} />);
    const section = document.getElementById('skills');
    expect(section.querySelectorAll('.skill')).toHaveLength(skillGroups.length);
    skillGroups.forEach((group) => {
      expect(section.textContent).toContain(group.title);
      [...group.tools.map((tool) => tool.name), ...group.also].forEach((name) =>
        expect(section.textContent).toContain(name),
      );
      group.proof.forEach((item) => {
        if (item.project) expect(projects.map((p) => p.slug)).toContain(item.project);
        else expect(navSections.map((s) => s.id)).toContain(item.section);
      });
    });
  });

  it.each(projects.map((p) => p.slug))('renders the %s case study', (slug) => {
    const { container } = render(<App route={{ page: 'project', slug }} />);
    expect(container.querySelector('h1').textContent).toBe(projects.find((p) => p.slug === slug).title);
    expect(container.querySelector('#case-overview')).not.toBeNull();
  });

  it('falls back to not-found for an unknown project', () => {
    render(<App route={{ page: 'project', slug: 'nope' }} />);
    expect(screen.getByText(/not in the archive/)).toBeTruthy();
  });

  it('resolves current and legacy URLs', () => {
    const route = (path) => resolveRoute(path, '/portfolio/');
    expect(route('/portfolio/')).toEqual({ page: 'home' });
    expect(route('/portfolio/resume')).toEqual({ page: 'resume' });
    expect(route('/portfolio/about/')).toEqual({ page: 'redirect', hash: 'about' });
    expect(route('/portfolio/projects')).toEqual({ page: 'redirect', hash: 'projects' });
    expect(route('/portfolio/projects/power-walker/index.html')).toEqual({ page: 'project', slug: 'power-walker' });
    expect(route('/portfolio/stats')).toEqual({ page: 'notFound' });
  });
});
