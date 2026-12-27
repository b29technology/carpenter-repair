import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Phone } from "lucide-react";
import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured, query } from "@/lib/db";
import { siteConfig } from "@/config/site";
import {
  EXPENSE_KINDS,
  getLead,
  inr,
  LEAD_SOURCES,
  LEAD_STATUSES,
  listCarpenters,
  listExpenses,
  PAYMENT_MODES,
} from "@/lib/leads";
import { REVIEW_TAGS_BY_ID } from "@/lib/customer-reviews";
import { addExpenseAction, deleteExpenseAction, updateLeadAction } from "@/app/admin/actions";
import { LeadFields } from "@/app/admin/_components/LeadFields";
import { CopyButton } from "@/app/admin/_components/CopyButton";
import { btnDark, btnGold, Card, DbMissing, fmtDate, inputCls, labelCls, Page, Stars, StatusBadge, iconCls } from "@/app/admin/_components/ui";
import { SubmitButton } from "@/app/admin/_components/SubmitButton";
import { Combobox } from "@/app/admin/_components/Combobox";
import { DeleteLead } from "@/app/admin/_components/DeleteLead";
import { AuditList, type AuditRow } from "@/app/admin/_components/AuditList";

interface ReviewRow {
  rating: number;
  name: string;
  tags: string | null;
  comment: string | null;
  status: string;
}

export default async function LeadPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; e?: string }>;
}) {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const { id } = await params;
  const sp = await searchParams;
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0) notFound();

  const [lead, expenses, carpenters, reviews, history] = await Promise.all([
    getLead(leadId),
    listExpenses(leadId),
    listCarpenters(),
    query<ReviewRow>("SELECT rating, name, tags, comment, status FROM reviews WHERE lead_id = ?", [leadId]),
    query<AuditRow>(
      `SELECT id, created_at, actor, action, entity, entity_id, summary, details, session_id, ip, location, device
       FROM audit_log WHERE entity = 'lead' AND entity_id = ? ORDER BY id DESC LIMIT 50`,
      [leadId]
    ),
  ]);
  if (!lead) notFound();
  const review = reviews[0];
  const closed = lead.status === "done" || lead.status === "not_done" || lead.status === "cancelled";

  const expenseTotal = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const profit = lead.amount_charged - expenseTotal;
  const due = lead.amount_charged - lead.amount_received;
  const site = siteConfig.url.replace(/\/+$/, "");
  const reviewUrl = `${site}/review/${lead.review_token}`;
  const reviewMsg =
    `Hi ${lead.name.split(/\s+/)[0]}, thank you for choosing Carpenter Repair Hyderabad. ` +
    `How was the work? It takes 20 seconds to rate us: ${reviewUrl}`;
  let options: { name: string; qty: number; price: number }[] = [];
  try {
    options = lead.options_json ? JSON.parse(lead.options_json) : [];
  } catch {
    options = [];
  }

  return (
    <>
      <Page>
        <Link href="/admin/bookings" className="text-sm font-semibold text-[#8A7D71]">
          ← Bookings
        </Link>
        {sp.saved === "1" && <p className="mt-2 rounded-lg bg-green-50 p-2 text-sm text-green-700">Saved.</p>}
        {sp.e === "1" && (
          <p className="mt-2 rounded-lg bg-red-50 p-2 text-sm text-red-700">Name and a valid 10-digit mobile are required.</p>
        )}

        {/* Header */}
        <Card className="mt-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-black">{lead.name}</h2>
            <StatusBadge status={lead.status} />
            <span className="text-xs text-[#8A7D71]">
              #{lead.id} · {LEAD_SOURCES[lead.source] ?? lead.source} · added {lead.created_at.slice(0, 16)}
            </span>
          </div>
          <div className="mt-1 text-sm text-[#5A5046]">
            {lead.sub_service || lead.service || "Service not set"}
            {lead.area ? ` · ${lead.area}` : ""} · <CalendarDays className={iconCls} />
            {fmtDate(lead.visit_date)}
            {lead.visit_slot ? `, ${lead.visit_slot}` : ""}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={`tel:+91${lead.phone}`} className={btnDark}>
              <Phone className="-mt-0.5 mr-1.5 inline h-4 w-4 text-[#C59B63]" />
              {lead.phone}
            </a>
            <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white">
              WhatsApp
            </a>
          </div>
          {(lead.est_price || lead.property_type || lead.customer_notes || options.length > 0) && (
            <div className="mt-3 space-y-1 rounded-xl bg-[#FAF6EF] p-3 text-sm text-[#5A5046]">
              {lead.est_price && <div>Price shown: <b>{lead.est_price}</b></div>}
              {lead.property_type && <div>Property: {lead.property_type}</div>}
              {options.length > 0 && (
                <div>
                  Options picked:{" "}
                  {options.map((o) => `${o.name}${o.qty > 1 ? ` × ${o.qty}` : ""} (${inr(o.price * o.qty)})`).join(", ")}
                </div>
              )}
              {lead.customer_notes && <div className="whitespace-pre-line">Customer note: {lead.customer_notes}</div>}
              {lead.page_url && <div className="truncate text-xs text-[#8A7D71]">From page: {lead.page_url}</div>}
            </div>
          )}
        </Card>

        {/* Money summary */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: "Bill", value: inr(lead.amount_charged) },
            { label: "Expenses", value: inr(expenseTotal) },
            { label: "Profit", value: inr(profit), cls: profit >= 0 ? "text-green-700" : "text-red-600" },
            { label: "Payment due", value: inr(due), cls: due > 0 ? "text-red-600" : "" },
          ].map((m) => (
            <Card key={m.label} className="!p-3">
              <div className="text-[11px] font-bold uppercase text-[#8A7D71]">{m.label}</div>
              <div className={`text-lg font-black ${m.cls ?? ""}`}>{m.value}</div>
            </Card>
          ))}
        </div>

        {/* Edit */}
        <Card className="mt-3">
          <h2 className="mb-3 font-black">Booking & work</h2>
          <form action={updateLeadAction} className="space-y-4">
            <input type="hidden" name="id" value={lead.id} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelCls} htmlFor="status">Status</label>
                <Combobox id="status" name="status" defaultValue={lead.status} options={Object.entries(LEAD_STATUSES).map(([value, label]) => ({ value, label }))} />
              </div>
              <div>
                <label className={labelCls} htmlFor="status_reason">Reason (if not done / cancelled)</label>
                <input id="status_reason" name="status_reason" maxLength={200} defaultValue={lead.status_reason ?? ""} placeholder="e.g. price too high, customer not home" className={inputCls} />
              </div>
            </div>
            <details open={!closed} className="rounded-xl border border-[#EFE8DD] p-3">
              <summary className="cursor-pointer text-sm font-bold text-[#5A5046]">Customer, visit & carpenter</summary>
              <div className="mt-3">
                <LeadFields carpenters={carpenters} v={lead} />
              </div>
            </details>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="work_done">Work done</label>
                <textarea id="work_done" name="work_done" rows={2} maxLength={2000} defaultValue={lead.work_done ?? ""} placeholder="e.g. Changed 4 hinges, fixed drawer channel" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="amount_charged">Bill amount (₹)</label>
                <input id="amount_charged" name="amount_charged" inputMode="numeric" defaultValue={lead.amount_charged || ""} className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="amount_received">Received from customer (₹)</label>
                <input id="amount_received" name="amount_received" inputMode="numeric" defaultValue={lead.amount_received || ""} className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="payment_mode">Payment mode</label>
                <Combobox id="payment_mode" name="payment_mode" defaultValue={lead.payment_mode ?? ""} placeholder="Choose" options={[{ value: "", label: "Not set" }, ...Object.entries(PAYMENT_MODES).map(([value, label]) => ({ value, label }))]} />
              </div>
              <div>
                <label className={labelCls} htmlFor="admin_notes">Private notes</label>
                <input id="admin_notes" name="admin_notes" maxLength={2000} defaultValue={lead.admin_notes ?? ""} className={inputCls} />
              </div>
            </div>
            <SubmitButton className={`${btnGold} w-full sm:w-auto`} pendingText="Saving…">Save</SubmitButton>
          </form>
        </Card>

        {/* Expenses */}
        <Card className="mt-3">
          <h2 id="expenses" className="mb-3 scroll-mt-16 font-black">Items & expenses</h2>
          {sp.e === "exp" && <p className="mb-2 rounded-lg bg-red-50 p-2 text-sm text-red-700">Write the item and an amount.</p>}
          {expenses.length > 0 && (
            <div className="mb-4 divide-y divide-[#EFE8DD] text-sm">
              {expenses.map((e) => (
                <div key={e.id} className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <div className="font-semibold">
                      {e.item}
                      {e.qty > 1 ? ` × ${e.qty}` : ""}
                    </div>
                    <div className="text-xs text-[#8A7D71]">{EXPENSE_KINDS[e.kind] ?? e.kind}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">{inr(e.amount)}</span>
                    <form action={deleteExpenseAction}>
                      <input type="hidden" name="id" value={e.id} />
                      <input type="hidden" name="lead_id" value={lead.id} />
                      <SubmitButton className="text-xs font-semibold text-red-600" ariaLabel={`Remove ${e.item}`}>
                        Remove
                      </SubmitButton>
                    </form>
                  </div>
                </div>
              ))}
              <div className="flex justify-between py-2 font-black">
                <span>Total</span>
                <span>{inr(expenseTotal)}</span>
              </div>
            </div>
          )}
          <form action={addExpenseAction} className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_2fr_80px_120px_auto]">
            <input type="hidden" name="lead_id" value={lead.id} />
            <Combobox name="kind" ariaLabel="Type" defaultValue="material" options={Object.entries(EXPENSE_KINDS).map(([value, label]) => ({ value, label }))} />
            <input name="item" required maxLength={120} placeholder="Item, e.g. Hettich hinge" className={inputCls} aria-label="Item" />
            <input name="qty" inputMode="numeric" defaultValue={1} className={inputCls} aria-label="Quantity" />
            <input name="amount" required inputMode="numeric" placeholder="Total ₹" className={inputCls} aria-label="Total amount" />
            <SubmitButton className={`${btnDark} col-span-2 sm:col-span-1`} pendingText="Adding…">Add</SubmitButton>
          </form>
          <p className="mt-2 text-xs text-[#8A7D71]">Amount is the total for that line (qty × rate). Profit = bill − all expenses.</p>
        </Card>

        {/* Review */}
        <Card className="mt-3">
          <h2 className="mb-2 font-black">Customer review</h2>
          {review ? (
            <div className="text-sm">
              <div>
                <Stars rating={review.rating} /> by <b>{review.name}</b>{" "}
                <span className="text-xs text-[#8A7D71]">({review.status})</span>
              </div>
              {review.tags && (
                <div className="mt-1 text-xs text-[#8A7D71]">
                  {review.tags.split(",").map((t) => REVIEW_TAGS_BY_ID[t]?.label ?? t).join(" · ")}
                </div>
              )}
              {review.comment && <p className="mt-1 text-[#5A5046]">&ldquo;{review.comment}&rdquo;</p>}
              <Link href="/admin/reviews" className="mt-2 inline-block text-sm font-bold text-[#C59B63]">
                Approve / hide →
              </Link>
            </div>
          ) : (
            <>
              <p className="mb-2 text-sm text-[#5A5046]">Send this link after the work. The customer taps stars and options, and writes their name.</p>
              <div className="mb-3 break-all rounded-xl bg-[#FAF6EF] p-3 text-xs">{reviewUrl}</div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/91${lead.phone}?text=${encodeURIComponent(reviewMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white"
                >
                  Send on WhatsApp
                </a>
                <CopyButton text={reviewMsg} label="Copy message" />
              </div>
            </>
          )}
        </Card>
        <Card className="mt-3">
          <h2 className="mb-1 font-black">History</h2>
          <p className="mb-1 text-xs text-[#8A7D71]">Who changed this booking, when, and from which device.</p>
          <AuditList rows={history} showLinks={false} />
        </Card>

        <div className="mt-6 flex justify-end">
          <DeleteLead id={lead.id} name={lead.name} />
        </div>
      </Page>
    </>
  );
}
