import { MetadataRoute } from 'next';

import { pagesSource, postsSource } from '@/core/docs/source';
import { envConfigs } from '@/config';
import { defaultLocale } from '@/config/locale';
import { HARMONIUM_SONGS } from '@/shared/blocks/harmonium/songs-data';
import { getPosts, PostStatus, PostType } from '@/shared/models/post';
import {
  getTaxonomies,
  TaxonomyStatus,
  TaxonomyType,
} from '@/shared/models/taxonomy';

const PRIORITY_STUDY_SONG_SLUGS = new Set([
  'hanuman-chalisa',
  'tum-hi-ho',
  'kesariya',
  'channa-mereya',
  'kabira',
]);

const staticRoutes: Array<{
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', lastModified: '2026-12-12', changeFrequency: 'weekly', priority: 1 },
  { path: '/harmonium-notes', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 0.92 },
  { path: '/songs', lastModified: '2026-12-04', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/shruti-box', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.88 },
  { path: '/online-flute', lastModified: '2026-12-02', changeFrequency: 'monthly', priority: 0.88 },
  { path: '/online-harmonium', lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.88 },
  { path: '/virtual-harmonium', lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.86 },
  { path: '/keyboard', lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/laptop-harmonium', lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/tutorial', lastModified: '2026-11-24', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/blog', lastModified: '2026-12-11', changeFrequency: 'weekly', priority: 0.8 },
  ...HARMONIUM_SONGS.map((song) => ({
    path: `/songs/${song.slug}`,
    lastModified: PRIORITY_STUDY_SONG_SLUGS.has(song.slug)
      ? '2026-12-04'
      : '2026-11-24',
    changeFrequency: 'monthly' as const,
    priority: PRIORITY_STUDY_SONG_SLUGS.has(song.slug) ? 0.86 : 0.8,
  })),
];

function buildAbsoluteUrl(path: string) {
  const appUrl = envConfigs.app_url.replace(/\/$/, '');
  return `${appUrl}${path === '/' ? '' : path}`;
}

function normalizePublicPath(path: string) {
  if (!path.startsWith('/')) {
    return `/${path}`;
  }

  if (defaultLocale === 'en') {
    if (path === `/${defaultLocale}`) {
      return '/';
    }

    if (path.startsWith(`/${defaultLocale}/`)) {
      return path.slice(defaultLocale.length + 1) || '/';
    }
  }

  return path;
}

function parseLastModified(value: unknown): Date | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }

  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }

  return undefined;
}

function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapEntries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const route of staticRoutes) {
    sitemapEntries.set(route.path, {
      url: buildAbsoluteUrl(route.path),
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  for (const page of pagesSource.getPages(defaultLocale)) {
    const pagePath = normalizePublicPath(page.url);
    const lastModified = parseLastModified(
      (page.data as any).updated_at || (page.data as any).created_at
    );
    sitemapEntries.set(pagePath, {
      url: buildAbsoluteUrl(pagePath),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly',
      priority: 0.3,
    });
  }

  for (const post of postsSource.getPages(defaultLocale)) {
    const postPath = normalizePublicPath(post.url);
    const lastModified = parseLastModified(
      (post.data as any).updated_at || (post.data as any).created_at
    );
    sitemapEntries.set(postPath, {
      url: buildAbsoluteUrl(postPath),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  if (hasDatabaseUrl()) {
    try {
      const [remotePosts, categories] = await Promise.all([
        getPosts({
          type: PostType.ARTICLE,
          status: PostStatus.PUBLISHED,
          limit: 500,
        }),
        getTaxonomies({
          type: TaxonomyType.CATEGORY,
          status: TaxonomyStatus.PUBLISHED,
          limit: 500,
        }),
      ]);

      for (const post of remotePosts) {
        const lastModified = post.updatedAt || post.createdAt || undefined;
        sitemapEntries.set(`/blog/${post.slug}`, {
          url: buildAbsoluteUrl(`/blog/${post.slug}`),
          ...(lastModified ? { lastModified } : {}),
          changeFrequency: 'monthly',
          priority: 0.7,
        });
      }

      for (const category of categories) {
        const lastModified =
          category.updatedAt || category.createdAt || undefined;
        sitemapEntries.set(`/blog/category/${category.slug}`, {
          url: buildAbsoluteUrl(`/blog/category/${category.slug}`),
          ...(lastModified ? { lastModified } : {}),
          changeFrequency: 'weekly',
          priority: 0.5,
        });
      }
    } catch (error) {
      console.log('sitemap generation skipped remote content:', error);
    }
  }

  return Array.from(sitemapEntries.values());
}
