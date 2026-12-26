import { information } from './information';
import { site } from '@/data/site';
import type { ArticleMetadata, PageMetadata, WebsiteMetadata } from '@/types/seo';
import { defaultImage } from './social';
import { home } from './home';
import { about } from './about';
import { programmes } from './programmes';
import { admissions } from './admissions';
import { gallery } from './gallery';
import { contact } from './contact';
import { blog } from './blog';
import { posts } from './posts';

const routes: Record<string, WebsiteMetadata | ArticleMetadata> = {
  '/': home,
  ...contact,
  ...blog,
  ...about,
  ...programmes,
  ...admissions,
  ...information,
  ...gallery,
  ...posts,
};

export function metadataFor(pathname: string): PageMetadata {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  const page = routes[path];
  if (!page) throw new Error('Missing SEO metadata for ' + path);
  const canonical = new URL(path, site.origin).href;
  if (page.type === 'website') return { ...page, canonical };
  return { ...page, canonical, image: page.image ?? defaultImage };
}

export const sitemapUrls = Object.keys(routes)
  .map(metadataFor)
  .filter(page => !page.robots?.includes('noindex'))
  .map(page => page.canonical);
