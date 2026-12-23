export const runtime = "edge";

export type BasvuruPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  city?: unknown;
  module?: unknown;
  message?: unknown;
  kvkkConsent?: unknown;
  website?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\s.-]{10,20}$/;

function str(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export function methodNotAllowed(): Response {
  return json({ ok: false, error: "method_not_allowed" }, 405);
}

export async function handleBasvuru(request: Request): Promise<Response> {
  let payload: BasvuruPayload;
  try {
    payload = (await request.json()) as BasvuruPayload;
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  if (str(payload.website, 200) !== "") {
    return json({ ok: true, skipped: true }, 200);
  }

  const name = str(payload.name, 120);
  const email = str(payload.email, 160);
  const phone = str(payload.phone, 32);
  const city = str(payload.city, 80);
  const module = str(payload.module, 120);
  const message = str(payload.message, 2000);
  const kvkkConsent = payload.kvkkConsent === true || payload.kvkkConsent === "true";

  const errors: string[] = [];
  if (name.length < 3) errors.push("name");
  if (!EMAIL_RE.test(email)) errors.push("email");
  if (!PHONE_RE.test(phone)) errors.push("phone");
  if (city === "") errors.push("city");
  if (module === "") errors.push("module");
  if (!kvkkConsent) errors.push("kvkkConsent");

  if (errors.length > 0) {
    return json({ ok: false, error: "validation_failed", fields: errors }, 422);
  }

  const record = {
    name,
    email,
    phone,
    city,
    module,
    message,
    kvkkConsent,
    submittedAt: new Date().toISOString(),
    source: "prorideprogram.com",
    userAgent: request.headers.get("user-agent") ?? "",
    country: request.headers.get("cf-ipcountry") ?? "",
  };

  const webhookUrl = process.env.BASVURU_WEBHOOK_URL ?? "";
  const resendKey = process.env.RESEND_API_KEY ?? "";
  const mailTo = process.env.BASVURU_EMAIL_TO ?? "info@prorideprogram.com";
  const mailFrom = process.env.BASVURU_EMAIL_FROM ?? "ProRide Web <bildirim@prorideprogram.com>";

  if (webhookUrl !== "") {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(record),
        redirect: "follow",
      });
      if (!response.ok) {
        return json({ ok: false, error: "webhook_failed", status: response.status }, 502);
      }
      return json({ ok: true, channel: "sheets" }, 200);
    } catch {
      return json({ ok: false, error: "webhook_unreachable" }, 502);
    }
  }

  if (resendKey !== "") {
    const lines = [
      `Ad Soyad: ${name}`,
      `E-posta: ${email}`,
      `Telefon: ${phone}`,
      `Şehir: ${city}`,
      `Eğitim: ${module}`,
      `KVKK onayı: ${kvkkConsent ? "evet" : "hayır"}`,
      `Tarih: ${record.submittedAt}`,
      "",
      message === "" ? "(not yok)" : message,
    ];
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${resendKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: mailFrom,
          to: [mailTo],
          reply_to: email,
          subject: `ProRide başvuru — ${module} — ${name}`,
          text: lines.join("\n"),
        }),
      });
      if (!response.ok) {
        return json({ ok: false, error: "mail_failed", status: response.status }, 502);
      }
      return json({ ok: true, channel: "email" }, 200);
    } catch {
      return json({ ok: false, error: "mail_unreachable" }, 502);
    }
  }

  return json({ ok: false, error: "delivery_not_configured" }, 503);
}
