import { createFileRoute } from '@tanstack/react-router';
import { site } from '@/content/home';

const body = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
    }
  }
});
