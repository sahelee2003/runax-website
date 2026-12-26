import type { WebsiteMetadata } from '@/types/seo';

export const about: Record<string, WebsiteMetadata> = {
  '/about-us/': {
    type: 'website',
    title: 'About Runax Institute | Top Hotel Management College in Kolkata',
    description:
      'Discover excellent hospitality education at Runax Institute, top hotel management college in Kolkata. Industry-leading programs for success of young generation.',
    image: { path: '/social-preview.png', alt: 'About Runax Institute Kolkata' },
  },
};
