import { describe, expect, it } from 'vitest';
import { hasLinkableProjects, homeSections } from '@/lib/project-visibility';
import { isDev, toSummary, type Project } from '@/lib/projects';

describe('hasLinkableProjects', () => {
  it('is false for no projects and for only unlinkable ones', () => {
    expect(hasLinkableProjects([])).toBe(false);
    expect(hasLinkableProjects([{ linkable: false }, { linkable: false }])).toBe(false);
  });
  it('is true as soon as one project is linkable', () => {
    expect(hasLinkableProjects([{ linkable: false }, { linkable: true }])).toBe(true);
  });
});

describe('homeSections', () => {
  it('drops "projects" while nothing is published', () => {
    expect(homeSections(false)).toEqual(['about', 'work', 'contact']);
  });
  it('brings "projects" back once something is', () => {
    expect(homeSections(true)).toEqual(['about', 'projects', 'work', 'contact']);
  });
});

describe('linkable follows the data and the environment', () => {
  const project = (published: boolean) =>
    ({ published, Body: () => null, headings: [] }) as unknown as Project;
  const env = { ...process.env };
  const restore = () => {
    process.env = { ...env };
  };
  it('unpublished is hidden in production, shown with SHOW_UNPUBLISHED=1', () => {
    const e = process.env as Record<string, string | undefined>;
    e.NODE_ENV = 'production';
    delete e.SHOW_UNPUBLISHED;
    expect(isDev()).toBe(false);
    expect(toSummary(project(false)).linkable).toBe(false);
    expect(toSummary(project(true)).linkable).toBe(true);
    e.VERCEL_ENV = 'preview';
    expect(toSummary(project(false)).linkable).toBe(false);
    e.SHOW_UNPUBLISHED = '1';
    expect(toSummary(project(false)).linkable).toBe(true);
    restore();
  });
});
