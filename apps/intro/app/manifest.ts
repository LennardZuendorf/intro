import { MetadataRoute } from 'next';
import { site } from '@/content/home';

export default function manifest(): MetadataRoute.Manifest {
  return {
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
}
