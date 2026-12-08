import type { UI } from './ui.en';

/** Deutsche UI-Texte. Gleiche Keys wie in ui.en.ts. */
export const uiDe: UI = {
  nav: { about: 'Über mich', projects: 'Projekte', work: 'Werdegang', contact: 'Kontakt' },
  sections: {
    about: 'Über mich',
    now: 'Gerade',
    projects: 'Projekte',
    work: 'Werdegang',
    contact: 'Kontakt'
  },
  menu: {
    open: 'Befehlsmenü öffnen',
    button: 'Menü',
    title: 'Befehlsmenü',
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
    projects: 'Projekte',
    onThisPage: 'Auf dieser Seite',
    close: 'Schließen',
    copyEmail: 'E-Mail-Adresse kopieren'
  },
  palettes: { mono: 'Mono', paper: 'Papier', mint: 'Minze', blueprint: 'Blaupause' },
  languages: { en: 'English', de: 'Deutsch' },
  card: { readMore: 'Mehr lesen', soon: 'bald' },
  peek: { open: 'Projektseite öffnen' },
  copy: { copy: 'Kopieren', copied: 'Kopiert' },
  home: {
    rolePrefix: 'Product Manager, der',
    alsoOnMyMind: 'Was mich sonst beschäftigt',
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
  },
  legal: { title: 'Impressum & Datenschutz' }
};
