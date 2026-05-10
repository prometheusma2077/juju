import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { parseMarkdown } from './markdown';
import { PostMetadata, PostWithContent } from './types';

const postsDirectory = path.join(process.cwd(), 'posts');

function getPostsDir(): string {
  const dir = path.join(process.cwd(), 'posts');
  if (!fs.existsSync(dir)) {
    console.warn(`Posts directory not found at ${dir}`);
  }
  return dir;
}

export function getPostSlugs(): string[] {
  const dir = getPostsDir();
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs.readdirSync(dir);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''));
}

export function getPostBySlug(slug: string): PostWithContent {
  const realSlug = slug.replace(/\.md$/, '');
  const dir = getPostsDir();
  const fullPath = path.join(dir, `${realSlug}.md`);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Post not found: ${slug}`);
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    title: data.title || 'Untitled',
    date: data.date || new Date().toISOString().split('T')[0],
    author: data.author || 'Unknown',
    summary: data.summary || '',
    tags: data.tags || [],
    content,
    html: '', // Will be populated by parseMarkdown
  };
}

export async function getPostWithHtml(slug: string): Promise<PostWithContent> {
  const post = getPostBySlug(slug);
  const html = await parseMarkdown(post.content);
  return {
    ...post,
    html,
  };
}

export async function getAllPosts(): Promise<PostMetadata[]> {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => {
      const post = getPostBySlug(slug);
      return {
        slug: post.slug,
        title: post.title,
        date: post.date,
        author: post.author,
        summary: post.summary,
        tags: post.tags,
      };
    })
    .sort((a, b) => {
      // Sort by date descending (newest first)
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  return posts;
}

export async function getRelatedPosts(
  tags: string[],
  excludeSlug: string,
  limit: number = 3
): Promise<PostMetadata[]> {
  const allPosts = await getAllPosts();

  const related = allPosts
    .filter((post) => post.slug !== excludeSlug)
    .map((post) => {
      const matchedTags = post.tags.filter((tag) =>
        tags.includes(tag)
      ).length;
      return { ...post, matchedTags };
    })
    .filter((post) => post.matchedTags > 0)
    .sort((a, b) => b.matchedTags - a.matchedTags)
    .slice(0, limit)
    .map((post) => {
      const { matchedTags, ...rest } = post;
      return rest;
    });

  return related;
}
