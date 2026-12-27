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
import { audit, diff } from "@/lib/audit";
import { FIELD_LABELS } from "@/lib/audit-labels";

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
  if (!loginLimiter.hit(ip)) {
    await audit({ action: "login.blocked", entity: "session", summary: "Login blocked: too many tries", actor: "system", sessionId: null });
    redirect("/admin/login?e=wait");
  }
  const password = str(formData, "password", 200);
  if (!passwordMatches(password)) {
    await audit({ action: "login.failed", entity: "session", summary: "Wrong admin password entered", actor: "system", sessionId: null });
    redirect("/admin/login?e=1");
  }
  const { value, maxAge, sessionId } = newSessionValue();
  (await cookies()).set(ADMIN_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
  await audit({ action: "login", entity: "session", summary: "Admin logged in", sessionId });
  redirect("/admin");
}

export async function logoutAction() {
  await audit({ action: "logout", entity: "session", summary: "Admin logged out" });
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

/* ---------- leads ---------- */

async function leadRow(leadId: number): Promise<Record<string, unknown> | null> {
  const [row] = await query<Record<string, unknown>>(
    `SELECT l.*, c.name AS carpenter_name FROM leads l LEFT JOIN carpenters c ON c.id = l.carpenter_id WHERE l.id = ?`,
    [leadId]
  );
  return row ?? null;
}

async function carpenterName(cid: number | null): Promise<string | null> {
  if (!cid) return null;
  const [row] = await query<{ name: string }>("SELECT name FROM carpenters WHERE id = ?", [cid]);
  return row?.name ?? null;
}

export async function createLeadAction(formData: FormData) {
  await requireAdmin();
  const name = str(formData, "name", 80);
  const mobile = phone(formData);
  if (!name || !mobile) redirect("/admin/leads/new?e=1");
  const source = str(formData, "source", 20);
  const visitDate = str(formData, "visit_date", 10);
  const carpenter = carpenterId(formData);
  const service = orNull(str(formData, "service", 150));
  const subService = orNull(str(formData, "sub_service", 200));

  // Double-click / slow-network guard: same customer + same work saved in the last 3 minutes.
  const [dupe] = await query<{ id: number }>(
    `SELECT id FROM leads WHERE phone = ? AND COALESCE(service, '') = ? AND COALESCE(sub_service, '') = ?
       AND created_at >= NOW() - INTERVAL 3 MINUTE ORDER BY id DESC LIMIT 1`,
    [mobile, service ?? "", subService ?? ""]
  );
  if (dupe) {
    await audit({
      action: "lead.duplicate_blocked",
      entity: "lead",
      entityId: dupe.id,
      summary: `Duplicate booking blocked for ${name} (${mobile}); kept #${dupe.id}`,
    });
    redirect(`/admin/leads/${dupe.id}?saved=1`);
  }

  const input = {
    source: isKey(LEAD_SOURCES, source) ? source : ("call" as const),
    lead_type: str(formData, "lead_type", 20) === "interior" ? ("interior" as const) : ("repair" as const),
    name,
    phone: mobile,
    area: orNull(str(formData, "area", 100)),
    address: orNull(str(formData, "address", 300)),
    service,
    sub_service: subService,
    est_price: orNull(str(formData, "est_price", 60)),
    visit_date: isYmd(visitDate) ? visitDate : null,
    visit_slot: orNull(str(formData, "visit_slot", 60)),
    customer_notes: orNull(str(formData, "customer_notes", 2000)),
    carpenter_id: carpenter,
    status: isYmd(visitDate) || carpenter ? ("scheduled" as const) : ("new" as const),
  };
  const newId = await createLead(input);
  await audit({
    action: "lead.create",
    entity: "lead",
    entityId: newId,
    summary: `Added booking #${newId}: ${name} (${mobile})${service ? `, ${service}` : ""}`,
    details: { ...input, carpenter_name: await carpenterName(carpenter) },
  });
  revalidatePath("/admin", "layout");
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

  const before = await leadRow(leadId);
  if (!before) redirect("/admin/bookings");
  const after = {
    name,
    phone: mobile,
    area: orNull(str(formData, "area", 100)),
    address: orNull(str(formData, "address", 300)),
    service: orNull(str(formData, "service", 150)),
    sub_service: orNull(str(formData, "sub_service", 200)),
    visit_date: isYmd(visitDate) ? visitDate : null,
    visit_slot: orNull(str(formData, "visit_slot", 60)),
    carpenter_id: carpenterId(formData),
    status: isKey(LEAD_STATUSES, status) ? status : "new",
    status_reason: orNull(str(formData, "status_reason", 200)),
    amount_charged: int(formData, "amount_charged", 0, 10_000_000),
    amount_received: int(formData, "amount_received", 0, 10_000_000),
    payment_mode: isKey(PAYMENT_MODES, payment) ? payment : null,
    work_done: orNull(str(formData, "work_done", 2000)),
    admin_notes: orNull(str(formData, "admin_notes", 2000)),
  };

  await execute(
    `UPDATE leads SET name=?, phone=?, area=?, address=?, service=?, sub_service=?,
       visit_date=?, visit_slot=?, carpenter_id=?, status=?, status_reason=?,
       amount_charged=?, amount_received=?, payment_mode=?, work_done=?, admin_notes=?
     WHERE id=?`,
    [
      after.name,
      after.phone,
      after.area,
      after.address,
      after.service,
      after.sub_service,
      after.visit_date,
      after.visit_slot,
      after.carpenter_id,
      after.status,
      after.status_reason,
      after.amount_charged,
      after.amount_received,
      after.payment_mode,
      after.work_done,
      after.admin_notes,
      leadId,
    ]
  );

  const changes = diff(
    { ...before, visit_date: before.visit_date ? String(before.visit_date).slice(0, 10) : null },
    after
  );
  if (changes.carpenter_id) {
    changes.carpenter = [before.carpenter_name ?? null, await carpenterName(after.carpenter_id)];
    delete changes.carpenter_id;
  }
  const fields = Object.keys(changes);
  if (fields.length) {
    const statusPart = changes.status
      ? ` status ${LEAD_STATUSES[changes.status[0] as keyof typeof LEAD_STATUSES] ?? changes.status[0]} → ${LEAD_STATUSES[after.status as keyof typeof LEAD_STATUSES]}`
      : "";
    await audit({
      action: "lead.update",
      entity: "lead",
      entityId: leadId,
      summary: `Edited booking #${leadId} (${name}):${statusPart}${statusPart ? "," : ""} ${fields.filter((f) => f !== "status").map((f) => FIELD_LABELS[f] ?? f).join(", ") || ""}`.replace(/[:,]\s*$/, ""),
      details: { changes },
    });
  }
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${leadId}?saved=1`);
}

export async function deleteLeadAction(formData: FormData) {
  await requireAdmin();
  const leadId = id(formData);
  // Keep a full copy of what is deleted, so it can be looked up later in the activity log.
  const lead = await leadRow(leadId);
  const expenses = await query("SELECT * FROM lead_expenses WHERE lead_id = ?", [leadId]);
  const reviews = await query("SELECT * FROM reviews WHERE lead_id = ?", [leadId]);
  // Expenses and the review are removed with it (ON DELETE CASCADE).
  await execute("DELETE FROM leads WHERE id = ?", [leadId]);
  if (lead) {
    await audit({
      action: "lead.delete",
      entity: "lead",
      entityId: leadId,
      summary: `Deleted booking #${leadId}: ${lead.name} (${lead.phone})${expenses.length ? `, ${expenses.length} expense lines` : ""}${reviews.length ? ", 1 review" : ""}`,
      details: { lead, expenses, reviews },
    });
  }
  revalidateTag(CUSTOMER_REVIEWS_TAG, "max");
  revalidatePath("/admin", "layout");
  redirect("/admin/bookings?deleted=1");
}

export async function addExpenseAction(formData: FormData) {
  await requireAdmin();
  const leadId = id(formData, "lead_id");
  const kind = str(formData, "kind", 20);
  const item = str(formData, "item", 120);
  const amount = int(formData, "amount", 0, 10_000_000);
  if (!item || amount <= 0) redirect(`/admin/leads/${leadId}?e=exp#expenses`);
  const row = {
    lead_id: leadId,
    kind: isKey(EXPENSE_KINDS, kind) ? kind : "material",
    item,
    qty: int(formData, "qty", 1, 10_000) || 1,
    amount,
  };
  const res = await execute("INSERT INTO lead_expenses (lead_id, kind, item, qty, amount) VALUES (?,?,?,?,?)", [
    row.lead_id,
    row.kind,
    row.item,
    row.qty,
    row.amount,
  ]);
  await audit({
    action: "expense.add",
    entity: "lead",
    entityId: leadId,
    summary: `Added expense to #${leadId}: ${item}${row.qty > 1 ? ` × ${row.qty}` : ""} ₹${amount.toLocaleString("en-IN")}`,
    details: { expense_id: res.insertId, ...row },
  });
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${leadId}#expenses`);
}

export async function deleteExpenseAction(formData: FormData) {
  await requireAdmin();
  const leadId = id(formData, "lead_id");
  const expenseId = id(formData);
  const [row] = await query<{ item: string; amount: number }>("SELECT * FROM lead_expenses WHERE id = ? AND lead_id = ?", [
    expenseId,
    leadId,
  ]);
  await execute("DELETE FROM lead_expenses WHERE id = ? AND lead_id = ?", [expenseId, leadId]);
  if (row) {
    await audit({
      action: "expense.delete",
      entity: "lead",
      entityId: leadId,
      summary: `Removed expense from #${leadId}: ${row.item} ₹${Number(row.amount).toLocaleString("en-IN")}`,
      details: { deleted: row },
    });
  }
  revalidatePath("/admin", "layout");
  redirect(`/admin/leads/${leadId}#expenses`);
}

/* ---------- carpenters ---------- */

export async function addCarpenterAction(formData: FormData) {
  await requireAdmin();
  const name = str(formData, "name", 80);
  if (!name) redirect("/admin/carpenters?e=1");
  const raw = str(formData, "phone", 20);
  const mobile = raw ? phone(formData) : null;
  const res = await execute("INSERT INTO carpenters (name, phone) VALUES (?, ?)", [name, mobile]);
  await audit({
    action: "carpenter.add",
    entity: "carpenter",
    entityId: res.insertId,
    summary: `Added carpenter ${name}${mobile ? ` (${mobile})` : ""}`,
  });
  revalidatePath("/admin", "layout");
  redirect("/admin/carpenters");
}

export async function toggleCarpenterAction(formData: FormData) {
  await requireAdmin();
  const cid = id(formData);
  await execute("UPDATE carpenters SET active = 1 - active WHERE id = ?", [cid]);
  const [row] = await query<{ name: string; active: number }>("SELECT name, active FROM carpenters WHERE id = ?", [cid]);
  if (row) {
    await audit({
      action: row.active ? "carpenter.activate" : "carpenter.deactivate",
      entity: "carpenter",
      entityId: cid,
      summary: `${row.active ? "Activated" : "Deactivated"} carpenter ${row.name}`,
    });
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/carpenters");
}

/* ---------- reviews ---------- */

export async function setReviewStatusAction(formData: FormData) {
  await requireAdmin();
  const status = str(formData, "status", 20);
  if (!["approved", "rejected", "pending"].includes(status)) throw new Error("Invalid status");
  const reviewId = id(formData);
  const [row] = await query<{ source: string; name: string; rating: number; status: string; lead_id: number }>(
    "SELECT l.source, r.name, r.rating, r.status, r.lead_id FROM reviews r JOIN leads l ON l.id = r.lead_id WHERE r.id = ?",
    [reviewId]
  );
  // Demo reviews must never reach the public website.
  if (status === "approved" && row?.source === "demo") redirect("/admin/reviews?e=demo");
  await execute("UPDATE reviews SET status = ? WHERE id = ?", [status, reviewId]);
  if (row) {
    await audit({
      action: status === "approved" ? "review.approve" : status === "rejected" ? "review.hide" : "review.pending",
      entity: "review",
      entityId: reviewId,
      summary: `${status === "approved" ? "Approved (on website)" : status === "rejected" ? "Hid" : "Reset"} review by ${row.name} (${row.rating}★) for booking #${row.lead_id}`,
      details: { from: row.status, to: status },
    });
  }
  revalidateTag(CUSTOMER_REVIEWS_TAG, "max");
  revalidatePath("/admin", "layout");
  redirect("/admin/reviews");
}

/* ---------- demo data ---------- */

export async function loadDemoAction() {
  await requireAdmin();
  await loadDemoData();
  await audit({ action: "demo.load", entity: "demo", summary: "Added demo data (3 bookings, 2 carpenters, 1 review)" });
  revalidatePath("/admin", "layout");
  redirect("/admin?demo=loaded");
}

export async function deleteDemoAction() {
  await requireAdmin();
  await deleteDemoData();
  await audit({ action: "demo.delete", entity: "demo", summary: "Removed demo data" });
  revalidatePath("/admin", "layout");
  redirect("/admin?demo=deleted");
}
