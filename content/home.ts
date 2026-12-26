import type { ProjectLink } from '@/lib/projects';

export const site = {
  name: 'Lennard Zündorf',
  url: 'https://zuendorf.me',
  email: 'lennard@zuendorf.me',
  github: 'https://github.com/LennardZuendorf',
  linkedin: 'https://www.linkedin.com/in/lennard-zuendorf/',
  title: 'Lennard Zündorf — Fullstack Product Manager',
  description:
    'Personal site of Lennard Zündorf, a Fullstack Product Manager in Sweden. By day at DIB Travel, on nights and weekends building agentic tools, infrastructure and helpers.'
};

export type WorkEntry = {
  dates: string;
  /** Bold first line. */
  role?: string;
  /** What the company is, in small mono type. */
  company?: string;
  line?: string;
};

export type BuildingEntry = { name: string; tile: ProjectLink['tile']; href: string; line: string };

export type ToolEntry = {
  name: string;
  icon: string;
  line: string;
  tags: string[];
  /** Left out for a private repo: the card then has no link. */
  href?: string;
};

export const home = {
  // Role line under the name: "Fullstack Product Manager who {phrase}".
  // The GitHub profile banner (/readme.svg) shows the same list.
  roles: [
    'talks to users',
    'works out the business case',
    'writes the spec',
    'writes code',
    'ships',
    'checks the numbers'
  ],
  intro: {
    before: 'I’m a ',
    term: 'Fullstack Product Manager',
    tip: 'A Fullstack Product Manager combines strategy, delivery and growth, owns the product end to end and gets hands-on where needed.',
    after:
      '. I work across and beyond the full product development lifecycle, working with the business and with engineering to push products and companies ahead.',
    more: 'I spend nights and weekends building the agentic tools, infrastructure and helpers I need in my day-to-day.'
  },
  status: 'Living in Sweden, working in Stockholm',
  now: {
    date: 'December 2026',
    text: [
      'I’m a Senior Product Manager at DIB Travel, a rapidly growing TravelTech from Sweden for business travel, meetings and events.',
      'I work across the entire organization to help us scale, mainly by professionalizing our product & engineering teams and building out our travel platform.'
    ],
    topics: [
      'product engineering',
      'AI for knowledge work',
      'optimizing personal AI stacks',
      'long-running agents',
      'learning Swedish',
      'discovering Scandinavian nature'
    ]
  },
  about:
    'I bring a framework-focused mindset and a bias for action to whatever I do, and I work beyond classic PM/PO tropes and organizational structures. A few principles shape how I work:',
  principles: [
    'Product management is a craft, and it’s important to fully understand it. I keep learning, and I bring a strong, informed opinion on it to work every day.',
    'Process first, then tools. I’m clear about what’s for now and what’s for later, and whatever I work on needs to scale and drive impact.',
    'I lead with clarity and urgency. If a silo is in the way, I go through it and do what needs to be done. Honesty and forcefulness are assets, as long as we stay respectful.',
    'I think long and hard about important decisions and structure. I write things down, do the research and challenge myself, and I trust my gut throughout.'
  ],
  building: {
    text: 'I’m trained as a software developer and technical PM. When I find the time, I still like to (vibe) code. I mainly work on my own tools and build opinionated products and projects for coding and knowledge work.',
    entries: [
      {
        name: 'Indexed',
        tile: 'indexed',
        href: 'https://indexed.sh',
        line: 'Index code, docs, tickets and wikis on your own machine, and let agents search them all for just the context they need.'
      },
      {
        name: 'Shards',
        tile: 'shards',
        href: 'https://github.com/LennardZuendorf/shards',
        line: 'Shared tasks, memories, scratchpads and notes for humans and agents, backed by a Markdown vault. Not another Markdown editor (it can’t even edit).'
      },
      {
        name: 'Vibe Kit',
        tile: 'vibe-kit',
        href: 'https://github.com/LennardZuendorf/vibe',
        line: 'Simple, effective vibe coding, powered by spec and flow frameworks, config tooling and more, as skills, CLI and MCP.'
      }
    ] as BuildingEntry[],
    tinkering: [
      'picking the right AI model for each request',
      'keeping files in sync through Git',
      'catching slowdowns in pull requests',
      'self-hosted, always-on agents'
    ]
  },
  tools: [
    {
      name: 'pytest-bench-action',
      icon: '/img/tools/pytest-bench-action.svg',
      line: 'Runs pytest-benchmark against per-branch baselines and comments on the PR',
      tags: ['Python', 'GitHub Action'],
      href: 'https://github.com/LennardZuendorf/pytest-bench-action'
    },
    {
      name: 'meshed',
      icon: '/img/tools/meshed.svg',
      line: 'Keeps one Git working folder in sync with two remotes',
      tags: ['Rust', 'Git'],
      href: 'https://github.com/LennardZuendorf/mesh'
    },
    {
      name: 'rproxy',
      icon: '/img/tools/rproxy.svg',
      line: 'Starts OpenCode on Headroom and Meridian in the right order',
      tags: ['TypeScript', 'macOS'],
      href: 'https://github.com/LennardZuendorf/proxy'
    },
    {
      name: 'remote',
      icon: '/img/tools/remote.svg',
      line: 'A home server: one Lima VM on a Mac, reachable over Tailscale',
      tags: ['Shell', 'Lima']
    }
  ] as ToolEntry[],
  workText: [
    'At DIB Travel, I do whatever is necessary to support our product and the teams behind it as the company scales.',
    'My background is largely in TravelTech and FinTech innovation. I worked through most of my studies and had years of experience before I even graduated.'
  ],
  work: [
    {
      dates: '2026 – now',
      role: 'Senior Product Manager, DIB Travel',
      company: 'A platform for booking and managing business travel, meetings & events.'
    },
    {
      dates: '2024 – 2025',
      role: '(Senior) Product Manager, CHECK24 Flug',
      company: 'Flight booking at a German comparison portal.',
      line: 'I worked on the infrastructure behind flight checkout, including payments, and co-led the core booking platform team (4 PMs, 9 engineers).'
    },
    {
      dates: 'Before that',
      role: 'Internship and traineeship, Hypoport InsurTech and Step Innovation Hub',
      line: 'This is where I learned the business side: talking to customers, testing new ideas for FinTech and InsurTech, and working out whether there was a business case behind them.'
    },
    {
      dates: 'Studies',
      line: 'B.Sc. in Business Computing, HTW Berlin and University of Oslo'
    }
  ] as WorkEntry[],
  contact: 'Here’s where to find me.'
};

export type Home = typeof home;
