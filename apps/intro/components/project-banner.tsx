import * as React from 'react';
import { ProjectTile, type TileKind } from '@zuendorf/ui/components/project-tile';
import { cn } from '@zuendorf/ui/lib/utils';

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
