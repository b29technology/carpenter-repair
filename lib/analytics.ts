/**
 * Client-Side Real-Time Interaction Tracking Helper
 * Dispatches click, call, WhatsApp, and form interactions to Telegram.
 */

/** Allow-listed event types (the /api/track-event route rejects anything else). */
export const TRACK_EVENT_TYPES = [
  "CALL_CLICK",
  "WHATSAPP_CLICK",
  "MODAL_OPEN",
  "FORM_INTERACTION",
  "RATE_CARD_CLICK",
] as const;

export type TrackEventType = (typeof TRACK_EVENT_TYPES)[number];

export interface TrackClickOptions {
  eventType: TrackEventType;
  buttonLabel: string;
  service?: string;
  subService?: string;
  price?: string;
  area?: string;
  additionalInfo?: string;
}

function detectDevice(): string {
  if (typeof window === "undefined") return "Server";
  const ua = navigator.userAgent;
  const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(ua);
  const width = window.innerWidth;

  if (isMobile) {
    if (/iPhone|iPad|iPod/i.test(ua)) return `Mobile (iOS / ${width}px)`;
    if (/Android/i.test(ua)) return `Mobile (Android / ${width}px)`;
    return `Mobile (${width}px)`;
  }
  return `Desktop (${width}px)`;
}

export function trackUserAction(options: TrackClickOptions): void {
  if (typeof window === "undefined") return;

  try {
    const payload = {
      ...options,
      pageUrl: window.location.href,
      pagePath: window.location.pathname,
      referrer: document.referrer || "Direct Visit",
      device: detectDevice(),
    };

    const bodyString = JSON.stringify(payload);

    // Use sendBeacon if available for guaranteed delivery when navigating to external links.
    // text/plain keeps the beacon CORS-safelisted in every browser; the route parses the JSON text.
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([bodyString], { type: "text/plain;charset=UTF-8" });
      const sent = navigator.sendBeacon("/api/track-event", blob);
      if (sent) return;
    }

    // Fallback to fetch with keepalive
    fetch("/api/track-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: bodyString,
      keepalive: true,
    }).catch((err) => {
      console.warn("[trackUserAction non-blocking error]:", err);
    });
  } catch (e) {
    // Non-blocking: never degrade user experience
    console.warn("[trackUserAction error]:", e);
  }
}

/** Google Analytics 4 event. Does nothing until NEXT_PUBLIC_GA_ID is set and gtag has loaded. */
type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function track(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!gtag) return;
  gtag("event", name, { page_path: window.location.pathname, ...params });
}
