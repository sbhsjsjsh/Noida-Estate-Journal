import { NextRequest, NextResponse } from 'next/server';
import { revokeAdminToken } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  revokeAdminToken(authHeader);

  return NextResponse.json(
    { signedOut: true },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
