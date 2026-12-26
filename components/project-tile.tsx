import * as React from 'react';
import type { Frontmatter } from '@/lib/projects';
import { cn } from '@/lib/utils';

type TileKind = Frontmatter['tile'];

const VibeMark = ({ bleed = false }: { bleed?: boolean }) => (
  <svg
    viewBox='0 0 96 96'
    width={bleed ? '1em' : '1.1em'}
    height={bleed ? '1em' : '1.1em'}
    aria-hidden='true'
  >
    <rect width='96' height='96' rx={bleed ? 0 : 14} fill='#D4FF00' />
    <polygon points='16,26 32,26 40,48 48,26 64,26 48,70 32,70' fill='#0A0A0C' />
    <rect x='68' y='58' width='14' height='12' fill='#0A0A0C' />
  </svg>
);

/** The four pieces of the Shards mark: notes, tasks, memories, scratch. */
const SHARDS_PATHS = [
  'M17.00 0.00A17 17 0 0 0 0.00 17.00L0.00 65.31Q0.00 67.51 2.11 66.90L39.13 56.29Q41.24 55.68 42.35 53.78L57.13 28.58Q58.24 26.68 58.24 24.48L58.24 2.20Q58.24 0.00 56.04 0.00Z',
  'M100.00 23.48Q100.00 21.28 98.44 19.72L80.28 1.56Q78.72 0.00 76.52 0.00L70.33 0.00Q68.13 0.00 68.13 2.20L68.13 23.19Q68.13 25.39 69.96 26.62L98.18 45.66Q100.00 46.89 100.00 44.69Z',
  'M83.00 100.00A17 17 0 0 0 100.00 83.00L100.00 61.02Q100.00 58.82 98.18 57.59L66.61 36.30Q64.79 35.07 63.68 36.97L51.17 58.30Q50.06 60.20 50.95 62.21L66.88 97.99Q67.78 100.00 69.98 100.00Z',
  'M0.00 83.00A17 17 0 0 0 17.00 100.00L54.75 100.00Q56.95 100.00 56.06 97.99L42.63 67.84Q41.74 65.83 39.62 66.43L2.11 77.19Q0.00 77.80 0.00 80.00Z'
];
/** Wider gaps, so the pieces stay apart at 24px and below. */
const SHARDS_PATHS_SMALL = [
  'M17.00 0.00A17 17 0 0 0 0.00 17.00L0.00 62.86Q0.00 65.26 2.31 64.60L37.01 54.65Q39.32 53.99 40.53 51.92L55.11 27.05Q56.32 24.98 56.32 22.58L56.32 2.40Q56.32 0.00 53.92 0.00Z',
  'M100.00 23.31Q100.00 20.91 98.30 19.21L80.79 1.70Q79.09 0.00 76.69 0.00L73.66 0.00Q71.26 0.00 71.26 2.40L71.26 20.64Q71.26 23.04 73.25 24.38L98.01 41.08Q100.00 42.42 100.00 40.02Z',
  'M83.00 100.00A17 17 0 0 0 100.00 83.00L100.00 62.85Q100.00 60.45 98.01 59.10L68.20 39.00Q66.21 37.66 65.00 39.73L53.85 58.74Q52.64 60.81 53.62 63.00L69.11 97.81Q70.09 100.00 72.49 100.00Z',
  'M0.00 83.00A17 17 0 0 0 17.00 100.00L51.33 100.00Q53.73 100.00 52.75 97.81L41.05 71.51Q40.07 69.32 37.76 69.98L2.31 80.14Q0.00 80.81 0.00 83.21Z'
];
const SHARDS_ON_DARK = ['fill-[#D9D4CA]', 'fill-[#D95F2D]', 'fill-[#A39C90]', 'fill-[#6E675D]'];
const SHARDS_BY_THEME = [
  'fill-[#1A1815] dark:fill-[#D9D4CA]',
  'fill-[#A33E14] dark:fill-[#D95F2D]',
  'fill-[#6E675D] dark:fill-[#A39C90]',
  'fill-[#A8A194] dark:fill-[#6E675D]'
];

/** `themed`: the light colours in light mode. Without it, the colours for a dark background. */
const ShardsMark = ({ small = false, themed = false }: { small?: boolean; themed?: boolean }) => (
  <svg viewBox='0 0 100 100' aria-hidden='true'>
    {(small ? SHARDS_PATHS_SMALL : SHARDS_PATHS).map((d, i) => (
      <path key={d} d={d} className={(themed ? SHARDS_BY_THEME : SHARDS_ON_DARK)[i]} />
    ))}
  </svg>
);

const ShipMark = ({ size }: { size: number }) => (
  <svg
    width={size}
    height={size}
    viewBox='0 0 32 32'
    aria-hidden='true'
    style={{ borderRadius: 6, flex: 'none' }}
  >
    <rect width='32' height='32' fill='#071634' />
    <path
      d='M9 9h8.5a2 2 0 0 1 1.4.6l5.5 5.5a2 2 0 0 1 0 2.8l-4.5 4.5a2 2 0 0 1-2.8 0L11.6 17.9a2 2 0 0 1-.6-1.4V11a2 2 0 0 1-2-2Z'
      fill='none'
      stroke='#34D4F4'
      strokeWidth='2'
      strokeLinejoin='round'
    />
    <circle cx='14' cy='14' r='1.8' fill='#34D4F4' />
  </svg>
);

/**
 * Small square mark: navbar, command menu, cards, facts card and the "Why I built it" callout.
 * `bleed` drops the rounded corners, for a frame that the mark fills edge to edge.
 */
export function ProjectMark({
  tile,
  size = 40,
  bleed = false
}: {
  tile: TileKind;
  size?: number;
  bleed?: boolean;
}) {
  const borderRadius = bleed ? 0 : 6;
  if (tile === 'indexed')
    return (
      <svg
        width={size}
        height={size}
        viewBox='0 0 32 32'
        shapeRendering='crispEdges'
        aria-hidden='true'
        style={{ borderRadius, flex: 'none' }}
      >
        <rect width='32' height='32' fill='#0B0D10' />
        <path d='M6 6h9v2h-9zM6 8h2v7h-2zM17 24h9v2h-9zM24 17h2v7h-2z' fill='#F2F4F6' />
        <rect x='14' y='14' width='4' height='4' fill='#2340FF' />
      </svg>
    );
  if (tile === 'ship') return <ShipMark size={size} />;
  if (tile === 'vibe-kit')
    return (
      <span style={{ fontSize: size, display: 'inline-flex' }}>
        <VibeMark bleed={bleed} />
      </span>
    );
  // tight frame: the space around the pieces equals the gap between them
  return (
    <span
      style={{ width: size, height: size, borderRadius, padding: size * 0.08 }}
      className='inline-flex flex-none bg-[#FAF8F4] dark:bg-[#0C0B0A]'
    >
      <ShardsMark small={size <= 24} themed />
    </span>
  );
}

/** The project's own banner, drawn in CSS. Scales with its container (cqw units). */
export function ProjectTile({
  tile,
  className,
  style,
  wide
}: {
  tile: TileKind;
  className?: string;
  style?: React.CSSProperties;
  /** banner proportions (4:1): one-line headline */
  wide?: boolean;
}) {
  if (tile === 'indexed')
    return (
      <div className={cn('tile t-idx', className)} style={style} aria-hidden='true'>
        <div className='t-in'>
          <span className='t-brk'>indexed</span>
          <div className='flex flex-col' style={{ gap: '3cqw' }}>
            <h4>
              Skip the 40 files.
              <br />
              Hand it one.
            </h4>
            <span className='t-sub'>Context for coding agents · indexed.sh</span>
          </div>
        </div>
      </div>
    );
  if (tile === 'vibe-kit')
    return (
      <div className={cn('tile t-vibe', className)} style={style} aria-hidden='true'>
        <div className='l'>
          <span className='t-vword'>
            <VibeMark />
            <span>
              vibe<small>/kit</small>
            </span>
          </span>
          <h4>
            Vibe coding,
            <br />
            with a <em>spine</em>
          </h4>
        </div>
        <div className='r'>
          <span>
            {'// ONE CORE →'}
            <br />
            EVERY HARNESS
          </span>
          <span>
            claude code
            <br />
            codex
            <br />
            droid
            <br />
            opencode
            <br />
            hermes
          </span>
        </div>
      </div>
    );
  if (tile === 'ship')
    return (
      <div
        className={cn('tile t-ship', wide && 'wide', className)}
        style={style}
        aria-hidden='true'
      >
        <div className='t-in'>
          <span className='b'>
            <ShipMark size={24} />
            shiplog
          </span>
          <h4>
            Your roadmap,{wide ? ' ' : <br />}
            from <em>GitHub.</em>
          </h4>
          <span className='f'>issues → roadmap · changelog · embed</span>
        </div>
      </div>
    );
  return (
    <div className={cn('tile t-shards', className)} style={style} aria-hidden='true'>
      <div className='t-in'>
        <ShardsMark />
        <span className='w'>shards</span>
        <span className='s'>app · cli · mcp</span>
      </div>
    </div>
  );
}

const BANNERS: Partial<Record<TileKind, { src: string; alt: string; phone?: string }>> = {
  indexed: { src: '/img/projects/indexed.png', alt: 'indexed: context for coding agents' },
  'vibe-kit': { src: '/img/projects/vibe-kit.png', alt: 'Vibe Kit: vibe coding with structure' },
  shards: {
    src: '/img/projects/shards.png',
    alt: 'shards: productivity for humans and agents',
    // phones show half the banner: keep the icon whole
    phone: 'max-[619px]:object-right'
  }
};

/** Wide project banner: the project's own header image, or the CSS tile where none exists. */
export function ProjectBanner({ tile }: { tile: TileKind }) {
  const banner = BANNERS[tile];
  const frame = 'relative w-full aspect-[4/1] max-[619px]:aspect-[2/1]';
  if (!banner) return <ProjectTile tile={tile} wide className={frame} style={{ fontSize: 10 }} />;
  return (
    <div className={frame}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={banner.src}
        alt={banner.alt}
        className={cn('absolute inset-0 size-full object-cover object-center', banner.phone)}
      />
    </div>
  );
}
