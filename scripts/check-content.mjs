// Fails the build if a published project still contains a "[…]" placeholder.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const PLACEHOLDER = /\[[^\]\n]*…[^\]\n]*\]|\[(YOUR|YYYY|JJJJ|TODO)[^\]]*\]|\[[A-Z][^\]\n]{12,}\]/;

export const isPublished = (src) => /published:\s*true/.test(src);

/** Lines (1-based) of `src` that contain a placeholder. */
export function findPlaceholders(src) {
  return src
    .split('\n')
    .flatMap((line, i) => (PLACEHOLDER.test(line) ? [[i + 1, line.trim()]] : []));
}

export function checkDir(dir) {
  const problems = [];
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
    const src = fs.readFileSync(path.join(dir, file), 'utf8');
    if (!isPublished(src)) continue;
    for (const [line, text] of findPlaceholders(src)) {
      problems.push(`content: placeholder in published project ${file}:${line}: ${text}`);
    }
  }
  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = checkDir(path.join(process.cwd(), 'content', 'projects'));
  problems.forEach((p) => console.error(p));
  if (problems.length) process.exit(1);
  console.log('content: no placeholders in published projects');
}
