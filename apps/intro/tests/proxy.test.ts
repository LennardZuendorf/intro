import { describe, expect, it } from 'vite-plus/test';
import { NextRequest } from 'next/server';
import { config, proxy } from '@/proxy';

const run = (path: string) => proxy(new NextRequest(new URL(path, 'http://localhost:3000')));
const header = (res: Response, name: string) => res.headers.get(name);

describe('proxy', () => {
  it('rewrites English URLs to /en internally', () => {
    const res = run('/');
    expect(res.status).toBe(200);
    expect(header(res, 'x-middleware-rewrite')).toBe('http://localhost:3000/en');
    expect(header(run('/legal'), 'x-middleware-rewrite')).toBe('http://localhost:3000/en/legal');
  });
  it('keeps the query string when rewriting', () => {
    expect(header(run('/legal?a=1'), 'x-middleware-rewrite')).toBe(
      'http://localhost:3000/en/legal?a=1'
    );
  });
  it('redirects literal /en away (308)', () => {
    const root = run('/en');
    expect(root.status).toBe(308);
    expect(new URL(header(root, 'location')!).pathname).toBe('/');
    const deep = run('/en/projects/x');
    expect(deep.status).toBe(308);
    expect(new URL(header(deep, 'location')!).pathname).toBe('/projects/x');
  });
  it('does not treat /english as /en', () => {
    expect(header(run('/english'), 'x-middleware-rewrite')).toBe(
      'http://localhost:3000/en/english'
    );
  });
  it('passes German URLs through untouched', () => {
    for (const p of ['/de', '/de/legal']) {
      const res = run(p);
      expect(res.status).toBe(200);
      expect(header(res, 'x-middleware-rewrite')).toBeNull();
      expect(header(res, 'location')).toBeNull();
    }
  });
  it('matcher skips internals and files', () => {
    const re = new RegExp(`^${config.matcher[0]}$`);
    for (const p of ['/', '/de', '/legal', '/projects/x']) expect(re.test(p)).toBe(true);
    for (const p of [
      '/_next/static/a.js',
      '/favicon.ico',
      '/robots.txt',
      '/img/logo.png',
      '/api/x'
    ])
      expect(re.test(p)).toBe(false);
  });
});
