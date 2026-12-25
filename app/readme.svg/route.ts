import { bannerResponse } from '@/lib/readme-banner';

export const dynamic = 'force-static';

/** Banner of the GitHub profile README, light theme. */
export const GET = () => bannerResponse('light');
