"use client";

import { useState, type FormEvent } from "react";

const MODULES = [
  "Teorik Çalışma",
  "FullControl (Hakimiyet Eğitimi)",
  "RoadCraft (İleri Sürüş Teknikleri)",
  "TrailCraft (Offroad Hakimiyet)",
  "Avantajlı Paket (Teorik + FullControl + RoadCraft)",
  "Birebir Özel Ders",
  "Grup Dersi",
];

const CITIES = ["Bursa", "İstanbul", "Ankara", "İzmir", "Diğer"];

const inputClass =
  "mt-1 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/30 focus-visible:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

type Status = "idle" | "sending" | "ok" | "error";

const ERROR_TEXT: Record<string, string> = {
  validation_failed: "Lütfen zorunlu alanları eksiksiz ve doğru doldurun.",
  delivery_not_configured: "Başvuru kanalı henüz tanımlı değil. Doğrudan info@prorideprogram.com adresine yazabilirsiniz.",
  webhook_failed: "Başvuru kaydedilemedi. Lütfen tekrar deneyin veya info@prorideprogram.com adresine yazın.",
  webhook_unreachable: "Başvuru kaydedilemedi. Lütfen tekrar deneyin veya info@prorideprogram.com adresine yazın.",
  mail_failed: "Başvuru gönderilemedi. Lütfen tekrar deneyin veya info@prorideprogram.com adresine yazın.",
  mail_unreachable: "Başvuru gönderilemedi. Lütfen tekrar deneyin veya info@prorideprogram.com adresine yazın.",
};

export function BasvuruForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setErrorText("");

    try {
      const response = await fetch("/api/basvuru", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          city: data.get("city"),
          module: data.get("module"),
          message: data.get("message"),
          kvkkConsent: data.get("kvkkConsent") === "on",
          website: data.get("website"),
        }),
      });

      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (response.ok && result.ok) {
        form.reset();
        setStatus("ok");
        return;
      }

      setStatus("error");
      setErrorText(ERROR_TEXT[result.error ?? ""] ?? "Başvuru gönderilemedi. Lütfen tekrar deneyin.");
    } catch {
      setStatus("error");
      setErrorText("Bağlantı kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.");
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div>
        <label htmlFor="name" className="text-sm text-white/70">
          Ad Soyad
        </label>
        <input id="name" name="name" required placeholder="Adınız Soyadınız" className={inputClass} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm text-white/70">
          E-posta
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="ornek@email.com"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm text-white/70">
          Telefon
        </label>
        <input id="phone" name="phone" required placeholder="05XX XXX XX XX" className={inputClass} />
      </div>
      <div>
        <label htmlFor="city" className="text-sm text-white/70">
          Şehir
        </label>
        <select id="city" name="city" required defaultValue="" className={inputClass}>
          <option value="" disabled className="bg-panel">
            Seçiniz
          </option>
          {CITIES.map((city) => (
            <option key={city} value={city} className="bg-panel">
              {city}
            </option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="module" className="text-sm text-white/70">
          İlgilendiğiniz eğitim
        </label>
        <select id="module" name="module" required defaultValue="" className={inputClass}>
          <option value="" disabled className="bg-panel">
            Seçiniz
          </option>
          {MODULES.map((module) => (
            <option key={module} value={module} className="bg-panel">
              {module}
            </option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="message" className="text-sm text-white/70">
          Notunuz
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Eklemek istediğiniz bir not varsa..."
          className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/30 focus-visible:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        />
      </div>
      <label className="flex items-start gap-3 text-sm text-white/60 md:col-span-2">
        <input
          id="kvkkConsent"
          name="kvkkConsent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
        />
        <span>
          <a href="/kvkk" className="underline hover:text-white">
            KVKK Aydınlatma Metni
          </a>
          &apos;ni okudum, kişisel verilerimin başvuru kapsamında işlenmesini onaylıyorum.
        </span>
      </label>
      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Gönderiliyor..." : "Başvuru Gönder"}
        </button>
        <p
          className={`mt-3 text-xs ${status === "error" ? "text-brand" : status === "ok" ? "text-emerald-400" : "text-white/40"}`}
          role="status"
          aria-live="polite"
        >
          {status === "ok"
            ? "Başvurunuz alındı. En kısa sürede size dönüş yapacağız."
            : status === "error"
              ? errorText
              : "Bilgileriniz gizlilik kapsamında korunmaktadır."}
        </p>
      </div>
    </form>
  );
}
