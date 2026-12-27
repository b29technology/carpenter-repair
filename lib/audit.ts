import { headers } from "next/headers";
import { execute } from "@/lib/db";
import { adminSessionId } from "@/lib/admin-auth";

/**
 * Audit trail: who did what, from which device/IP/city, and what changed.
 * Never throws: a logging failure must not block the real action.
 */

export type AuditActor = "admin" | "website" | "customer" | "system";

export interface AuditEntry {
  action: string; // e.g. "lead.update"
  entity?: "lead" | "expense" | "carpenter" | "review" | "session" | "demo";
  entityId?: number | null;
  summary: string;
  details?: unknown; // before/after, deleted snapshot, …
  actor?: AuditActor;
  /** For login: the new session id (the cookie is not readable yet in the same request). */
  sessionId?: string | null;
}

/** "Chrome on Android (SM-S918B)" style label from a user agent. */
export function deviceLabel(ua: string): string {
  if (!ua) return "Unknown device";
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\/|Opera/.test(ua)
      ? "Opera"
      : /SamsungBrowser/.test(ua)
        ? "Samsung Internet"
        : /CriOS|Chrome\//.test(ua)
          ? "Chrome"
          : /FxiOS|Firefox\//.test(ua)
            ? "Firefox"
            : /Safari\//.test(ua)
              ? "Safari"
              : "Browser";
  let os = "Unknown OS";
  let model = "";
  const android = ua.match(/Android [\d.]+;\s*([^;)]+)/);
  if (/iPhone/.test(ua)) os = "iPhone";
  else if (/iPad/.test(ua)) os = "iPad";
  else if (/Android/.test(ua)) {
    os = "Android";
    model = android?.[1]?.replace(/Build\/.*/, "").trim() ?? "";
    if (model === "K") model = ""; // reduced UA hides the model
  } else if (/Windows/.test(ua)) os = "Windows";
  else if (/Mac OS X/.test(ua)) os = "Mac";
  else if (/Linux/.test(ua)) os = "Linux";
  return `${browser} on ${os}${model ? ` (${model})` : ""}`.slice(0, 120);
}

function decode(v: string | null): string {
  if (!v) return "";
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

export async function audit(entry: AuditEntry): Promise<void> {
  try {
    const h = await headers();
    const ua = (h.get("user-agent") ?? "").slice(0, 400);
    const ip = (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "").trim().slice(0, 64);
    const location = [decode(h.get("x-vercel-ip-city")), decode(h.get("x-vercel-ip-country-region")), h.get("x-vercel-ip-country") ?? ""]
      .filter(Boolean)
      .join(", ")
      .slice(0, 120);
    const actor = entry.actor ?? "admin";
    const sid = entry.sessionId !== undefined ? entry.sessionId : actor === "admin" ? await adminSessionId() : null;
    let details: string | null = null;
    if (entry.details !== undefined) {
      details = JSON.stringify(entry.details);
      if (details.length > 60_000) details = details.slice(0, 60_000);
    }
    await execute(
      `INSERT INTO audit_log (actor, action, entity, entity_id, summary, details, session_id, ip, location, device, user_agent)
       VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [
        actor,
        entry.action.slice(0, 40),
        entry.entity ?? null,
        entry.entityId ?? null,
        entry.summary.slice(0, 300),
        details,
        sid,
        ip || null,
        location || null,
        deviceLabel(ua),
        ua || null,
      ]
    );
  } catch (err) {
    console.error("[audit] failed:", err);
  }
}

/** Field-by-field difference between two rows: { field: [before, after] } for changed fields only. */
export function diff(
  before: Record<string, unknown>,
  after: Record<string, unknown>
): Record<string, [unknown, unknown]> {
  const out: Record<string, [unknown, unknown]> = {};
  for (const k of Object.keys(after)) {
    const a = before[k] ?? null;
    const b = after[k] ?? null;
    if (String(a ?? "") !== String(b ?? "")) out[k] = [a, b];
  }
  return out;
}
