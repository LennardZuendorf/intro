import * as React from 'react';
import { describe, expect, it } from 'vite-plus/test';
import { isShell, languageOf, splitComment, textOf } from '../src/lib/code';

describe('languageOf', () => {
  it('reads the fence language', () => {
    expect(languageOf('language-ts')).toBe('ts');
    expect(languageOf('foo language-bash bar')).toBe('bash');
  });
  it('defaults to text', () => {
    expect(languageOf(undefined)).toBe('text');
    expect(languageOf('')).toBe('text');
  });
});

describe('isShell', () => {
  it('flags shell-like languages', () => {
    for (const l of ['bash', 'sh', 'shell', 'zsh', 'console']) expect(isShell(l)).toBe(true);
    for (const l of ['ts', 'text', 'json']) expect(isShell(l)).toBe(false);
  });
});

describe('splitComment', () => {
  it('splits a trailing comment separated by 2+ spaces', () => {
    expect(splitComment('pnpm install   # deps')).toEqual(['pnpm install', '   # deps']);
  });
  it('does not split single-space or inline hashes', () => {
    expect(splitComment('echo # not a note')).toEqual(['echo # not a note', '']);
    expect(splitComment('curl http://x/#a')).toEqual(['curl http://x/#a', '']);
  });
  it('leaves plain commands alone', () => {
    expect(splitComment('ls -la')).toEqual(['ls -la', '']);
  });
});

describe('textOf', () => {
  it('flattens nested nodes to text', () => {
    const node = React.createElement(
      'span',
      null,
      'a',
      React.createElement('b', null, 'b', React.createElement('i', null, 'c'))
    );
    expect(textOf(node)).toBe('abc');
  });
});
