import { NextRequest, NextResponse } from 'next/server';
import {
  BLOG_CATEGORIES,
  getAllPostSummaries,
  type BlogCategory,
} from '@/lib/blog-posts';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawCategory = (searchParams.get('category') || 'All').trim();
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const page = Math.max(1, Number.parseInt(searchParams.get('page') || '1', 10) || 1);
  const limit = Math.min(
    48,
    Math.max(6, Number.parseInt(searchParams.get('limit') || '24', 10) || 24)
  );

  const validCategory =
    rawCategory === 'All' ||
    (BLOG_CATEGORIES as string[]).includes(rawCategory)
      ? (rawCategory as 'All' | BlogCategory)
      : 'All';

  const allPosts = getAllPostSummaries();

  const filtered = allPosts.filter((post) => {
    if (validCategory !== 'All' && post.category !== validCategory) {
      return false;
    }
    if (!q) return true;
    return (
      post.h1.toLowerCase().includes(q) ||
      post.metaTitle.toLowerCase().includes(q) ||
      post.primaryKeyword.toLowerCase().includes(q) ||
      post.microMarket.toLowerCase().includes(q) ||
      post.slug.toLowerCase().includes(q)
    );
  });

  const totalFiltered = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return NextResponse.json(
    {
      totalAll: allPosts.length,
      totalFiltered,
      page: safePage,
      limit,
      totalPages,
      items,
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      },
    }
  );
}
