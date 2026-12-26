import { site } from '@/data/site';
import type { PageMetadata, SocialImage } from '@/types/seo';

export const defaultImage: SocialImage = {
  path: '/social-preview.png',
  width: 1200,
  height: 675,
  type: 'image/png',
};

export function socialTags(page: PageMetadata): Record<string, string> {
  const { title, description, canonical } = page;
  const image = new URL(page.image.path, site.origin).href;
  if (page.type === 'website') {
    return {
      'og:type': 'website',
      'og:locale': 'en_US',
      'og:site_name': site.name,
      'og:title': title,
      'og:description': description,
      'og:url': canonical,
      'og:image': image,
      'og:image:alt': page.image.alt,
      'twitter:card': 'summary_large_image',
      'twitter:site': '@runaxinstitute',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
    };
  }

  const { width, height, type } = page.image;
  return {
    'og:locale': 'en_US',
    'og:type': 'article',
    'og:title': title,
    'og:description': description,
    'og:url': canonical,
    'og:site_name': site.name,
    'article:publisher': site.social.facebook,
    ...(page.published && { 'article:published_time': page.published }),
    ...(page.modified && { 'article:modified_time': page.modified }),
    'og:image': image,
    'og:image:width': String(width),
    'og:image:height': String(height),
    'og:image:type': type,
    'twitter:card': 'summary_large_image',
    'twitter:site': '@runaxinstitute',
    ...(page.author && { 'twitter:creator': '@runaxinstitute' }),
    ...(page.author ? {
      'twitter:label1': 'Written by',
      'twitter:data1': page.author,
      'twitter:label2': 'Est. reading time',
      'twitter:data2': page.readingTime,
    } : {
      'twitter:label1': 'Est. reading time',
      'twitter:data1': page.readingTime,
    }),
  };
}

export function robotsFor(page: PageMetadata) {
  if (page.robots) return page.robots;
  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
}
