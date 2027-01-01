import { createFileRoute } from '@tanstack/react-router';
import { site } from '@/content/home';
import { getAllProjects } from '@/lib/projects.server';

function sitemap(): string {
  const projects = getAllProjects().filter((p) => p.published);
  const urls = ['', '/legal', ...projects.map((p) => `/projects/${p.slug}`)].flatMap((route) => {
    const en = `${site.url}${route}`;
    const de = `${site.url}/de${route}`;
    const rest = `<xhtml:link rel="alternate" hreflang="en" href="${en}"/>
<xhtml:link rel="alternate" hreflang="de" href="${de}"/>
<changefreq>${route === '' ? 'weekly' : 'monthly'}</changefreq>
<priority>${route === '' ? 1 : 0.8}</priority>`;
    return [en, de].map((loc) => `<url>\n<loc>${loc}</loc>\n${rest}\n</url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => new Response(sitemap(), { headers: { 'Content-Type': 'application/xml' } })
    }
  }
});
