/**
 * Public Login API
 *
 * Neden gerekli?
 * Client-side signIn bazen cookie'yi middleware'in okuyacağı şekilde set etmeyebiliyor.
 * Bu endpoint server-side signIn yapıp Set-Cookie header'larını NextResponse'a yazdığı için
 * /dashboard'a gidince middleware kullanıcıyı kesin görür (redirect loop biter).
 */

import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { getSupabaseAnonKey, getSupabaseUrl } from '@/lib/env';

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json().catch(() => ({}));
    const email = String(body?.email ?? '').trim().toLowerCase();
    const password = String(body?.password ?? '');

    if (!isValidEmail(email) || password.length < 1) {
      return NextResponse.json({ error: 'E-posta ve şifre gereklidir' }, { status: 400 });
    }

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
          // set-cookie yazabilmek için yeni response üret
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

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data?.user || !data?.session) {
      return NextResponse.json(
        { error: error?.message || 'Invalid login credentials' },
        { status: 401 }
      );
    }

    const role = (data.user.user_metadata?.role || data.user.app_metadata?.role || null) as
      | 'ADMIN'
      | 'CONSULTANT'
      | 'MIDDLEMAN'
      | 'CANDIDATE'
      | 'CUSTOMER'
      | null;

    return NextResponse.json({
      ok: true,
      role,
      user: { id: data.user.id, email: data.user.email },
    }, { headers: response.headers });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Sunucu hatası';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

