import { NextRequest, NextResponse } from 'next/server';
import { getAdminAuthMode, verifyAdminBearerToken } from '@/lib/admin-auth';
import { filterLiveSiteRoutes, getLiveSiteRoutes } from '@/lib/site-routes';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

function escapeCsvCell(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  const verification = verifyAdminBearerToken(authHeader);

  if (!verification.valid) {
    return NextResponse.json(
      { error: 'Unauthorized. Please sign in to view admin routes.' },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const exportFormat = searchParams.get('export');

  const allRoutes = getLiveSiteRoutes();
  const filtered = filterLiveSiteRoutes({ category, search });

  if (exportFormat === 'urls') {
    const body = filtered.map((r) => r.fullUrl).join('\n');
    return new NextResponse(body, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  if (exportFormat === 'csv') {
    const header = [
      'Slug',
      'Live URL',
      'Meta Title',
      'Meta Description',
      'Primary Keyword',
      'Category',
      'Status',
      'Updated At',
    ].join(',');
    const rows = filtered.map((r) =>
      [
        escapeCsvCell(r.slug),
        escapeCsvCell(r.fullUrl),
        escapeCsvCell(r.title),
        escapeCsvCell(r.metaDescription),
        escapeCsvCell(r.primaryKeyword || ''),
        escapeCsvCell(r.category),
        escapeCsvCell(r.status),
        escapeCsvCell(r.updatedAt),
      ].join(',')
    );
    return new NextResponse([header, ...rows].join('\n'), {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition':
          'attachment; filename="noida-estate-journal-routes.csv"',
        'Cache-Control': 'no-store',
      },
    });
  }

  const page = Math.max(
    1,
    Number.parseInt(searchParams.get('page') || '1', 10) || 1
  );
  const limit = Math.min(
    100,
    Math.max(10, Number.parseInt(searchParams.get('limit') || '50', 10) || 50)
  );

  const totalFiltered = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;
  const pagedRoutes = filtered.slice(start, start + limit);

  const blogCount = allRoutes.filter((r) => r.category === 'SEO Blog').length;
  const coreCount = allRoutes.filter((r) => r.category === 'Core Page').length;
  const feedCount = allRoutes.filter((r) => r.category === 'SEO Feed').length;

  return NextResponse.json(
    {
      domain: SITE_CONFIG.url,
      authMode: getAdminAuthMode(),
      summary: {
        totalRoutes: allRoutes.length,
        liveHtmlPages: blogCount + coreCount,
        blogSlugs: blogCount,
        corePages: coreCount,
        seoFeeds: feedCount,
      },
      pagination: {
        page: safePage,
        limit,
        totalFiltered,
        totalPages,
      },
      routes: pagedRoutes,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
