import * as React from 'react';
import { Link } from '@/components/link';
import { useLocation } from '@tanstack/react-router';
import { Moon, Palette, Sun } from 'lucide-react';
import { useCommandMenu } from '@/components/command-menu';
import { useLocale } from '@/components/locale-provider';
import { GithubIcon, LinkedinIcon } from '@zuendorf/ui/components/icons';
import {
  NavBack,
  NavBar,
  NavLinks,
  NavMenuButton,
  navIcon,
  type NavLink
} from '@zuendorf/ui/components/nav-bar';
import { useTheme } from '@zuendorf/ui/components/theme-provider';
import { ProjectMark } from '@zuendorf/ui/components/project-tile';
import { stripLocale } from '@/lib/i18n';
import { homeSections } from '@/lib/project-visibility';
import type { ProjectLink } from '@/lib/projects.server';
import { site } from '@/content/home';
import { cn } from '@zuendorf/ui/lib/utils';

/** Links to the home sections, or to the other projects on a project page. */
export function Navbar({ projects }: { projects: ProjectLink[] }) {
  const pathname = stripLocale(useLocation({ select: (l) => l.pathname }));
  const { ui, href } = useLocale();
  const onProject = pathname.startsWith('/projects/');
  const { setOpen, openAt } = useCommandMenu();
  const { resolvedTheme, setTheme } = useTheme();

  const links: NavLink[] = onProject
    ? projects.map((p) => ({
        label: p.name,
        icon: <ProjectMark tile={p.tile} size={16} />,
        href: href(`/projects/${p.slug}`),
        active: pathname === `/projects/${p.slug}`
      }))
    : homeSections.map((id) => ({ label: ui.nav[id], href: href(`/#${id}`) }));

  return (
    <NavBar label={ui.aria.main}>
      {onProject ? (
        <NavBack href={href('/')} link={Link}>
          {site.name}
        </NavBack>
      ) : null}
      <NavLinks links={links} link={Link} />
      <NavMenuButton label={ui.menu.open} text={ui.menu.button} onClick={() => setOpen(true)} />
      <a
        className={navIcon}
        href={site.github}
        aria-label={ui.aria.github}
        target='_blank'
        rel='noopener noreferrer'
      >
        <GithubIcon size={18} />
      </a>
      <a
        className={navIcon}
        href={site.linkedin}
        aria-label={ui.aria.linkedin}
        target='_blank'
        rel='noopener noreferrer'
      >
        <LinkedinIcon size={18} />
      </a>

      <button
        type='button'
        className={cn(navIcon, 'hidden max-[619px]:inline-flex')}
        aria-label={ui.menu.groups.palette}
        onClick={() => openAt('palette')}
      >
        <Palette className='size-5' aria-hidden='true' />
      </button>
      <button
        type='button'
        className={navIcon}
        aria-label={ui.aria.theme}
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      >
        <Sun className='hidden size-4 max-[619px]:size-5 dark:block' aria-hidden='true' />
        <Moon className='size-4 max-[619px]:size-5 dark:hidden' aria-hidden='true' />
      </button>
    </NavBar>
  );
}
