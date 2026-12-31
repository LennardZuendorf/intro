import * as React from 'react';
import { isShell, languageOf, splitComment, textOf } from '../lib/code';

/** Fenced code in articles: shell blocks look like a terminal, the rest like a code window. */
export function CodeBlock({ children }: { children?: React.ReactNode }) {
  const code = React.Children.toArray(children).find((c) => React.isValidElement(c)) as
    | React.ReactElement<{ className?: string; children?: React.ReactNode }>
    | undefined;
  const lang = languageOf(code?.props.className);
  const source = textOf(code?.props.children ?? children).replace(/\n$/, '');
  const shell = isShell(lang);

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
