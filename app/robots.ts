import { MetadataRoute } from 'next';
import { site } from '@/content/home';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/public/']
      }
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url
  };
}
