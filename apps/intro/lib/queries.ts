import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { LOCALES, type Locale } from '@/lib/i18n';
import { hasLinkableProjects } from '@/lib/project-visibility';
import { findProject, getAllProjects, type ProjectLink } from '@/lib/projects.server';

const locale = z.enum(LOCALES);

const linksIn = (lang: Locale): ProjectLink[] =>
  getAllProjects(lang)
    .filter((p) => p.linkable)
    .map(({ slug, name, tile }) => ({ slug, name, tile }));

/**
 * What every page shows: the linkable projects for the navbar and the command menu, per language, and
 * the year for the footer. The year comes from the server so that the browser renders the same one.
 */
export const getSiteData = createServerFn().handler(
  (): { projects: Record<Locale, ProjectLink[]>; year: number } => ({
    projects: { en: linksIn('en'), de: linksIn('de') },
    year: new Date().getFullYear()
  })
);

/** The home page's project cards, or none while no project can be linked to. */
export const getProjectCards = createServerFn()
  .validator(locale)
  .handler(({ data: lang }) => {
    const projects = getAllProjects(lang);
    return hasLinkableProjects(projects) ? projects : [];
  });

/** One article page with its neighbours, or null when there is no such page. */
export const getProjectPage = createServerFn()
  .validator(z.object({ lang: locale, slug: z.string() }))
  .handler(({ data: { lang, slug } }) => findProject(slug, lang));
