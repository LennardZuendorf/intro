import * as React from 'react';

const SHELL = new Set(['bash', 'sh', 'shell', 'zsh', 'console']);

const textOf = (node: React.ReactNode): string =>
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
function splitComment(line: string): [string, string] {
  const m = line.match(/^(.*?\S)(\s{2,}#.*)$/);
  return m ? [m[1], m[2]] : [line, ''];
}

/** Fenced code in articles: shell blocks look like a terminal, the rest like a code window. */
export function CodeBlock({ children }: { children?: React.ReactNode }) {
  const code = React.Children.toArray(children).find((c) => React.isValidElement(c)) as
    React.ReactElement<{ className?: string; children?: React.ReactNode }> | undefined;
  const lang = /language-(\w+)/.exec(code?.props.className ?? '')?.[1] ?? 'text';
  const source = textOf(code?.props.children ?? children).replace(/\n$/, '');
  const shell = SHELL.has(lang);

  return (
    <div className='term'>
      <div className='term-bar' aria-hidden='true'>
        <span />
        <span />
        <span />
        <b>{shell ? 'terminal' : lang === 'text' ? 'output' : lang}</b>
      </div>
      <pre tabIndex={0}>
        <code>
          {source.split('\n').map((line, i) => {
            if (!shell) return <div key={i}>{line || ' '}</div>;
            if (line.trim() === '') return <div key={i}> </div>;
            if (line.trimStart().startsWith('#'))
              return (
                <div key={i} className='c'>
                  {line}
                </div>
              );
            const [cmd, note] = splitComment(line);
            return (
              <div key={i}>
                <span className='p' aria-hidden='true'>
                  ${' '}
                </span>
                {cmd}
                {note ? <span className='c'>{note}</span> : null}
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
