import { NextRequest, NextResponse } from 'next/server';
import {
  claimFirstRunAdminPassword,
  getAdminAuthMode,
  issueAdminSessionToken,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (getAdminAuthMode() !== 'unclaimed') {
    return NextResponse.json(
      { error: 'Admin password is already configured.' },
      { status: 409 }
    );
  }

  try {
    const body = (await req.json()) as { password?: unknown };
    const password =
      typeof body.password === 'string' ? body.password.trim() : '';

    if (password.length < 6 || password.length > 128) {
      return NextResponse.json(
        { error: 'Password must be between 6 and 128 characters.' },
        { status: 400 }
      );
    }

    const claimed = claimFirstRunAdminPassword(password);
    if (!claimed) {
      return NextResponse.json(
        { error: 'Admin password was already claimed.' },
        { status: 409 }
      );
    }

    const session = issueAdminSessionToken();
    return NextResponse.json(
      {
        authenticated: true,
        token: session.token,
        expiresAt: session.expiresAt,
      },
      {
        status: 201,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }
}
