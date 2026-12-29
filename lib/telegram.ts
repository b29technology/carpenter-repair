/**
 * Telegram Bot Notification Service
 * Sends real-time lead and user action notifications to the configured Telegram chat.
 * Messages use parse_mode "HTML": every interpolated value is HTML-escaped and
 * truncated, and the whole message is capped below Telegram's 4096-char limit.
 */

import { escapeHtml } from "./escape-html";
import { priorityTier } from "@/data/priorityAreas";
import { rupeesIn, visitFeeLine } from "./booking-options";
import type { TrackEventType } from "./analytics";
import { INTERIOR_SCOPE_LABELS, type InteriorQuoteData } from "./booking-validation";

export const TELEGRAM_MAX_CHARS = 3500;

export interface BookingEventData {
  name?: string;
  phone?: string;
  area?: string;
  service?: string;
  subService?: string;
  price?: string;
  preferredDate?: string;
  preferredSlot?: string;
  propertyType?: string;
  notes?: string;
  source?: string;
  pageUrl?: string;
  pagePath?: string;
  referrer?: string;
  device?: string;
  /** Options picked in the SKU "View details" sheet (already validated). */
  options?: { name: string; price: number; qty: number }[];
}

export interface UserClickEventData {
  eventType: TrackEventType;
  buttonLabel?: string;
  pageUrl?: string;
  pagePath?: string;
  referrer?: string;
  device?: string;
  service?: string;
  subService?: string;
  price?: string;
  area?: string;
  additionalInfo?: string;
}

/** Coerce to string, truncate (before escaping, so entities are never cut), then escape. */
function field(value: unknown, max = 200, fallback = ""): string {
  let s = value === undefined || value === null ? "" : String(value);
  s = s.trim() || fallback;
  if (s.length > max) s = `${s.slice(0, max - 1)}…`;
  return escapeHtml(s);
}

function istTimestamp(): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(new Date());
}

/** Converts our HTML message to plain text (used only if it ever exceeds the cap). */
function htmlToPlainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

/**
 * Low-level function to dispatch a message to the configured Telegram chat.
 * Returns true only when Telegram accepted the message.
 */
export async function sendTelegramNotification(htmlMessage: string): Promise<boolean> {
  const token = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const chatId = (process.env.TELEGRAM_CHAT_ID || "").trim();

  if (!token || !chatId) {
    console.warn("[Telegram Service] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not configured. Skipping message dispatch.");
    return false;
  }

  let text = String(htmlMessage ?? "");
  let parseMode: "HTML" | undefined = "HTML";
  if (text.length > TELEGRAM_MAX_CHARS) {
    // Cutting HTML could leave a broken tag/entity, so fall back to plain text.
    text = htmlToPlainText(text).slice(0, TELEGRAM_MAX_CHARS - 1) + "…";
    parseMode = undefined;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        ...(parseMode ? { parse_mode: parseMode } : {}),
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      console.error("[Telegram Service Error]:", response.status, errBody.slice(0, 500));
      return false;
    }

    return true;
  } catch (error) {
    console.error("[Telegram Service Network Error]:", error);
    return false;
  }
}

/**
 * Formats a booking lead alert for Telegram.
 * Expects already-validated data (phone = 10 digits); links are built only from digits.
 */
export function buildBookingTelegramMessage(data: BookingEventData): string {
  const digits = String(data.phone ?? "").replace(/\D/g, "").slice(-10);
  const validPhone = /^[6-9]\d{9}$/.test(digits);
  const callLink = validPhone ? `tel:+91${digits}` : "";
  const waLink = validPhone ? `https://wa.me/91${digits}` : "";

  const options = Array.isArray(data.options) ? data.options.slice(0, 20) : [];
  const inr = (n: number) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
  const optionsTotal = options.reduce((sum, o) => sum + (Number(o.price) || 0) * (Number(o.qty) || 0), 0);
  const optionLines: (string | null)[] =
    options.length > 0
      ? [
          `🧾 <b>Selected options:</b>`,
          ...options.map(
            (o) =>
              `  • ${field(o.name, 100)}${Number(o.qty) > 1 ? ` ×${Number(o.qty)}` : ""} — ${escapeHtml(
                inr((Number(o.price) || 0) * (Number(o.qty) || 0))
              )}`
          ),
          `💵 <b>Estimated total:</b> <b>${escapeHtml(inr(optionsTotal))}</b> <i>(final after inspection; hardware extra)</i>`,
        ]
      : [];

  const tier = priorityTier(data.area);
  const priorityLine =
    tier === 1
      ? `⭐⭐ <b>PRIORITY AREA: send a carpenter first</b>`
      : tier === 2
        ? `⭐ <b>Premium area</b>`
        : null;

  const lines = [
    `🚨 <b>NEW CARPENTER BOOKING!</b>`,
    priorityLine,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👤 <b>Customer:</b> <code>${field(data.name, 60, "Customer")}</code>`,
    `📱 <b>Phone:</b> <code>${validPhone ? `+91 ${digits}` : "Not provided"}</code>`,
    `📍 <b>Area:</b> ${field(data.area, 100, "Hyderabad")}`,
    `🔨 <b>Service:</b> ${field(data.service, 100, "General Carpentry")}`,
    `📦 <b>Task / SKU:</b> <b>${field(data.subService, 100, "Doorstep Inspection")}</b>`,
    data.price ? `💰 <b>Estimated Rate:</b> ${field(data.price, 40)}` : null,
    ...optionLines,
    `🚪 <b>Visiting charge:</b> ${escapeHtml(visitFeeLine(options.length > 0 ? optionsTotal : rupeesIn(String(data.price ?? ""))))}`,
    `📅 <b>Date:</b> ${field(data.preferredDate, 60, "Today")}`,
    `⏰ <b>Time Slot:</b> ${field(data.preferredSlot, 60, "Immediate")}`,
    `🏠 <b>Property:</b> ${field(data.propertyType, 60, "Not specified")}`,
    `📝 <b>Notes:</b> <i>"${field(data.notes, 500, "None")}"</i>`,
    ``,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🌐 <b>Page URL:</b> <code>${field(data.pageUrl || data.pagePath, 300, "/")}</code>`,
    `🧭 <b>Referrer:</b> <code>${field(data.referrer, 300, "Direct / Internal")}</code>`,
    `📱 <b>Device:</b> ${field(data.device, 60, "Browser")}`,
    `📋 <b>Source:</b> <i>${field(data.source, 100, "Website Form")}</i>`,
    `⏱ <b>Time:</b> ${escapeHtml(istTimestamp())}`,
    ``,
    [callLink ? `📞 <a href="${callLink}">Call Customer</a>` : "", waLink ? `💬 <a href="${waLink}">WhatsApp Chat</a>` : ""]
      .filter(Boolean)
      .join(" | "),
  ];

  return lines.filter((l) => l !== null).join("\n").trim();
}

const EVENT_TITLES: Record<TrackEventType, { icon: string; title: string }> = {
  CALL_CLICK: { icon: "📞", title: "CALL BUTTON CLICKED" },
  WHATSAPP_CLICK: { icon: "💬", title: "WHATSAPP BUTTON CLICKED" },
  MODAL_OPEN: { icon: "📝", title: "BOOKING FORM OPENED" },
  FORM_INTERACTION: { icon: "🔍", title: "ACTION TRACKED" },
  RATE_CARD_CLICK: { icon: "🏷️", title: "RATE CARD BOOK NOW CLICKED" },
};

/**
 * Formats a live user interaction click alert for Telegram.
 */
export function buildClickEventTelegramMessage(data: UserClickEventData): string {
  const meta = EVENT_TITLES[data.eventType] ?? { icon: "🔍", title: "ACTION TRACKED" };

  const lines = [
    `${meta.icon} <b>LIVE TRACKING: ${meta.title}</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🔘 <b>Clicked Button:</b> <b>${field(data.buttonLabel, 120, "Action Button")}</b>`,
    `🌐 <b>Page:</b> <code>${field(data.pageUrl || data.pagePath, 300, "/")}</code>`,
    `🧭 <b>Referrer:</b> <code>${field(data.referrer, 300, "Direct")}</code>`,
    `📱 <b>Device:</b> ${field(data.device, 60, "Unknown")}`,
    data.service ? `🔨 <b>Category:</b> ${field(data.service, 100)}` : null,
    data.subService ? `📦 <b>Target SKU:</b> ${field(data.subService, 100)}` : null,
    data.price ? `💰 <b>Price:</b> ${field(data.price, 40)}` : null,
    data.area ? `📍 <b>Area:</b> ${field(data.area, 100)}` : null,
    data.additionalInfo ? `ℹ️ <b>Info:</b> ${field(data.additionalInfo, 300)}` : null,
    `⏱ <b>Time:</b> ${escapeHtml(istTimestamp())}`,
  ];

  return lines.filter((l) => l !== null).join("\n").trim();
}

/**
 * Formats an interior quote request (leadType "interior-quote") for Telegram.
 * Expects already-validated data; every value is escaped and truncated.
 */
export function buildInteriorQuoteTelegramMessage(data: InteriorQuoteData): string {
  const digits = String(data.phone ?? "").replace(/\D/g, "").slice(-10);
  const validPhone = /^[6-9]\d{9}$/.test(digits);
  const callLink = validPhone ? `tel:+91${digits}` : "";
  const waLink = validPhone ? `https://wa.me/91${digits}` : "";
  const scope = (Array.isArray(data.scope) ? data.scope : [])
    .slice(0, 15)
    .map((s) => INTERIOR_SCOPE_LABELS[s] ?? s);

  const lines = [
    `🏠 <b>NEW INTERIOR QUOTE REQUEST</b>`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👤 <b>Customer:</b> <code>${field(data.name, 60, "Customer")}</code>`,
    `📱 <b>Phone:</b> <code>${validPhone ? `+91 ${digits}` : "Not provided"}</code>`,
    `📍 <b>Area:</b> ${field(data.area, 100, "Hyderabad")}`,
    `🏢 <b>Property:</b> ${field(data.propertyType, 40)}`,
    `🪚 <b>Scope:</b> ${field(scope.join(", "), 600, "Not specified")}`,
    `🔑 <b>Possession:</b> ${field(data.possession, 60)}`,
    `🗓 <b>Timeline:</b> ${field(data.timeline, 60)}`,
    `💼 <b>Customer budget:</b> ${field(data.budget, 40, "Not specified")}`,
    `📝 <b>Message:</b> <i>"${field(data.message, 500, "None")}"</i>`,
    ``,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🌐 <b>Page URL:</b> <code>${field(data.pageUrl || data.pagePath, 300, "/")}</code>`,
    `🧭 <b>Referrer:</b> <code>${field(data.referrer, 300, "Direct / Internal")}</code>`,
    `📱 <b>Device:</b> ${field(data.device, 60, "Browser")}`,
    `📋 <b>Source:</b> <i>${field(data.source, 100, "Interior Quote Form")}</i>`,
    `⏱ <b>Time:</b> ${escapeHtml(istTimestamp())}`,
    ``,
    [callLink ? `📞 <a href="${callLink}">Call Customer</a>` : "", waLink ? `💬 <a href="${waLink}">WhatsApp Chat</a>` : ""]
      .filter(Boolean)
      .join(" | "),
  ];

  return lines.join("\n").trim();
}
