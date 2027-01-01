import handler, { createServerEntry } from '@tanstack/react-start/server-entry';
import { redirectFor } from '@/lib/redirects';

export default createServerEntry({
  fetch(request, opts) {
    const redirect = redirectFor(new URL(request.url));
    if (redirect)
      return new Response(null, {
        status: redirect.status,
        headers: { Location: redirect.location }
      });
    return handler.fetch(request, opts);
  }
});
