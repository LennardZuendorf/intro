import type { MDXContent } from 'mdx/types';

/** Article bodies by file name, for the project page alone: they ship with its script. */
const bodies = import.meta.glob<MDXContent>('/content/projects/*.mdx', {
  eager: true,
  import: 'default'
});

export const articleBody = (file: string): MDXContent => bodies[`/content/projects/${file}.mdx`];
