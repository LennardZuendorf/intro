import { describe, expect, it } from 'vite-plus/test';
import { matches } from '../src/components/command-menu';

const item = { id: 'x', group: 'Actions', label: 'Toggle theme', keywords: 'dark', run: () => {} };

describe('matches', () => {
  it('finds every typed word in label, group or keywords, in any case', () => {
    for (const q of ['', 'theme', 'DARK', 'actions dark', 'them '])
      expect(matches(item, q), q).toBe(true);
    for (const q of ['palette', 'dark palette']) expect(matches(item, q), q).toBe(false);
  });
});
