import * as React from 'react';

/** Dot colour per language / topic; unknown tags get a neutral dot. */
const DOTS: Record<string, string> = {
  rust: '#DEA584',
  python: '#3572A5',
  typescript: '#3178C6',
  tauri: '#FFC131',
  react: '#61DAFB',
  mcp: '#7C6CFF',
  cli: '#8A8A85',
  search: '#2BB673',
  saas: '#34D4F4'
};

const LABELS: Record<string, string> = {
  mcp: 'MCP',
  cli: 'CLI',
  saas: 'SaaS',
  typescript: 'TypeScript',
  python: 'Python',
  rust: 'Rust',
  tauri: 'Tauri',
  react: 'React',
  search: 'Search'
};

/** Structured tag: coloured dot + proper name (Rust, TypeScript, MCP …). */
export function Tag({ id }: { id: string }) {
  return (
    <span className='tag gap-1.5'>
      <span
        aria-hidden='true'
        className='size-2 shrink-0 rounded-full border border-border'
        style={{ background: DOTS[id] ?? 'var(--muted-foreground)' }}
      />
      {LABELS[id] ?? id}
    </span>
  );
}
