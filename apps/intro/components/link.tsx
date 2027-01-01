import * as React from 'react';
import { Link as RouterLink } from '@tanstack/react-router';

/** A link to a page of this site, written as a plain path: "/de/legal", "/#about". */
export function Link({ href, ...props }: React.ComponentProps<'a'> & { href: string }) {
  const [path, hash] = href.split('#');
  return (
    <RouterLink
      to={path}
      hash={hash}
      activeOptions={{ exact: true, includeHash: true }}
      {...props}
    />
  );
}
