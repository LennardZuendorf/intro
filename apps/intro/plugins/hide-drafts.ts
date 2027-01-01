import type { Plugin } from 'vite-plus';
import { isPublished } from '../scripts/check-content.mjs';

/**
 * Empties unpublished articles in what the browser downloads. No page links to them, but their text
 * would still sit in a public script. Runs before MDX compiles; the server keeps the originals.
 */
export function hideDrafts(): Plugin {
  return {
    name: 'hide-drafts',
    enforce: 'pre',
    transform(source, id) {
      if (this.environment.name !== 'client' || !/\.mdx($|\?)/.test(id) || isPublished(source))
        return null;
      return { code: '', map: null };
    }
  };
}
