import Link from "next/link";
import { Hammer } from "lucide-react";
import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured } from "@/lib/db";
import {
  addDays,
  EXPENSE_KINDS,
  inr,
  isYmd,
  istToday,
  LEAD_STATUSES,
  listCarpenters,
  money,
  monthStart,
  reportJobs,
  statusCounts,
  type ReportJob,
} from "@/lib/leads";
import { AdminNav, btnDark, Card, DbMissing, fmtDate, inputCls, labelCls, Page } from "../_components/ui";

function MoneyRow({ jobs }: { jobs: ReportJob[] }) {
  const m = money(jobs);
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      {[
        { label: "Jobs done", value: String(m.jobs) },
        { label: "Bill total", value: inr(m.charged) },
        { label: "Received", value: inr(m.received) },
        { label: "Expenses", value: inr(m.expenses) },
        { label: "Profit", value: inr(m.profit), cls: m.profit >= 0 ? "text-green-700" : "text-red-600" },
      ].map((x) => (
        <Card key={x.label} className="!p-3">
          <div className="text-[11px] font-bold uppercase text-[#8A7D71]">{x.label}</div>
          <div className={`text-lg font-black ${x.cls ?? ""}`}>{x.value}</div>
        </Card>
      ))}
    </div>
  );
}

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string; carpenter?: string }>;
}) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const sp = await searchParams;
  const today = istToday();
  const from = isYmd(sp.from) ? sp.from : today;
  const to = isYmd(sp.to) && sp.to >= from ? sp.to : from;
  const carpenterId = Number(sp.carpenter) > 0 ? Number(sp.carpenter) : undefined;

  const [jobs, carpenters, counts] = await Promise.all([
    reportJobs(from, to, carpenterId),
    listCarpenters(),
    statusCounts(from, to),
  ]);

  // Group by carpenter.
  const groups = new Map<string, ReportJob[]>();
  for (const j of jobs) {
    const key = j.carpenter_name ?? "No carpenter";
    groups.set(key, [...(groups.get(key) ?? []), j]);
  }

  const quick = [
    { label: "Today", from: today, to: today },
    { label: "Yesterday", from: addDays(today, -1), to: addDays(today, -1) },
    { label: "This month", from: monthStart(today), to: today },
    { label: "Last month", from: monthStart(addDays(monthStart(today), -1)), to: addDays(monthStart(today), -1) },
  ];
  const cq = carpenterId ? `&carpenter=${carpenterId}` : "";

  return (
    <>
      <AdminNav active="/admin/report" />
      <Page>
        <h1 className="mb-3 text-xl font-black">Report</h1>

        <div className="mb-3 flex flex-wrap gap-2">
          {quick.map((q) => (
            <Link
              key={q.label}
              href={`/admin/report?from=${q.from}&to=${q.to}${cq}`}
              className={`rounded-full border px-3 py-1.5 text-sm font-bold ${
                q.from === from && q.to === to ? "border-[#C59B63] bg-[#C59B63] text-white" : "border-[#E6DCCD] bg-white text-[#5A5046]"
              }`}
            >
              {q.label}
            </Link>
          ))}
        </div>

        <Card className="mb-4">
          <form className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_1fr_1.5fr_auto] sm:items-end">
            <div>
              <label className={labelCls} htmlFor="from">From</label>
              <input id="from" type="date" name="from" defaultValue={from} className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="to">To</label>
              <input id="to" type="date" name="to" defaultValue={to} className={inputCls} />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className={labelCls} htmlFor="carpenter">Carpenter</label>
              <select id="carpenter" name="carpenter" defaultValue={carpenterId ?? ""} className={inputCls}>
                <option value="">All carpenters</option>
                {carpenters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <button className={`${btnDark} col-span-2 sm:col-span-1`}>Show</button>
          </form>
        </Card>

        <MoneyRow jobs={jobs} />

        <p className="mt-3 text-xs text-[#5A5046]">
          Bookings received in this period:{" "}
          {Object.entries(LEAD_STATUSES)
            .map(([k, label]) => `${label} ${counts[k] ?? 0}`)
            .join(" · ")}
        </p>

        {jobs.length === 0 ? (
          <Card className="mt-4">
            <p className="text-sm text-[#5A5046]">No work marked &ldquo;Work done&rdquo; in this period.</p>
          </Card>
        ) : (
          [...groups.entries()].map(([name, list]) => {
            const m = money(list);
            return (
              <section key={name} className="mt-5">
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-lg font-black"><Hammer className="h-5 w-5 text-[#C59B63]" />{name}</h2>
                  <div className="text-sm text-[#5A5046]">
                    {m.jobs} job{m.jobs === 1 ? "" : "s"} · Bill {inr(m.charged)} · Expense {inr(m.expenses)} ·{" "}
                    <b className={m.profit >= 0 ? "text-green-700" : "text-red-600"}>Profit {inr(m.profit)}</b>
                  </div>
                </div>
                <div className="space-y-2">
                  {list.map((j) => {
                    const exp = Number(j.expense_total);
                    return (
                      <Card key={j.id}>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link href={`/admin/leads/${j.id}`} className="font-black hover:underline">
                              #{j.id} {j.name}
                            </Link>
                            <div className="text-xs text-[#8A7D71]">
                              {fmtDate(j.visit_date)} · {j.area ?? ""} · {j.sub_service || j.service || ""}
                            </div>
                            {j.work_done && <div className="mt-1 text-sm text-[#5A5046]">Work: {j.work_done}</div>}
                          </div>
                          <div className="text-right text-sm">
                            <div>Bill {inr(j.amount_charged)}</div>
                            <div className="text-xs text-[#8A7D71]">Received {inr(j.amount_received)}</div>
                            <div className={`font-bold ${j.amount_charged - exp >= 0 ? "text-green-700" : "text-red-600"}`}>
                              Profit {inr(j.amount_charged - exp)}
                            </div>
                          </div>
                        </div>
                        {j.expenses.length > 0 && (
                          <ul className="mt-2 space-y-0.5 border-t border-[#EFE8DD] pt-2 text-xs text-[#5A5046]">
                            {j.expenses.map((e) => (
                              <li key={e.id} className="flex justify-between gap-2">
                                <span>
                                  {e.item}
                                  {e.qty > 1 ? ` × ${e.qty}` : ""}{" "}
                                  <span className="text-[#8A7D71]">({EXPENSE_KINDS[e.kind] ?? e.kind})</span>
                                </span>
                                <span>{inr(e.amount)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </Card>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}
      </Page>
    </>
  );
}
