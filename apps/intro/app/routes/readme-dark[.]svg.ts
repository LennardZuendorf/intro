import { createFileRoute } from '@tanstack/react-router';
import { bannerResponse } from '@/lib/readme-banner';

/** Banner of the GitHub profile README, dark theme. */
export const Route = createFileRoute('/readme-dark.svg')({
  server: { handlers: { GET: () => bannerResponse('dark') } }
});
