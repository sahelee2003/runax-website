import type { ImageMetadata } from 'astro';

export interface BlogListing {
  heading: string;
  tagline: string;
  subtagline: string;
  banner: ImageMetadata;
}

export interface Post {
  heading: string;
  slug: string;
  category: string;
  author: string;
  published: string;
  modified: string;
  cover: ImageMetadata;
  excerpt: string;
  body: string;
}
