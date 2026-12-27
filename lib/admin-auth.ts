import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * One-password admin login. ADMIN_PASSWORD lives in the Vercel env.
 * The cookie holds "<expiry>.<sessionId>.<hmac>", signed with a key derived
 * from the password, so changing the password logs every device out. The
 * session id lets the audit log tell devices/logins apart.
 */

export const ADMIN_COOKIE = "cr_admin";
const SESSION_DAYS = 30;

function key(): Buffer | null {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || pw.length < 8) return null;
  return createHash("sha256").update(`cr-admin:${process.env.ADMIN_SECRET ?? ""}:${pw}`).digest();
}

function sign(exp: string, k: Buffer): string {
  return createHmac("sha256", k).update(exp).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function adminEnabled(): boolean {
  return key() !== null;
}

export function passwordMatches(input: string): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || pw.length < 8) return false;
  return safeEqual(input, pw);
}

export function newSessionValue(): { value: string; maxAge: number; sessionId: string } {
  const k = key();
  if (!k) throw new Error("ADMIN_PASSWORD is not set");
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  const exp = String(Math.floor(Date.now() / 1000) + maxAge);
  const sessionId = randomBytes(6).toString("hex"); // 12 chars
  return { value: `${exp}.${sessionId}.${sign(`${exp}.${sessionId}`, k)}`, maxAge, sessionId };
}

/** The signed-in session id, or null when not signed in. */
export async function adminSessionId(): Promise<string | null> {
  const k = key();
  if (!k) return null;
  const raw = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!raw) return null;
  const [exp, sid, mac] = raw.split(".");
  if (!exp || !sid || !mac || !/^\d+$/.test(exp) || !/^[a-f0-9]{12}$/.test(sid)) return null;
  if (Number(exp) < Date.now() / 1000) return null;
  return safeEqual(mac, sign(`${exp}.${sid}`, k)) ? sid : null;
}

export async function isAdmin(): Promise<boolean> {
  return (await adminSessionId()) !== null;
}

/** Call at the top of every admin page and admin server action. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}
