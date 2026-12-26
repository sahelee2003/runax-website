import type { WebsiteMetadata } from '@/types/seo';

export const information: Record<string, WebsiteMetadata> = {
  '/privacy-policy/': {
    type: 'website',
    title: 'Privacy Policy - Runax Institute',
    description:
      'Read the Privacy Policy of Runax Institute outlining how we collect, use, and safeguard your personal information.',
    image: { path: '/social-preview.png', alt: 'Privacy Policy — Runax Institute' },
  },
};
