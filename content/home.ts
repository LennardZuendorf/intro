export const site = {
  name: 'Lennard Zündorf',
  url: 'https://zuendorf.me',
  email: 'lennard@zuendorf.me',
  github: 'https://github.com/lennardzuendorf',
  linkedin: 'https://www.linkedin.com/in/lennard-zuendorf/',
  location: 'Stockholm',
  title: 'Lennard Zündorf — Product manager who builds',
  description:
    'Personal site of Lennard Zündorf, a product manager in Stockholm. Day job at DIB Travel, developer tools on the side.'
};

export const home = {
  // Role line under the name: "Product manager who {phrase}". Drafts, edit freely.
  typing: ['builds', 'writes things down', 'ships', 'still opens the editor'],
  intro:
    'I’m the first product manager at DIB Travel in Stockholm. Outside of work I build small tools, mostly for my notes and for coding with agents.',
  status: 'Stockholm · product at DIB Travel',
  about: [
    'I joined DIB Travel in 2025 as its first product manager and moved from Berlin to Stockholm for the job. I work with about 15 engineers and with the people who actually book the trips. I still like opening the editor myself.',
    '[A line about life outside work — cooking, the city, whatever you want people to know first.]'
  ],
  beliefs: [
    'Sort out the process before you automate it. A tool won’t fix a workflow nobody understands yet.',
    'I write things down to figure out what I think. Most of my decisions get made in my notes.',
    'I’d rather have a few small tools that work together than one big one that does everything.'
  ],
  now: [
    'Working on flights and NDC at DIB Travel',
    'Rebuilding my notes around agents (Shards)',
    'Moving my agent setup over to OpenCode'
  ],
  ticker: [
    'Shipyard',
    'brain',
    'airline distribution',
    'NDC',
    'model routing',
    'self-hosted agents',
    'cooking'
  ],
  work: [
    {
      dates: '2025 – now',
      role: 'Product Manager, DIB Travel',
      line: 'First PM. B2B corporate travel in Stockholm.'
    },
    {
      dates: '2023 – [YYYY]',
      role: 'Product Manager Payment, CHECK24 Flug',
      line: 'Payments and backend for flights, in Berlin.'
    },
    { dates: '[YYYY]', role: '[Earlier role or studies]', line: '' }
  ],
  contact: 'Write me if you want to talk about product, agent tooling or how airlines sell seats.'
};

export const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Work', id: 'work' },
  { label: 'Contact', id: 'contact' }
];

export type Home = typeof home;
