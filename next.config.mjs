import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {},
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

const withMDX = createMDX({});
export default withMDX(nextConfig);
