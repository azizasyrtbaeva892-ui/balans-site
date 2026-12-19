/**
 * Приём заявок с сайта.
 *
 * Каналы доставки включаются переменными окружения (см. .env.example):
 *  - WhatsApp через TextMeBot (TEXTMEBOT_APIKEY + TEXTMEBOT_RECIPIENT)
 *  - WhatsApp, бесплатный вариант: CallMeBot (WHATSAPP_CALLMEBOT_PHONE + WHATSAPP_CALLMEBOT_APIKEY)
 *  - WhatsApp, официальный вариант: WhatsApp Cloud API от Meta
 *    (WHATSAPP_TOKEN + WHATSAPP_PHONE_NUMBER_ID + WHATSAPP_TO + WHATSAPP_TEMPLATE)
 *  - Telegram: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
 *  - E-mail через Resend: RESEND_API_KEY + LEAD_EMAIL_TO (+ LEAD_EMAIL_FROM)
 * Можно включить оба. Если не настроен ни один канал:
 *  - в разработке заявка печатается в консоль сервера;
 *  - в продакшене отвечаем 503, и форма предлагает написать в WhatsApp.
 *
 * Защита от спама: honeypot-поле, минимальное время заполнения,
 * ограничение частоты по IP, проверка Origin, строгая валидация полей.
 */
import { common as ruCommon } from "@/content/ru/common";
import { common as kyCommon } from "@/content/ky/common";

const MAX_PER_WINDOW = 5;
const WINDOW_MS = 10 * 60 * 1000;
const MIN_FILL_MS = 2500;

// Ограничение частоты в памяти процесса: на serverless это защита «по мере возможности».
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const allowed = (key: keyof typeof ruCommon.forms.fields) =>
  new Set([...(ruCommon.forms.fields[key] as string[]), ...(kyCommon.forms.fields[key] as string[]), ""]);

const selects = {
  business: allowed("businessOptions"),
  regime: allowed("regimeOptions"),
  vat: allowed("vatOptions"),
  staff: allowed("staffOptions"),
  ops: allowed("opsOptions"),
  ved: allowed("vedOptions"),
} as const;

const selectLabels: Record<keyof typeof selects, string> = {
  business: "Тип бизнеса",
  regime: "Налоговый режим",
  vat: "Плательщик НДС",
  staff: "Сотрудники",
  ops: "Операций в месяц",
  ved: "ВЭД / валюта",
};

type Lead = {
  form: "consult" | "offer";
  name: string;
  phone: string;
  message: string;
  page: string;
  fields: [string, string][];
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Приводит номер к международному виду. Местные номера КР (0555…, 555…) → +996555… */
function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("+")) return `+${digits}`;
  if (digits.length === 10 && digits.startsWith("0")) return `+996${digits.slice(1)}`;
  if (digits.length === 9) return `+996${digits}`;
  return `+${digits}`;
}

function validate(body: Record<string, unknown>): Lead | null {
  const form = body.form === "offer" ? "offer" : body.form === "consult" ? "consult" : null;
  const name = str(body.name, 100);
  const phone = str(body.phone, 40).replace(/[^\d+]/g, "");
  const digits = phone.replace(/\D/g, "");
  if (!form || name.length < 2 || digits.length < 9 || digits.length > 15 || body.consent !== "yes") return null;

  const fields: [string, string][] = [];
  for (const key of Object.keys(selects) as (keyof typeof selects)[]) {
    const v = str(body[key], 60);
    if (!selects[key].has(v)) return null;
    if (v) fields.push([selectLabels[key], v]);
  }
  return {
    form,
    name,
    phone: normalizePhone(phone),
    message: str(body.message, 2000),
    page: str(body.page, 120).replace(/[^\w\-/#]/g, ""),
    fields,
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(lead: Lead) {
  const title = lead.form === "offer" ? "Запрос индивидуального предложения" : "Заявка на консультацию";
  const rows: [string, string][] = [["Имя", lead.name], ["Телефон", lead.phone], ...lead.fields];
  if (lead.message) rows.push(["Сообщение", lead.message]);
  rows.push(["Страница", lead.page || "—"]);
  return { title, rows };
}

function plainText(lead: Lead) {
  const { title, rows } = render(lead);
  return `BALANS · ${title}\n\n` + rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nНаписать клиенту: https://wa.me/${lead.phone.replace(/\D/g, "")}`;
}

/** Текст передаётся в адресе запроса, поэтому ограничиваем длину (кириллица кодируется в 6 байт на символ). */
const urlText = (lead: Lead) => {
  const text = plainText(lead);
  return text.length > 1000 ? `${text.slice(0, 997)}...` : text;
};
const intlPhone = (raw: string) => `+${raw.replace(/\D/g, "")}`;

/**
 * Общая отправка для сервисов CallMeBot и TextMeBot: GET-запрос с параметрами в адресе.
 * Оба сервиса отвечают 200 и при некоторых ошибках, поэтому проверяем и текст ответа.
 */
async function sendViaGet(service: string, endpoint: string, params: Record<string, string>) {
  const url = new URL(endpoint);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  const body = await res.text();
  const ok = res.ok && !/error|invalid|not allowed|not activated|expired|disconnected/i.test(body);
  if (!ok) {
    // В логи Vercel попадает только ответ сервиса (без ключа), чтобы было понятно, что не так
    console.error(`[lead] ${service}: HTTP ${res.status}:`, body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300));
  }
  return ok;
}

/**
 * WhatsApp через TextMeBot (textmebot.com): сообщение уходит С вашего подключённого
 * номера WhatsApp на номер TEXTMEBOT_RECIPIENT. Ключ приходит на e-mail при регистрации.
 */
async function sendWhatsAppTextMeBot(lead: Lead) {
  const apikey = process.env.TEXTMEBOT_APIKEY?.trim();
  const recipient = process.env.TEXTMEBOT_RECIPIENT;
  if (!apikey || !recipient) return null;
  return sendViaGet("TextMeBot", "https://api.textmebot.com/send.php", {
    recipient: intlPhone(recipient),
    apikey,
    text: urlText(lead),
  });
}

/** WhatsApp через CallMeBot: сообщения приходят на ваш номер от бота CallMeBot. */
async function sendWhatsAppCallMeBot(lead: Lead) {
  const phone = process.env.WHATSAPP_CALLMEBOT_PHONE;
  const apikey = process.env.WHATSAPP_CALLMEBOT_APIKEY?.trim();
  if (!phone || !apikey) return null;
  // По документации CallMeBot номер передаётся с кодом страны и «+», например +996506290929
  return sendViaGet("CallMeBot", "https://api.callmebot.com/whatsapp.php", {
    phone: intlPhone(phone),
    text: urlText(lead),
    apikey,
  });
}

/**
 * Официальный WhatsApp Cloud API (Meta). Уведомление компании отправляется шаблоном
 * (утверждается в WhatsApp Manager) с одним параметром {{1}} = текст заявки.
 * Номер-отправитель должен быть отдельным номером, зарегистрированным в Cloud API.
 */
async function sendWhatsAppCloud(lead: Lead) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const to = process.env.WHATSAPP_TO;
  const template = process.env.WHATSAPP_TEMPLATE;
  if (!token || !phoneId || !to || !template) return null;
  const { title, rows } = render(lead);
  // В параметрах шаблона Meta запрещает переносы строк, поэтому одна строка
  const param = `${title}. ` + rows.map(([k, v]) => `${k}: ${v.replace(/\s+/g, " ")}`).join("; ");
  const version = process.env.WHATSAPP_API_VERSION || "v23.0";
  const res = await fetch(`https://graph.facebook.com/${version}/${phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: to.replace(/[^\d]/g, ""),
      type: "template",
      template: {
        name: template,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "ru" },
        components: [{ type: "body", parameters: [{ type: "text", text: param.slice(0, 1000) }] }],
      },
    }),
    signal: AbortSignal.timeout(10000),
  });
  return res.ok;
}

async function sendTelegram(lead: Lead) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return null;
  const { title, rows } = render(lead);
  const wa = `https://wa.me/${lead.phone.replace(/\D/g, "")}`;
  const text =
    `<b>BALANS · ${esc(title)}</b>\n\n` +
    rows.map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`).join("\n") +
    `\n\n<a href="${wa}">Написать в WhatsApp</a>`;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok;
}

async function sendEmail(lead: Lead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL_TO;
  if (!key || !to) return null;
  const from = process.env.LEAD_EMAIL_FROM || "BALANS <onboarding@resend.dev>";
  const { title, rows } = render(lead);
  const html =
    `<h2 style="font-family:sans-serif;color:#0f2747">${esc(title)}</h2><table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">` +
    rows.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#687083;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`).join("") +
    `</table>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject: `BALANS: ${title} — ${lead.name}`,
      html,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
    signal: AbortSignal.timeout(8000),
  });
  return res.ok;
}

const json = (data: unknown, status = 200) => Response.json(data, { status });

export async function POST(request: Request) {
  // Запросы только со своего сайта
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json({ ok: false }, 403);

  const len = Number(request.headers.get("content-length") || 0);
  if (len > 10_000) return json({ ok: false }, 413);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false }, 400);
  }
  if (!body || typeof body !== "object") return json({ ok: false }, 400);

  // Боты: заполнили скрытое поле или отправили слишком быстро. Отвечаем «ок», но ничего не отправляем.
  const elapsed = Number(body.elapsed);
  if (str(body.website, 200) || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return json({ ok: true });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (rateLimited(ip, Date.now())) return json({ ok: false, error: "rate_limited" }, 429);

  const lead = validate(body);
  if (!lead) return json({ ok: false, error: "invalid" }, 422);

  const results = await Promise.allSettled([
    sendWhatsAppTextMeBot(lead),
    sendWhatsAppCallMeBot(lead),
    sendWhatsAppCloud(lead),
    sendTelegram(lead),
    sendEmail(lead),
  ]);
  const values = results.map((r) => (r.status === "fulfilled" ? r.value : false));
  const configured = values.filter((v) => v !== null);

  if (configured.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[lead] Каналы доставки не настроены, заявка (только в разработке):", render(lead));
      return json({ ok: true, delivered: "console" });
    }
    console.error("[lead] Не настроен ни один канал доставки заявок (TEXTMEBOT_*, WHATSAPP_*, TELEGRAM_* или RESEND_*)");
    return json({ ok: false, error: "not_configured" }, 503);
  }
  if (!configured.some(Boolean)) {
    console.error("[lead] Не удалось доставить заявку ни в один канал", results);
    return json({ ok: false, error: "delivery_failed" }, 502);
  }
  return json({ ok: true });
}
