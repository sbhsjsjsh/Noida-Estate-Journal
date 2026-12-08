import { NextRequest, NextResponse } from 'next/server';

interface EnquiryPayload {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  propertyType?: unknown;
  sector?: unknown;
  budget?: unknown;
  notes?: unknown;
  sourceSlug?: unknown;
}

const PHONE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EnquiryPayload;

    const fullName =
      typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phoneRaw = typeof body.phone === 'string' ? body.phone.trim() : '';
    const phoneCompact = phoneRaw.replace(/[\s()-]/g, '');
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const propertyType =
      typeof body.propertyType === 'string' ? body.propertyType.trim() : '';
    const sector = typeof body.sector === 'string' ? body.sector.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const notes =
      typeof body.notes === 'string' ? body.notes.trim().slice(0, 600) : '';
    const sourceSlug =
      typeof body.sourceSlug === 'string'
        ? body.sourceSlug.trim().slice(0, 160)
        : 'direct';

    if (fullName.length < 2 || fullName.length > 80) {
      return NextResponse.json(
        { error: 'Please enter your full name (2 to 80 characters).' },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(phoneCompact)) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit Indian mobile number.' },
        { status: 400 }
      );
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address or leave it blank.' },
        { status: 400 }
      );
    }

    if (!propertyType || !sector || !budget) {
      return NextResponse.json(
        { error: 'Please select property type, sector, and budget range.' },
        { status: 400 }
      );
    }

    const referenceId = `NEJ-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json(
      {
        success: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          fullName,
          propertyType,
          sector,
          budget,
          sourceSlug,
          hasNotes: Boolean(notes),
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid enquiry payload. Please verify your details and try again.' },
      { status: 400 }
    );
  }
}
