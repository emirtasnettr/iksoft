'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Props = {
  children: React.ReactNode;
};

type GateState =
  | { status: 'checking' }
  | { status: 'allowed' }
  | { status: 'blocked'; reason: 'NOT_IN_EVALUATION' };

export default function CandidateEvaluationGate({ children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = useMemo(() => createClient(), []);

  const [gate, setGate] = useState<GateState>({ status: 'checking' });
  const [showModal, setShowModal] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          if (!cancelled) {
            router.replace(`/auth/login?redirect=${encodeURIComponent(pathname || '/dashboard/candidate')}`);
          }
          return;
        }

        const { data: profile, error } = await supabase
          .from('profiles')
          .select('role, application_status')
          .eq('id', user.id)
          .single<{ role: string | null; application_status: string | null }>();

        if (error) {
          // Güvenli fallback: hata durumunda içerik gösterip ekstra bloklamayalım
          if (!cancelled) setGate({ status: 'allowed' });
          return;
        }

        // Sadece adaylar için gate uygula (candidate layout'ta olsak da güvenli olsun)
        if (profile?.role !== 'CANDIDATE') {
          if (!cancelled) setGate({ status: 'allowed' });
          return;
        }

        // Consultant değerlendirmeye almadıysa: NEW_APPLICATION (veya null) => blokla
        const status = profile?.application_status || 'NEW_APPLICATION';
        const isInEvaluationOrBeyond =
          status === 'EVALUATION' ||
          status === 'APPROVED' ||
          status === 'REJECTED' ||
          status === 'UPDATE_REQUIRED';

        if (!isInEvaluationOrBeyond) {
          if (!cancelled) {
            setGate({ status: 'blocked', reason: 'NOT_IN_EVALUATION' });
            setShowModal(true);
          }
          return;
        }

        if (!cancelled) setGate({ status: 'allowed' });
      } catch {
        if (!cancelled) setGate({ status: 'allowed' });
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [pathname, router, supabase]);

  async function logoutAndExit() {
    setBusy(true);
    try {
      // Server-side logout: HttpOnly cookie'leri temizler
      await fetch('/api/public/logout', { method: 'POST' }).catch(() => null);
      // Client-side cleanup (ek güvenlik)
      await supabase.auth.signOut().catch(() => null);
    } finally {
      // Full navigation: cookie temizliğinin kesin uygulanması için
      window.location.href = '/auth/login';
    }
  }

  if (gate.status === 'checking') {
    // Flash'ı engelle: gate sonucu gelene kadar içerik render etmeyelim
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="h-10 w-10 rounded-full border-4 border-gray-200 border-t-brand animate-spin" />
      </div>
    );
  }

  if (gate.status === 'blocked') {
    return (
      <>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Hesabınız değerlendiriliyor</h3>
                <button
                  onClick={logoutAndExit}
                  disabled={busy}
                  className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors disabled:opacity-60"
                  aria-label="Kapat"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="mb-6">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-sm text-gray-700 text-center">
                  Hesabınız değerlendiriliyor, onay geldiğinde size bilgi verilecektir.
                </p>
                <p className="text-xs text-gray-500 text-center mt-2">
                  Devam edebilmek için değerlendirmenin başlaması gerekmektedir.
                </p>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={logoutAndExit}
                  disabled={busy}
                  className="px-6 py-2 bg-brand text-white rounded-lg hover:bg-brand-dark transition-colors text-sm font-semibold disabled:opacity-60"
                >
                  {busy ? 'Çıkış yapılıyor...' : 'Tamam'}
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return <>{children}</>;
}

