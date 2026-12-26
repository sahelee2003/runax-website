import type { WebsiteMetadata } from '@/types/seo';

export const gallery: Record<string, WebsiteMetadata> = {
  '/gallery/': {
    type: 'website',
    title: 'Gallery — Education Fair, Awards & Media | Runax Institute',
    description:
      'Explore photos and videos from Runax Institute — Education Fair at Milan Mela Prangan, Awards & Accolades, and national television media features.',
    image: { path: '/social-preview.png', alt: 'Runax Institute Gallery' },
  },
};
