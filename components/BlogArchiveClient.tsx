'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import type { BlogCategory, BlogPostSummary } from '@/lib/blog-types';
import { BLOG_CATEGORIES, formatDisplayDate } from '@/lib/blog-posts';
import EditorialImage from '@/components/EditorialImage';

interface BlogArchiveClientProps {
  initialPosts: BlogPostSummary[];
  totalAll: number;
  pageSize: number;
}

interface GuidesApiResponse {
  totalAll: number;
  totalFiltered: number;
  page: number;
  limit: number;
  totalPages: number;
  items: BlogPostSummary[];
}

const QUICK_SECTOR_CHIPS = [
  'Sector 150',
  'Sector 137',
  'Sector 44',
  'Sector 50',
  'Sector 105',
  'Sector 75',
  'Noida Extension',
  'YEIDA Sector 18',
  'Registry Status',
  'Circle Rate',
];

export default function BlogArchiveClient({
  initialPosts,
  totalAll,
  pageSize,
}: BlogArchiveClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | BlogCategory
  >('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const [posts, setPosts] = useState<BlogPostSummary[]>(initialPosts);
  const [totalFiltered, setTotalFiltered] = useState<number>(totalAll);
  const [totalPages, setTotalPages] = useState<number>(
    Math.max(1, Math.ceil(totalAll / pageSize))
  );
  const [loading, setLoading] = useState(false);

  const isFirstRender = useRef(true);
  const abortRef = useRef<AbortController | null>(null);

  const fetchGuides = useCallback(
    async (
      nextCategory: 'All' | BlogCategory,
      nextQuery: string,
      nextPage: number
    ) => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);

      try {
        const params = new URLSearchParams({
          category: nextCategory,
          q: nextQuery,
          page: String(nextPage),
          limit: String(pageSize),
        });
        const res = await fetch(`/api/guides?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = (await res.json()) as GuidesApiResponse;
        setPosts(json.items);
        setTotalFiltered(json.totalFiltered);
        setTotalPages(json.totalPages);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    },
    [pageSize]
  );

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      fetchGuides(selectedCategory, query, page);
    }, query ? 180 : 0);

    return () => clearTimeout(timer);
  }, [selectedCategory, query, page, fetchGuides]);

  const handleCategoryChange = (cat: 'All' | BlogCategory) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setPage(1);
  };

  const handleReset = () => {
    setSelectedCategory('All');
    setQuery('');
    setPage(1);
  };

  const startIdx = totalFiltered === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIdx = Math.min(page * pageSize, totalFiltered);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E5E5E2]">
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
                onClick={() => handleCategoryChange(cat)}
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

        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            className="w-4 h-4 text-[#646B73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search sector, plot size, RERA, 3 BHK..."
            aria-label="Search Noida real estate guides"
            className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-md border border-[#D4D6D9] bg-white text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#646B73] hover:text-[#111315]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Sector & Topic Jump Row */}
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[#646B73] mr-1">Popular searches:</span>
        {QUICK_SECTOR_CHIPS.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => handleQueryChange(term)}
            className={`px-2.5 py-1.5 min-h-[34px] rounded-md border transition-colors ${
              query.toLowerCase() === term.toLowerCase()
                ? 'border-[#14532D] bg-[#14532D] text-white'
                : 'border-[#E5E5E2] bg-[#F7F7F5] text-[#373D45] hover:border-[#14532D] hover:text-[#14532D]'
            }`}
          >
            {term}
          </button>
        ))}
      </div>

      {/* Result Counter & Top Pagination Summary */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#646B73]">
        <div>
          Showing{' '}
          <span className="font-mono tabular-nums font-medium text-[#111315]">
            {startIdx.toLocaleString('en-IN')}–{endIdx.toLocaleString('en-IN')}
          </span>{' '}
          of{' '}
          <span className="font-mono tabular-nums font-medium text-[#111315]">
            {totalFiltered.toLocaleString('en-IN')}
          </span>{' '}
          matching guides ({totalAll.toLocaleString('en-IN')} total live on
          Noida Estate Journal)
        </div>
        <div className="font-mono tabular-nums">
          Page {page} of {totalPages}
        </div>
      </div>

      {loading ? (
        <div
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          aria-busy="true"
        >
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <div className="aspect-[4/3] rounded-lg bg-[#F2F2EE] animate-pulse" />
              <div className="h-4 w-2/3 rounded bg-[#F2F2EE] animate-pulse" />
              <div className="h-6 w-full rounded bg-[#F2F2EE] animate-pulse" />
              <div className="h-12 w-full rounded bg-[#F2F2EE] animate-pulse" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-10 text-center">
          <p className="font-serif text-xl text-[#111315]">
            No matching Noida guides found
          </p>
          <p className="mt-2 text-sm text-[#525860]">
            Try clearing your keyword filter or switching back to all
            categories.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {posts.map((post) => (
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

          {/* Mobile-Friendly Pagination Bar */}
          {totalPages > 1 && (
            <nav
              aria-label="Guides pagination"
              className="mt-12 pt-6 border-t border-[#E5E5E2] flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <p className="text-xs text-[#646B73] font-mono tabular-nums">
                Page {page} of {totalPages} ·{' '}
                {totalFiltered.toLocaleString('en-IN')} guides
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-md border border-[#D4D6D9] bg-white text-sm font-medium text-[#111315] hover:border-[#14532D] hover:text-[#14532D] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-sm font-medium text-white disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
