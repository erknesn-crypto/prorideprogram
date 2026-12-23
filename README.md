ProRide Program — prorideprogram.com web sitesi. Next.js 15 App Router, TypeScript, Tailwind CSS 4.

## Yapı

- `app/layout.tsx` — metadata (title, description, canonical, OG, Twitter), JSON-LD enjeksiyonu, globals.css
- `app/page.tsx` — ana sayfa (hero, program, eğitimler, galeri, eğitmen, iletişim, footer)
- `app/basvuru-form.tsx` — başvuru formu (client component, `/api/contact` adresine POST eder)
- `app/api/contact/route.ts` — başvuruyu doğrular, Google Sheets'e ve e-postaya iletir (edge runtime)
- `app/api/basvuru/route.ts` — aynı işleyiciyi kullanan geriye dönük uyumlu yol
- `lib/basvuru-kaydet.ts` — ortak doğrulama ve iletim mantığı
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

## Başvuru formu

Form `POST /api/contact` adresine JSON gönderir. Sunucu tarafı önce doğrular (ad, e-posta, telefon, şehir, eğitim, KVKK onayı, gizli honeypot alanı), sonra kaydı şu sırayla iletir:

1. `BASVURU_WEBHOOK_URL` tanımlıysa kaydı bu adrese JSON olarak POST eder (Google Sheets + e-posta).
2. `RESEND_API_KEY` tanımlıysa kaydı e-posta olarak gönderir.
3. İkisi de yoksa `503 delivery_not_configured` döner ve form kullanıcıya bilgi verir.

Ayrıntılı kurulum: `docs/BASVURU-KURULUM.md`

### Ortam değişkenleri

| Değişken | Zorunlu | Açıklama |
| --- | --- | --- |
| `BASVURU_WEBHOOK_URL` | Biri zorunlu | Kaydı alacak HTTPS adresi (Google Apps Script Web App, Zapier, Make, kendi API'niz) |
| `RESEND_API_KEY` | Biri zorunlu | Resend üzerinden e-posta gönderimi için API anahtarı |
| `BASVURU_EMAIL_TO` | Hayır | Bildirimin gideceği adres, varsayılan `info@prorideprogram.com` |
| `BASVURU_EMAIL_FROM` | Hayır | Gönderen adresi, varsayılan `ProRide Web <bildirim@prorideprogram.com>` |

Değerler repoya yazılmaz; GitHub Secrets veya barındırma panelinin ortam değişkenleri bölümünde tutulur.

### Webhook kaydının gövdesi

```json
{
  "name": "Ad Soyad",
  "email": "ornek@email.com",
  "phone": "05XX XXX XX XX",
  "city": "Bursa",
  "module": "FullControl (Hakimiyet Eğitimi)",
  "message": "not",
  "kvkkConsent": true,
  "submittedAt": "2026-12-24T09:00:00.000Z",
  "source": "prorideprogram.com",
  "userAgent": "...",
  "country": "TR"
}
```

## Deploy

`.github/workflows/deploy.yml` — `main` dalına push veya manuel tetikleme.

1. `build` işi: `npm install`, `npm run build`, `@cloudflare/next-on-pages` ile Pages çıktısı üretir, artifact olarak yükler.
2. `deploy` işi: yalnızca `CLOUDFLARE_API_TOKEN` tanımlıysa çalışır; Pages'e deploy eder, cache purge eder, canlı URL'leri doğrular.

Gerekli GitHub ayarları:

- Secret: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_ZONE_ID`
- Variable: `CLOUDFLARE_PROJECT_NAME`, `BASVURU_WEBHOOK_URL`

## Eksikler

- `public/gallery/*` ve `public/modules/*` görselleri repoda yok; sayfa bu yolları referans ediyor.
- `public/logo-dark.jpg` ve `public/og-image.png` repoda yok.
- Canlı site `/api/contact` uç noktası Abacus.AI barındırmasında; kaynağı bu repoda değil.
