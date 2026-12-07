import fs from 'node:fs';
import path from 'node:path';
import type { ComponentType } from 'react';
import { z } from 'zod';

export const frontmatterSchema = z.object({
  name: z.string().min(1),
  summary: z.string().max(70),
  tagline: z.string(),
  highlights: z.tuple([z.string(), z.string(), z.string()]),
  stack: z.string(),
  since: z.string(),
  status: z.string(),
  kind: z.string(),
  tags: z.array(z.string()),
  role: z.string(),
  worksWith: z.string(),
  lede: z.string(),
  tile: z.enum(['indexed', 'vibe-kit', 'shards']),
  site: z.string().url().optional(),
  repo: z.string().url().optional(),
  extra: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
  order: z.number(),
  published: z.boolean()
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type Project = Frontmatter & {
  slug: string;
  Body: ComponentType;
  headings: { id: string; label: string }[];
};

const DIR = path.join(process.cwd(), 'content', 'projects');

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** "## The problem" in the MDX source becomes the "On this page" list. */
function headingsOf(slug: string) {
  const src = fs.readFileSync(path.join(DIR, `${slug}.mdx`), 'utf8');
  return [...src.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), label: m[1].trim() }));
}

export function allSlugs(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}

export async function loadProject(slug: string): Promise<Project> {
  const mod = (await import(`@/content/projects/${slug}.mdx`)) as {
    default: ComponentType;
    frontmatter: unknown;
  };
  const fm = frontmatterSchema.parse(mod.frontmatter);
  return { ...fm, slug, Body: mod.default, headings: headingsOf(slug) };
}

/** Published projects, ordered by `order`. */
export async function getProjects(): Promise<Project[]> {
  const all = await Promise.all(allSlugs().map(loadProject));
  return all.filter((p) => p.published).sort((a, b) => a.order - b.order);
}

export { slugify };

/** Plain-data view of a project, safe to hand to client components. */
export type ProjectSummary = Omit<Project, 'Body' | 'headings'> & { linkable: boolean };

/** Unpublished projects are visible in dev and on Vercel preview deployments, never in production. */
export const isDev = () =>
  process.env.NODE_ENV !== 'production' || process.env.VERCEL_ENV === 'preview';

export const toSummary = (project: Project): ProjectSummary => {
  const { Body, headings, ...rest } = project;
  void Body;
  void headings;
  return { ...rest, linkable: rest.published || isDev() };
};

/** Every project (published or not) for the home grid, ordered. Unpublished ones are not linkable in production. */
export async function getAllProjects(): Promise<Project[]> {
  const all = await Promise.all(allSlugs().map(loadProject));
  return all.sort((a, b) => a.order - b.order);
}
