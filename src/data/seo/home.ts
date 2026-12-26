import { site } from '@/data/site';

export const home = {
  type: 'website',
  title: 'Best Hotel Management Institute in Kolkata | Runax Institute',
  description:
    'Runax Institute is the best hotel management institute in Kolkata, with a 1 lac sq ft campus and world-class labs. Join us for a rewarding career!',
  image: { path: '/social-preview.png', alt: `${site.name} — Best Hotel Management Institute in Kolkata` },
} as const;
