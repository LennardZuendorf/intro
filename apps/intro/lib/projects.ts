import fs from 'node:fs';
import path from 'node:path';
import type { ComponentType } from 'react';
import { z } from 'zod';
import type { Locale } from '@/lib/i18n';
import { TILES } from '@zuendorf/ui/components/project-tile';
import { slugify } from '@zuendorf/ui/lib/utils';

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
  tile: z.enum(TILES),
  site: z.string().url().optional(),
  repo: z.string().url().optional(),
  extra: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
  order: z.number(),
  published: z.boolean()
});

/** Release numbers ("v0.4.1") are never shown: strips them, and the separator left behind, from a label. */
export const stripVersions = (label: string) =>
  label
    .replace(/\bv?\d+\.\d+(\.\d+)*\b/gi, '')
    .replace(/[\s,;:·–—-]+$/g, '')
    .replace(/^[\s,;:·–—-]+/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type Project = Frontmatter & {
  slug: string;
  Body: ComponentType;
  headings: { id: string; label: string }[];
};

const DIR = path.join(process.cwd(), 'content', 'projects');

/** "## The problem" in MDX source becomes the "On this page" list. */
export const extractHeadings = (src: string) =>
  [...src.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), label: m[1].trim() }));

/** Article file (without extension) to use: German when asked for and present, otherwise English. */
export const articleFile = (slug: string, lang: Locale, exists: (file: string) => boolean) =>
  lang === 'de' && exists(`${slug}.de`) ? `${slug}.de` : slug;

const exists = (file: string) => fs.existsSync(path.join(DIR, `${file}.mdx`));

export function allSlugs(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.mdx') && !f.endsWith('.de.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}

/** German articles live next to the English ones as `<slug>.de.mdx`; a missing one falls back to English. */
export async function loadProject(slug: string, lang: Locale = 'en'): Promise<Project> {
  const file = articleFile(slug, lang, exists);
  const mod = (
    file.endsWith('.de')
      ? await import(`@/content/projects/${slug}.de.mdx`)
      : await import(`@/content/projects/${slug}.mdx`)
  ) as { default: ComponentType; frontmatter: unknown };
  const parsed = frontmatterSchema.parse(mod.frontmatter);
  const fm = { ...parsed, kind: stripVersions(parsed.kind), status: stripVersions(parsed.status) };
  const src = fs.readFileSync(path.join(DIR, `${file}.mdx`), 'utf8');
  return { ...fm, slug, Body: mod.default, headings: extractHeadings(src) };
}

/** Plain-data view of a project, safe to hand to client components. */
export type ProjectSummary = Omit<Project, 'Body' | 'headings'> & { linkable: boolean };

/** A linkable project as the navbar and the command menu list it. */
export type ProjectLink = Pick<ProjectSummary, 'slug' | 'name' | 'tile'>;

/**
 * Unpublished projects are visible in local dev, or in a production build with SHOW_UNPUBLISHED=1
 * (set it on Vercel previews to review them). Without it, previews match what ships.
 */
export const isDev = () =>
  process.env.NODE_ENV !== 'production' || process.env.SHOW_UNPUBLISHED === '1';

export const toSummary = (project: Project): ProjectSummary => {
  const { Body, headings, ...rest } = project;
  void Body;
  void headings;
  return { ...rest, linkable: rest.published || isDev() };
};

/** Every project (published or not) for the home grid, ordered. Unpublished ones are not linkable in production. */
export async function getAllProjects(lang: Locale = 'en'): Promise<Project[]> {
  const all = await Promise.all(allSlugs().map((s) => loadProject(s, lang)));
  return all.sort((a, b) => a.order - b.order);
}
