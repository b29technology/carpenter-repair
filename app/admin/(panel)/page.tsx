import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  Database,
  Hammer,
  IndianRupee,
  Inbox,
  Receipt,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured } from "@/lib/db";
import { dashboardData, hasDemoData, inr, LEAD_SOURCES, listLeads, type LeadSource } from "@/lib/leads";
import { deleteDemoAction, loadDemoAction } from "@/app/admin/actions";
import { BarChart } from "@/app/admin/_components/BarChart";
import { SubmitButton } from "@/app/admin/_components/SubmitButton";
import { Card, DbMissing, fmtDate, Page, PriorityBadge, StatusBadge } from "@/app/admin/_components/ui";

function Kpi({
  label,
  value,
  sub,
  Icon,
  tone = "default",
  href,
}: {
  label: string;
  value: string;
  sub?: string;
  Icon: React.ComponentType<{ className?: string }>;
  tone?: "default" | "good" | "bad";
  href?: string;
}) {
  const body = (
    <div className="flex h-full items-start justify-between gap-3 rounded-xl border border-[#ECE4D8] bg-white p-4 shadow-[0_1px_2px_rgba(31,27,24,0.04)] transition-colors hover:border-[#D9C3A1]">
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[#8A7D71]">{label}</div>
        <div
          className={`mt-1 text-2xl font-black tracking-tight ${
            tone === "good" ? "text-green-700" : tone === "bad" ? "text-red-600" : "text-[#1F1B18]"
          }`}
        >
          {value}
        </div>
        {sub && <div className="mt-0.5 text-xs text-[#8A7D71]">{sub}</div>}
      </div>
      <div className="rounded-lg bg-[#F6EEE2] p-2 text-[#9A6B2B]">
        <Icon className="h-5 w-5" />
      </div>
    </div>
  );
  return href ? (
    <Link href={href} className="block">
      {body}
    </Link>
  ) : (
    body
  );
}

function SectionHead({ title, href, linkText }: { title: string; href?: string; linkText?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-black text-[#1F1B18]">{title}</h2>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6B2B] hover:underline">
          {linkText ?? "View all"} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const { demo } = await searchParams;

  const [d, todayList, newList, demoLoaded] = await Promise.all([
    dashboardData(),
    listLeads("today", ""),
    listLeads("new", ""),
    hasDemoData(),
  ]);

  const points = (key: "bookings" | "revenue") =>
    d.days.map((p) => {
      const date = new Date(`${p.day}T00:00:00Z`);
      return {
        key: p.day,
        label: String(date.getUTCDate()),
        full: date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }),
        value: p[key],
        display: key === "revenue" ? inr(p[key]) : String(p[key]),
      };
    });
  const bookings14 = d.days.reduce((s, p) => s + p.bookings, 0);
  const revenue14 = d.days.reduce((s, p) => s + p.revenue, 0);
  const sourceMax = Math.max(1, ...d.sources.map((s) => s.n));
  const prio = d.areas.filter((a) => a.tier > 0);
  const prioBookings = prio.reduce((s, a) => s + a.bookings, 0);
  const prioRevenue = prio.reduce((s, a) => s + a.revenue, 0);
  const areaMax = Math.max(1, ...d.areas.map((a) => a.revenue));

  return (
    <Page>
      {demo === "loaded" && (
        <p className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          Demo data added: 3 bookings, 2 carpenters, expenses and 1 review. Open them to see how it works.
        </p>
      )}
      {demo === "deleted" && (
        <p className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">Demo data removed.</p>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Today's visits" value={String(d.todayVisits)} sub={`${d.upcoming} upcoming`} Icon={CalendarCheck} href="/admin/bookings?view=today" />
        <Kpi label="New bookings" value={String(d.newLeads)} sub="Waiting for a call back" Icon={Inbox} href="/admin/bookings?view=new" />
        <Kpi label="Revenue this month" value={inr(d.month.charged)} sub={`${d.month.jobs} job${d.month.jobs === 1 ? "" : "s"} done`} Icon={IndianRupee} href="/admin/report" />
        <Kpi
          label="Profit this month"
          value={inr(d.month.profit)}
          sub={`Expenses ${inr(d.month.expenses)}`}
          Icon={TrendingUp}
          tone={d.month.profit >= 0 ? "good" : "bad"}
          href="/admin/report"
        />
        <Kpi label="Bookings this month" value={String(d.monthBookings)} sub="All sources" Icon={ClipboardList} href="/admin/bookings?view=all" />
        <Kpi label="Received this month" value={inr(d.month.received)} Icon={Wallet} />
        <Kpi
          label="Payment due"
          value={inr(d.paymentDue)}
          sub="From finished jobs"
          Icon={Receipt}
          tone={d.paymentDue > 0 ? "bad" : "default"}
          href="/admin/bookings?view=done"
        />
        <Kpi
          label="Customer rating"
          value={d.rating.count ? `${d.rating.avg.toFixed(1)} / 5` : "–"}
          sub={`${d.rating.count} on website · ${d.rating.pending} waiting`}
          Icon={Star}
          href="/admin/reviews"
        />
      </div>

      {/* Charts */}
      <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <BarChart title="Bookings received" total={String(bookings14)} points={points("bookings")} unit="bookings" format={(n) => String(Math.round(n))} />
        <BarChart
          title="Revenue from finished jobs"
          total={inr(revenue14)}
          points={points("revenue")}
          unit=""
          format={(n) => (n >= 1000 ? `₹${Math.round(n / 1000)}k` : `₹${Math.round(n)}`)}
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
        {/* Today's visits */}
        <Card className="lg:col-span-2">
          <SectionHead title="Today's visits" href="/admin/bookings?view=today" />
          {todayList.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#8A7D71]">No visits today.</p>
          ) : (
            <div className="divide-y divide-[#F0EAE1]">
              {todayList.slice(0, 6).map((l) => (
                <Link key={l.id} href={`/admin/leads/${l.id}`} className="flex items-center justify-between gap-3 py-2.5 hover:bg-[#FAF6EF]">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-bold">{l.name}</span>
                      <StatusBadge status={l.status} />
                      <PriorityBadge area={l.area} />
                    </div>
                    <div className="truncate text-xs text-[#8A7D71]">
                      {l.visit_slot || "Time not set"} · {l.area || "Area not set"} · {l.sub_service || l.service || ""}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#5A5046]">
                    <Hammer className="h-3.5 w-3.5 text-[#C59B63]" />
                    {l.carpenter_name ?? <span className="text-red-600">Not assigned</span>}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>

        {/* Carpenters */}
        <Card>
          <SectionHead title="Carpenters this month" href="/admin/carpenters" />
          {d.carpenters.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#8A7D71]">No finished jobs yet.</p>
          ) : (
            <ul className="space-y-3">
              {d.carpenters.map((c) => (
                <li key={c.name} className="flex items-center justify-between gap-2 text-sm">
                  <div className="min-w-0">
                    <div className="truncate font-bold">{c.name}</div>
                    <div className="text-xs text-[#8A7D71]">
                      {c.jobs} job{c.jobs === 1 ? "" : "s"} · Bill {inr(c.charged)}
                    </div>
                  </div>
                  <div className={`text-sm font-black ${c.charged - c.expenses >= 0 ? "text-green-700" : "text-red-600"}`}>
                    {inr(c.charged - c.expenses)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* New bookings */}
        <Card className="lg:col-span-2">
          <SectionHead title="New bookings to call" href="/admin/bookings?view=new" />
          {newList.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#8A7D71]">All caught up.</p>
          ) : (
            <div className="divide-y divide-[#F0EAE1]">
              {newList.slice(0, 6).map((l) => (
                <Link key={l.id} href={`/admin/leads/${l.id}`} className="flex items-center justify-between gap-3 py-2.5 hover:bg-[#FAF6EF]">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-bold">{l.name}</span>
                      <PriorityBadge area={l.area} />
                    </div>
                    <div className="truncate text-xs text-[#8A7D71]">
                      {LEAD_SOURCES[l.source as LeadSource] ?? l.source} · {l.area || ""} · {l.sub_service || l.service || ""}
                    </div>
                  </div>
                  <div className="shrink-0 text-right text-xs">
                    <div className="font-bold text-[#1F1B18]">{l.phone}</div>
                    <div className="text-[#8A7D71]">{fmtDate(l.visit_date)}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>

        {/* Sources */}
        <Card>
          <SectionHead title="Where bookings came from" />
          <p className="-mt-2 mb-3 text-xs text-[#8A7D71]">This month</p>
          {d.sources.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#8A7D71]">No bookings this month.</p>
          ) : (
            <ul className="space-y-2.5">
              {d.sources.map((s) => (
                <li key={s.source}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-semibold text-[#5A5046]">{LEAD_SOURCES[s.source as LeadSource] ?? s.source}</span>
                    <span className="font-bold text-[#1F1B18]">{s.n}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F3ECE1]">
                    <div className="h-2 rounded-full bg-[#B07A2A]" style={{ width: `${(s.n / sourceMax) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Areas */}
      <Card className="mt-4">
        <SectionHead title="Area-wise this month" href="/admin/bookings?view=priority" linkText="Open priority bookings" />
        <p className="-mt-2 mb-3 text-xs text-[#8A7D71]">
          Bookings made this month and the bill of those already done. Priority + premium areas:{" "}
          <span className="font-bold text-[#1F1B18]">
            {prioBookings} booking{prioBookings === 1 ? "" : "s"} · {inr(prioRevenue)}
          </span>
        </p>
        {d.areas.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#8A7D71]">No bookings this month.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 md:grid-cols-2">
            {d.areas.slice(0, 12).map((a) => (
              <li key={a.area}>
                <div className="mb-1 flex items-center justify-between gap-2 text-xs">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate font-semibold text-[#5A5046]">{a.area}</span>
                    <PriorityBadge area={a.area} />
                  </span>
                  <span className="shrink-0 text-[#8A7D71]">
                    {a.bookings} · <span className="font-bold text-[#1F1B18]">{inr(a.revenue)}</span>
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#F3ECE1]">
                  <div
                    className={`h-2 rounded-full ${a.tier === 1 ? "bg-[#B07A2A]" : a.tier === 2 ? "bg-[#D2A867]" : "bg-[#CFC4B6]"}`}
                    style={{ width: `${Math.max(2, (a.revenue / areaMax) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Demo data */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#D9C3A1] bg-[#FBF7F0] p-4">
        <div className="flex items-start gap-3">
          <Database className="mt-0.5 h-5 w-5 text-[#9A6B2B]" />
          <div>
            <div className="text-sm font-bold">Demo data</div>
            <p className="text-xs text-[#8A7D71]">
              {demoLoaded
                ? "Demo bookings are in the panel (names start with “Demo”). Remove them when you are done."
                : "Add 3 sample bookings, 2 carpenters and a review to see how the panel works. Demo reviews never go on the website."}
            </p>
          </div>
        </div>
        <form action={demoLoaded ? deleteDemoAction : loadDemoAction}>
          <SubmitButton
            pendingText={demoLoaded ? "Removing…" : "Adding…"}
            className={`rounded-lg px-4 py-2 text-sm font-bold ${
              demoLoaded ? "border border-red-200 bg-white text-red-600" : "bg-[#1F1B18] text-white"
            }`}
          >
            {demoLoaded ? <AlertCircle className="h-4 w-4" /> : <Database className="h-4 w-4" />}
            {demoLoaded ? "Remove demo data" : "Add demo data"}
          </SubmitButton>
        </form>
      </div>
    </Page>
  );
}
