import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured } from "@/lib/db";
import { istToday, LEAD_SOURCES, listCarpenters } from "@/lib/leads";
import { createLeadAction } from "@/app/admin/actions";
import { LeadFields } from "@/app/admin/_components/LeadFields";
import { btnGold, Card, DbMissing, inputCls, labelCls, Page } from "@/app/admin/_components/ui";
import { SubmitButton } from "@/app/admin/_components/SubmitButton";

export default async function NewLeadPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const { e } = await searchParams;
  const carpenters = await listCarpenters(true);

  return (
    <>
      <Page>
        <p className="mb-4 text-sm text-[#5A5046]">For bookings that came on a phone call, WhatsApp or from an old customer.</p>
        {e === "1" && (
          <p className="mb-3 rounded-lg bg-red-50 p-2 text-sm text-red-700">Name and a valid 10-digit mobile are required.</p>
        )}
        <Card>
          <form action={createLeadAction} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="source">Came from</label>
                <select id="source" name="source" defaultValue="call" className={inputCls}>
                  {Object.entries(LEAD_SOURCES).filter(([k]) => k !== "demo").map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls} htmlFor="lead_type">Type</label>
                <select id="lead_type" name="lead_type" defaultValue="repair" className={inputCls}>
                  <option value="repair">Repair / service</option>
                  <option value="interior">Interior work</option>
                </select>
              </div>
            </div>
            <LeadFields carpenters={carpenters} v={{ visit_date: istToday() }} />
            <div>
              <label className={labelCls} htmlFor="est_price">Price told to customer</label>
              <input id="est_price" name="est_price" maxLength={60} placeholder="e.g. ₹450" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="customer_notes">Notes</label>
              <textarea id="customer_notes" name="customer_notes" rows={3} maxLength={2000} className={inputCls} />
            </div>
            <SubmitButton className={`${btnGold} w-full sm:w-auto`} pendingText="Saving…">Save booking</SubmitButton>
          </form>
        </Card>
      </Page>
    </>
  );
}
