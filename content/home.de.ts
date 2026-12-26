import type { Home } from './home';

export const homeDe: Home = {
  // Rollenzeile unter dem Namen: "Fullstack Product Manager, der {phrase}".
  roles: [
    'mit Nutzern spricht',
    'den Business Case durchrechnet',
    'die Spec schreibt',
    'Code schreibt',
    'ausliefert',
    'die Zahlen prüft'
  ],
  intro: {
    before: 'Ich bin ',
    term: 'Fullstack Product Manager',
    tip: 'Ein Fullstack Product Manager vereint Strategie, Delivery und Wachstum, verantwortet das Produkt von Anfang bis Ende und packt bei Bedarf selbst an.',
    after:
      '. Ich arbeite im gesamten Produktentwicklungszyklus und darüber hinaus, zusammen mit Business und Engineering, um Produkte und Unternehmen voranzubringen.',
    more: 'Nachts und am Wochenende baue ich die Agenten-Tools, die Infrastruktur und die kleinen Helfer, die ich im Alltag brauche.'
  },
  status: 'Zuhause in Schweden, Arbeit in Stockholm',
  now: {
    date: 'Dezember 2026',
    text: [
      'Ich bin Senior Product Manager bei DIB Travel, einem schnell wachsenden TravelTech aus Schweden für Geschäftsreisen, Meetings und Events.',
      'Ich arbeite quer durch die ganze Organisation daran, dass wir skalieren können. Vor allem professionalisiere ich unsere Produkt- und Engineering-Teams und baue unsere Reiseplattform aus.'
    ],
    topics: [
      'Product Engineering',
      'KI für Wissensarbeit',
      'der optimale persönliche KI-Stack',
      'lang laufende Agenten',
      'Schwedisch lernen',
      'die skandinavische Natur entdecken'
    ]
  },
  about:
    'Ich denke in Frameworks, packe gern direkt an und arbeite jenseits klassischer PM/PO-Klischees und Organisationsstrukturen. Ein paar Prinzipien prägen, wie ich arbeite:',
  principles: [
    'Produktmanagement ist ein Handwerk, und man sollte es wirklich verstehen. Ich lerne ständig dazu und bringe jeden Tag eine klare, fundierte Meinung mit zur Arbeit.',
    'Erst der Prozess, dann die Tools. Ich mache klar, was jetzt dran ist und was später kommt, und woran ich arbeite, muss skalieren und etwas bewirken.',
    'Ich führe mit Klarheit und Dringlichkeit. Steht ein Silo im Weg, gehe ich hindurch und tue, was getan werden muss. Ehrlichkeit und Nachdruck sind Stärken, solange wir respektvoll bleiben.',
    'Über wichtige Entscheidungen und Strukturen denke ich lange und gründlich nach. Ich schreibe Dinge auf, recherchiere, hinterfrage mich und vertraue dabei immer auf mein Bauchgefühl.'
  ],
  building: {
    text: 'Ich bin ausgebildeter Softwareentwickler und technischer PM. Wenn ich die Zeit finde, (vibe-)code ich immer noch gern. Meistens arbeite ich an meinen eigenen Tools und baue Produkte und Projekte mit klarer Haltung fürs Programmieren und für Wissensarbeit.',
    entries: [
      {
        name: 'Indexed',
        tile: 'indexed',
        href: 'https://indexed.sh',
        line: 'Indexiert Code, Doku, Tickets und Wikis auf dem eigenen Rechner und lässt Agenten darin genau den Kontext finden, den sie brauchen.'
      },
      {
        name: 'Shards',
        tile: 'shards',
        href: 'https://github.com/LennardZuendorf/shards',
        line: 'Gemeinsame Aufgaben, Memories, Scratchpads und Notizen für Menschen und Agenten, auf Basis eines Markdown-Vaults. Nicht noch ein Markdown-Editor (es kann nicht mal editieren).'
      },
      {
        name: 'Vibe Kit',
        tile: 'vibe-kit',
        href: 'https://github.com/LennardZuendorf/vibe',
        line: 'Einfaches, effektives Vibe Coding mit Spec- und Flow-Frameworks, Config-Tools und mehr, als Skills, CLI und MCP.'
      }
    ],
    tinkering: [
      'das richtige KI-Modell für jede Anfrage',
      'Dateien per Git synchron halten',
      'langsamer Code in Pull Requests',
      'selbst gehostete Agenten im Dauerbetrieb'
    ]
  },
  tools: [
    {
      name: 'pytest-bench-action',
      icon: '/img/tools/pytest-bench-action.svg',
      line: 'Vergleicht pytest-benchmark-Läufe mit einer Baseline pro Branch und kommentiert im PR',
      tags: ['Python', 'GitHub Action'],
      href: 'https://github.com/LennardZuendorf/pytest-bench-action'
    },
    {
      name: 'meshed',
      icon: '/img/tools/meshed.svg',
      line: 'Hält einen Git-Arbeitsordner mit zwei Remotes synchron',
      tags: ['Rust', 'Git'],
      href: 'https://github.com/LennardZuendorf/mesh'
    },
    {
      name: 'rproxy',
      icon: '/img/tools/rproxy.svg',
      line: 'Startet OpenCode auf Headroom und Meridian in der richtigen Reihenfolge',
      tags: ['TypeScript', 'macOS'],
      href: 'https://github.com/LennardZuendorf/proxy'
    },
    {
      name: 'remote',
      icon: '/img/tools/remote.svg',
      line: 'Ein Heimserver: eine Lima-VM auf einem Mac, erreichbar über Tailscale',
      tags: ['Shell', 'Lima']
    }
  ],
  workText: [
    'Bei DIB Travel tue ich, was immer nötig ist, um unser Produkt und die Teams dahinter zu unterstützen, während die Firma wächst.',
    'Ich komme vor allem aus der TravelTech- und FinTech-Innovation. Ich habe fast mein ganzes Studium über gearbeitet und hatte schon vor dem Abschluss Jahre an Erfahrung.'
  ],
  work: [
    {
      dates: '2026 – heute',
      role: 'Senior Product Manager, DIB Travel',
      company: 'Eine Plattform zum Buchen und Verwalten von Geschäftsreisen, Meetings & Events.'
    },
    {
      dates: '2024 – 2025',
      role: '(Senior) Product Manager, CHECK24 Flug',
      company: 'Flugbuchung bei einem deutschen Vergleichsportal.',
      line: 'Ich habe an der Infrastruktur hinter dem Flug-Checkout gearbeitet, inklusive Zahlungen, und das Team der zentralen Buchungsplattform mitgeleitet (4 PMs, 9 Entwickler).'
    },
    {
      dates: 'Davor',
      role: 'Praktikum und Traineeship, Hypoport InsurTech und Step Innovation Hub',
      line: 'Hier habe ich die Business-Seite gelernt: mit Kunden sprechen, neue Ideen für FinTech und InsurTech testen und herausfinden, ob ein Business Case dahintersteckt.'
    },
    {
      dates: 'Studium',
      line: 'B.Sc. in Business Computing, HTW Berlin und Universität Oslo'
    }
  ],
  contact: 'Hier findest du mich.'
};
