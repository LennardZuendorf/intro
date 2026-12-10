import * as React from 'react';

const SHELL = new Set(['bash', 'sh', 'shell', 'zsh', 'console']);

/** Fence languages that render as a terminal (with `$` prompts) rather than a code window. */
export const isShell = (lang: string) => SHELL.has(lang);

/** "language-ts" → "ts"; anything else → "text". */
export const languageOf = (className?: string): string =>
  /language-(\w+)/.exec(className ?? '')?.[1] ?? 'text';

/** The plain text inside a React node tree. */
export const textOf = (node: React.ReactNode): string =>
  React.Children.toArray(node)
    .map((c) =>
      typeof c === 'string'
        ? c
        : React.isValidElement<{ children?: React.ReactNode }>(c)
          ? textOf(c.props.children)
          : ''
    )
    .join('');

/** Splits "cmd   # note" into the command and its trailing comment. */
export function splitComment(line: string): [string, string] {
  const m = line.match(/^(.*?\S)(\s{2,}#.*)$/);
  return m ? [m[1], m[2]] : [line, ''];
}
