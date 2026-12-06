export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  navItems: [
    {
      label: 'About',
      href: '#about'
    },
    {
      label: 'Experience',
      href: '#experience'
    },
    {
      label: 'Projects',
      href: '#projects'
    }
  ],
  links: {
    github: 'https://github.com/LennardZuendorf',
    linkedin: 'https://www.linkedin.com/in/lennard-zuendorf/',
    mail: 'mailto:lennard@zuendorf.me'
  }
};

export type SiteMetadata = typeof siteMetadata;

export const siteMetadata = {
  name: 'Lennard Zündorf',
  title: 'Lennard Zündorf — Fullstack Product Manager',
  description:
    'Personal site of Lennard Zündorf — fullstack product manager in Stockholm, building products end to end and developer tools on the side.',
  headerTitle: 'zuendorf.me',
  language: 'en-us',
  theme: 'system',
  siteUrl: 'https://zuendorf.me',
  siteLogo: '/img/logo.png',
  image: '/img/opengraph-image.png',
  socialBanner: 'https://zuendorf.me/img/opengraph-image.png',
  locale: 'en_US'
};
