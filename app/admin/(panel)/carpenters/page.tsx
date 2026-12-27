import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured, query } from "@/lib/db";
import { inr, istToday, listCarpenters, monthStart } from "@/lib/leads";
import { addCarpenterAction, toggleCarpenterAction } from "@/app/admin/actions";
import { btnGold, Card, DbMissing, inputCls, Page } from "@/app/admin/_components/ui";
import { SubmitButton } from "@/app/admin/_components/SubmitButton";

interface Stat {
  carpenter_id: number;
  jobs: number;
  charged: number;
  expenses: number;
}

export default async function CarpentersPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const { e } = await searchParams;
  const today = istToday();
  const from = monthStart(today);
  const [carpenters, stats] = await Promise.all([
    listCarpenters(),
    query<Stat>(
      `SELECT l.carpenter_id, COUNT(*) AS jobs, SUM(l.amount_charged) AS charged,
         COALESCE(SUM((SELECT SUM(x.amount) FROM lead_expenses x WHERE x.lead_id = l.id)), 0) AS expenses
       FROM leads l
       WHERE l.status = 'done' AND l.carpenter_id IS NOT NULL
         AND COALESCE(l.visit_date, DATE(l.created_at)) BETWEEN ? AND ?
       GROUP BY l.carpenter_id`,
      [from, today]
    ),
  ]);
  const byId = new Map(stats.map((s) => [Number(s.carpenter_id), s]));

  return (
    <>
      <Page>
        <Card className="mb-4">
          <form action={addCarpenterAction} className="grid grid-cols-1 gap-2 sm:grid-cols-[2fr_1fr_auto]">
            <input name="name" required maxLength={80} placeholder="Carpenter name" className={inputCls} aria-label="Carpenter name" />
            <input name="phone" inputMode="tel" maxLength={20} placeholder="Mobile (optional)" className={inputCls} aria-label="Mobile" />
            <SubmitButton className={btnGold} pendingText="Adding…">Add carpenter</SubmitButton>
          </form>
          {e === "1" && <p className="mt-2 text-sm text-red-600">Write a name.</p>}
        </Card>

        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#8A7D71]">This month (work done)</p>
        <div className="space-y-2">
          {carpenters.length === 0 && (
            <Card>
              <p className="text-sm text-[#5A5046]">No carpenters yet. Add them above, then pick one on each booking.</p>
            </Card>
          )}
          {carpenters.map((c) => {
            const s = byId.get(c.id);
            const charged = Number(s?.charged ?? 0);
            const exp = Number(s?.expenses ?? 0);
            return (
              <Card key={c.id} className={c.active ? "" : "opacity-60"}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-black">
                      {c.name} {!c.active && <span className="text-xs font-semibold text-[#8A7D71]">(inactive)</span>}
                    </div>
                    {c.phone && (
                      <a href={`tel:+91${c.phone}`} className="text-sm text-[#5A5046]">
                        {c.phone}
                      </a>
                    )}
                  </div>
                  <div className="flex gap-4 text-sm">
                    <div>
                      <div className="text-[11px] uppercase text-[#8A7D71]">Jobs</div>
                      <div className="font-black">{Number(s?.jobs ?? 0)}</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase text-[#8A7D71]">Bill</div>
                      <div className="font-black">{inr(charged)}</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase text-[#8A7D71]">Expense</div>
                      <div className="font-black">{inr(exp)}</div>
                    </div>
                    <div>
                      <div className="text-[11px] uppercase text-[#8A7D71]">Profit</div>
                      <div className={`font-black ${charged - exp >= 0 ? "text-green-700" : "text-red-600"}`}>{inr(charged - exp)}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/report?carpenter=${c.id}&from=${from}&to=${today}`} className="text-sm font-bold text-[#C59B63]">
                      Details →
                    </Link>
                    <form action={toggleCarpenterAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <SubmitButton className="text-xs font-semibold text-[#8A7D71]">{c.active ? "Deactivate" : "Activate"}</SubmitButton>
                    </form>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Page>
    </>
  );
}
