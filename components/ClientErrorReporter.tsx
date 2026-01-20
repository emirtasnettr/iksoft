'use client';

import { useEffect } from 'react';

type Payload = {
  kind: 'error' | 'unhandledrejection';
  message: string;
  stack?: string;
  filename?: string;
  lineno?: number;
  colno?: number;
  href?: string;
  userAgent?: string;
};

async function send(payload: Payload) {
  try {
    await fetch('/api/public/client-error', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true as any,
    });
  } catch {
    // ignore
  }
}

export default function ClientErrorReporter() {
  useEffect(() => {
    const onError = (event: ErrorEvent) => {
      const payload: Payload = {
        kind: 'error',
        message: String(event.message || 'Unknown error'),
        stack: event.error?.stack ? String(event.error.stack) : undefined,
        filename: event.filename || undefined,
        lineno: typeof event.lineno === 'number' ? event.lineno : undefined,
        colno: typeof event.colno === 'number' ? event.colno : undefined,
        href: typeof window !== 'undefined' ? window.location.href : undefined,
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
      };
      void send(payload);
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason: any = event.reason;
      const payload: Payload = {
        kind: 'unhandledrejection',
        message: String(reason?.message || reason || 'Unhandled rejection'),
        stack: reason?.stack ? String(reason.stack) : undefined,
        href: typeof window !== 'undefined' ? window.location.href : undefined,
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
      };
      void send(payload);
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onUnhandledRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
  }, []);

  return null;
}

