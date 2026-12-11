import { MetadataRoute } from 'next';
import { site } from '@/content/home';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: 'zuendorf.me',
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fafaf9',
    theme_color: '#fafaf9',
    icons: [
      {
        src: '/img/logo.png',
        sizes: 'any',
        type: 'image/png'
      }
    ]
  };
}
