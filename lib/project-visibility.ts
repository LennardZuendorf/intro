/** Pure helpers (no fs), safe to import from client components. */

export type Section = 'about' | 'projects' | 'work' | 'contact';

/** True when at least one project can be linked to in this environment (published, or unpublished in dev/preview). */
export const hasLinkableProjects = (projects: readonly { linkable: boolean }[]): boolean =>
  projects.some((p) => p.linkable);

/**
 * Home sections for the navbar and the command menu. "projects" only appears while there is something to show,
 * so it returns on its own once a project is published.
 */
export const homeSections = (hasProjects: boolean): Section[] =>
  hasProjects ? ['about', 'projects', 'work', 'contact'] : ['about', 'work', 'contact'];
