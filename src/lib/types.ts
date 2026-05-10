export interface PostMetadata {
  slug: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  tags: string[];
}

export interface PostWithContent extends PostMetadata {
  content: string;
  html: string;
}

export interface PostWithMetadata extends PostMetadata {
  readingTime?: number;
}
