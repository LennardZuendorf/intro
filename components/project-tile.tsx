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

const ShardsMark = () => (
  <svg viewBox='0 -4 108 108' aria-hidden='true'>
    <path
      d='M70.0 2.0L73.5 13.2Q67.6 31.2 82.8 42.6L92.0 72.0L12.0 96.0L26.0 44.0L70.0 2.0Z'
      fill='none'
      stroke='#ECE9E3'
      strokeWidth='2.6'
      strokeLinejoin='round'
    />
    <path
      d='M85.9 9.3Q80.0 27.3 95.2 38.7L100.6 19.2Z'
      fill='#E8622C'
      stroke='#E8622C'
      strokeWidth='2.6'
      strokeLinejoin='round'
    />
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
  return (
    <span
      style={{
        width: size,
        height: size,
        background: '#0F0E0D',
        borderRadius,
        padding: bleed ? 7 : 4
      }}
      className='inline-flex'
    >
      <ShardsMark />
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

const BANNERS: Partial<Record<TileKind, { src: string; alt: string }>> = {
  indexed: { src: '/img/projects/indexed.png', alt: 'indexed: context for coding agents' },
  'vibe-kit': { src: '/img/projects/vibe-kit.png', alt: 'Vibe Kit: vibe coding with structure' },
  shards: { src: '/img/projects/shards.png', alt: 'shards: tasks for humans and agents' }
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
        className='absolute inset-0 size-full object-cover object-center'
      />
    </div>
  );
}
