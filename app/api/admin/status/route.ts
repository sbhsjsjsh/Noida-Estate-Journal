import { NextResponse } from 'next/server';
import { getAdminAuthMode } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const mode = getAdminAuthMode();
  return NextResponse.json(
    { mode },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
