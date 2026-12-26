import type { WebsiteMetadata } from '@/types/seo';

export const blog: Record<string, WebsiteMetadata> = {
  '/blog/': {
    type: 'website',
    title: 'Runax Institute Blog: Insights for Educational Success',
    description:
      'Explore educational insights, industry trends, and career tips on Runax Institute’s blog. Stay informed for professional excellence.',
    image: { path: '/social-preview.png', alt: 'Runax Institute Blog' },
  },
};
