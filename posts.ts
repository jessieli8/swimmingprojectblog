import type { CollectionEntry } from 'astro:content';
import { SITE } from '../site';

export type PostEntry = CollectionEntry<'posts'>;

export function sortPostsByDate(posts: readonly PostEntry[]): PostEntry[] {
  return [...posts].sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export function filterPosts(posts: readonly PostEntry[]): PostEntry[] {
  if (!import.meta.env.PROD) {
    return [...posts];
  }

  return posts.filter((post) => !post.data.draft);
}

export function getVisiblePosts(posts: readonly PostEntry[]): PostEntry[] {
  return sortPostsByDate(filterPosts(posts));
}

export function getFeaturedPost(
  posts: readonly PostEntry[],
): PostEntry | undefined {
  return getVisiblePosts(posts).find((post) => post.data.featured);
}

export function getRecentPosts(posts: readonly PostEntry[]): PostEntry[] {
  const featured = getFeaturedPost(posts);

  return getVisiblePosts(posts)
    .filter((post) => post !== featured)
    .slice(0, SITE.recentCount);
}
