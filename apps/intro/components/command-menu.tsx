import * as React from 'react';
import { useRouter } from '@tanstack/react-router';
import { CommandMenu, type CommandItem } from '@zuendorf/ui/components/command-menu';
import { usePalette, useTheme } from '@zuendorf/ui/components/theme-provider';
import { useLocale } from '@/components/locale-provider';
import { GithubIcon, LinkedinIcon } from '@zuendorf/ui/components/icons';
import { ProjectMark } from '@zuendorf/ui/components/project-tile';
import { PALETTES } from '@zuendorf/ui/lib/palettes';
import { LOCALES } from '@/lib/i18n';
import { homeSections } from '@/lib/project-visibility';
import { site } from '@/content/home';
import type { ProjectLink } from '@/lib/projects.server';
import { Copy, Languages, Palette, SunMoon } from 'lucide-react';

type Page = 'root' | 'palette' | 'language';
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
    else void router.navigate({ href: href(`/#${id}`) });
  };
  const external = (url: string) => {
    close();
    window.open(url, '_blank', 'noopener');
  };
  const a = ui.menu.aliases;

  const rootItems: CommandItem[] = [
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
        void router.navigate({ href: href(`/projects/${p.slug}`) });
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
      hideHintOnPhone: true,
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

  const paletteItems: CommandItem[] = PALETTES.map((p) => ({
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

  const languageItems: CommandItem[] = LOCALES.map((l) => ({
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
      if (l !== lang) void router.navigate({ href: otherHref(l) });
    }
  }));

  const items = page === 'palette' ? paletteItems : page === 'language' ? languageItems : rootItems;

  return (
    <CommandMenu
      open={open}
      onOpen={() => setOpen(true)}
      onClose={close}
      onBack={page === 'root' ? undefined : reset}
      search={search}
      onSearch={setSearch}
      items={items}
      labels={ui.menu}
    />
  );
}
