'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import type { BlogCategory, BlogPost } from '@/lib/blog-posts';
import { BLOG_CATEGORIES, formatDisplayDate } from '@/lib/blog-posts';
import EditorialImage from '@/components/EditorialImage';

interface BlogArchiveClientProps {
  posts: BlogPost[];
}

export default function BlogArchiveClient({ posts }: BlogArchiveClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>(
    'All'
  );
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        post.h1,
        post.metaTitle,
        post.primaryKeyword,
        ...post.relatedKeywords,
        post.microMarket,
        post.category,
        post.excerpt,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [posts, selectedCategory, query]);

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5E5E2]">
        <div
          role="tablist"
          aria-label="Filter guides by category"
          className="flex items-center gap-1 p-1 bg-[#F7F7F5] border border-[#E5E5E2] rounded-lg overflow-x-auto"
        >
          {(['All', ...BLOG_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#111315] shadow-xs border border-[#E5E5E2]'
                    : 'text-[#525860] hover:text-[#111315]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#646B73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sector or keyword..."
            aria-label="Search Noida real estate guides"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-md border border-[#D4D6D9] bg-white text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
          />
        </div>
      </div>

      <div className="mt-4 text-xs text-[#646B73]">
        Showing{' '}
        <span className="font-mono tabular-nums font-medium text-[#111315]">
          {filteredPosts.length}
        </span>{' '}
        of{' '}
        <span className="font-mono tabular-nums font-medium text-[#111315]">
          {posts.length}
        </span>{' '}
        published Noida guides
      </div>

      {filteredPosts.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-10 text-center">
          <p className="font-serif text-xl text-[#111315]">
            No matching Noida guides found
          </p>
          <p className="mt-2 text-sm text-[#525860]">
            Try clearing your keyword filter or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-5 inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="group flex flex-col">
              <Link
                href={`/blog/${post.slug}`}
                prefetch={false}
                className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] rounded-lg"
              >
                <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
                  <EditorialImage
                    src={post.heroImage}
                    alt={post.heroImageAlt}
                    aspectClass="aspect-[4/3]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                  />
                </div>
              </Link>

              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#646B73]">
                <span className="font-medium text-[#14532D]">
                  {post.category}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt}>
                  {formatDisplayDate(post.publishedAt)}
                </time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="mt-2 font-serif text-xl font-medium leading-snug text-[#111315] group-hover:text-[#14532D] transition-colors">
                <Link href={`/blog/${post.slug}`} prefetch={false}>
                  {post.h1}
                </Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-[#525860] line-clamp-3 flex-1">
                {post.excerpt}
              </p>

              <div className="mt-4 pt-3 border-t border-[#ECECE8] flex items-center justify-between gap-4">
                <span className="text-xs text-[#646B73] truncate">
                  Topic: {post.primaryKeyword}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  prefetch={false}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#111315] hover:text-[#14532D] whitespace-nowrap shrink-0"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
