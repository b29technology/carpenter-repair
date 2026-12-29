import Link from "next/link";
import { CalendarDays, Hammer } from "lucide-react";
import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured } from "@/lib/db";
import {
  countsForDashboard,
  inr,
  LEAD_SOURCES,
  listLeads,
  type LeadView,
} from "@/lib/leads";
import { Card, DbMissing, fmtDate, inputCls, Page, PriorityBadge, Stars, StatusBadge, iconCls } from "@/app/admin/_components/ui";

const VIEWS: { id: LeadView; label: string }[] = [
  { id: "today", label: "Today's visits" },
  { id: "upcoming", label: "Upcoming" },
  { id: "new", label: "New" },
  { id: "priority", label: "Priority areas" },
  { id: "done", label: "Work done" },
  { id: "all", label: "All" },
];

export default async function AdminHome({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; q?: string; deleted?: string }>;
}) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const sp = await searchParams;
  const q = (sp.q ?? "").slice(0, 60);
  const view: LeadView = q ? "all" : (VIEWS.find((v) => v.id === sp.view)?.id ?? "today");
  const [counts, leads] = await Promise.all([countsForDashboard(), listLeads(view, q)]);
  const badge: Partial<Record<LeadView, number>> = {
    today: counts.today,
    upcoming: counts.upcoming,
    new: counts.fresh,
    priority: counts.priority,
  };

  return (
    <>
      <Page>
        {sp.deleted === "1" && (
          <p className="mb-3 rounded-lg border border-green-200 bg-green-50 p-2 text-sm text-green-800">Booking deleted.</p>
        )}
        <form className="mb-3">
          <input name="q" defaultValue={q} placeholder="Search name, phone, area, service…" className={inputCls} />
        </form>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          {VIEWS.map((v) => (
            <Link
              key={v.id}
              href={`/admin/bookings?view=${v.id}`}
              className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-bold ${
                view === v.id && !q ? "border-[#C59B63] bg-[#C59B63] text-white" : "border-[#E6DCCD] bg-white text-[#5A5046]"
              }`}
            >
              {v.label}
              {badge[v.id] ? <span className="ml-1.5 opacity-80">{badge[v.id]}</span> : null}
            </Link>
          ))}
        </div>

        {leads.length === 0 ? (
          <Card>
            <p className="text-sm text-[#5A5046]">Nothing here.</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {leads.map((l) => {
              const exp = Number(l.expense_total);
              return (
                <Link key={l.id} href={`/admin/leads/${l.id}`} className="block">
                  <Card className="hover:border-[#C59B63]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-black">{l.name}</span>
                          <StatusBadge status={l.status} />
                          <PriorityBadge area={l.area} />
                          <span className="text-[11px] text-[#8A7D71]">
                            #{l.id} · {LEAD_SOURCES[l.source] ?? l.source}
                          </span>
                        </div>
                        <div className="mt-1 truncate text-sm text-[#5A5046]">
                          {l.sub_service || l.service || "Service not set"}
                          {l.area ? ` · ${l.area}` : ""}
                        </div>
                        <div className="mt-1 text-xs text-[#8A7D71]">
                          <CalendarDays className={iconCls} />
                          {fmtDate(l.visit_date)}
                          {l.visit_slot ? ` · ${l.visit_slot}` : ""}
                          <span className="mx-1">·</span>
                          <Hammer className={iconCls} />
                          {l.carpenter_name ?? "No carpenter"}
                        </div>
                      </div>
                      <div className="shrink-0 text-right text-xs">
                        <div className="font-bold text-[#1F1B18]">{l.phone}</div>
                        {l.status === "done" && (
                          <div className="mt-1">
                            <div>{inr(l.amount_charged)}</div>
                            <div className={l.amount_charged - exp >= 0 ? "text-green-700" : "text-red-600"}>
                              Profit {inr(l.amount_charged - exp)}
                            </div>
                          </div>
                        )}
                        {l.review_rating ? <div className="mt-1"><Stars rating={Number(l.review_rating)} size="h-3 w-3" /></div> : null}
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </Page>
    </>
  );
}
