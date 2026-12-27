import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured } from "@/lib/db";
import { istToday, LEAD_SOURCES, listCarpenters } from "@/lib/leads";
import { createLeadAction } from "../../actions";
import { LeadFields } from "../../_components/LeadFields";
import { AdminNav, btnGold, Card, DbMissing, inputCls, labelCls, Page } from "../../_components/ui";

export default async function NewLeadPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const { e } = await searchParams;
  const carpenters = await listCarpenters(true);

  return (
    <>
      <AdminNav active="/admin/leads/new" />
      <Page>
        <h1 className="mb-3 text-xl font-black">Add booking</h1>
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
                  {Object.entries(LEAD_SOURCES).map(([k, label]) => (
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
            <button className={`${btnGold} w-full sm:w-auto`}>Save booking</button>
          </form>
        </Card>
      </Page>
    </>
  );
}
