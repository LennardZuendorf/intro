import { MetadataRoute } from 'next';
import { site } from '@/content/home';
import { getAllProjects } from '@/lib/projects';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = (await getAllProjects()).filter((p) => p.published);
  const routes = ['', '/legal', ...projects.map((p) => `/projects/${p.slug}`)];
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : 0.8
  }));
}
