ProRide Program — prorideprogram.com web sitesi. Next.js 15 App Router, TypeScript, Tailwind CSS 4.

## Yapı

- `app/layout.tsx` — metadata (title, description, canonical, OG, Twitter), JSON-LD enjeksiyonu, globals.css
- `app/page.tsx` — ana sayfa (hero, program, eğitimler, galeri, eğitmen, iletişim, footer)
- `app/basvuru-form.tsx` — başvuru formu (client component, gönderimde e-posta istemcisinde taslak açar)
- `app/robots.ts` — robots.txt
- `app/sitemap.ts` — sitemap.xml, 13 görsel kaydı ile
- `lib/proride-structured-data.tsx` — schema.org JSON-LD (EducationalOrganization + Person + Course)
- `next.config.ts` — 13 görsel yönlendirmesi (301) + 4 cache-control bloğu

## Yerel çalıştırma

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

`.github/workflows/deploy.yml` — `main` dalına push veya manuel tetikleme.

1. `build` işi: `npm install`, `npm run build`, `@cloudflare/next-on-pages` ile Pages çıktısı üretir, artifact olarak yükler.
2. `deploy` işi: yalnızca `CLOUDFLARE_API_TOKEN` tanımlıysa çalışır; Pages'e deploy eder, cache purge eder, canlı URL'leri doğrular.

Gerekli GitHub ayarları:

- Secret: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_ZONE_ID`
- Variable: `CLOUDFLARE_PROJECT_NAME`

## Eksikler

- `public/gallery/*` ve `public/modules/*` görselleri repoda yok; sayfa bu yolları referans ediyor.
- `public/logo-dark.jpg` ve `public/og-image.png` repoda yok.
- Başvuru formu sunucu tarafına kayıt göndermiyor; e-posta taslağı açıyor.
