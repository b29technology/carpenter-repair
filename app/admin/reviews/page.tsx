import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured, query } from "@/lib/db";
import { REVIEW_TAGS_BY_ID } from "@/lib/customer-reviews";
import { setReviewStatusAction } from "../actions";
import { AdminNav, Card, DbMissing, Page, Stars } from "../_components/ui";

interface Row {
  id: number;
  lead_id: number;
  name: string;
  area: string | null;
  service: string | null;
  rating: number;
  tags: string | null;
  comment: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

const STATUS_LABEL = { pending: "Waiting", approved: "On website", rejected: "Hidden" };

export default async function ReviewsPage() {
  await requireAdmin();
  if (!dbConfigured()) return <DbMissing />;
  const rows = await query<Row>(
    `SELECT * FROM reviews ORDER BY FIELD(status, 'pending', 'approved', 'rejected'), created_at DESC LIMIT 200`
  );

  return (
    <>
      <AdminNav active="/admin/reviews" />
      <Page>
        <h1 className="mb-1 text-xl font-black">Customer reviews</h1>
        <p className="mb-4 text-sm text-[#5A5046]">
          Approved reviews show on the homepage and on that area&apos;s page (updates within a few minutes).
        </p>
        {rows.length === 0 && (
          <Card>
            <p className="text-sm text-[#5A5046]">No reviews yet. Open a booking and send the review link on WhatsApp.</p>
          </Card>
        )}
        <div className="space-y-2">
          {rows.map((r) => (
            <Card key={r.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Stars rating={r.rating} />
                    <b>{r.name}</b>
                    <span className="text-xs text-[#8A7D71]">
                      {r.area ?? ""} · {r.created_at.slice(0, 10)} ·{" "}
                      <Link href={`/admin/leads/${r.lead_id}`} className="underline">
                        booking #{r.lead_id}
                      </Link>
                    </span>
                  </div>
                  {r.service && <div className="text-xs text-[#8A7D71]">{r.service}</div>}
                  {r.tags && (
                    <div className="mt-1 text-xs text-[#5A5046]">
                      {r.tags.split(",").map((t) => REVIEW_TAGS_BY_ID[t]?.label ?? t).join(" · ")}
                    </div>
                  )}
                  {r.comment && <p className="mt-1 text-sm">&ldquo;{r.comment}&rdquo;</p>}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#8A7D71]">{STATUS_LABEL[r.status]}</span>
                  {r.status !== "approved" && (
                    <form action={setReviewStatusAction}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="status" value="approved" />
                      <button className="rounded-full bg-green-600 px-3 py-1.5 text-xs font-bold text-white">Approve</button>
                    </form>
                  )}
                  {r.status !== "rejected" && (
                    <form action={setReviewStatusAction}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="status" value="rejected" />
                      <button className="rounded-full border border-[#E6DCCD] px-3 py-1.5 text-xs font-bold text-[#5A5046]">Hide</button>
                    </form>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Page>
    </>
  );
}
