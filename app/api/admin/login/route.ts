import { NextRequest, NextResponse } from 'next/server';
import {
  checkRateLimit,
  clearFailedAttempts,
  getAdminAuthMode,
  issueAdminSessionToken,
  recordFailedAttempt,
  verifyAdminPassword,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest) {
  const mode = getAdminAuthMode();
  if (mode === 'unclaimed') {
    return NextResponse.json(
      { error: 'Admin password has not been set up yet.' },
      { status: 400 }
    );
  }

  const clientKey = getClientKey(req);
  if (!checkRateLimit(clientKey)) {
    return NextResponse.json(
      { error: 'Too many failed attempts. Please wait 15 minutes and try again.' },
      { status: 429 }
    );
  }

  try {
    const body = (await req.json()) as { password?: unknown };
    const password =
      typeof body.password === 'string' ? body.password.trim() : '';

    if (!password) {
      return NextResponse.json(
        { error: 'Please enter the admin password.' },
        { status: 400 }
      );
    }

    if (!verifyAdminPassword(password)) {
      recordFailedAttempt(clientKey);
      return NextResponse.json(
        { error: 'Incorrect admin password.' },
        { status: 401 }
      );
    }

    clearFailedAttempts(clientKey);
    const session = issueAdminSessionToken();

    return NextResponse.json(
      {
        authenticated: true,
        token: session.token,
        expiresAt: session.expiresAt,
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid login payload.' },
      { status: 400 }
    );
  }
}
