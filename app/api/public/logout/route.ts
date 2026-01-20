/**
 * Public Logout API
 *
 * SSR cookie'ler HttpOnly olabildiği için client-side signOut her zaman yeterli olmuyor.
 * Bu endpoint server-side signOut yaparak auth cookie'lerini temizler.
 */

import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { getSupabaseAnonKey, getSupabaseUrl } from '@/lib/env';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const host = request.headers.get('host') || '';
    const isLocalhost =
      host.includes('localhost') ||
      host.startsWith('127.0.0.1') ||
      host.startsWith('0.0.0.0');
    const shouldUseSecureCookies = process.env.NODE_ENV === 'production' && !isLocalhost;

    let response = NextResponse.json({ ok: true });

    const supabase = createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(
          cookiesToSet: {
            name: string;
            value: string;
            options?: Parameters<typeof response.cookies.set>[2];
          }[]
        ) {
          response = NextResponse.json({ ok: true });
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, {
              ...options,
              path: '/',
              sameSite: 'lax',
              secure: shouldUseSecureCookies,
            });
          });
        },
      },
    });

    // Cookie'lerden session okuyup revoke + cookie temizliği yapar
    await supabase.auth.signOut();

    return NextResponse.json({ ok: true }, { headers: response.headers });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Sunucu hatası';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

