# Başvuru kaydı kurulumu

Form `POST /api/basvuru` adresine gider. Kaydın bir yere düşmesi için tek bir kanal tanımlanmalı. İki seçenek var; biri yeterli.

## Seçenek A — Google Sheets (ücretsiz, önerilen)

Kayıtlar bir Google e-tablosuna satır olarak yazılır, istersen aynı anda `info@prorideprogram.com` adresine e-posta da gider.

1. Google Drive'da yeni bir e-tablo aç, adını `ProRide Başvurular` yap.
2. İlk satıra şu başlıkları yaz: `Tarih | Ad Soyad | E-posta | Telefon | Şehir | Eğitim | Not | KVKK | Ülke`
3. E-tabloda `Uzantılar > Apps Script` aç, aşağıdaki kodu yapıştır, kaydet.
4. `Dağıt > Yeni dağıtım > Tür: Web uygulaması`, "Şu olarak çalıştır: Ben", "Erişimi olan: Herkes" seç, dağıt.
5. Çıkan Web uygulaması URL'sini kopyala (`https://script.google.com/macros/s/.../exec`).
6. Bu URL'yi barındırma panelinde `BASVURU_WEBHOOK_URL` ortam değişkeni olarak tanımla.

```javascript
function doPost(e) {
  var body = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

  sheet.appendRow([
    body.submittedAt || new Date().toISOString(),
    body.name || "",
    body.email || "",
    body.phone || "",
    body.city || "",
    body.module || "",
    body.message || "",
    body.kvkkConsent ? "evet" : "hayır",
    body.country || ""
  ]);

  MailApp.sendEmail({
    to: "info@prorideprogram.com",
    subject: "ProRide başvuru — " + (body.module || "") + " — " + (body.name || ""),
    body: [
      "Ad Soyad: " + (body.name || ""),
      "E-posta: " + (body.email || ""),
      "Telefon: " + (body.phone || ""),
      "Şehir: " + (body.city || ""),
      "Eğitim: " + (body.module || ""),
      "KVKK onayı: " + (body.kvkkConsent ? "evet" : "hayır"),
      "Tarih: " + (body.submittedAt || ""),
      "",
      body.message || "(not yok)"
    ].join("\n")
  });

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

Not: `MailApp` günlük kota ile sınırlı. Kota aşılırsa satır yine yazılır, yalnızca e-posta gitmez.

## Seçenek B — Resend ile e-posta

1. resend.com'da hesap aç, `prorideprogram.com` alan adını DNS kayıtlarıyla doğrula.
2. API anahtarı oluştur.
3. Barındırma panelinde `RESEND_API_KEY` olarak tanımla.
4. İstersen `BASVURU_EMAIL_TO` ve `BASVURU_EMAIL_FROM` değerlerini de ayarla.

## Doğrulama

Kanal tanımlandıktan sonra:

```bash
curl -sS -X POST https://prorideprogram.com/api/basvuru \
  -H "content-type: application/json" \
  --data '{"name":"Test Kullanici","email":"test@example.com","phone":"0555 000 00 00","city":"Bursa","module":"Teorik Çalışma","message":"deneme","kvkkConsent":true}'
```

Beklenen yanıt: `{"ok":true,"channel":"webhook"}` veya `{"ok":true,"channel":"email"}`.

Kanal tanımlı değilse `{"ok":false,"error":"delivery_not_configured"}` ve HTTP 503 döner.
