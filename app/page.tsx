import * as React from 'react';
import { Mail, ArrowDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { H1, H2, Lead } from '@/components/ui/typography';
import { PixelGrid } from '@/components/pixel-grid';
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
  <div className='flex flex-col gap-3'>
    <div className='flex flex-wrap items-center justify-between gap-2'>
      <div className='flex items-center gap-3'>
        <Badge className='font-mono text-[0.65rem] tracking-widest'>{index}</Badge>
        <H2>{title}</H2>
      </div>
      {hint ? (
        <span className='font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground'>
          {hint}
        </span>
      ) : null}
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

  const socials = [
    { label: 'LinkedIn', href: siteConfig.links.linkedin },
    { label: 'GitHub', href: siteConfig.links.github }
  ];

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero — the pixel grid is the header animation */}
      <section className='relative -mx-4 overflow-hidden border-b-2 border-border'>
        <PixelGrid className='pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,black_0%,black_60%,transparent_100%)]' />

        <div className='relative mx-auto flex w-full max-w-5xl flex-col items-start gap-6 px-4 py-14 md:py-24'>
          <Badge variant='neutral' className='flex items-center gap-2 px-3 py-1.5'>
            <span className='relative flex h-2 w-2' aria-hidden='true'>
              <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-main opacity-70' />
              <span className='relative inline-flex h-2 w-2 rounded-full bg-main' />
            </span>
            <span className='font-mono text-[0.7rem]'>
              Product Manager at DIB Travel · Stockholm
            </span>
          </Badge>

          <div className='flex flex-col gap-2'>
            <H1 className='font-black uppercase leading-[0.95] tracking-tighter text-5xl sm:text-6xl md:text-7xl lg:text-8xl'>
              Lennard Zündorf
            </H1>
            <Lead type='foreground' className='text-lg md:text-xl'>
              {aboutData.headline}
            </Lead>
          </div>

          <p className='max-w-2xl text-base leading-relaxed md:text-lg'>{aboutData.tagline}</p>

          <div className='flex flex-wrap items-center gap-3 pt-1'>
            <Button asChild size='lg'>
              <a href='#projects'>
                See the work
                <ArrowDown className='h-4 w-4' aria-hidden='true' />
              </a>
            </Button>
            <Button asChild size='lg' variant='neutral'>
              <a href={siteConfig.links.mail}>Get in touch</a>
            </Button>

            <div className='flex items-center gap-2 sm:ml-2'>
              {socials.map(({ label, href }) => (
                <Button key={label} asChild variant='neutral' size='sm'>
                  <a href={href} target='_blank' rel='noopener noreferrer'>
                    {label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Marquee strip */}
      <div className='relative -mx-4 overflow-hidden border-b-2 border-border bg-main py-2'>
        <div className='flex w-max animate-marquee gap-8 whitespace-nowrap font-mono text-xs font-bold uppercase tracking-[0.25em] text-main-foreground'>
          {[0, 1, 2].map((copy) => (
            <span key={copy} className='flex gap-8'>
              {[
                'Product management',
                'Payments',
                'Developer tooling',
                'Agentic AI',
                'Rust',
                'TypeScript'
              ].map((word) => (
                <span key={word} className='flex items-center gap-8'>
                  {word}
                  <span aria-hidden='true'>✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className='flex flex-col gap-20 py-16'>
        {/* About */}
        <section id='about' className='scroll-mt-24'>
          <SectionHeading index='01' title='About' hint='who is typing' />

          <div className='grid gap-8 pt-6 md:grid-cols-[1.6fr_1fr]'>
            <div className='flex flex-col gap-4'>
              {aboutData.about.map((paragraph) => (
                <p key={paragraph} className='text-sm leading-relaxed md:text-base'>
                  {paragraph}
                </p>
              ))}
            </div>

            <Card className='h-fit'>
              <CardContent className='flex flex-col gap-4 p-5'>
                <div className='flex flex-col gap-2'>
                  <span className='font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground'>
                    What I work on
                  </span>
                  <div className='flex flex-wrap gap-1.5'>
                    {skillsData.map((skill) => (
                      <Badge key={skill} className='text-[0.65rem]'>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className='flex flex-col gap-2'>
                  <span className='font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground'>
                    With
                  </span>
                  <div className='flex flex-wrap gap-1.5'>
                    {techStackData.map((tech) => (
                      <a
                        key={tech.name}
                        href={tech.link}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='rounded-base border-2 border-border px-2 py-0.5 text-[0.65rem] transition-colors hover:bg-main/30'
                      >
                        {tech.name}
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Experience */}
        <section id='experience' className='scroll-mt-24'>
          <SectionHeading index='02' title='Experience' hint='current and past' />
          <div className='pt-6'>
            <ExperienceAccordion experienceData={experienceData} />
          </div>
        </section>

        {/* Projects */}
        <section id='projects' className='scroll-mt-24'>
          <SectionHeading index='03' title='Selected work' hint='built on nights and weekends' />
          <div className='grid gap-5 pt-6 md:grid-cols-2'>
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id='contact' className='scroll-mt-24'>
          <Card className='relative overflow-hidden'>
            <CardContent className='flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8'>
              <div className='flex flex-col gap-2'>
                <H2>Say hi</H2>
                <p className='text-sm leading-relaxed md:text-base'>
                  Product questions, tools that should exist, or just a good argument —{' '}
                  <a
                    href={siteConfig.links.mail}
                    className='underline decoration-2 underline-offset-4 hover:bg-main/30'
                  >
                    lennard@zuendorf.me
                  </a>
                </p>
              </div>
              <Button asChild size='lg' className='shrink-0'>
                <a href={siteConfig.links.mail}>
                  Email me
                  <Mail className='h-4 w-4' aria-hidden='true' />
                </a>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
}
