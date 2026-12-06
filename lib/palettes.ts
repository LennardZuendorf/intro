export const PALETTES = [
  { id: 'mono', label: 'Mono', light: '#171717', dark: '#ededed' },
  { id: 'paper', label: 'Paper', light: '#ffd84d', dark: '#ffd84d' },
  { id: 'mint', label: 'Mint', light: '#7be0a6', dark: '#5fd39a' },
  { id: 'blueprint', label: 'Blueprint', light: '#8fb8ff', dark: '#6ea0ff' }
] as const;

export type PaletteId = (typeof PALETTES)[number]['id'];
export const DEFAULT_PALETTE: PaletteId = 'mono';
export const PALETTE_KEY = 'palette';

/** Runs before paint (inline in <head>) so the saved palette never flashes. */
export const paletteBootScript = `(function(){try{var p=localStorage.getItem('${PALETTE_KEY}');var ok=${JSON.stringify(
  PALETTES.map((x) => x.id)
)};if(p&&p!=='${DEFAULT_PALETTE}'&&ok.indexOf(p)>-1){document.documentElement.classList.add('p-'+p)}}catch(e){}})();`;
