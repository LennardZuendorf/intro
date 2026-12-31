/** Pure helpers (no fs), safe to import from client components. */

export type Section = 'about' | 'building' | 'work' | 'contact';

/** True when at least one project can be linked to in this environment (published, or unpublished in dev/preview). */
export const hasLinkableProjects = (projects: readonly { linkable: boolean }[]): boolean =>
  projects.some((p) => p.linkable);

/** Home sections in the navbar and the command menu. */
export const homeSections: readonly Section[] = ['about', 'building', 'work', 'contact'];
