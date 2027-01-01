import { createFileRoute, notFound } from '@tanstack/react-router';
import type { Locale } from '@/lib/i18n';

/** English has no prefix, German has /de. Any other first segment is an unknown page. */
export const Route = createFileRoute('/{-$locale}')({
  beforeLoad: ({ params }): { lang: Locale } => {
    if (params.locale === undefined) return { lang: 'en' };
    if (params.locale === 'de') return { lang: 'de' };
    throw notFound();
  }
});
