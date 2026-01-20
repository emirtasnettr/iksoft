import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json().catch(() => ({}));
    // Log to server console (visible in terminal logs)
    console.error('🔴 Client-side exception reported:', {
      kind: body?.kind,
      message: body?.message,
      href: body?.href,
      filename: body?.filename,
      lineno: body?.lineno,
      colno: body?.colno,
      stack: body?.stack,
      userAgent: body?.userAgent,
    });
  } catch (e) {
    console.error('🔴 Client error reporting failed:', e);
  }
  return NextResponse.json({ ok: true });
}

