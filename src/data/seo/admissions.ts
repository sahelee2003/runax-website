import type { WebsiteMetadata } from '@/types/seo';

export const admissions: Record<string, WebsiteMetadata> = {
  '/admissions/apply-online/': {
    type: 'website',
    title: 'Admission in Hotel Management | Runax Institute',
    description:
      'Runax Institute invites you to explore Admission in Hotel Management, your gateway to a thriving hospitality career. Join us to get a successful career.',
    image: { path: '/social-preview.png', alt: 'Apply Online — Runax Institute Admission 2026-27' },
  },
  '/payment/': {
    type: 'website',
    title: 'Buy Admission KIT | Runax Institute',
    description:
      'Pay Rs. 500/- online to receive the Runax Institute Application Kit couriered directly to your address.',
    image: { path: '/social-preview.png', alt: 'Buy Admission KIT — Runax Institute' },
  },
};
