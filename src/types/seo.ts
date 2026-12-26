export interface SocialImage {
  path: `/${string}`;
  width: number;
  height: number;
  type: 'image/jpeg' | 'image/webp' | 'image/png';
}

interface BaseMetadata {
  title: string;
  description: string;
  robots?: string;
}

export interface ArticleMetadata extends BaseMetadata {
  type?: 'article';
  readingTime: string;
  modified?: string;
  image?: SocialImage;
  author?: string;
  published?: string;
}

export interface WebsiteMetadata extends BaseMetadata {
  type: 'website';
  image: { path: `/${string}`; alt: string };
}

export type PageMetadata = (WebsiteMetadata | (ArticleMetadata & { image: SocialImage })) & {
  canonical: string;
};

export type ArticlePages = Record<`/${string}/`, ArticleMetadata>;

export interface PostMetadata extends ArticleMetadata {
  published: string;
  author: string;
  image: SocialImage;
}
