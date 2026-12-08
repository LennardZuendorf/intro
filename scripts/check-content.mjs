// Fails the build if a published project still contains a "[…]" placeholder.
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'content', 'projects');
let bad = 0;
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'))) {
  const src = fs.readFileSync(path.join(dir, file), 'utf8');
  if (!/published:\s*true/.test(src)) continue;
  src.split('\n').forEach((line, i) => {
    if (/\[[^\]\n]*…[^\]\n]*\]|\[(YOUR|YYYY|JJJJ|TODO)[^\]]*\]|\[[A-Z][^\]\n]{12,}\]/.test(line)) {
      console.error(`content: placeholder in published project ${file}:${i + 1}: ${line.trim()}`);
      bad += 1;
    }
  });
}
if (bad) process.exit(1);
console.log('content: no placeholders in published projects');
