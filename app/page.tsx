import * as React from 'react';
import Link from 'next/link';
import { RxEnvelopeOpen, RxGithubLogo, RxLinkedinLogo } from 'react-icons/rx';
import { Badge } from '@/components/ui/badge';
import { Button, IconButton } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { H1, H2, Lead, Muted } from '@/components/ui/typography';
import { ExperienceAccordion } from '@/components/pages/experience-accordion';
import { ProjectCard } from '@/components/pages/project-card';
import { aboutData, experienceData, skillsData, techStackData } from '@/data/about';
import { projects } from '@/data/projects';
import { siteConfig, siteMetadata } from '@/data/site';

const SectionHeading: React.FC<{ index: string; title: string; hint?: string }> = ({
  index,
  title,
  hint
}) => (
  <div className='flex flex-col gap-2'>
    <span className='font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground'>
      {index}
    </span>
    <div className='flex flex-wrap items-baseline justify-between gap-2'>
      <H2>{title}</H2>
      {hint ? <Muted className='font-mono'>{hint}</Muted> : null}
    </div>
    <Separator />
  </div>
);

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Lennard Zündorf',
    url: siteMetadata.siteUrl,
    image: `${siteMetadata.siteUrl}${siteMetadata.image}`,
    jobTitle: aboutData.headline,
    description: siteMetadata.description,
    worksFor: {
      '@type': 'Organization',
      name: 'DIB Travel'
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Stockholm',
      addressCountry: 'SE'
    },
    sameAs: [siteConfig.links.linkedin, siteConfig.links.github],
    knowsAbout: [
      'Product Management',
      'Software Engineering',
      'Product Strategy',
      'Payments',
      'Developer Tooling',
      'Agentic AI',
      'TypeScript',
      'Rust',
      'Next.js'
    ]
  };

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className='flex flex-col items-start gap-6 pb-20 pt-12 md:pb-28 md:pt-20'>
        <Badge variant='outline' className='flex items-center gap-2 rounded-full px-3 py-1.5'>
          <span className='relative flex h-2 w-2' aria-hidden='true'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60' />
            <span className='relative inline-flex h-2 w-2 rounded-full bg-emerald-500' />
          </span>
          <span className='font-mono text-[0.7rem] font-normal'>
            Product Manager at DIB Travel · Stockholm
          </span>
        </Badge>

        <div className='flex flex-col gap-3'>
          <H1 className='font-black text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl'>
            Lennard Zündorf
          </H1>
          <Lead type='foreground' className='text-xl md:text-2xl'>
            {aboutData.headline}
          </Lead>
        </div>

        <p className='max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg'>
          {aboutData.tagline}
        </p>

        <div className='flex flex-wrap items-center gap-3 pt-2'>
          <Button asChild>
            <a href='#projects'>See the projects</a>
          </Button>
          <Button variant='outline' asChild>
            <a href={siteConfig.links.mail}>Get in touch</a>
          </Button>
          <div className='flex items-center gap-2 sm:ml-2'>
            <Link href={siteConfig.links.linkedin} aria-label='LinkedIn'>
              <IconButton
                variant='ghost'
                icon={<RxLinkedinLogo className='h-5 w-5' />}
                size='icon'
                animationType='scale'
              />
            </Link>
            <Link href={siteConfig.links.github} aria-label='GitHub'>
              <IconButton
                variant='ghost'
                icon={<RxGithubLogo className='h-5 w-5' />}
                size='icon'
                animationType='rotate'
              />
            </Link>
            <Link href={siteConfig.links.mail} aria-label='Mail'>
              <IconButton
                variant='ghost'
                icon={<RxEnvelopeOpen className='h-5 w-5' />}
                size='icon'
                animationType='bounce'
              />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section id='about' className='scroll-mt-20 pb-20'>
        <SectionHeading index='01' title='About' />
        <div className='flex flex-col gap-4 pt-6'>
          {aboutData.about.map((paragraph) => (
            <p key={paragraph} className='max-w-3xl text-sm leading-relaxed md:text-base'>
              {paragraph}
            </p>
          ))}
        </div>
        <div className='flex flex-col gap-3 pt-8'>
          <span className='font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground'>
            What I work on
          </span>
          <div className='flex flex-wrap gap-2'>
            {skillsData.map((skill) => (
              <Badge key={skill} className='text-xs font-medium'>
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        <div className='flex flex-col gap-3 pt-6'>
          <span className='font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground'>
            With
          </span>
          <div className='flex flex-wrap gap-2'>
            {techStackData.map((tech) => (
              <Badge key={tech.name} variant='outline' className='text-xs font-normal'>
                {tech.name}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id='experience' className='scroll-mt-20 pb-20'>
        <SectionHeading index='02' title='Experience' hint='current and past' />
        <div className='pt-6'>
          <ExperienceAccordion experienceData={experienceData} />
        </div>
      </section>

      {/* Projects */}
      <section id='projects' className='scroll-mt-20 pb-20'>
        <SectionHeading index='03' title='Selected work' hint='built on nights and weekends' />
        <div className='grid gap-4 pt-6 md:grid-cols-2'>
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
        <Muted className='pt-4'>
          More on{' '}
          <a
            href={siteConfig.links.github}
            target='_blank'
            rel='noopener noreferrer'
            className='underline underline-offset-4 hover:text-foreground'
          >
            GitHub
          </a>
          .
        </Muted>
      </section>

      {/* Contact */}
      <section id='contact' className='scroll-mt-20 pb-16'>
        <Card className='w-full'>
          <CardContent className='flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8'>
            <div className='flex flex-col gap-1'>
              <H2 className='text-2xl md:text-3xl'>Say hi</H2>
              <Muted className='text-sm md:text-base'>
                Product questions, tools that should exist, or just a good argument —{' '}
                <a
                  href={siteConfig.links.mail}
                  className='underline underline-offset-4 hover:text-foreground'
                >
                  lennard@zuendorf.me
                </a>
              </Muted>
            </div>
            <Button asChild className='shrink-0'>
              <a href={siteConfig.links.mail}>Email me</a>
            </Button>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
