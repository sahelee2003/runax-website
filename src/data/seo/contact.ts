import type { WebsiteMetadata } from '@/types/seo';

export const contact: Record<string, WebsiteMetadata> = {
  '/contact-us/': {
    type: 'website',
    title: 'Contact us for Your Educational Queries - Runax Institute',
    description:
      'Contact Runax Institute for quick assistance with course details, admissions, and any inquiries. Your educational journey starts here – reach out now!',
    image: { path: '/social-preview.png', alt: 'Contact Runax Institute Kolkata' },
  },
};
