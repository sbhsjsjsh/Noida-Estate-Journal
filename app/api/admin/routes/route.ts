import { NextRequest, NextResponse } from 'next/server';
import { getAdminAuthMode, verifyAdminBearerToken } from '@/lib/admin-auth';
import { getLiveSiteRoutes } from '@/lib/site-routes';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  const verification = verifyAdminBearerToken(authHeader);

  if (!verification.valid) {
    return NextResponse.json(
      { error: 'Unauthorized. Please sign in to view admin routes.' },
      { status: 401 }
    );
  }

  const routes = getLiveSiteRoutes();
  const blogCount = routes.filter((r) => r.category === 'SEO Blog').length;
  const coreCount = routes.filter((r) => r.category === 'Core Page').length;
  const feedCount = routes.filter((r) => r.category === 'SEO Feed').length;

  return NextResponse.json(
    {
      domain: SITE_CONFIG.url,
      authMode: getAdminAuthMode(),
      summary: {
        totalRoutes: routes.length,
        liveHtmlPages: blogCount + coreCount,
        blogSlugs: blogCount,
        corePages: coreCount,
        seoFeeds: feedCount,
      },
      routes,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
