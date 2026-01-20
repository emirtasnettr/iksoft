/**
 * Supabase Middleware Client
 * 
 * Next.js middleware'inde kullanmak için özel bir client gerekir
 * Middleware, edge runtime'da çalışır (daha hızlı ama sınırlı)
 * Cookie yönetimi burada da farklıdır
 */

import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getSupabaseAnonKey, getSupabaseUrl } from '@/lib/env';

/**
 * Middleware için Supabase client oluşturur
 * 
 * @param request - Next.js request objesi
 * @returns Supabase client ve response objesi
 */
export function createClient(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl = getSupabaseUrl();
  const supabaseAnonKey = getSupabaseAnonKey();
  const host = request.headers.get('host') || '';
  const isLocalhost =
    host.includes('localhost') ||
    host.startsWith('127.0.0.1') ||
    host.startsWith('0.0.0.0');
  const shouldUseSecureCookies = process.env.NODE_ENV === 'production' && !isLocalhost;

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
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
          // Yeni response oluştur
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          
          // Cookie'leri response'a ekle
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, {
              ...options,
              // Cookie'lerin tüm path'lerde çalışması için
              path: '/',
              // SameSite ayarı
              sameSite: 'lax' as const,
              // Secure flag (HTTPS için true, HTTP için false)
              secure: shouldUseSecureCookies,
            });
          });
        },
      },
    }
  );

  return { supabase, response };
}
