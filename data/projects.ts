export type Project = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  status?: string;
  links: { label: string; href: string }[];
};

export type ProjectsData = typeof projects;

export const projects: Project[] = [
  {
    name: 'indexed',
    tagline: 'Local-first context search for coding agents.',
    description:
      'One local index over your code, the docs in your repo, and the docs outside it — Jira, Confluence, Outline, GitHub. One MCP server, zero cloud, incremental indexing.',
    tags: ['Python', 'MCP', 'Semantic Search', 'Local-first'],
    links: [
      { label: 'indexed.sh', href: 'https://indexed.sh' },
      { label: 'GitHub', href: 'https://github.com/LennardZuendorf/indexed' }
    ]
  },
  {
    name: 'shards',
    tagline: 'The multiplayer task manager for humans and agents.',
    description:
      'Todoist-grade task management in a folder of Markdown you own. You plan in the app; an agent claims a task from the CLI or MCP, works it, finishes it — memories and scratchpads live beside your notes.',
    tags: ['Rust', 'MCP', 'Markdown', 'Desktop'],
    links: [{ label: 'GitHub', href: 'https://github.com/LennardZuendorf/shards' }]
  },
  {
    name: 'vibe',
    tagline: 'Vibe coding, with a spine.',
    description:
      'Specs that outlive the chat, gated phases that stop agents from coding before there is a plan, and one config store for every agent you use. One Rust binary, six hosts.',
    tags: ['Rust', 'CLI', 'Agent Workflow', 'Plugins'],
    links: [{ label: 'GitHub', href: 'https://github.com/LennardZuendorf/vibe' }]
  },
  {
    name: 'Shiplog',
    tagline: 'GitHub history turned into roadmap and changelog.',
    description:
      'A GitHub to roadmap and changelog service: what actually merged becomes the release note and the public roadmap, without the manual write-up. Private beta.',
    tags: ['TypeScript', 'SaaS', 'GitHub API'],
    status: 'In progress',
    links: [{ label: 'Preview', href: 'https://shipyard-sooty.vercel.app' }]
  }
];
