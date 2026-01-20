/**
 * Environment Variable Validation
 * 
 * Tüm environment variable'ları validate eder ve tip güvenliği sağlar
 */

export function getEnvVar(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable ${key} is not defined`);
  }
  return value;
}

export function getOptionalEnvVar(key: string): string | undefined {
  return process.env[key];
}

function getFirstEnvVar(keys: string[]): string {
  for (const key of keys) {
    const v = process.env[key];
    if (v) return v;
  }
  throw new Error(
    `Missing environment variable. Tried: ${keys.join(', ')}`
  );
}

// Supabase environment variables
export function getSupabaseUrl(): string {
  // IMPORTANT:
  // - In Next.js Middleware/Edge runtime, only static accesses like process.env.MY_KEY
  //   are safely injected at build time. Dynamic access like process.env[key] may be undefined.
  // - Therefore, we avoid getFirstEnvVar here and use explicit reads.
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL;
  if (url) return url;

  // Fallback: Some setups store only project ref/id. We can derive the URL.
  const projectRef =
    process.env.NEXT_PUBLIC_SUPABASE_PROJECT_ID ||
    process.env.SUPABASE_PROJECT_ID ||
    process.env.NEXT_PUBLIC_SUPABASE_PROJECT_REF ||
    process.env.SUPABASE_PROJECT_REF;

  if (projectRef) {
    return `https://${projectRef}.supabase.co`;
  }

  throw new Error(
    [
      'Missing environment variable.',
      'Tried: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_URL',
      'Also tried to infer from: NEXT_PUBLIC_SUPABASE_PROJECT_ID, SUPABASE_PROJECT_ID, NEXT_PUBLIC_SUPABASE_PROJECT_REF, SUPABASE_PROJECT_REF',
    ].join(' ')
  );
}

export function getSupabaseAnonKey(): string {
  // Supabase artık bazı projelerde "Publishable key" adını kullanabiliyor.
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY;
  if (key) return key;

  throw new Error(
    'Missing environment variable. Tried: NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_PUBLISHABLE_KEY, SUPABASE_ANON_KEY'
  );
}

export function getSupabaseServiceRoleKey(): string {
  // Supabase UI'da "Secret key" olarak da geçebilir.
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (key) return key;

  throw new Error(
    'Missing environment variable. Tried: SUPABASE_SERVICE_ROLE_KEY, SUPABASE_SECRET_KEY'
  );
}
