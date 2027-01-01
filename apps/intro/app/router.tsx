import { createRouter } from '@tanstack/react-router';
import { NotFoundBody } from '@/components/not-found-body';
import { routeTree } from './routeTree.gen';

export function getRouter() {
  return createRouter({
    routeTree,
    defaultPreload: 'intent',
    // pages only change with a deployment
    defaultStaleTime: Infinity,
    defaultNotFoundComponent: NotFoundBody,
    scrollRestoration: true,
    // the page scrolls smoothly to anchors, a new page starts at the top at once
    scrollRestorationBehavior: 'instant'
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
