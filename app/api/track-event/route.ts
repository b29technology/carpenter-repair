import { NextResponse } from "next/server";
import { buildClickEventTelegramMessage, sendTelegramNotification, type UserClickEventData } from "@/lib/telegram";
import { TRACK_EVENT_TYPES, type TrackEventType } from "@/lib/analytics";
import { createRateLimiter, getClientIp, isAllowedOrigin } from "@/lib/request-guard";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 4_000;
// Requests per IP (per server instance — best effort on serverless).
const requestLimiter = createRateLimiter(30, 10 * 60 * 1000);
// Telegram alerts: at most 1 per IP per event type per minute.
const telegramThrottle = createRateLimiter(1, 60 * 1000);

function text(value: unknown, max: number): string | undefined {
  if (typeof value !== "string" && typeof value !== "number") return undefined;
  const s = String(value).replace(/[\u0000-\u001F\u007F]/g, " ").trim();
  if (!s) return undefined;
  return s.length > max ? s.slice(0, max) : s;
}

function isEventType(value: unknown): value is TrackEventType {
  return typeof value === "string" && (TRACK_EVENT_TYPES as readonly string[]).includes(value);
}

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request.headers)) {
      return NextResponse.json({ ok: false, error: "Request not allowed." }, { status: 403 });
    }

    const ip = getClientIp(request.headers);
    if (!requestLimiter.hit(ip)) {
      return NextResponse.json({ ok: false, error: "Too many requests." }, { status: 429 });
    }

    if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
    }
    // Beacons arrive as text/plain, fetch as application/json — parse the text either way.
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
    }

    let raw: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
      raw = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid event." }, { status: 400 });
    }

    if (!isEventType(raw.eventType)) {
      return NextResponse.json({ ok: false, error: "Invalid event." }, { status: 400 });
    }

    const data: UserClickEventData = {
      eventType: raw.eventType,
      buttonLabel: text(raw.buttonLabel, 120),
      pageUrl: text(raw.pageUrl, 300),
      pagePath: text(raw.pagePath, 200),
      referrer: text(raw.referrer, 300),
      device: text(raw.device, 60),
      service: text(raw.service, 100),
      subService: text(raw.subService, 100),
      price: text(raw.price, 40),
      area: text(raw.area, 100),
      additionalInfo: text(raw.additionalInfo, 300),
    };

    let delivered = false;
    if (telegramThrottle.hit(`${ip}|${data.eventType}`)) {
      delivered = await sendTelegramNotification(buildClickEventTelegramMessage(data));
    }

    return NextResponse.json({ ok: true, delivered });
  } catch (error) {
    console.error("[track-event error]:", error);
    return NextResponse.json({ ok: false, error: "Tracking error." }, { status: 500 });
  }
}
