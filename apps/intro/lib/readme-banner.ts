import { home, site } from '@/content/home';
import { uiEn } from '@/content/ui.en';
import { GEIST_600, GEIST_MONO_400 } from '@/lib/readme-fonts';

export type BannerTheme = 'light' | 'dark';

// The profile README's colours: the dark card is lighter than the site's, to stand off GitHub's own dark page.
const COLORS = {
  light: {
    paper: '#fafaf8',
    edge: '#171717',
    soft: '#5c5c5c',
    grid: '#e4e4e1',
    a: '#d2d2ce',
    b: '#8d8d85'
  },
  dark: {
    paper: '#171717',
    edge: '#fafaf8',
    soft: '#b4b4ae',
    grid: '#2b2b29',
    a: '#4a4a46',
    b: '#8d8d85'
  }
} as const;

const CELL = 32;
const W = CELL * 23;
const H = 168;
const FONT = 15;
const ADVANCE = FONT * 0.6; // Geist Mono: every glyph is 0.6em wide
const STEP = 2.2; // seconds per phrase, as on the home page
const FADE = 0.35;

// Grid cells that light up in hard steps, as in the home page's hero grid. They keep clear of the text.
// [column, row, delay in seconds, strong]; the first two are the still image under reduced motion.
const BLINK = 7;
const CELLS: [number, number, number, boolean][] = [
  [20, 1, 0, false],
  [21, 3, 1.4, true],
  [13, 0, 2.6, false],
  [16, 2, 4.1, true],
  [18, 4, 5.3, false],
  [22, 0, 3.3, false],
  [12, 1, 6.2, false],
  [19, 3, 2, false],
  [15, 4, 0.7, false],
  [17, 1, 4.8, false],
  [6, 4, 3.7, false],
  [3, 0, 5.8, false],
  [9, 0, 1.1, false],
  [11, 4, 6.6, true]
];
// Short lines running down the grid, right of the text: [column line, seconds per run, delay]
const PULSES = [
  [18, 8, 0],
  [21, 11, 5]
];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The hero as a self-contained animated SVG for the GitHub profile README: same name and role list as the home page. */
export function renderBanner(theme: BannerTheme): string {
  const c = COLORS[theme];
  const { roles } = home;
  const prefix = uiEn.home.rolePrefix;
  const x = CELL + (prefix.length + 1) * ADVANCE;
  const total = roles.length * STEP;
  const pct = (s: number) => `${((s / total) * 100).toFixed(2)}%`;

  // Each phrase runs the same loop, shifted by its slot. The first is the still image under reduced motion.
  const phrases = roles
    .map(
      (r, i) =>
        `<text class="m r" x="${x}" y="116" fill="${c.edge}" opacity="${i === 0 ? 1 : 0}" style="animation-delay:${(i * STEP - total).toFixed(1)}s">${esc(r)}</text>`
    )
    .join('');
  const cells = CELLS.map(
    ([col, row, delay, strong], i) =>
      `<rect class="k" x="${col * CELL}" y="${row * CELL}" width="${CELL}" height="${CELL}" fill="${strong ? c.b : c.a}" opacity="${i < 2 ? 1 : 0}" style="animation-delay:${(delay - BLINK).toFixed(1)}s"/>`
  ).join('');
  const pulses = PULSES.map(
    ([col, dur, delay]) =>
      `<rect class="p" x="${col * CELL}" y="-48" width="2" height="48" fill="${c.b}" style="animation-duration:${dur}s;animation-delay:${delay - dur}s"/>`
  ).join('');
  const lines = [
    ...Array.from({ length: W / CELL }, (_, i) => `M${i * CELL + 0.5} 0V${H}`),
    ...Array.from({ length: Math.ceil(H / CELL) }, (_, i) => `M0 ${i * CELL + 0.5}H${W}`)
  ].join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W + 8} ${H + 8}" width="${W + 8}" height="${H + 8}" role="img" aria-label="${esc(`${site.name}. ${prefix} ${roles.join(', ')}.`)}">
<style>
@font-face{font-family:G;font-weight:600;src:url(data:font/woff2;base64,${GEIST_600}) format("woff2")}
@font-face{font-family:M;font-weight:400;src:url(data:font/woff2;base64,${GEIST_MONO_400}) format("woff2")}
.m{font:400 ${FONT}px M,ui-monospace,monospace}
.r{animation:r ${total.toFixed(1)}s linear infinite}
@keyframes r{0%{opacity:0}${pct(FADE)},${pct(STEP)}{opacity:1}${pct(STEP + FADE)},100%{opacity:0}}
.k{animation:k ${BLINK}s step-end infinite}
@keyframes k{0%{opacity:0}28%{opacity:1}40%{opacity:0}46%{opacity:.5}52%,100%{opacity:0}}
.p{animation:p linear infinite}
@keyframes p{to{transform:translateY(${H + 48}px)}}
@media (prefers-reduced-motion:reduce){.r,.k,.p{animation:none}}
</style>
<defs><clipPath id="c"><rect width="${W}" height="${H}" rx="11"/></clipPath></defs>
<rect x="5" y="5" width="${W + 2}" height="${H + 2}" rx="12" fill="${c.edge}"/>
<rect x="1" y="1" width="${W + 2}" height="${H + 2}" rx="12" fill="${c.paper}"/>
<g transform="translate(2 2)" clip-path="url(#c)">
<path d="${lines}" stroke="${c.grid}"/>
${cells}${pulses}
<text x="${CELL}" y="80" fill="${c.edge}" style="font:600 40px G,system-ui,sans-serif;letter-spacing:-.04em">${esc(site.name)}</text>
<text class="m" x="${CELL}" y="116" fill="${c.soft}">${esc(prefix)}</text>
${phrases}
</g>
<rect x="1" y="1" width="${W + 2}" height="${H + 2}" rx="12" fill="none" stroke="${c.edge}" stroke-width="2"/>
</svg>
`;
}

/** No long caching: GitHub's image proxy follows these headers, so the profile picks up copy changes soon. */
export const bannerResponse = (theme: BannerTheme) =>
  new Response(renderBanner(theme), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'no-cache' }
  });
