import { createFileRoute } from '@tanstack/react-router';
import { bannerResponse } from '@/lib/readme-banner';

/** Banner of the GitHub profile README, light theme. */
export const Route = createFileRoute('/readme.svg')({
  server: { handlers: { GET: () => bannerResponse('light') } }
});
