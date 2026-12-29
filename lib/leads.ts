import { randomBytes } from "node:crypto";
import { execute, query } from "@/lib/db";
import type { BookingData, InteriorQuoteData } from "@/lib/booking-validation";
import { priorityLikePatterns, priorityTier } from "@/data/priorityAreas";

/* ---------- Labels (shown in the admin panel) ---------- */

export const LEAD_SOURCES = {
  website: "Website",
  call: "Phone call",
  whatsapp: "WhatsApp",
  repeat: "Repeat customer",
  other: "Other",
  demo: "Demo data",
} as const;

export const LEAD_STATUSES = {
  new: "New",
  scheduled: "Visit fixed",
  done: "Work done",
  not_done: "Work not done",
  cancelled: "Cancelled",
} as const;

export const EXPENSE_KINDS = {
  material: "Item / material",
  labour: "Carpenter payment",
  travel: "Travel",
  other: "Other",
} as const;

export const PAYMENT_MODES = {
  cash: "Cash",
  upi: "UPI",
  bank: "Bank transfer",
  pending: "Not paid yet",
} as const;

export type LeadSource = keyof typeof LEAD_SOURCES;
export type LeadStatus = keyof typeof LEAD_STATUSES;
export type ExpenseKind = keyof typeof EXPENSE_KINDS;

export function isKey<T extends object>(obj: T, k: unknown): k is keyof T {
  return typeof k === "string" && Object.prototype.hasOwnProperty.call(obj, k);
}

/* ---------- Rows ---------- */

export interface Lead {
  id: number;
  created_at: string;
  updated_at: string;
  source: LeadSource;
  lead_type: "repair" | "interior";
  name: string;
  phone: string;
  area: string | null;
  address: string | null;
  service: string | null;
  sub_service: string | null;
  est_price: string | null;
  visit_date: string | null;
  visit_slot: string | null;
  property_type: string | null;
  customer_notes: string | null;
  options_json: string | null;
  page_url: string | null;
  status: LeadStatus;
  status_reason: string | null;
  carpenter_id: number | null;
  amount_charged: number;
  amount_received: number;
  payment_mode: string | null;
  work_done: string | null;
  admin_notes: string | null;
  review_token: string;
}

export interface LeadListRow extends Lead {
  carpenter_name: string | null;
  expense_total: number;
  review_rating: number | null;
}

export interface Expense {
  id: number;
  lead_id: number;
  kind: ExpenseKind;
  item: string;
  qty: number;
  amount: number;
  created_at: string;
}

export interface Carpenter {
  id: number;
  name: string;
  phone: string | null;
  active: number;
}

/* ---------- Dates (always IST) ---------- */

export function istToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function addDays(ymd: string, days: number): string {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function monthStart(ymd: string): string {
  return `${ymd.slice(0, 7)}-01`;
}

const YMD = /^\d{4}-\d{2}-\d{2}$/;
export function isYmd(v: unknown): v is string {
  return typeof v === "string" && YMD.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));
}

/** "Today" / "Tomorrow" / "Day After Tomorrow" / "YYYY-MM-DD" from the booking form → a real date. */
export function resolveVisitDate(label: string): string | null {
  const today = istToday();
  const l = label.trim().toLowerCase();
  if (l.startsWith("today")) return today;
  if (l === "tomorrow") return addDays(today, 1);
  if (l === "day after tomorrow") return addDays(today, 2);
  return isYmd(label) ? label : null;
}

export function newReviewToken(): string {
  return randomBytes(16).toString("base64url"); // 22 chars
}

/* ---------- Writes ---------- */

export interface LeadInput {
  source: LeadSource;
  lead_type: "repair" | "interior";
  name: string;
  phone: string;
  area?: string | null;
  address?: string | null;
  service?: string | null;
  sub_service?: string | null;
  est_price?: string | null;
  visit_date?: string | null;
  visit_slot?: string | null;
  property_type?: string | null;
  customer_notes?: string | null;
  options_json?: string | null;
  page_url?: string | null;
  carpenter_id?: number | null;
  status?: LeadStatus;
}

export async function createLead(input: LeadInput): Promise<number> {
  const res = await execute(
    `INSERT INTO leads (source, lead_type, name, phone, area, address, service, sub_service, est_price,
      visit_date, visit_slot, property_type, customer_notes, options_json, page_url, carpenter_id, status, review_token)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [
      input.source,
      input.lead_type,
      input.name,
      input.phone,
      input.area ?? null,
      input.address ?? null,
      input.service ?? null,
      input.sub_service ?? null,
      input.est_price ?? null,
      input.visit_date ?? null,
      input.visit_slot ?? null,
      input.property_type ?? null,
      input.customer_notes ?? null,
      input.options_json ?? null,
      input.page_url ?? null,
      input.carpenter_id ?? null,
      input.status ?? "new",
      newReviewToken(),
    ]
  );
  return res.insertId;
}

/** Saves a validated website booking / interior quote. Returns the new id. */
export async function saveWebsiteLead(
  lead: { kind: "booking"; data: BookingData } | { kind: "interior-quote"; data: InteriorQuoteData }
): Promise<number> {
  if (lead.kind === "booking") {
    const b = lead.data;
    return createLead({
      source: "website",
      lead_type: "repair",
      name: b.name,
      phone: b.phone,
      area: b.area,
      service: b.service,
      sub_service: b.subService,
      est_price: b.price || null,
      visit_date: resolveVisitDate(b.preferredDate),
      visit_slot: b.preferredSlot,
      property_type: b.propertyType,
      customer_notes: b.notes || null,
      options_json: b.options.length ? JSON.stringify(b.options) : null,
      page_url: b.pageUrl || null,
    });
  }
  const q = lead.data;
  const notes = [
    `Scope: ${q.scope.join(", ")}`,
    `Possession: ${q.possession}`,
    `Timeline: ${q.timeline}`,
    q.budget ? `Budget: ${q.budget}` : "",
    q.message ? `Message: ${q.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return createLead({
    source: "website",
    lead_type: "interior",
    name: q.name,
    phone: q.phone,
    area: q.area,
    service: "Interior quote",
    sub_service: q.scope.join(", "),
    property_type: q.propertyType,
    customer_notes: notes,
    page_url: q.pageUrl || null,
  });
}

/* ---------- Reads ---------- */

const LIST_SELECT = `
  SELECT l.*, c.name AS carpenter_name,
    COALESCE((SELECT SUM(e.amount) FROM lead_expenses e WHERE e.lead_id = l.id), 0) AS expense_total,
    (SELECT r.rating FROM reviews r WHERE r.lead_id = l.id) AS review_rating
  FROM leads l LEFT JOIN carpenters c ON c.id = l.carpenter_id`;

export type LeadView = "today" | "upcoming" | "new" | "priority" | "done" | "all";

/** SQL condition: area is one of the priority areas (tier 1 and 2). */
function priorityAreaSql(col: string): { sql: string; params: string[] } {
  const pats = priorityLikePatterns();
  return { sql: `(${pats.map(() => `LOWER(${col}) LIKE ?`).join(" OR ")})`, params: pats };
}

export async function listLeads(view: LeadView, search: string): Promise<LeadListRow[]> {
  const where: string[] = [];
  const params: (string | number)[] = [];
  const today = istToday();
  let order = "l.created_at DESC";

  if (view === "today") {
    where.push("l.visit_date = ?", "l.status IN ('new','scheduled','done','not_done')");
    params.push(today);
    order = "l.visit_slot ASC, l.id ASC";
  } else if (view === "upcoming") {
    where.push("l.visit_date > ?", "l.status IN ('new','scheduled')");
    params.push(today);
    order = "l.visit_date ASC, l.id ASC";
  } else if (view === "new") {
    where.push("l.status = 'new'");
  } else if (view === "priority") {
    const p = priorityAreaSql("l.area");
    where.push("l.status IN ('new','scheduled')", p.sql);
    params.push(...p.params);
    order = "COALESCE(l.visit_date, DATE(l.created_at)) ASC, l.id ASC";
  } else if (view === "done") {
    where.push("l.status = 'done'");
    order = "COALESCE(l.visit_date, DATE(l.created_at)) DESC, l.id DESC";
  }

  const s = search.trim();
  if (s) {
    where.push("(l.name LIKE ? OR l.phone LIKE ? OR l.area LIKE ? OR l.service LIKE ? OR l.sub_service LIKE ?)");
    const like = `%${s}%`;
    params.push(like, like, like, like, like);
  }

  const sql = `${LIST_SELECT} ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY ${order} LIMIT 200`;
  return query<LeadListRow>(sql, params);
}

export async function getLead(id: number): Promise<LeadListRow | null> {
  const rows = await query<LeadListRow>(`${LIST_SELECT} WHERE l.id = ?`, [id]);
  return rows[0] ?? null;
}

export async function getLeadByToken(token: string): Promise<Lead | null> {
  if (!/^[A-Za-z0-9_-]{22}$/.test(token)) return null;
  const rows = await query<Lead>("SELECT * FROM leads WHERE review_token = ?", [token]);
  return rows[0] ?? null;
}

export async function listExpenses(leadId: number): Promise<Expense[]> {
  return query<Expense>("SELECT * FROM lead_expenses WHERE lead_id = ? ORDER BY id ASC", [leadId]);
}

export async function listCarpenters(activeOnly = false): Promise<Carpenter[]> {
  return query<Carpenter>(
    `SELECT * FROM carpenters ${activeOnly ? "WHERE active = 1" : ""} ORDER BY active DESC, name ASC`
  );
}

export async function countsForDashboard(): Promise<{ today: number; upcoming: number; fresh: number; priority: number }> {
  const today = istToday();
  const p = priorityAreaSql("area");
  const [row] = await query<{ today: number; upcoming: number; fresh: number; priority: number }>(
    `SELECT
      SUM(visit_date = ? AND status IN ('new','scheduled','done','not_done')) AS today,
      SUM(visit_date > ? AND status IN ('new','scheduled')) AS upcoming,
      SUM(status = 'new') AS fresh,
      SUM(status IN ('new','scheduled') AND ${p.sql}) AS priority
     FROM leads`,
    [today, today, ...p.params]
  );
  return {
    today: Number(row?.today ?? 0),
    upcoming: Number(row?.upcoming ?? 0),
    fresh: Number(row?.fresh ?? 0),
    priority: Number(row?.priority ?? 0),
  };
}

/* ---------- Report ---------- */

export interface ReportJob extends LeadListRow {
  expenses: Expense[];
}

export interface Money {
  jobs: number;
  charged: number;
  received: number;
  expenses: number;
  profit: number;
}

export function money(jobs: { amount_charged: number; amount_received: number; expense_total: number }[]): Money {
  const charged = jobs.reduce((s, j) => s + Number(j.amount_charged), 0);
  const received = jobs.reduce((s, j) => s + Number(j.amount_received), 0);
  const expenses = jobs.reduce((s, j) => s + Number(j.expense_total), 0);
  return { jobs: jobs.length, charged, received, expenses, profit: charged - expenses };
}

/** Jobs marked "Work done" with a visit date in [from, to], with their expense lines. */
export async function reportJobs(from: string, to: string, carpenterId?: number): Promise<ReportJob[]> {
  const params: (string | number)[] = [from, to];
  let extra = "";
  if (carpenterId) {
    extra = " AND l.carpenter_id = ?";
    params.push(carpenterId);
  }
  const jobs = await query<LeadListRow>(
    `${LIST_SELECT} WHERE l.status = 'done' AND COALESCE(l.visit_date, DATE(l.created_at)) BETWEEN ? AND ?${extra}
     ORDER BY COALESCE(l.visit_date, DATE(l.created_at)) ASC, l.id ASC`,
    params
  );
  if (jobs.length === 0) return [];
  const ids = jobs.map((j) => j.id);
  const exps = await query<Expense>(
    `SELECT * FROM lead_expenses WHERE lead_id IN (${ids.map(() => "?").join(",")}) ORDER BY id ASC`,
    ids
  );
  return jobs.map((j) => ({ ...j, expenses: exps.filter((e) => e.lead_id === j.id) }));
}

/** Leads created in [from, to] grouped by status, for the funnel line on the report. */
export async function statusCounts(from: string, to: string): Promise<Record<string, number>> {
  const rows = await query<{ status: string; n: number }>(
    "SELECT status, COUNT(*) AS n FROM leads WHERE DATE(created_at) BETWEEN ? AND ? GROUP BY status",
    [from, to]
  );
  return Object.fromEntries(rows.map((r) => [r.status, Number(r.n)]));
}

export const inr = (n: number) => `₹${Math.round(Number(n)).toLocaleString("en-IN")}`;

/* ---------- Dashboard ---------- */

export interface DayPoint {
  day: string;
  bookings: number;
  revenue: number;
}

export interface DashboardData {
  todayVisits: number;
  newLeads: number;
  upcoming: number;
  month: Money;
  monthBookings: number;
  paymentDue: number;
  rating: { avg: number; count: number; pending: number };
  days: DayPoint[];
  sources: { source: string; n: number }[];
  carpenters: { name: string; jobs: number; charged: number; expenses: number }[];
  /** Bookings made this month, grouped by area; revenue = bill of those that are done. */
  areas: { area: string; tier: 0 | 1 | 2; bookings: number; revenue: number }[];
}

export async function dashboardData(): Promise<DashboardData> {
  const today = istToday();
  const from14 = addDays(today, -13);
  const mStart = monthStart(today);

  const [counts, monthRows, dueRow, ratingRow, bookingDays, revenueDays, sources, carpenters, areaRows] = await Promise.all([
    countsForDashboard(),
    query<{ amount_charged: number; amount_received: number; expense_total: number }>(
      `SELECT l.amount_charged, l.amount_received,
         COALESCE((SELECT SUM(e.amount) FROM lead_expenses e WHERE e.lead_id = l.id), 0) AS expense_total
       FROM leads l WHERE l.status = 'done' AND COALESCE(l.visit_date, DATE(l.created_at)) BETWEEN ? AND ?`,
      [mStart, today]
    ),
    query<{ due: number }>(
      "SELECT COALESCE(SUM(amount_charged - amount_received), 0) AS due FROM leads WHERE status = 'done' AND amount_charged > amount_received"
    ),
    query<{ avg: number | null; count: number; pending: number }>(
      `SELECT AVG(CASE WHEN status = 'approved' THEN rating END) AS avg,
              SUM(status = 'approved') AS count, SUM(status = 'pending') AS pending FROM reviews`
    ),
    query<{ day: string; n: number }>(
      "SELECT DATE(created_at) AS day, COUNT(*) AS n FROM leads WHERE DATE(created_at) BETWEEN ? AND ? GROUP BY DATE(created_at)",
      [from14, today]
    ),
    query<{ day: string; total: number }>(
      `SELECT COALESCE(visit_date, DATE(created_at)) AS day, SUM(amount_charged) AS total FROM leads
       WHERE status = 'done' AND COALESCE(visit_date, DATE(created_at)) BETWEEN ? AND ? GROUP BY day`,
      [from14, today]
    ),
    query<{ source: string; n: number }>(
      "SELECT source, COUNT(*) AS n FROM leads WHERE DATE(created_at) BETWEEN ? AND ? GROUP BY source ORDER BY n DESC",
      [mStart, today]
    ),
    query<{ name: string; jobs: number; charged: number; expenses: number }>(
      `SELECT c.name, COUNT(l.id) AS jobs, COALESCE(SUM(l.amount_charged), 0) AS charged,
         COALESCE(SUM((SELECT SUM(x.amount) FROM lead_expenses x WHERE x.lead_id = l.id)), 0) AS expenses
       FROM carpenters c JOIN leads l ON l.carpenter_id = c.id
       WHERE l.status = 'done' AND COALESCE(l.visit_date, DATE(l.created_at)) BETWEEN ? AND ?
       GROUP BY c.id, c.name ORDER BY charged DESC LIMIT 6`,
      [mStart, today]
    ),
    query<{ area: string | null; n: number; revenue: number }>(
      `SELECT area, COUNT(*) AS n, COALESCE(SUM(CASE WHEN status = 'done' THEN amount_charged ELSE 0 END), 0) AS revenue
       FROM leads WHERE DATE(created_at) BETWEEN ? AND ? GROUP BY area`,
      [mStart, today]
    ),
  ]);

  // Group spellings of one area together ("Kondapur", "kondapur ") under the first name seen.
  const areaMap = new Map<string, { area: string; tier: 0 | 1 | 2; bookings: number; revenue: number }>();
  for (const r of areaRows) {
    const name = String(r.area ?? "").trim() || "Area not set";
    const k = name.toLowerCase();
    const cur = areaMap.get(k) ?? { area: name, tier: priorityTier(name), bookings: 0, revenue: 0 };
    cur.bookings += Number(r.n);
    cur.revenue += Number(r.revenue);
    areaMap.set(k, cur);
  }
  const areas = [...areaMap.values()].sort((a, b) => b.revenue - a.revenue || b.bookings - a.bookings);

  const bMap = new Map(bookingDays.map((r) => [String(r.day).slice(0, 10), Number(r.n)]));
  const rMap = new Map(revenueDays.map((r) => [String(r.day).slice(0, 10), Number(r.total)]));
  const days: DayPoint[] = [];
  for (let i = 0; i < 14; i++) {
    const d = addDays(from14, i);
    days.push({ day: d, bookings: bMap.get(d) ?? 0, revenue: rMap.get(d) ?? 0 });
  }
  const monthBookings = sources.reduce((s, r) => s + Number(r.n), 0);

  return {
    todayVisits: counts.today,
    newLeads: counts.fresh,
    upcoming: counts.upcoming,
    month: money(monthRows),
    monthBookings,
    paymentDue: Number(dueRow[0]?.due ?? 0),
    rating: {
      avg: Number(ratingRow[0]?.avg ?? 0),
      count: Number(ratingRow[0]?.count ?? 0),
      pending: Number(ratingRow[0]?.pending ?? 0),
    },
    days,
    sources: sources.map((s) => ({ source: s.source, n: Number(s.n) })),
    areas,
    carpenters: carpenters.map((c) => ({
      name: c.name,
      jobs: Number(c.jobs),
      charged: Number(c.charged),
      expenses: Number(c.expenses),
    })),
  };
}

/* ---------- Demo data (owner can load and remove it) ---------- */

export const DEMO_PREFIX = "Demo ";

export async function hasDemoData(): Promise<boolean> {
  const [row] = await query<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE source = 'demo'");
  return Number(row?.n ?? 0) > 0;
}

export async function loadDemoData(): Promise<void> {
  if (await hasDemoData()) return;
  const today = istToday();
  const c1 = (await execute("INSERT INTO carpenters (name, phone) VALUES (?, ?)", [`${DEMO_PREFIX}Ramesh`, "9000000001"])).insertId;
  const c2 = (await execute("INSERT INTO carpenters (name, phone) VALUES (?, ?)", [`${DEMO_PREFIX}Suresh`, "9000000002"])).insertId;

  // 1. Finished job with expenses, payment partly due and a customer review.
  const done = await createLead({
    source: "demo", lead_type: "repair", name: `${DEMO_PREFIX}Anjali Sharma`, phone: "9000000011",
    area: "Gachibowli", address: "Flat 1203, Demo Towers", service: "Modular Kitchen Cabinets",
    sub_service: "Tandem box repair + 2 soft-close hinges", est_price: "₹179", visit_date: addDays(today, -1),
    visit_slot: "12 PM - 3 PM", carpenter_id: c1, status: "done",
  });
  await execute(
    "UPDATE leads SET amount_charged = 1850, amount_received = 1500, payment_mode = 'upi', work_done = ? WHERE id = ?",
    ["Replaced tandem box channel, fitted 2 Hettich soft-close hinges", done]
  );
  for (const [kind, item, qty, amount] of [
    ["material", "Hettich soft-close hinge", 2, 520],
    ["material", "Tandem box channel", 1, 380],
    ["labour", `${DEMO_PREFIX}Ramesh payment`, 1, 400],
    ["travel", "Auto", 1, 60],
  ] as const) {
    await execute("INSERT INTO lead_expenses (lead_id, kind, item, qty, amount) VALUES (?,?,?,?,?)", [done, kind, item, qty, amount]);
  }
  await execute(
    "INSERT INTO reviews (lead_id, name, area, service, rating, tags, comment, status) VALUES (?,?,?,?,?,?,?, 'pending')",
    [done, "Anjali (demo)", "Gachibowli", "Tandem box repair", 5, "on-time,neat",
      "The carpenter came on time. The work was neat and he cleaned up after."]
  );

  // 2. Today's visit, carpenter assigned.
  await createLead({
    source: "demo", lead_type: "repair", name: `${DEMO_PREFIX}Rahul Verma`, phone: "9000000012",
    area: "Kondapur", service: "Door Repair", sub_service: "Main door lock change", est_price: "₹450",
    visit_date: today, visit_slot: "3 PM - 6 PM", carpenter_id: c2, status: "scheduled",
  });

  // 3. New website-style booking for tomorrow, nobody assigned yet.
  await createLead({
    source: "demo", lead_type: "repair", name: `${DEMO_PREFIX}Priya Reddy`, phone: "9000000013",
    area: "HITEC City", service: "Wardrobe Repair", sub_service: "Sliding wardrobe door overhaul", est_price: "₹649",
    visit_date: addDays(today, 1), visit_slot: "9 AM - 12 PM", customer_notes: "Door jumps off the track",
  });
}

export async function deleteDemoData(): Promise<void> {
  await execute("DELETE FROM leads WHERE source = 'demo'"); // expenses + reviews cascade
  await execute("DELETE FROM carpenters WHERE name LIKE ?", [`${DEMO_PREFIX}%`]);
}
