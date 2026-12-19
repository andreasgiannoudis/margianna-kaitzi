import { createClient } from '@supabase/supabase-js';
import { cacheLife, cacheTag } from 'next/cache';

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url: string | null;
  published_at: string;
}

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      `Missing Supabase environment variables (url=${Boolean(url)}, key=${Boolean(key)}).`
    );
  }

  return { url, key };
}

function getSupabaseClient(url: string, key: string) {
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

async function fetchPublishedPostsCached(
  url: string,
  key: string
): Promise<Post[]> {
  'use cache';
  cacheLife('minutes');
  cacheTag('blog-posts');

  const supabase = getSupabaseClient(url, key);

  const { data, error } = await supabase
    .from('posts')
    .select(
      'id, slug, title, excerpt, content, category, cover_image_url, published_at'
    )
    .not('published_at', 'is', null)
    .order('published_at', { ascending: false });

  if (error) {
    console.error('Failed to fetch posts:', error.message);
    return [];
  }

  const nowMs = Date.now();
  return ((data ?? []) as Post[]).filter(
    (post) => new Date(post.published_at).getTime() <= nowMs
  );
}

export async function getPublishedPosts(): Promise<Post[]> {
  const { url, key } = getSupabaseConfig();
  return fetchPublishedPostsCached(url, key);
}

async function fetchPostBySlugCached(
  url: string,
  key: string,
  slug: string
): Promise<Post | null> {
  'use cache';
  cacheLife('minutes');
  cacheTag('blog-posts', `blog-post-${slug}`);

  const supabase = getSupabaseClient(url, key);

  const { data, error } = await supabase
    .from('posts')
    .select(
      'id, slug, title, excerpt, content, category, cover_image_url, published_at'
    )
    .eq('slug', slug)
    .not('published_at', 'is', null)
    .maybeSingle();

  if (error) {
    console.error('Failed to fetch post:', error.message);
    return null;
  }

  const post = (data as Post | null) ?? null;
  if (!post) return null;

  return new Date(post.published_at).getTime() <= Date.now() ? post : null;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const { url, key } = getSupabaseConfig();
  return fetchPostBySlugCached(url, key, slug);
}