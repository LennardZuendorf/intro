import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vite-plus/test';
import { checkDir, findPlaceholders, isPublished } from '../scripts/check-content.mjs';

describe('check-content', () => {
  it('detects placeholders', () => {
    for (const bad of ['[…]', 'see [TODO: link]', '[YOUR NAME]', '[Describe the thing here]'])
      expect(findPlaceholders(bad)).toHaveLength(1);
  });
  it('ignores ordinary links and arrays', () => {
    expect(findPlaceholders('[docs](https://x.y) and tags: [a, b]')).toEqual([]);
  });
  it('reports line numbers', () => {
    expect(findPlaceholders('ok\n[TODO]\nok')).toEqual([[2, '[TODO]']]);
  });
  it('detects published projects', () => {
    expect(isPublished('  published: true\n')).toBe(true);
    expect(isPublished('  published: false\n')).toBe(false);
  });
  it('only checks published projects', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'content-'));
    fs.writeFileSync(path.join(dir, 'a.mdx'), 'published: false\n[TODO]\n');
    fs.writeFileSync(path.join(dir, 'b.mdx'), 'published: true\n[TODO]\n');
    const problems = checkDir(dir);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('b.mdx:2');
    fs.rmSync(dir, { recursive: true });
  });
});
