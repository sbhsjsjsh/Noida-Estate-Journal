'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  LayoutList,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Table2,
} from 'lucide-react';
import type { RouteCategory, SiteRouteEntry } from '@/lib/site-routes';

type AuthMode = 'loading' | 'env' | 'claimed' | 'unclaimed';
type ViewMode = 'table' | 'list';
type FilterTab = 'All' | RouteCategory;

interface AdminRoutesResponse {
  domain: string;
  authMode: 'env' | 'claimed' | 'unclaimed';
  summary: {
    totalRoutes: number;
    liveHtmlPages: number;
    blogSlugs: number;
    corePages: number;
    seoFeeds: number;
  };
  pagination: {
    page: number;
    limit: number;
    totalFiltered: number;
    totalPages: number;
  };
  routes: SiteRouteEntry[];
}

function isSafeHref(url: string): boolean {
  return (
    url.startsWith('/') ||
    url.startsWith('https://') ||
    url.startsWith('http://')
  );
}

export default function AdminDashboardClient() {
  const [authMode, setAuthMode] = useState<AuthMode>('loading');
  const [token, setToken] = useState<string | null>(null);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [data, setData] = useState<AdminRoutesResponse | null>(null);
  const [loadingRoutes, setLoadingRoutes] = useState(false);
  const [routesError, setRoutesError] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [categoryFilter, setCategoryFilter] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [exportingCsv, setExportingCsv] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function fetchStatus() {
      try {
        const res = await fetch('/api/admin/status', { cache: 'no-store' });
        const json = (await res.json()) as { mode?: AuthMode };
        if (active && json.mode) {
          setAuthMode(json.mode);
        }
      } catch {
        if (active) {
          setAuthMode('env');
        }
      }
    }
    fetchStatus();
    return () => {
      active = false;
    };
  }, []);

  const loadRoutes = useCallback(
    async (
      activeToken: string,
      opts?: { category?: FilterTab; search?: string; page?: number }
    ) => {
      setLoadingRoutes(true);
      setRoutesError(null);
      try {
        const params = new URLSearchParams({
          category: opts?.category ?? categoryFilter,
          search: opts?.search ?? searchQuery,
          page: String(opts?.page ?? page),
          limit: '50',
        });
        const res = await fetch(`/api/admin/routes?${params.toString()}`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${activeToken}`,
          },
          cache: 'no-store',
        });

        if (res.status === 401) {
          setToken(null);
          setData(null);
          setAuthError('Your admin session expired. Please sign in again.');
          return;
        }

        if (!res.ok) {
          setRoutesError('Unable to load route inventory. Please try again.');
          return;
        }

        const json = (await res.json()) as AdminRoutesResponse;
        setData(json);
      } catch {
        setRoutesError('Network error while fetching live site routes.');
      } finally {
        setLoadingRoutes(false);
      }
    },
    [categoryFilter, searchQuery, page]
  );

  async function handleAuthSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAuthError(null);

    const trimmed = password.trim();
    if (!trimmed) {
      setAuthError('Please enter your admin password.');
      return;
    }

    if (authMode === 'unclaimed') {
      if (trimmed.length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
      if (trimmed !== confirmPassword.trim()) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const endpoint =
        authMode === 'unclaimed' ? '/api/admin/setup' : '/api/admin/login';

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: trimmed }),
      });

      const json = (await res.json()) as {
        token?: string;
        error?: string;
      };

      if (!res.ok || !json.token) {
        setAuthError(json.error || 'Authentication failed.');
        if (res.status === 409) {
          setAuthMode('claimed');
        }
        return;
      }

      setPassword('');
      setConfirmPassword('');
      if (authMode === 'unclaimed') {
        setAuthMode('claimed');
      }
      setToken(json.token);
      setPage(1);
      await loadRoutes(json.token, {
        category: 'All',
        search: '',
        page: 1,
      });
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleSignOut() {
    const activeToken = token;
    setToken(null);
    setData(null);
    setPassword('');
    setAuthError(null);
    if (activeToken) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${activeToken}` },
        });
      } catch {
        // Ignore network errors on sign out
      }
    }
  }

  const filteredRoutes = useMemo(() => {
    return data?.routes ?? [];
  }, [data]);

  async function handleCopyAllFiltered() {
    if (!token) return;
    try {
      const params = new URLSearchParams({
        category: categoryFilter,
        search: searchQuery,
        export: 'urls',
      });
      const res = await fetch(`/api/admin/routes?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!res.ok) return;
      const text = await res.text();
      await handleCopy(text, 'copy-all');
    } catch {
      // Ignore network/clipboard error
    }
  }

  async function handleExportCsv() {
    if (!token) return;
    setExportingCsv(true);
    try {
      const params = new URLSearchParams({
        category: categoryFilter,
        search: searchQuery,
        export: 'csv',
      });
      const res = await fetch(`/api/admin/routes?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'noida-estate-journal-routes.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      // Ignore download failure
    } finally {
      setExportingCsv(false);
    }
  }

  async function handleCopy(text: string, id: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Clipboard blocked in restricted iframe
    }
  }

  // Unauthenticated View: Loading / First-Run Setup / Password Login
  if (!token) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-md mx-auto rounded-lg border border-[#E5E5E2] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#14532D]">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Protected Admin Console</span>
          </div>

          <h1 className="mt-3 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#111315]">
            {authMode === 'unclaimed'
              ? 'Set Admin Password'
              : 'Admin Sign In'}
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-[#525860]">
            {authMode === 'unclaimed'
              ? 'Enter your admin password once to lock and open the live route inventory. For permanent deployments, also add ADMIN_PASSWORD in Vercel or Settings Secrets.'
              : 'Enter the admin password to view all live website routes, titles, slugs, and production URLs.'}
          </p>

          {authMode === 'loading' ? (
            <div className="mt-6 space-y-3" aria-busy="true">
              <div className="h-11 rounded-md bg-[#F2F2EE] animate-pulse" />
              <div className="h-11 rounded-md bg-[#F2F2EE] animate-pulse" />
            </div>
          ) : (
            <form onSubmit={handleAuthSubmit} noValidate className="mt-6 space-y-4">
              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
                >
                  <AlertCircle
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{authError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-medium text-[#373D45] mb-1.5"
                >
                  {authMode === 'unclaimed'
                    ? 'Choose Admin Password'
                    : 'Admin Password'}
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={
                      authMode === 'unclaimed'
                        ? 'new-password'
                        : 'current-password'
                    }
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white pl-3.5 pr-11 py-2 text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 text-[#646B73] hover:text-[#111315]"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {authMode === 'unclaimed' && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-xs font-medium text-[#373D45] mb-1.5"
                  >
                    Confirm Admin Password
                  </label>
                  <input
                    id="admin-password-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter admin password"
                    className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3.5 py-2 text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-60 text-sm font-medium text-white transition-colors duration-150"
              >
                {authSubmitting
                  ? 'Verifying...'
                  : authMode === 'unclaimed'
                    ? 'Set Password & Unlock Admin'
                    : 'Unlock Admin Console'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Top Admin Breadcrumb Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E5E2]">
        <div>
          <p className="text-xs font-medium text-[#14532D]">
            Admin / Live Website Routes &amp; SEO Inventory
          </p>
          <h1 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#111315]">
            Published Pages, Slugs &amp; Live Links
          </h1>
          {data && (
            <p className="mt-1 text-xs text-[#646B73]">
              Production Domain:{' '}
              <span className="font-mono text-[#111315]">{data.domain}</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => loadRoutes(token)}
            disabled={loadingRoutes}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-md border border-[#D4D6D9] bg-white hover:bg-[#F7F7F5] text-xs font-medium text-[#111315] transition-colors whitespace-nowrap"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${loadingRoutes ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-md bg-[#111315] hover:bg-[#2B3036] text-xs font-medium text-white transition-colors whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Summary Metrics Strip (Tabular Numerals, Zero Pills) */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pb-8 border-b border-[#E5E5E2]">
        <div className="rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-4 sm:p-5">
          <p className="text-xs text-[#646B73]">Total Live Routes</p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#111315]">
            {data ? data.summary.totalRoutes : '—'}
          </p>
          <p className="mt-1 text-xs text-[#525860]">
            Pages + XML/TXT feeds
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-4 sm:p-5">
          <p className="text-xs text-[#646B73]">Live HTML Pages</p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#14532D]">
            {data ? data.summary.liveHtmlPages : '—'}
          </p>
          <p className="mt-1 text-xs text-[#525860]">
            Indexable web pages
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-4 sm:p-5">
          <p className="text-xs text-[#646B73]">SEO Blog Slugs</p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#111315]">
            {data ? data.summary.blogSlugs : '—'}
          </p>
          <p className="mt-1 text-xs text-[#525860]">
            Auto-synced to sitemap
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-4 sm:p-5">
          <p className="text-xs text-[#646B73]">Core &amp; SEO Feeds</p>
          <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#111315]">
            {data
              ? `${data.summary.corePages} / ${data.summary.seoFeeds}`
              : '—'}
          </p>
          <p className="mt-1 text-xs text-[#525860]">
            Core pages / Sitemap &amp; robots
          </p>
        </div>
      </div>

      {/* Controls Toolbar: Category Filter + Search + Table/List Toggle + Copy All */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter routes by category"
          className="flex items-center gap-1 p-1 bg-[#F7F7F5] border border-[#E5E5E2] rounded-lg overflow-x-auto"
        >
          {(['All', 'SEO Blog', 'Core Page', 'SEO Feed'] as const).map(
            (tab) => {
              const active = categoryFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategoryFilter(tab);
                    setPage(1);
                    if (token) {
                      void loadRoutes(token, {
                        category: tab,
                        search: searchQuery,
                        page: 1,
                      });
                    }
                  }}
                  className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#111315] border border-[#E5E5E2] shadow-xs'
                      : 'text-[#525860] hover:text-[#111315]'
                  }`}
                >
                  {tab}
                </button>
              );
            }
          )}
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPage(1);
              if (token) {
                void loadRoutes(token, {
                  category: categoryFilter,
                  search: searchQuery,
                  page: 1,
                });
              }
            }}
            className="relative flex-1 sm:w-64 flex items-center gap-1.5"
          >
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#646B73] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  const next = e.target.value;
                  setSearchQuery(next);
                  if (next === '' && token) {
                    setPage(1);
                    void loadRoutes(token, {
                      category: categoryFilter,
                      search: '',
                      page: 1,
                    });
                  }
                }}
                placeholder="Search title, slug, sector..."
                aria-label="Search live routes"
                className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-md border border-[#D4D6D9] bg-white text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-2 min-h-[42px] rounded-md border border-[#D4D6D9] bg-[#F7F7F5] hover:bg-white text-xs font-medium text-[#111315] whitespace-nowrap"
            >
              Find
            </button>
          </form>

          {/* Table / List View Switcher */}
          <div
            role="group"
            aria-label="Switch route layout format"
            className="inline-flex items-center gap-1 p-1 bg-[#F7F7F5] border border-[#E5E5E2] rounded-lg shrink-0 self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                viewMode === 'table'
                  ? 'bg-white text-[#111315] border border-[#E5E5E2] shadow-xs'
                  : 'text-[#525860] hover:text-[#111315]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Table</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                viewMode === 'list'
                  ? 'bg-white text-[#111315] border border-[#E5E5E2] shadow-xs'
                  : 'text-[#525860] hover:text-[#111315]'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" aria-hidden="true" />
              <span>List</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyAllFiltered}
            disabled={!data || data.pagination.totalFiltered === 0}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-50 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
          >
            {copiedId === 'copy-all' ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied All URLs</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  Copy All (
                  {data?.pagination.totalFiltered.toLocaleString('en-IN') ?? 0})
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={
              exportingCsv || !data || data.pagination.totalFiltered === 0
            }
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-md border border-[#D4D6D9] bg-white hover:border-[#14532D] hover:text-[#14532D] disabled:opacity-50 text-xs font-medium text-[#111315] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{exportingCsv ? 'Exporting...' : 'Export CSV'}</span>
          </button>
        </div>
      </div>

      {/* Pagination Status Strip */}
      {data && (
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#646B73]">
          <p className="font-mono tabular-nums">
            Showing page {data.pagination.page} of {data.pagination.totalPages}{' '}
            ({data.pagination.totalFiltered.toLocaleString('en-IN')} matching
            routes · 50 per page)
          </p>
          <p>
            Every route displays full untruncated Meta Title &amp; Meta
            Description with Noida Estate Journal branding.
          </p>
        </div>
      )}

      {/* Error / Loading / Empty / Populated States */}
      {routesError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{routesError}</span>
        </div>
      )}

      {loadingRoutes && !data ? (
        <div className="mt-6 space-y-2.5" aria-busy="true">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-12 rounded-md bg-[#F2F2EE] animate-pulse"
            />
          ))}
        </div>
      ) : filteredRoutes.length === 0 ? (
        <div className="mt-6 rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-10 text-center">
          <p className="font-serif text-lg text-[#111315]">
            No routes match your current filter
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
              setSearchQuery('');
              setPage(1);
              if (token) {
                void loadRoutes(token, {
                  category: 'All',
                  search: '',
                  page: 1,
                });
              }
            }}
            className="mt-4 inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-md bg-[#14532D] text-xs font-medium text-white hover:bg-[#0F3F22]"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* TABLE FORMAT — Full Meta Title, Full Meta Description & Slug */
        <div className="mt-6 overflow-x-auto rounded-lg border border-[#E5E5E2] bg-white">
          <table className="w-full min-w-[1060px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E5E2] bg-[#F7F7F5] text-xs font-semibold text-[#373D45]">
                <th className="py-3 px-4 w-12">#</th>
                <th className="py-3 px-4 w-[22%]">Slug &amp; Live URL</th>
                <th className="py-3 px-4 w-[24%]">Meta Title (Full Text)</th>
                <th className="py-3 px-4 w-[32%]">Meta Description (Full Text)</th>
                <th className="py-3 px-4 w-[10%]">Type &amp; Status</th>
                <th className="py-3 px-4 text-right w-[12%]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECE8] text-sm">
              {filteredRoutes.map((route, idx) => (
                <tr
                  key={route.id}
                  className="hover:bg-[#FAFAF8] transition-colors align-top"
                >
                  <td className="py-4 px-4 font-mono tabular-nums text-xs text-[#646B73]">
                    {String(
                      ((data?.pagination.page ?? 1) - 1) *
                        (data?.pagination.limit ?? 50) +
                        idx +
                        1
                    ).padStart(2, '0')}
                  </td>
                  <td className="py-4 px-4">
                    {route.category === 'SEO Feed' ? (
                      <a
                        href={isSafeHref(route.slug) ? route.slug : '/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-medium text-[#14532D] hover:underline break-all"
                      >
                        {route.slug}
                      </a>
                    ) : (
                      <Link
                        href={isSafeHref(route.slug) ? route.slug : '/'}
                        prefetch={false}
                        className="font-mono text-xs font-medium text-[#14532D] hover:underline break-all"
                      >
                        {route.slug}
                      </Link>
                    )}
                    <p className="mt-1.5 font-mono text-[11px] text-[#646B73] break-all leading-relaxed">
                      {route.fullUrl}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm font-medium text-[#111315] leading-snug whitespace-normal break-words">
                      {route.title}
                    </p>
                    <p className="mt-1.5 font-mono tabular-nums text-[11px] text-[#646B73]">
                      {route.title.length} chars
                    </p>
                    {route.primaryKeyword && (
                      <p className="mt-1 text-xs text-[#525860] leading-snug">
                        Primary Keyword: {route.primaryKeyword}
                      </p>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-xs leading-relaxed text-[#2B3036] whitespace-normal break-words">
                      {route.metaDescription}
                    </p>
                    <p className="mt-1.5 font-mono tabular-nums text-[11px] text-[#646B73]">
                      {route.metaDescription.length} chars
                    </p>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <p className="text-xs text-[#4B525A]">{route.category}</p>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{route.status}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(route.fullUrl, route.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded border border-[#D4D6D9] bg-white hover:bg-[#F7F7F5] text-xs font-medium text-[#111315]"
                      >
                        {copiedId === route.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#14532D]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      {isSafeHref(route.fullUrl) && (
                        <a
                          href={route.fullUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded bg-[#F7F7F5] hover:bg-[#ECECE8] border border-[#E5E5E2] text-xs font-medium text-[#111315]"
                        >
                          <span>Open</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* LIST FORMAT — Full-Text SEO Breakdown for Every Slug */
        <ol className="mt-6 divide-y divide-[#E5E5E2] rounded-lg border border-[#E5E5E2] bg-white">
          {filteredRoutes.map((route, idx) => (
            <li
              key={route.id}
              className="p-5 sm:p-6 space-y-4 hover:bg-[#FAFAF8] transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#646B73]">
                    <span className="font-mono tabular-nums text-[#111315] font-medium">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#14532D]">
                      {route.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#14532D] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{route.status}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Updated {route.updatedAt}</span>
                  </div>

                  <p className="text-xs text-[#4B525A]">
                    Slug:{' '}
                    {route.category === 'SEO Feed' ? (
                      <a
                        href={isSafeHref(route.slug) ? route.slug : '/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-medium text-[#14532D] hover:underline break-all"
                      >
                        {route.slug}
                      </a>
                    ) : (
                      <Link
                        href={isSafeHref(route.slug) ? route.slug : '/'}
                        prefetch={false}
                        className="font-mono font-medium text-[#14532D] hover:underline break-all"
                      >
                        {route.slug}
                      </Link>
                    )}
                  </p>

                  <p className="text-xs text-[#4B525A]">
                    Live URL:{' '}
                    {isSafeHref(route.fullUrl) ? (
                      <a
                        href={route.fullUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#111315] hover:text-[#14532D] underline underline-offset-2 break-all"
                      >
                        {route.fullUrl}
                      </a>
                    ) : (
                      <span className="font-mono">{route.fullUrl}</span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(route.fullUrl, route.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md border border-[#D4D6D9] bg-white hover:bg-[#F7F7F5] text-xs font-medium text-[#111315] whitespace-nowrap"
                  >
                    {copiedId === route.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                        <span>Copied URL</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>

                  {route.category === 'SEO Feed' ? (
                    <a
                      href={isSafeHref(route.slug) ? route.slug : '/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-xs font-medium text-white whitespace-nowrap"
                    >
                      <span>Open Feed</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={isSafeHref(route.slug) ? route.slug : '/'}
                      prefetch={false}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-xs font-medium text-white whitespace-nowrap"
                    >
                      <span>Visit Page</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Full-Text Meta Title & Meta Description Block */}
              <dl className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-[#ECECE8] text-sm">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-xs font-semibold text-[#373D45]">
                      Meta Title{' '}
                      <span className="font-mono tabular-nums font-normal text-[#646B73]">
                        ({route.title.length} chars)
                      </span>
                    </dt>
                    <button
                      type="button"
                      onClick={() => handleCopy(route.title, `${route.id}-title`)}
                      className="text-xs text-[#14532D] hover:underline whitespace-nowrap"
                    >
                      {copiedId === `${route.id}-title` ? 'Copied' : 'Copy Title'}
                    </button>
                  </div>
                  <dd className="text-sm font-medium text-[#111315] leading-relaxed whitespace-normal break-words">
                    {route.title}
                  </dd>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-xs font-semibold text-[#373D45]">
                      Meta Description{' '}
                      <span className="font-mono tabular-nums font-normal text-[#646B73]">
                        ({route.metaDescription.length} chars)
                      </span>
                    </dt>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(route.metaDescription, `${route.id}-desc`)
                      }
                      className="text-xs text-[#14532D] hover:underline whitespace-nowrap"
                    >
                      {copiedId === `${route.id}-desc`
                        ? 'Copied'
                        : 'Copy Description'}
                    </button>
                  </div>
                  <dd className="text-sm text-[#2B3036] leading-relaxed whitespace-normal break-words">
                    {route.metaDescription}
                  </dd>
                </div>
              </dl>

              {route.primaryKeyword && (
                <p className="text-xs text-[#525860] leading-relaxed">
                  <span className="font-semibold text-[#373D45]">
                    Primary Keyword:
                  </span>{' '}
                  {route.primaryKeyword}
                  {route.relatedKeywords &&
                    route.relatedKeywords.length > 0 && (
                      <>
                        {' '}
                        ·{' '}
                        <span className="font-semibold text-[#373D45]">
                          Related Keywords:
                        </span>{' '}
                        {route.relatedKeywords.join(', ')}
                      </>
                    )}
                </p>
              )}
            </li>
          ))}
        </ol>
      )}

      {/* Server-Backed Pagination Footer */}
      {data && data.pagination.totalPages > 1 && (
        <nav
          aria-label="Admin routes pagination"
          className="mt-8 pt-6 border-t border-[#E5E5E2] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs font-mono tabular-nums text-[#646B73]">
            Page {data.pagination.page} of {data.pagination.totalPages} ·{' '}
            {data.pagination.totalFiltered.toLocaleString('en-IN')} routes
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={loadingRoutes || data.pagination.page <= 1}
              onClick={() => {
                const next = Math.max(1, data.pagination.page - 1);
                setPage(next);
                if (token) {
                  void loadRoutes(token, {
                    category: categoryFilter,
                    search: searchQuery,
                    page: next,
                  });
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[42px] rounded-md border border-[#D4D6D9] bg-white text-xs font-medium text-[#111315] hover:border-[#14532D] hover:text-[#14532D] disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={
                loadingRoutes ||
                data.pagination.page >= data.pagination.totalPages
              }
              onClick={() => {
                const next = Math.min(
                  data.pagination.totalPages,
                  data.pagination.page + 1
                );
                setPage(next);
                if (token) {
                  void loadRoutes(token, {
                    category: categoryFilter,
                    search: searchQuery,
                    page: next,
                  });
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[42px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-xs font-medium text-white disabled:opacity-40"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
