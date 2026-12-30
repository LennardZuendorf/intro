'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { Drawer } from 'vaul';
import { useTheme } from 'next-themes';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { usePalette } from '@/components/provider-theme';
import { useLocale } from '@/components/locale-provider';
import { GithubIcon, LinkedinIcon } from '@/components/icons';
import { ProjectMark } from '@/components/project-tile';
import { usePhone } from '@/hooks/use-media';
import { PALETTES } from '@/lib/palettes';
import { LOCALES } from '@/lib/i18n';
import { homeSections } from '@/lib/project-visibility';
import { site } from '@/content/home';
import type { ProjectLink } from '@/lib/projects';
import { Copy, Languages, Palette, SunMoon } from 'lucide-react';
import { cn } from '@/lib/utils';

type Page = 'root' | 'palette' | 'language';
const chip =
  'h-7 shrink-0 cursor-pointer rounded-md border border-line px-2 font-mono text-[11px] text-muted-foreground hover:border-border hover:text-foreground';
type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon?: React.ReactNode;
  keywords?: string;
  run: () => void;
};
type Ctx = { setOpen: (v: boolean) => void; openAt: (page: Page) => void };
const MenuContext = React.createContext<Ctx>({ setOpen: () => {}, openAt: () => {} });
export const useCommandMenu = () => React.useContext(MenuContext);

/** Opens from ⌘K / Ctrl K anywhere, the navbar button, or "Menu" on phones. */
export function CommandMenuProvider({
  projects,
  children
}: {
  projects: ProjectLink[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [page, setPage] = React.useState<Page>('root');

  const openAt = React.useCallback((p: Page) => {
    setPage(p);
    setOpen(true);
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) {
          setOpen(false);
          setPage('root');
        } else setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <MenuContext.Provider value={{ setOpen, openAt }}>
      {children}
      <Menu open={open} setOpen={setOpen} page={page} setPage={setPage} projects={projects} />
    </MenuContext.Provider>
  );
}

function Menu({
  open,
  setOpen,
  page,
  setPage,
  projects
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  page: Page;
  setPage: (p: Page) => void;
  projects: ProjectLink[];
}) {
  const router = useRouter();
  const phone = usePhone();
  const { ui, lang, href, otherHref } = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const { palette, setPalette } = usePalette();
  const [search, setSearch] = React.useState('');

  // "Go to" lists this page's sections: article headings on a project page, home sections elsewhere.
  const sections = React.useMemo(() => {
    if (!open) return [];
    const heads = Array.from(document.querySelectorAll<HTMLElement>('article h2[id]'));
    return heads.length
      ? heads.map((h) => ({ id: h.id, label: h.textContent ?? h.id }))
      : homeSections.map((id) => ({ id, label: ui.nav[id] }));
  }, [open, ui]);

  const reset = () => {
    setPage('root');
    setSearch('');
  };
  const close = () => {
    setOpen(false);
    reset();
  };
  const openPage = (p: Page) => {
    setPage(p);
    setSearch('');
  };
  const go = (id: string) => {
    close();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else router.push(href(`/#${id}`));
  };
  const external = (url: string) => {
    close();
    window.open(url, '_blank', 'noopener');
  };
  const a = ui.menu.aliases;

  const rootItems: Item[] = [
    ...sections.map((x) => ({
      id: `go-${x.id}`,
      group: ui.menu.groups.goTo,
      label: x.label,
      run: () => go(x.id)
    })),
    ...projects.map((p) => ({
      id: `p-${p.slug}`,
      group: ui.menu.groups.projects,
      label: p.name,
      icon: <ProjectMark tile={p.tile} size={20} />,
      run: () => {
        close();
        router.push(href(`/projects/${p.slug}`));
      }
    })),
    {
      id: 'gh',
      group: ui.menu.groups.elsewhere,
      label: 'GitHub',
      hint: 'github.com',
      icon: <GithubIcon size={18} />,
      keywords: a.elsewhere,
      run: () => external(site.github)
    },
    {
      id: 'li',
      group: ui.menu.groups.elsewhere,
      label: 'LinkedIn',
      hint: 'linkedin.com',
      icon: <LinkedinIcon size={18} />,
      keywords: a.elsewhere,
      run: () => external(site.linkedin)
    },
    {
      id: 'copy',
      group: ui.menu.groups.actions,
      label: ui.menu.actions.copyEmail,
      hint: site.email,
      icon: <Copy className='size-[18px]' aria-hidden='true' />,
      keywords: 'mail',
      run: () => {
        navigator.clipboard?.writeText(site.email).catch(() => {});
        close();
      }
    },
    {
      id: 'theme',
      group: ui.menu.groups.actions,
      label: ui.menu.actions.toggleTheme,
      icon: <SunMoon className='size-[18px]' aria-hidden='true' />,
      keywords: 'dark light mode dunkel hell',
      run: () => {
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
        close();
      }
    },
    {
      id: 'change-palette',
      group: ui.menu.groups.actions,
      label: ui.menu.actions.changePalette,
      icon: <Palette className='size-[18px]' aria-hidden='true' />,
      keywords: a.palette,
      run: () => openPage('palette')
    },
    {
      id: 'change-language',
      group: ui.menu.groups.actions,
      label: ui.menu.actions.changeLanguage,
      icon: <Languages className='size-[18px]' aria-hidden='true' />,
      keywords: a.language,
      run: () => openPage('language')
    }
  ];

  const paletteItems: Item[] = PALETTES.map((p) => ({
    id: `pal-${p.id}`,
    group: ui.menu.groups.palette,
    label: ui.palettes[p.id],
    hint: palette === p.id ? '✓' : undefined,
    icon: (
      <span
        aria-hidden='true'
        className='size-[18px] rounded-full border-2 border-border'
        style={{ background: `linear-gradient(135deg, var(--background) 50%, ${p.swatch} 50%)` }}
      />
    ),
    run: () => {
      setPalette(p.id);
      close();
    }
  }));

  const languageItems: Item[] = LOCALES.map((l) => ({
    id: `lang-${l}`,
    group: ui.menu.groups.language,
    label: ui.languages[l],
    hint: l === lang ? '✓' : l.toUpperCase(),
    icon: (
      <span className='w-[18px] text-center font-mono text-[10px] font-bold'>
        {l.toUpperCase()}
      </span>
    ),
    run: () => {
      close();
      if (l !== lang) router.push(otherHref(l));
    }
  }));

  const items = page === 'palette' ? paletteItems : page === 'language' ? languageItems : rootItems;
  const groups = [...new Set(items.map((i) => i.group))];

  const list = (
    <Command
      label={ui.menu.title}
      className='flex flex-col'
      onKeyDown={(e) => {
        // Backspace on an empty field steps back out of a sub-page
        if (page !== 'root' && e.key === 'Backspace' && search === '') {
          e.preventDefault();
          reset();
        }
      }}
    >
      <div className='flex items-center gap-2 border-b-2 border-border pr-4 pl-7'>
        {page !== 'root' ? (
          <button
            type='button'
            onClick={reset}
            className={cn(chip, phone && 'h-9 min-w-9')}
            aria-label={ui.menu.back}
          >
            {phone ? '←' : `← ${ui.menu.back}`}
          </button>
        ) : null}
        <Command.Input
          value={search}
          onValueChange={setSearch}
          placeholder={ui.menu.placeholder}
          aria-label={ui.menu.searchLabel}
          className='h-[52px] min-w-0 flex-1 border-0 bg-transparent text-base text-ellipsis outline-none'
        />
        <button
          type='button'
          onClick={close}
          className={cn(chip, phone && 'h-9 min-w-9')}
          aria-label={phone ? ui.menu.close : undefined}
        >
          {phone ? '✕' : ui.menu.esc}
        </button>
      </div>
      <Command.List className='flex max-h-[400px] flex-col overflow-y-auto px-4 py-3'>
        <Command.Empty className='px-3 py-6 text-center text-sm text-muted-foreground'>
          {ui.menu.empty}
        </Command.Empty>
        {groups.map((g) => (
          <Command.Group
            key={g}
            heading={g}
            className='[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-muted-foreground'
          >
            {items
              .filter((i) => i.group === g)
              .map((i) => (
                <Command.Item
                  key={i.id}
                  value={`${i.group} ${i.label}`}
                  keywords={i.keywords ? i.keywords.split(' ') : undefined}
                  onSelect={i.run}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 text-sm data-[selected=true]:bg-muted ${
                    phone ? 'h-12' : 'h-11'
                  }`}
                >
                  <span className='flex items-center gap-3'>
                    {i.icon ? (
                      <span className='flex size-5 shrink-0 items-center justify-center text-muted-foreground'>
                        {i.icon}
                      </span>
                    ) : null}
                    {i.label}
                  </span>
                  {i.hint && !(phone && i.id === 'copy') ? (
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
      <Drawer.Root open={open} onOpenChange={(o) => (o ? setOpen(true) : close())}>
        <Drawer.Portal>
          <Drawer.Overlay className='fixed inset-0 z-[60] bg-overlay' />
          <Drawer.Content
            // no keyboard pops up on open: the field is not focused on phones
            onOpenAutoFocus={(e) => e.preventDefault()}
            // floats where the navbar pill sits; vaul's ::after would fill the gap below it
            className='fixed inset-x-0 bottom-0 z-[70] mx-auto mb-[calc(12px+env(safe-area-inset-bottom))] w-(--pill-width) overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm outline-none [--initial-transform:calc(100%+48px)] after:!hidden'
          >
            <Drawer.Title className='sr-only'>{ui.menu.button}</Drawer.Title>
            <Drawer.Description className='sr-only'>{ui.menu.description}</Drawer.Description>
            {list}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? setOpen(true) : close())}>
      <DialogContent className='top-24 max-w-[520px] translate-y-0 overflow-hidden p-0 [animation:none]'>
        <DialogTitle className='sr-only'>{ui.menu.title}</DialogTitle>
        <DialogDescription className='sr-only'>{ui.menu.description}</DialogDescription>
        {list}
      </DialogContent>
    </Dialog>
  );
}
