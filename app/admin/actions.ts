"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { ADMIN_COOKIE, newSessionValue, passwordMatches, requireAdmin } from "@/lib/admin-auth";
import { execute, query } from "@/lib/db";
import { createRateLimiter, getClientIp } from "@/lib/request-guard";
import {
  createLead,
  EXPENSE_KINDS,
  isKey,
  isYmd,
  LEAD_SOURCES,
  LEAD_STATUSES,
  PAYMENT_MODES,
  deleteDemoData,
  loadDemoData,
} from "@/lib/leads";
import { CUSTOMER_REVIEWS_TAG } from "@/lib/customer-reviews";

/* ---------- form helpers ---------- */

function str(fd: FormData, key: string, max: number): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function orNull(v: string): string | null {
  return v === "" ? null : v;
}

function int(fd: FormData, key: string, min: number, max: number): number {
  const n = Number(str(fd, key, 12).replace(/[,₹\s]/g, ""));
  if (!Number.isFinite(n)) return 0;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function id(fd: FormData, key = "id"): number {
  const n = int(fd, key, 0, 2_000_000_000);
  if (n <= 0) throw new Error("Invalid id");
  return n;
}

/** Keeps the last 10 digits; Indian mobile numbers start with 6-9. */
function phone(fd: FormData, key = "phone"): string | null {
  const digits = str(fd, key, 20).replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function carpenterId(fd: FormData): number | null {
  const n = int(fd, "carpenter_id", 0, 2_000_000_000);
  return n > 0 ? n : null;
}

/* ---------- login ---------- */

const loginLimiter = createRateLimiter(8, 15 * 60 * 1000);

export async function loginAction(formData: FormData) {
  const ip = getClientIp(await headers());
  if (!loginLimiter.hit(ip)) redirect("/admin/login?e=wait");
  const password = str(formData, "password", 200);
  if (!passwordMatches(password)) redirect("/admin/login?e=1");
  const { value, maxAge } = newSessionValue();
  (await cookies()).set(ADMIN_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
  redirect("/admin");
}

export async function logoutAction() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

/* ---------- leads ---------- */

export async function createLeadAction(formData: FormData) {
  await requireAdmin();
  const name = str(formData, "name", 80);
  const mobile = phone(formData);
  if (!name || !mobile) redirect("/admin/leads/new?e=1");
  const source = str(formData, "source", 20);
  const visitDate = str(formData, "visit_date", 10);
  const carpenter = carpenterId(formData);
  const newId = await createLead({
    source: isKey(LEAD_SOURCES, source) ? source : "call",
    lead_type: str(formData, "lead_type", 20) === "interior" ? "interior" : "repair",
    name,
    phone: mobile,
    area: orNull(str(formData, "area", 100)),
    address: orNull(str(formData, "address", 300)),
    service: orNull(str(formData, "service", 150)),
    sub_service: orNull(str(formData, "sub_service", 200)),
    est_price: orNull(str(formData, "est_price", 60)),
    visit_date: isYmd(visitDate) ? visitDate : null,
    visit_slot: orNull(str(formData, "visit_slot", 60)),
    customer_notes: orNull(str(formData, "customer_notes", 2000)),
    carpenter_id: carpenter,
    status: isYmd(visitDate) || carpenter ? "scheduled" : "new",
  });
  revalidatePath("/admin");
  redirect(`/admin/leads/${newId}?saved=1`);
}

export async function updateLeadAction(formData: FormData) {
  await requireAdmin();
  const leadId = id(formData);
  const status = str(formData, "status", 20);
  const payment = str(formData, "payment_mode", 20);
  const visitDate = str(formData, "visit_date", 10);
  const mobile = phone(formData);
  const name = str(formData, "name", 80);
  if (!name || !mobile) redirect(`/admin/leads/${leadId}?e=1`);

  await execute(
    `UPDATE leads SET name=?, phone=?, area=?, address=?, service=?, sub_service=?,
       visit_date=?, visit_slot=?, carpenter_id=?, status=?, status_reason=?,
       amount_charged=?, amount_received=?, payment_mode=?, work_done=?, admin_notes=?
     WHERE id=?`,
    [
      name,
      mobile,
      orNull(str(formData, "area", 100)),
      orNull(str(formData, "address", 300)),
      orNull(str(formData, "service", 150)),
      orNull(str(formData, "sub_service", 200)),
      isYmd(visitDate) ? visitDate : null,
      orNull(str(formData, "visit_slot", 60)),
      carpenterId(formData),
      isKey(LEAD_STATUSES, status) ? status : "new",
      orNull(str(formData, "status_reason", 200)),
      int(formData, "amount_charged", 0, 10_000_000),
      int(formData, "amount_received", 0, 10_000_000),
      isKey(PAYMENT_MODES, payment) ? payment : null,
      orNull(str(formData, "work_done", 2000)),
      orNull(str(formData, "admin_notes", 2000)),
      leadId,
    ]
  );
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${leadId}?saved=1`);
}

export async function addExpenseAction(formData: FormData) {
  await requireAdmin();
  const leadId = id(formData, "lead_id");
  const kind = str(formData, "kind", 20);
  const item = str(formData, "item", 120);
  const amount = int(formData, "amount", 0, 10_000_000);
  if (!item || amount <= 0) redirect(`/admin/leads/${leadId}?e=exp#expenses`);
  await execute("INSERT INTO lead_expenses (lead_id, kind, item, qty, amount) VALUES (?,?,?,?,?)", [
    leadId,
    isKey(EXPENSE_KINDS, kind) ? kind : "material",
    item,
    int(formData, "qty", 1, 10_000) || 1,
    amount,
  ]);
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${leadId}#expenses`);
}

export async function deleteExpenseAction(formData: FormData) {
  await requireAdmin();
  const leadId = id(formData, "lead_id");
  await execute("DELETE FROM lead_expenses WHERE id = ? AND lead_id = ?", [id(formData), leadId]);
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${leadId}#expenses`);
}

/* ---------- carpenters ---------- */

export async function addCarpenterAction(formData: FormData) {
  await requireAdmin();
  const name = str(formData, "name", 80);
  if (!name) redirect("/admin/carpenters?e=1");
  const raw = str(formData, "phone", 20);
  await execute("INSERT INTO carpenters (name, phone) VALUES (?, ?)", [name, raw ? phone(formData) : null]);
  revalidatePath("/admin", "layout");
  redirect("/admin/carpenters");
}

export async function toggleCarpenterAction(formData: FormData) {
  await requireAdmin();
  await execute("UPDATE carpenters SET active = 1 - active WHERE id = ?", [id(formData)]);
  revalidatePath("/admin", "layout");
  redirect("/admin/carpenters");
}

/* ---------- reviews ---------- */

export async function setReviewStatusAction(formData: FormData) {
  await requireAdmin();
  const status = str(formData, "status", 20);
  if (!["approved", "rejected", "pending"].includes(status)) throw new Error("Invalid status");
  const reviewId = id(formData);
  if (status === "approved") {
    // Demo reviews must never reach the public website.
    const [row] = await query<{ source: string }>(
      "SELECT l.source FROM reviews r JOIN leads l ON l.id = r.lead_id WHERE r.id = ?",
      [reviewId]
    );
    if (row?.source === "demo") redirect("/admin/reviews?e=demo");
  }
  await execute("UPDATE reviews SET status = ? WHERE id = ?", [status, reviewId]);
  revalidateTag(CUSTOMER_REVIEWS_TAG, "max");
  revalidatePath("/admin/reviews");
  redirect("/admin/reviews");
}

/* ---------- demo data ---------- */

export async function loadDemoAction() {
  await requireAdmin();
  await loadDemoData();
  revalidatePath("/admin", "layout");
  redirect("/admin?demo=loaded");
}

export async function deleteDemoAction() {
  await requireAdmin();
  await deleteDemoData();
  revalidatePath("/admin", "layout");
  redirect("/admin?demo=deleted");
}
