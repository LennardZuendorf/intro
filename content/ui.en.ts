/** English UI strings. The German set in ui.de.ts must have exactly the same keys. */
export const uiEn = {
  nav: { about: 'About', projects: 'Projects', work: 'Work', contact: 'Contact' },
  sections: { about: 'About', now: 'Now', projects: 'Projects', work: 'Work', contact: 'Contact' },
  menu: {
    open: 'Open command menu',
    button: 'Menu',
    title: 'Command menu',
    description: 'Search and jump to a section',
    placeholder: 'Search or jump to…',
    searchLabel: 'Search commands',
    empty: 'No results.',
    close: 'Close',
    esc: 'esc',
    back: 'Back',
    groups: {
      goTo: 'Go to',
      projects: 'Projects',
      actions: 'Actions',
      elsewhere: 'Elsewhere',
      palette: 'Change palette',
      language: 'Change language'
    },
    actions: {
      copyEmail: 'Copy email',
      toggleTheme: 'Toggle theme',
      changePalette: 'Change palette…',
      changeLanguage: 'Change language…'
    },
    // extra search words, so typing these finds the matching entry
    aliases: {
      elsewhere: 'socials social media links',
      palette: 'colour color theme accent',
      language: 'sprache deutsch german english englisch'
    }
  },
  aria: {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    theme: 'Toggle theme',
    main: 'Main',
    projects: 'Projects',
    onThisPage: 'On this page',
    close: 'Close',
    copyEmail: 'Copy email address'
  },
  palettes: { mono: 'Mono', paper: 'Paper', mint: 'Mint', blueprint: 'Blueprint' },
  languages: { en: 'English', de: 'Deutsch' },
  card: { readMore: 'Read more', soon: 'soon' },
  peek: { open: 'Open project page' },
  copy: { copy: 'Copy', copied: 'Copied' },
  home: {
    rolePrefix: 'Product manager who',
    alsoOnMyMind: 'Also on my mind',
    fullHistory: 'Full history on LinkedIn'
  },
  project: {
    crumb: 'Projects',
    indie: 'indie project',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next',
    github: 'GitHub',
    viewOnGithub: 'View on GitHub →',
    facts: {
      status: 'Status',
      role: 'Role',
      stack: 'Stack',
      worksWith: 'Works with',
      since: 'Since'
    }
  },
  footer: { legal: 'Legal' },
  notFound: {
    title: 'Page not found',
    text: 'The page you requested could not be found.',
    home: 'Return home'
  },
  legal: { title: 'Legal & Privacy' }
};

export type UI = typeof uiEn;
