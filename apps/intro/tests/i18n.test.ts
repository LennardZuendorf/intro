import { describe, expect, it } from 'vite-plus/test';
import { getHome, getUI, languageLinks, localHref, localeOf, stripLocale } from '@/lib/i18n';

describe('localeOf', () => {
  it('is German under /de and English everywhere else', () => {
    for (const p of ['/de', '/de/', '/de/legal']) expect(localeOf(p), p).toBe('de');
    for (const p of ['/', '/legal', '/deutsch', '/projects/de']) expect(localeOf(p), p).toBe('en');
  });
});

describe('languageLinks', () => {
  it('points to the page itself and to every language', () => {
    expect(languageLinks('de', '/').map((l) => l.href)).toEqual([
      'https://zuendorf.me/de',
      'https://zuendorf.me',
      'https://zuendorf.me/de',
      'https://zuendorf.me'
    ]);
    expect(languageLinks('en', '/legal')[0].href).toBe('https://zuendorf.me/legal');
  });
});

describe('localHref', () => {
  it('leaves English paths unprefixed', () => {
    expect(localHref('en', '/')).toBe('/');
    expect(localHref('en', '/projects/x')).toBe('/projects/x');
  });
  it('prefixes German paths with /de', () => {
    expect(localHref('de', '/')).toBe('/de');
    expect(localHref('de', '/projects/x')).toBe('/de/projects/x');
    expect(localHref('de', '/#projects')).toBe('/de/#projects');
  });
});

describe('stripLocale', () => {
  it('removes a leading /de segment', () => {
    expect(stripLocale('/de')).toBe('/');
    expect(stripLocale('/de/')).toBe('/');
    expect(stripLocale('/de/legal')).toBe('/legal');
  });
  it('removes a leading /en segment', () => {
    expect(stripLocale('/en')).toBe('/');
    expect(stripLocale('/en/')).toBe('/');
    expect(stripLocale('/en/legal')).toBe('/legal');
    expect(stripLocale('/en/projects/x')).toBe('/projects/x');
  });
  it('only strips exact segments', () => {
    expect(stripLocale('/english')).toBe('/english');
    expect(stripLocale('/deutsch')).toBe('/deutsch');
    expect(stripLocale('/projects/en')).toBe('/projects/en');
  });
  it('keeps everything else', () => {
    expect(stripLocale('/')).toBe('/');
    expect(stripLocale('/legal')).toBe('/legal');
    expect(stripLocale('/design')).toBe('/design');
    expect(stripLocale('/projects/de')).toBe('/projects/de');
  });
  it('round-trips with localHref', () => {
    for (const p of ['/', '/legal', '/projects/x']) expect(stripLocale(localHref('de', p))).toBe(p);
  });
});

describe('content getters', () => {
  it('return a dictionary per locale with the same shape', () => {
    const keys = (o: object): string[] =>
      Object.entries(o).flatMap(([k, v]) =>
        v && typeof v === 'object' && !Array.isArray(v) ? keys(v).map((s) => `${k}.${s}`) : [k]
      );
    expect(keys(getUI('de')).sort()).toEqual(keys(getUI('en')).sort());
    expect(keys(getHome('de')).sort()).toEqual(keys(getHome('en')).sort());
  });
});
