import { describe, expect, it } from 'vite-plus/test';
import { hasLinkableProjects, homeSections } from '@/lib/project-visibility';
import { findProject, getAllProjects, isDev, isLinkable } from '@/lib/projects.server';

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
  it('always lists "building", with or without published projects', () => {
    expect(homeSections).toEqual(['about', 'building', 'work', 'contact']);
  });
});

describe('linkable follows the data and the environment', () => {
  const env = { ...process.env };
  const restore = () => {
    process.env = { ...env };
  };
  it('unpublished is hidden in production, shown with SHOW_UNPUBLISHED=1', () => {
    const e = process.env as Record<string, string | undefined>;
    e.NODE_ENV = 'production';
    delete e.SHOW_UNPUBLISHED;
    expect(isDev()).toBe(false);
    expect(isLinkable({ published: false })).toBe(false);
    expect(isLinkable({ published: true })).toBe(true);
    e.VERCEL_ENV = 'preview';
    expect(isLinkable({ published: false })).toBe(false);
    e.SHOW_UNPUBLISHED = '1';
    expect(isLinkable({ published: false })).toBe(true);
    restore();
  });
});

describe('findProject', () => {
  it('has the article, its German file and its neighbours in order', () => {
    const slugs = getAllProjects().map((p) => p.slug);
    const page = findProject(slugs[0], 'de')!;
    expect(page.project.file).toBe(`${slugs[0]}.de`);
    expect(page.project.headings.length).toBeGreaterThan(0);
    expect(page.next.slug).toBe(slugs[1]);
    expect(page.previous.slug).toBe(slugs[slugs.length - 1]);
  });
  it('is null for an unknown project', () => {
    expect(findProject('nope', 'en')).toBeNull();
  });
});
