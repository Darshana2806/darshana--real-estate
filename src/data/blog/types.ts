export interface BlogTextBlock {
  type: "text";
  heading?: string;
  paragraphs: string[];
}

export interface BlogVideoBlock {
  type: "video";
  url: string;
  caption?: string;
}

export interface BlogImageBlock {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
}

export type BlogBlock = BlogTextBlock | BlogVideoBlock | BlogImageBlock;

export interface BlogPost {
  slug: string;
  isDemo: boolean;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readTimeMinutes: number;
  coverImage: string;
  blocks: BlogBlock[];
}
