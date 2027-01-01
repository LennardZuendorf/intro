import * as React from 'react';
import type { MDXComponents } from 'mdx/types';
import { ProjectMark } from '@zuendorf/ui/components/project-tile';
import { ArticleTabs, Tab } from '@zuendorf/ui/components/article-tabs';
import { CodeBlock } from '@zuendorf/ui/components/code-block';
import { textOf } from '@zuendorf/ui/lib/code';
import type { Frontmatter } from '@/lib/projects.server';
import { slugify } from '@zuendorf/ui/lib/utils';

function Callout({
  tile,
  title,
  children
}: {
  tile: Frontmatter['tile'];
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

/** What Markdown elements and the custom tags in project articles render as. */
export const mdxComponents: MDXComponents = {
  h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
  Callout,
  ArticleTabs,
  Tab
};
