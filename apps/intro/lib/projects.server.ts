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
  /** Article file without its extension; `lib/articles.ts` has the text. */
  file: string;
  headings: { id: string; label: string }[];
  /** False for an unpublished project in production: it has no page there. */
  linkable: boolean;
};

const DIR = '/content/projects/';
const frontmatters = import.meta.glob<unknown>('/content/projects/*.mdx', {
  eager: true,
  import: 'frontmatter'
});
const sources = import.meta.glob<string>('/content/projects/*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default'
});

/** "## The problem" in MDX source becomes the "On this page" list. */
export const extractHeadings = (src: string) =>
  [...src.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), label: m[1].trim() }));

/** Article file (without extension) to use: German when asked for and present, otherwise English. */
export const articleFile = (slug: string, lang: Locale, exists: (file: string) => boolean) =>
  lang === 'de' && exists(`${slug}.de`) ? `${slug}.de` : slug;

const exists = (file: string) => `${DIR}${file}.mdx` in sources;

export const allSlugs = (): string[] =>
  Object.keys(sources)
    .filter((f) => !f.endsWith('.de.mdx'))
    .map((f) => f.slice(DIR.length, -'.mdx'.length));

/**
 * Unpublished projects are visible in local dev, or in a production build with SHOW_UNPUBLISHED=1
 * (set it on Vercel previews to review them). Without it, previews match what ships.
 */
export const isDev = () =>
  process.env.NODE_ENV !== 'production' || process.env.SHOW_UNPUBLISHED === '1';

export const isLinkable = (project: { published: boolean }) => project.published || isDev();

/** German articles live next to the English ones as `<slug>.de.mdx`; a missing one falls back to English. */
function loadProject(slug: string, lang: Locale): Project {
  const file = articleFile(slug, lang, exists);
  const fm = frontmatterSchema.parse(frontmatters[`${DIR}${file}.mdx`]);
  return {
    ...fm,
    kind: stripVersions(fm.kind),
    status: stripVersions(fm.status),
    slug,
    file,
    headings: extractHeadings(sources[`${DIR}${file}.mdx`]),
    linkable: isLinkable(fm)
  };
}

/** A linkable project as the navbar and the command menu list it. */
export type ProjectLink = Pick<Project, 'slug' | 'name' | 'tile'>;

/** Every project (published or not) for the home grid, ordered. Unpublished ones are not linkable in production. */
export const getAllProjects = (lang: Locale = 'en'): Project[] =>
  allSlugs()
    .map((s) => loadProject(s, lang))
    .sort((a, b) => a.order - b.order);

/** A project that has a page, with the ones before and after it. */
export function findProject(slug: string, lang: Locale) {
  const list = getAllProjects(lang).filter((p) => p.linkable);
  const at = list.findIndex((p) => p.slug === slug);
  if (at < 0) return null;
  const link = ({ slug, name, tile }: Project): ProjectLink => ({ slug, name, tile });
  return {
    project: list[at],
    previous: link(list[(at - 1 + list.length) % list.length]),
    next: link(list[(at + 1) % list.length])
  };
}
