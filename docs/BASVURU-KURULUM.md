# Başvuru kaydı kurulumu

Form `POST /api/basvuru` adresine gider. Kayıt kanalı **kuruldu ve test edildi**.

## Durum

| Bileşen | Durum |
| --- | --- |
| Google e-tablo | Hazır — `ProRide Başvurular` |
| Apps Script webhook | Yayında, `{"ok":true}` dönüyor |
| E-tablo sütunları | Tarih, Ad Soyad, E-posta, Telefon, Şehir, Eğitim, Not, KVKK, Ülke |
| E-posta bildirimi | `info@prorideprogram.com` adresine gidiyor |
| API route | Repoda hazır (`app/api/basvuru/route.ts`) |
| Ortam değişkeni | Barındırma panelinde tanımlanmalı |

E-tablo: https://docs.google.com/spreadsheets/d/1iM5-fFV2i2YJ2752n0U7-OOBGooXUNb_bw_TvzyGRag/edit

Apps Script projesi: https://script.google.com/home/projects/1s9JjHCo-QtoVuFfxVk8ZxlSZ8p-Y7a_jg-zhuQPd7pPwxRasTJD_4_9B/edit

## Yapılacak tek işlem

Barındırma panelinde (Cloudflare Pages veya mevcut barındırıcı) şu ortam değişkenini tanımla:

```
BASVURU_WEBHOOK_URL=https://script.google.com/macros/s/AKfycbydxTosOK2Vil1iLMi8im8p2DaAXOkBy1dRJ2kgazUGXPVB6vlkwX3vOZNyeHjINDZafQ/exec
```

Cloudflare Pages kullanılıyorsa: proje ayarları > Settings > Environment variables > Production ve Preview için ekle, sonra yeniden deploy et.

## Doğrulama

```bash
curl -sS -X POST https://prorideprogram.com/api/basvuru \
  -H "content-type: application/json" \
  --data '{"name":"Test Kullanici","email":"test@example.com","phone":"0555 000 00 00","city":"Bursa","module":"Teorik Çalışma","message":"deneme","kvkkConsent":true}'
```

Beklenen yanıt: `{"ok":true,"channel":"webhook"}`

Kanal tanımlı değilse `{"ok":false,"error":"delivery_not_configured"}` ve HTTP 503 döner.

## Webhook'un kendi testi

Apps Script webhook'u doğrudan test edildi:

```bash
URL="https://script.google.com/macros/s/AKfycbydxTosOK2Vil1iLMi8im8p2DaAXOkBy1dRJ2kgazUGXPVB6vlkwX3vOZNyeHjINDZafQ/exec"
curl -sS "$URL"                     # {"ok":true,"service":"proride-basvuru"}
curl -sS -X POST "$URL" -H "content-type: application/json" --data '{...}'
```

Not: Apps Script POST isteğine `302` ile `script.googleusercontent.com/macros/echo` adresine yönlendirir. `curl -L` bu yönlendirmeyi izlerken metodu GET'e çevirdiği için `405` görülebilir; bu bir hata değil, curl davranışıdır. Tarayıcıdan ve `fetch` üzerinden yapılan istekler yönlendirmeyi doğru izler.

## Apps Script kodu

```javascript
var SHEET_ID = '1iM5-fFV2i2YJ2752n0U7-OOBGooXUNb_bw_TvzyGRag';
var MAIL_TO = 'info@prorideprogram.com';

function doPost(e) {
  var body = {};
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    body = {};
  }

  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  sheet.appendRow([
    body.submittedAt || new Date().toISOString(),
    body.name || '',
    body.email || '',
    body.phone || '',
    body.city || '',
    body.module || '',
    body.message || '',
    body.kvkkConsent ? 'evet' : 'hayir',
    body.country || ''
  ]);

  try {
    MailApp.sendEmail({
      to: MAIL_TO,
      subject: 'ProRide basvuru - ' + (body.module || '') + ' - ' + (body.name || ''),
      body: [
        'Ad Soyad: ' + (body.name || ''),
        'E-posta: ' + (body.email || ''),
        'Telefon: ' + (body.phone || ''),
        'Sehir: ' + (body.city || ''),
        'Egitim: ' + (body.module || ''),
        'KVKK onayi: ' + (body.kvkkConsent ? 'evet' : 'hayir'),
        'Tarih: ' + (body.submittedAt || ''),
        '',
        body.message || '(not yok)'
      ].join('\n')
    });
  } catch (err) {
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'proride-basvuru' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

`MailApp` günlük kota ile sınırlı. Kota aşılırsa satır yine yazılır, yalnızca e-posta gitmez.

## Alternatif — Resend

E-posta doğrudan Resend üzerinden gönderilmek istenirse:

1. resend.com'da hesap aç, `prorideprogram.com` alan adını DNS kayıtlarıyla doğrula.
2. API anahtarı oluştur.
3. `RESEND_API_KEY` olarak tanımla.
4. İstersen `BASVURU_EMAIL_TO` ve `BASVURU_EMAIL_FROM` değerlerini de ayarla.

`BASVURU_WEBHOOK_URL` tanımlıysa webhook önceliklidir.
