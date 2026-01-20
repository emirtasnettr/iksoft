# IKSoft

IKSoft; **müşteri, danışman ve aday akışlarını** tek panelde yöneten işe alım ve operasyon platformudur.

## Başlangıç

### 1) Ortam değişkenleri

Projede `.env.local` kullanılır. Örnek ana değişkenler:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=... # sadece admin scriptleri / server-side işlemler için

# Opsiyonel
NEXT_PUBLIC_SITE_ORIGIN=https://iksoft.com.tr
```

### 2) Kurulum

```bash
npm ci
```

### 3) Geliştirme

```bash
npm run dev
```

### 4) Build / Prod

```bash
npm run build
npm start
```

## Supabase

- Veritabanı şeması: `supabase-schema.sql`
- Site ayarları kurulumu: `setup-site-settings-complete.sql` / `create-site-settings-table.sql`

