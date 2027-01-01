import { createFileRoute } from '@tanstack/react-router';
import { site } from '@/content/home';

const manifest = {
  name: site.title,
  short_name: 'zuendorf.me',
  description: site.description,
  start_url: '/',
  display: 'browser',
  background_color: '#09090B',
  theme_color: '#09090B',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
  ]
};

export const Route = createFileRoute('/manifest.webmanifest')({
  server: {
    handlers: {
      GET: () =>
        Response.json(manifest, { headers: { 'Content-Type': 'application/manifest+json' } })
    }
  }
});
