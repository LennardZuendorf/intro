'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { DEFAULT_PALETTE, PALETTES, PALETTE_KEY, type PaletteId } from '@/lib/palettes';

type PaletteCtx = { palette: PaletteId; setPalette: (id: PaletteId) => void };
const PaletteContext = React.createContext<PaletteCtx>({
  palette: DEFAULT_PALETTE,
  setPalette: () => {}
});

export const usePalette = () => React.useContext(PaletteContext);

/** The palette is a class on <html>, set before paint by the boot script. React just reads it. */
function readPalette(): PaletteId {
  const hit = PALETTES.find((p) => document.documentElement.classList.contains(`p-${p.id}`));
  return hit ? hit.id : DEFAULT_PALETTE;
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => mo.disconnect();
}

export function Provider({ children }: { children: React.ReactNode }) {
  const palette = React.useSyncExternalStore(subscribe, readPalette, () => DEFAULT_PALETTE);

  const setPalette = React.useCallback((id: PaletteId) => {
    const root = document.documentElement;
    PALETTES.forEach((p) => root.classList.remove(`p-${p.id}`));
    if (id !== DEFAULT_PALETTE) root.classList.add(`p-${id}`);
    try {
      localStorage.setItem(PALETTE_KEY, id);
    } catch {}
  }, []);

  return (
    <NextThemesProvider attribute='class' defaultTheme='light' enableSystem={false}>
      <PaletteContext.Provider value={{ palette, setPalette }}>{children}</PaletteContext.Provider>
    </NextThemesProvider>
  );
}
