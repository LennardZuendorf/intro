import { describe, expect, it } from 'vite-plus/test';
import { redirectFor } from '@/lib/redirects';

const run = (path: string) => redirectFor(new URL(path, 'http://localhost:3000'));

describe('redirectFor', () => {
  it('sends a literal /en away (308) and keeps the query string', () => {
    expect(run('/en')).toEqual({ location: '/', status: 308 });
    expect(run('/en/projects/x?a=1')).toEqual({ location: '/projects/x?a=1', status: 308 });
  });
  it('never redirects to another host', () => {
    expect(run('/en//evil.example')?.location).toBe('/evil.example');
    expect(run('http://localhost:3000//evil.example/')?.location).toBe('/evil.example');
  });
  it('drops a trailing slash', () => {
    expect(run('/de/')).toEqual({ location: '/de', status: 308 });
    expect(run('/legal/')).toEqual({ location: '/legal', status: 308 });
  });
  it('leaves every other path alone', () => {
    for (const p of ['/', '/de', '/de/legal', '/english', '/projects/x', '/robots.txt'])
      expect(run(p), p).toBeNull();
  });
  it('sends short links on, /cv only for now', () => {
    for (const p of ['/linkedin', '/linkd', '/github', '/github/'])
      expect(run(p)?.status, p).toBe(308);
    expect(run('/cv')?.status).toBe(307);
  });
});
