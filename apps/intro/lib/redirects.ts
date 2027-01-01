import { site } from '@/content/home';

/** Short links and moved pages. They answer before any page does. */
const SHORT_LINKS: Record<string, { to: string; status: 307 | 308 }> = {
  '/linkedin': { to: site.linkedin, status: 308 },
  '/linkd': { to: site.linkedin, status: 308 },
  '/github': { to: 'https://www.github.com/lennardzuendorf', status: 308 },
  // /cv -> LinkedIn until a PDF exists (open decision in the design brief)
  '/cv': { to: site.linkedin, status: 307 }
};

/**
 * Where a URL should go instead, or null. English lives at "/", so a literal /en is redirected away,
 * and no path ends with a slash.
 */
export function redirectFor(url: URL): { location: string; status: 307 | 308 } | null {
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const short = SHORT_LINKS[path];
  if (short) return { location: short.to, status: short.status };

  // one leading slash only: "//host" in a Location header would leave the site
  const target = path.replace(/^\/en(?=\/|$)/, '').replace(/^\/*/, '/');
  return target === url.pathname ? null : { location: target + url.search, status: 308 };
}
