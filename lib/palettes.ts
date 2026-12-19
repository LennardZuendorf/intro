export const PALETTES = [
  // `swatch` colours the command-menu swatch; names come from the UI strings
  { id: 'mono', swatch: '#171717' },
  { id: 'paper', swatch: '#ffd84d' },
  { id: 'mint', swatch: '#7be0a6' },
  { id: 'blueprint', swatch: '#8fb8ff' }
] as const;

export type PaletteId = (typeof PALETTES)[number]['id'];
export const DEFAULT_PALETTE: PaletteId = 'mono';
export const PALETTE_KEY = 'palette';

/** Runs before paint (inline in <head>) so the saved palette never flashes. */
export const paletteBootScript = `(function(){try{var p=localStorage.getItem('${PALETTE_KEY}');var ok=${JSON.stringify(
  PALETTES.map((x) => x.id)
)};if(p&&p!=='${DEFAULT_PALETTE}'&&ok.indexOf(p)>-1){document.documentElement.classList.add('p-'+p)}}catch(e){}})();`;
