import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured, query } from "@/lib/db";
import { isYmd } from "@/lib/leads";
import { AuditList, type AuditRow } from "@/app/admin/_components/AuditList";
import { DatePicker } from "@/app/admin/_components/DatePicker";
import { btnDark, Card, DbMissing, Page } from "@/app/admin/_components/ui";

const FILTERS = [
  { id: "all", label: "All", where: "" },
  { id: "logins", label: "Logins", where: "action LIKE 'login%' OR action = 'logout'" },
  { id: "bookings", label: "Bookings", where: "action LIKE 'lead.%'" },
  { id: "deletes", label: "Deletes", where: "action LIKE '%.delete'" },
  { id: "money", label: "Expenses", where: "action LIKE 'expense.%'" },
  { id: "reviews", label: "Reviews", where: "action LIKE 'review.%'" },
  { id: "carpenters", label: "Carpenters", where: "action LIKE 'carpenter.%'" },
] as const;

export default async function ActivityPage({
  searchParams,
}: {
  searchParams: Promise<{ f?: string; q?: string; date?: string }>;
}) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const sp = await searchParams;
  const filter = FILTERS.find((f) => f.id === sp.f) ?? FILTERS[0];
  const q = (sp.q ?? "").trim().slice(0, 60);
  const date = isYmd(sp.date) ? sp.date : "";

  const where: string[] = [];
  const params: string[] = [];
  if (filter.where) where.push(`(${filter.where})`);
  if (q) {
    where.push("(summary LIKE ? OR ip LIKE ? OR device LIKE ? OR session_id LIKE ?)");
    params.push(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (date) {
    where.push("DATE(created_at) = ?");
    params.push(date);
  }
  const rows = await query<AuditRow>(
    `SELECT id, created_at, actor, action, entity, entity_id, summary, details, session_id, ip, location, device
     FROM audit_log ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY id DESC LIMIT 300`,
    params
  );

  const qs = (f: string) => `/admin/activity?f=${f}${q ? `&q=${encodeURIComponent(q)}` : ""}${date ? `&date=${date}` : ""}`;

  return (
    <Page>
      <p className="mb-3 text-sm text-[#5A5046]">
        Every login, change, delete and review, with the device, IP, city and login session it came from.
      </p>
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <Link
            key={f.id}
            href={qs(f.id)}
            className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-bold ${
              filter.id === f.id ? "border-[#C59B63] bg-[#C59B63] text-white" : "border-[#E6DCCD] bg-white text-[#5A5046]"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </div>
      <Card className="mb-4">
        <form className="grid grid-cols-1 gap-2 sm:grid-cols-[2fr_1fr_auto]">
          <input type="hidden" name="f" value={filter.id} />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search text, IP, device or session…"
            className="w-full rounded-lg border border-[#E6DCCD] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C59B63]"
          />
          <DatePicker name="date" defaultValue={date} placeholder="Any date" />
          <button className={btnDark}>Filter</button>
        </form>
      </Card>
      <Card>
        <AuditList rows={rows} />
        {rows.length === 300 && <p className="pt-2 text-center text-xs text-[#8A7D71]">Showing the latest 300. Use filters to find older ones.</p>}
      </Card>
    </Page>
  );
}
