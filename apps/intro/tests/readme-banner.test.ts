import { describe, expect, it } from 'vite-plus/test';
import { home, site } from '@/content/home';
import { homeDe } from '@/content/home.de';
import { renderBanner } from '@/lib/readme-banner';

describe('profile README banner', () => {
  it('shows the name and every role phrase from the home page', () => {
    for (const theme of ['light', 'dark'] as const) {
      const svg = renderBanner(theme);
      expect(svg).toContain(`>${site.name}</text>`);
      for (const role of home.roles) expect(svg).toContain(`>${role}</text>`);
    }
  });
  it('loads nothing from outside, which GitHub would block', () => {
    const refs = renderBanner('dark').match(/url\((?!data:|#)|href=|<script/g);
    expect(refs).toBeNull();
  });
});

describe('German home copy', () => {
  it('has an entry for every English one', () => {
    expect(homeDe.principles).toHaveLength(home.principles.length);
    expect(homeDe.work).toHaveLength(home.work.length);
    expect(homeDe.workText).toHaveLength(home.workText.length);
    expect(homeDe.building.entries.map((e) => e.href)).toEqual(
      home.building.entries.map((e) => e.href)
    );
  });
});
