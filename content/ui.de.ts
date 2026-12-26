import type { UI } from './ui.en';

/** Deutsche UI-Texte. Gleiche Keys wie in ui.en.ts. */
export const uiDe: UI = {
  nav: { about: 'Über mich', building: 'Projekte', work: 'Lebenslauf', contact: 'Kontakt' },
  sections: {
    now: 'Aktuell',
    about: 'Über mich',
    building: 'Projekte',
    tools: 'Tools',
    work: 'Lebenslauf',
    contact: 'Kontakt'
  },
  menu: {
    open: 'Menü öffnen',
    button: 'Menü',
    title: 'Menü',
    description: 'Suchen und zu einem Abschnitt springen',
    placeholder: 'Suchen oder springen zu…',
    searchLabel: 'Befehle durchsuchen',
    empty: 'Nichts gefunden.',
    close: 'Schließen',
    esc: 'esc',
    back: 'Zurück',
    groups: {
      goTo: 'Springen zu',
      projects: 'Projekte',
      actions: 'Aktionen',
      elsewhere: 'Anderswo',
      palette: 'Farbpalette wechseln',
      language: 'Sprache wechseln'
    },
    actions: {
      copyEmail: 'E-Mail kopieren',
      toggleTheme: 'Hell/Dunkel umschalten',
      changePalette: 'Farbpalette wechseln…',
      changeLanguage: 'Sprache wechseln…'
    },
    // zusätzliche Suchwörter, damit beide Sprachen den Eintrag finden
    aliases: {
      elsewhere: 'socials soziale netzwerke social media links anderswo profile',
      palette: 'farbe farben palette colour color theme akzent accent design',
      language: 'sprache language deutsch german english englisch'
    }
  },
  aria: {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    theme: 'Hell/Dunkel umschalten',
    main: 'Hauptnavigation',
    home: 'Startseite',
    projects: 'Projekte',
    close: 'Schließen',
    copyEmail: 'E-Mail-Adresse kopieren'
  },
  palettes: { mono: 'Mono', paper: 'Papier', mint: 'Minze', blueprint: 'Blaupause' },
  languages: { en: 'English', de: 'Deutsch' },
  card: { readMore: 'Mehr lesen', soon: 'bald' },
  peek: { open: 'Projektseite öffnen' },
  copy: { copy: 'Kopieren', copied: 'Kopiert' },
  home: {
    rolePrefix: 'Fullstack Product Manager, der',
    alsoOnMyMind: 'Was mich sonst beschäftigt',
    alsoTinkering: 'Woran ich sonst noch bastle',
    everythingElse: 'Alles andere auf GitHub',
    fullHistory: 'Ganzer Lebenslauf auf LinkedIn'
  },
  project: {
    crumb: 'Projekte',
    indie: 'eigenes Projekt',
    onThisPage: 'Auf dieser Seite',
    previous: 'Vorheriges',
    next: 'Nächstes',
    github: 'GitHub',
    viewOnGithub: 'Auf GitHub ansehen →',
    facts: {
      status: 'Status',
      role: 'Rolle',
      stack: 'Stack',
      worksWith: 'Arbeitet mit',
      since: 'Seit'
    }
  },
  footer: { legal: 'Impressum' },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Die Seite, die du suchst, gibt es hier nicht.',
    home: 'Zur Startseite'
  }
};
