import * as React from 'react';
import type { MDXComponents } from 'mdx/types';
import { ProjectMark } from '@/components/project-tile';
import { ArticleTabs, Tab } from '@/components/article-tabs';
import { CodeBlock } from '@/components/code-block';
import { slugify } from '@/lib/projects';

const text = (children: React.ReactNode): string =>
  React.Children.toArray(children)
    .map((c) => (typeof c === 'string' ? c : ''))
    .join('');

function Callout({
  tile,
  title,
  children
}: {
  tile: 'indexed' | 'vibe-kit' | 'shards' | 'ship';
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className='callout'>
      <div className='mark'>
        <ProjectMark tile={tile} size={48} />
      </div>
      <div className='body'>
        <b>{title}</b>
        <span>{children}</span>
      </div>
    </div>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>,
    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
    Callout,
    ArticleTabs,
    Tab,
    ...components
  };
}
