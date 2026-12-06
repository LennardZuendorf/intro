'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { Drawer } from 'vaul';
import { useTheme } from 'next-themes';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { usePalette } from '@/components/provider-theme';
import { usePhone } from '@/hooks/use-media';
import { PALETTES } from '@/lib/palettes';
import { navLinks, site } from '@/content/home';

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };
type Ctx = { open: boolean; setOpen: (v: boolean) => void };
const MenuContext = React.createContext<Ctx>({ open: false, setOpen: () => {} });
export const useCommandMenu = () => React.useContext(MenuContext);

type Link = { slug: string; name: string; linkable: boolean };

/** Opens from ⌘K / Ctrl K anywhere, the navbar button, or "Menu" on phones. */
export function CommandMenuProvider({
  projects,
  children
}: {
  projects: Link[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MenuContext.Provider value={{ open, setOpen }}>
      {children}
      <Menu open={open} setOpen={setOpen} projects={projects} />
    </MenuContext.Provider>
  );
}

function Menu({
  open,
  setOpen,
  projects
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  projects: Link[];
}) {
  const router = useRouter();
  const phone = usePhone();
  const { resolvedTheme, setTheme } = useTheme();
  const { setPalette } = usePalette();
  // "Go to" lists this page's sections: article headings on a project page, home sections elsewhere.
  const sections = React.useMemo(() => {
    if (!open) return [];
    const heads = Array.from(document.querySelectorAll<HTMLElement>('article h2[id]'));
    return heads.length
      ? heads.map((h) => ({ id: h.id, label: h.textContent ?? h.id }))
      : navLinks.map((l) => ({ id: l.id, label: l.label }));
  }, [open]);

  const close = () => setOpen(false);
  const go = (id: string) => {
    close();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else router.push(`/#${id}`);
  };

  const items: Item[] = [
    ...sections.map((s) => ({
      id: `go-${s.id}`,
      group: 'Go to',
      label: s.label,
      run: () => go(s.id)
    })),
    ...projects
      .filter((p) => p.linkable)
      .map((p) => ({
        id: `p-${p.slug}`,
        group: 'Projects',
        label: p.name,
        run: () => {
          close();
          router.push(`/projects/${p.slug}`);
        }
      })),
    ...PALETTES.map((p) => ({
      id: `pal-${p.id}`,
      group: 'Palette',
      label: p.label,
      run: () => {
        setPalette(p.id);
        close();
      }
    })),
    {
      id: 'gh',
      group: 'Elsewhere',
      label: 'GitHub',
      hint: 'github.com',
      run: () => {
        close();
        window.open(site.github, '_blank', 'noopener');
      }
    },
    {
      id: 'li',
      group: 'Elsewhere',
      label: 'LinkedIn',
      hint: 'linkedin.com',
      run: () => {
        close();
        window.open(site.linkedin, '_blank', 'noopener');
      }
    },
    {
      id: 'copy',
      group: 'Actions',
      label: 'Copy email',
      hint: site.email,
      run: () => {
        navigator.clipboard?.writeText(site.email).catch(() => {});
        close();
      }
    },
    {
      id: 'theme',
      group: 'Actions',
      label: 'Toggle theme',
      run: () => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
        close();
      }
    }
  ];
  const groups = [...new Set(items.map((i) => i.group))];

  const list = (
    <Command label='Command menu' className='flex flex-col'>
      <div className='flex items-center gap-2 border-b-2 border-border px-4'>
        <Command.Input
          placeholder='Search or jump to…'
          aria-label='Search commands'
          className='h-[52px] min-w-0 flex-1 border-0 bg-transparent text-base outline-none'
        />
        <button
          type='button'
          onClick={close}
          className='h-7 shrink-0 cursor-pointer rounded-md border border-line px-2 font-mono text-[11px] text-muted-foreground hover:border-border hover:text-foreground'
        >
          {phone ? 'Close' : 'esc'}
        </button>
      </div>
      <Command.List className='flex max-h-[360px] flex-col overflow-y-auto p-2'>
        <Command.Empty className='px-3 py-6 text-center text-sm text-muted-foreground'>
          No results.
        </Command.Empty>
        {groups.map((g) => (
          <Command.Group
            key={g}
            heading={g}
            className='[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-muted-foreground'
          >
            {items
              .filter((i) => i.group === g)
              .map((i) => (
                <Command.Item
                  key={i.id}
                  value={`${i.group} ${i.label}`}
                  onSelect={i.run}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 text-sm data-[selected=true]:bg-muted ${
                    phone ? 'h-12' : 'h-11'
                  }`}
                >
                  <span>{i.label}</span>
                  {i.hint ? (
                    <span className='font-mono text-[11px] text-muted-foreground'>{i.hint}</span>
                  ) : null}
                </Command.Item>
              ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command>
  );

  if (phone) {
    return (
      <Drawer.Root open={open} onOpenChange={setOpen}>
        <Drawer.Portal>
          <Drawer.Overlay className='fixed inset-0 z-[60] bg-overlay' />
          <Drawer.Content
            // no keyboard pops up on open: the field is not focused on phones
            onOpenAutoFocus={(e) => e.preventDefault()}
            className='fixed right-0 bottom-0 left-0 z-[70] rounded-t-xl border-2 border-b-0 border-border bg-card outline-none'
          >
            <Drawer.Title className='sr-only'>Menu</Drawer.Title>
            <Drawer.Description className='sr-only'>
              Search and jump to a section
            </Drawer.Description>
            {list}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className='top-24 max-w-[520px] translate-y-0 overflow-hidden p-0 [animation:none]'>
        <DialogTitle className='sr-only'>Command menu</DialogTitle>
        <DialogDescription className='sr-only'>Search and jump to a section</DialogDescription>
        {list}
      </DialogContent>
    </Dialog>
  );
}
