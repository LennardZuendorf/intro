'use client';

import * as React from 'react';
import type { ExperienceData } from '@/data/about';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { Code, L, M } from '@/components/ui/typography';
import { Badge } from '@/components/ui/badge';

type Props = {
  experienceData: ExperienceData;
  className?: string;
};

export const ExperienceAccordion: React.FC<Props> = ({ experienceData, className }) => {
  return (
    <Accordion type='single' collapsible className={cn('w-full', className)}>
      {experienceData.map((experience) => (
        <AccordionItem value={experience.company} key={`experience-${experience.company}`}>
          <AccordionTrigger>
            <span className='flex flex-wrap items-center gap-x-3 gap-y-1'>
              <L className='font-heading'>{experience.company}</L>
              <span className='font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground'>
                {experience.location}
              </span>
            </span>
          </AccordionTrigger>

          <AccordionContent>
            <div className='flex flex-col gap-6'>
              <M className='text-muted-foreground'>{experience.desc}</M>

              {experience.roles.map((role, roleIndex) => (
                <div
                  key={`${experience.company}-${roleIndex}`}
                  className='flex flex-col gap-2 border-l-4 border-main pl-4'
                >
                  <div className='flex flex-wrap items-baseline justify-between gap-2'>
                    <L>{role.title}</L>
                    <Code className='whitespace-nowrap'>{role.range}</Code>
                  </div>

                  <ul className='list-disc space-y-1 pl-5 text-sm leading-relaxed'>
                    {role.text.map((description, textIndex) => (
                      <li key={textIndex}>{description}</li>
                    ))}
                  </ul>

                  <div className='mt-1 hidden flex-wrap gap-1.5 lg:flex'>
                    {role.skills.map((tag) => (
                      <Badge key={tag} variant='neutral' className='text-[0.65rem]'>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
