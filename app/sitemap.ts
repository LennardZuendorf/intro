import { MetadataRoute } from 'next';
import { site } from '@/content/home';
import { getAllProjects } from '@/lib/projects';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = (await getAllProjects()).filter((p) => p.published);
  const routes = ['', '/legal', ...projects.map((p) => `/projects/${p.slug}`)];
  return routes.flatMap((route) => {
    const en = `${site.url}${route}`;
    const de = `${site.url}/de${route}`;
    const base = {
      lastModified: new Date().toISOString(),
      changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
      priority: route === '' ? 1 : 0.8,
      alternates: { languages: { en, de } }
    };
    return [
      { url: en, ...base },
      { url: de, ...base }
    ];
  });
}
