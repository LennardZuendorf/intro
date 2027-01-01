import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vite-plus/test';
import {
  allSlugs,
  articleFile,
  extractHeadings,
  frontmatterSchema,
  stripVersions
} from '@/lib/projects.server';

const DIR = path.join(process.cwd(), 'content', 'projects');

const valid = {
  name: 'demo',
  summary: 'Short summary.',
  tagline: 'Tagline',
  highlights: ['a', 'b', 'c'],
  stack: 'TS',
  since: '2025',
  status: 'Alpha',
  kind: 'CLI',
  tags: ['python'],
  role: 'Solo',
  worksWith: 'Anything',
  lede: 'Lede',
  tile: 'indexed',
  order: 1,
  published: true
};

describe('frontmatterSchema', () => {
  it('accepts a complete project and defaults `extra`', () => {
    const fm = frontmatterSchema.parse(valid);
    expect(fm.extra).toEqual([]);
  });
  it.each([
    ['empty name', { name: '' }],
    ['summary over 70 chars', { summary: 'x'.repeat(71) }],
    ['two highlights', { highlights: ['a', 'b'] }],
    ['unknown tile', { tile: 'nope' }],
    ['bad site url', { site: 'not a url' }],
    ['non-numeric order', { order: '1' }],
    ['bad extra link', { extra: [{ label: 'x', href: 'nope' }] }]
  ])('rejects %s', (_, patch) => {
    expect(frontmatterSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
  });
  it('rejects a missing required field', () => {
    const rest: Partial<typeof valid> = { ...valid };
    delete rest.published;
    expect(frontmatterSchema.safeParse(rest).success).toBe(false);
  });
});

describe('articleFile (German falls back to English)', () => {
  const has =
    (...files: string[]) =>
    (f: string) =>
      files.includes(f);
  it('uses the German article when it exists', () => {
    expect(articleFile('x', 'de', has('x', 'x.de'))).toBe('x.de');
  });
  it('falls back to English when there is no German article', () => {
    expect(articleFile('x', 'de', has('x'))).toBe('x');
  });
  it('always uses English for en', () => {
    expect(articleFile('x', 'en', has('x', 'x.de'))).toBe('x');
  });
});

describe('extractHeadings', () => {
  it('lists level-2 headings with slug ids', () => {
    const src = '# Title\n\n## The problem\ntext\n### Sub\n## What it does \n';
    expect(extractHeadings(src)).toEqual([
      { id: 'the-problem', label: 'The problem' },
      { id: 'what-it-does', label: 'What it does' }
    ]);
  });
});

describe('stripVersions', () => {
  it.each([
    ['v0.4.1', ''],
    ['Alpha, v0.0.11', 'Alpha'],
    ['Public preview, v0.4.1', 'Public preview'],
    ['Beta 1.2', 'Beta'],
    ['Alpha', 'Alpha'],
    ['CLI · 2.0.0', 'CLI']
  ])('%j -> %j', (input, out) => {
    expect(stripVersions(input)).toBe(out);
  });
});

describe('content/projects', () => {
  const slugs = allSlugs();
  it('lists English article slugs only', () => {
    expect(slugs.length).toBeGreaterThan(0);
    for (const s of slugs) {
      expect(s).not.toMatch(/\.de$/);
      expect(fs.existsSync(path.join(DIR, `${s}.mdx`))).toBe(true);
    }
  });
  it('every article exports frontmatter that satisfies the schema', () => {
    for (const s of slugs) {
      for (const file of [`${s}.mdx`, `${s}.de.mdx`]) {
        const p = path.join(DIR, file);
        if (!fs.existsSync(p)) continue;
        const m = /export const frontmatter = (\{[\s\S]*?\n\});/.exec(fs.readFileSync(p, 'utf8'));
        expect(m, `${file} has a frontmatter export`).not.toBeNull();
        // oxlint-disable-next-line typescript/no-implied-eval -- our own frontmatter object literal
        const data = new Function(`return ${m![1]}`)();
        const res = frontmatterSchema.safeParse(data);
        expect(res.success, `${file}: ${res.success ? '' : res.error.message}`).toBe(true);
      }
    }
  });
});
