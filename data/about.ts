export type AboutData = typeof aboutData;

export const aboutData = {
  intro: "Hi! I'm Lennard!",
  headline: 'Fullstack Product Manager',
  tagline:
    'I turn user needs into real products and features that just work - along the entire product development lifecycle.',
  about: [
    'I am a fullstack product manager: I take a problem from research through spec, build and launch, and I still write the code when that is the fastest way to learn what is true.',
    'Day to day I build product at DIB Travel, a business travel platform in Stockholm. Before that I owned payment and backend products at CHECK24 Flug in Berlin, and started out in innovation management at the Hypoport group.',
    'On the side I build developer tools — local-first search for coding agents, a spec-driven workflow kit, a Markdown task manager agents can work out of. Most of them are open source, all of them are in the projects below.'
  ]
};

export type SkillsData = typeof skillsData;

export const skillsData = [
  'Product Management',
  'Product Strategy',
  'Software Engineering',
  'Payments',
  'Developer Tooling',
  'Agentic AI',
  'Machine Learning',
  'Digital Innovation'
];

interface Role {
  title: string;
  range: string;
  text: string[];
  skills: string[];
}

interface Experience {
  company: string;
  location: string;
  url: string;
  roles: Role[];
  desc: string;
}

export type ExperienceData = typeof experienceData;

export const experienceData: Experience[] = [
  {
    company: 'DIB Travel',
    location: 'Stockholm, Sweden',
    url: 'https://dibtravel.com',
    desc: 'DIB Travel is a digital travel agency for businesses: book flights, hotels and rail, manage travel policies and approvals, and reach a travel agent around the clock.',
    roles: [
      {
        title: 'Product Manager',
        range: '2026 - present',
        text: ['Product management for a Nordic-focused business travel platform.'],
        skills: ['Product Management', 'B2B SaaS', 'Travel Tech']
      }
    ]
  },
  {
    company: 'CHECK24 - Flug',
    location: 'Berlin, Germany',
    url: 'https://flug.check24.de',
    desc: 'CHECK24 Vergleichsportal Flug is the digital flight comparison and online travel agency for flights of the CHECK24 Group. Check24 Flug is one of the leading online travel agencies for flights in the DACH region.',
    roles: [
      {
        title: 'Senior Product Manager Payment | Backend',
        range: 'April 2025 - 2026',
        text: [
          'Driving the product strategy and development for payment and backend systems.',
          'Leading cross-functional teams to deliver high-impact payment features and architectural improvements.',
          'Mentoring junior product managers and optimizing product operations and processes.'
        ],
        skills: [
          'Product Management',
          'Product Strategy',
          'Leadership',
          'Backend Development',
          'Payment Systems'
        ]
      },
      {
        title: 'Product Manager Payment | Backend',
        range: 'March 2024 - April 2025',
        text: [
          'Independently conceiving, guiding implementation, testing, and managing the launch of product features for payments.',
          'Taking charge of regular product operational processes, quality assurance, functionality testing, and cooperating in managing weekly product updates.',
          'Agile sprint management and support in regular Scrum ceremonies in close collaboration with the product management and IT teams.'
        ],
        skills: [
          'Product Management',
          'Product Ownership',
          'Agile Development',
          'Scrum',
          'Backend Development',
          'Payment Systems',
          'PHP',
          'MySQL',
          'Jira',
          'Grafana'
        ]
      },
      {
        title: 'Student Product Manager',
        range: 'September 2023 - March 2024',
        text: [
          'Testing, guiding the final implementation, and organizing the launch of payment features (including risk management and changes to the payment architecture).',
          'Agile sprint management of the Backend Team in collaboration with the Lead Product Manager and the IT Lead.',
          'Release management, testing, and quality assurance of weekly product updates.'
        ],
        skills: [
          'Product Management',
          'Product Ownership',
          'Agile Development',
          'Scrum',
          'Backend Development',
          'Payment Systems',
          'MySQL',
          'Jira'
        ]
      }
    ]
  },
  {
    company: 'Hypoport - Insurance Segment',
    location: 'Berlin, Germany',
    url: 'https://hypoport.de',
    desc: 'Hypoport is the largest publicly traded Fintech/Insurtech/Proptech group of companies. At the holding level, the Insurance Segment CPO leads and supports product teams across InsurTech companies by optimizing product development, devising effective product strategies, and driving successful implementation.',
    roles: [
      {
        title: 'Product Strategy Intern',
        range: 'August 2022 - February 2023',
        text: [
          'Supported product management of a subsidiaries new software development project.',
          'Led product analysis for the next software generation.',
          'Supported product strategy in the segment through analysis, research, conception, and execution with the CPO.'
        ],
        skills: ['Product Management', 'Product Strategy', 'Data Analysis', 'Tableau', 'Scrum']
      }
    ]
  },
  {
    company: 'Hypoport - Step Innovation Hub',
    location: 'Berlin, Germany',
    url: 'https://hypoport.de',
    desc: 'Step was the Innovation Hub of the Hypoport Group and was part of Hypoport SE until 2022, where opportunities for new products, business models, and technologies were explored collaboratively with subsidiary companies, and their implementation was supported.',
    roles: [
      {
        title: 'Trainee Innovation Manager',
        range: 'April 2019 - September 2021',
        text: [
          'Set up and led internal governance, tooling, and operations, and ran administrative activities of the hub.',
          'Supported innovation processes through customer research as well as research & intelligence.',
          'Was involved in numerous new venture development cases and ran the internal business case development tool.'
        ],
        skills: [
          'Innovation Management',
          'Business Case and Model Development',
          'Intelligence & Customer Research',
          'Innovation Processes'
        ]
      }
    ]
  },
  {
    company: 'Heyer Digital Innovation',
    location: 'Berlin, Germany',
    url: '',
    desc: 'Heyer Digital Innovation helps companies to successfully master digital transformation.',
    roles: [
      {
        title: 'Innovation Assistant',
        range: 'January 2019 - April 2019',
        text: [
          'Supported customer research and research & intelligence for client projects.',
          'Assisted the manager with administrative tasks and operational support.'
        ],
        skills: ['Innovation Management', 'Research', 'Office Operations']
      }
    ]
  }
];

export type TechStackData = typeof techStackData;

export const techStackData = [
  { name: 'TypeScript', link: 'https://www.typescriptlang.org/' },
  { name: 'Rust', link: 'https://www.rust-lang.org/' },
  { name: 'Python', link: 'https://www.python.org/' },
  { name: 'React / Next.js', link: 'https://nextjs.org/' },
  { name: 'Java / Spring Boot', link: 'https://spring.io/projects/spring-boot' },
  { name: 'PostgreSQL', link: 'https://www.postgresql.org/' },
  { name: 'MCP', link: 'https://modelcontextprotocol.io/' },
  { name: 'AWS', link: 'https://aws.amazon.com/' },
  { name: 'Docker', link: 'https://www.docker.com/' },
  { name: 'Figma', link: 'https://www.figma.com/' }
];
