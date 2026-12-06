import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import type { Project } from '@/data/projects';

type Props = {
  project: Project;
};

export const ProjectCard: React.FC<Props> = ({ project }) => {
  return (
    <Card variant='interactive' className='flex h-full flex-col'>
      <CardHeader className='gap-2 border-b-2 border-border pb-4'>
        <div className='flex items-start justify-between gap-3'>
          <h3 className='font-title text-xl font-black tracking-tight'>{project.name}</h3>
          {project.status ? (
            <Badge className='shrink-0 text-[0.6rem] uppercase tracking-widest'>
              {project.status}
            </Badge>
          ) : null}
        </div>
        <p className='text-sm font-bold'>{project.tagline}</p>
      </CardHeader>

      <CardContent className='pt-4 text-sm leading-relaxed'>{project.description}</CardContent>

      <CardFooter className='mt-auto flex flex-wrap items-center justify-between gap-3 pt-0'>
        <div className='flex flex-wrap gap-1.5'>
          {project.tags.map((tag) => (
            <Badge key={tag} variant='neutral' className='text-[0.6rem]'>
              {tag}
            </Badge>
          ))}
        </div>

        <div className='flex items-center gap-3'>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1 rounded-base border-b-2 border-transparent font-mono text-xs uppercase tracking-widest transition-colors hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
            >
              {link.label}
              <ArrowUpRight className='h-3.5 w-3.5' aria-hidden='true' />
            </a>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
};
