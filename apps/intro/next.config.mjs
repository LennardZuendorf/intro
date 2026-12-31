import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The production-like e2e run builds into its own folder so it does not clobber .next
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // the shared package ships TypeScript source
  transpilePackages: ['@zuendorf/ui'],
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  async redirects() {
    return [
      { source: '/linkedin', destination: '/linkd', permanent: true },
      {
        source: '/linkd',
        destination: 'https://www.linkedin.com/in/lennard-zuendorf/',
        permanent: true
      },
      { source: '/github', destination: 'https://www.github.com/lennardzuendorf', permanent: true },
      // /cv -> LinkedIn until a PDF exists (open decision in the design brief)
      {
        source: '/cv',
        destination: 'https://www.linkedin.com/in/lennard-zuendorf/',
        permanent: false
      }
    ];
  }
};

export default createMDX()(nextConfig);
