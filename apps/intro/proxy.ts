import { NextResponse, type NextRequest } from 'next/server';

/**
 * English lives at "/", German at "/de". Pages are built under app/[lang],
 * so English URLs are rewritten to /en internally. A literal /en is redirected away.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }
  if (pathname === '/de' || pathname.startsWith('/de/')) return NextResponse.next();

  url.pathname = `/en${pathname === '/' ? '' : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // skip Next internals, metadata routes and anything with a file extension
  matcher: [
    '/((?!_next|api|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|opengraph-image|twitter-image|.*\\..*).*)'
  ]
};
