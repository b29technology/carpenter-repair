import { Star } from "lucide-react";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/leads";
import { priorityTier } from "@/data/priorityAreas";

export function Page({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-6xl">{children}</div>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-[#ECE4D8] bg-white p-4 shadow-[0_1px_2px_rgba(31,27,24,0.04)] ${className}`}>{children}</section>;
}

const STATUS_STYLE: Record<LeadStatus, string> = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  scheduled: "bg-amber-50 text-amber-800 border-amber-200",
  done: "bg-green-50 text-green-700 border-green-200",
  not_done: "bg-red-50 text-red-700 border-red-200",
  cancelled: "bg-gray-100 text-gray-500 border-gray-200",
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-bold ${STATUS_STYLE[status] ?? ""}`}>
      {LEAD_STATUSES[status] ?? status}
    </span>
  );
}

/** Shows "Priority" (HITEC City, Gachibowli, Kondapur) or "Premium" (rest of the West belt) next to a booking. */
export function PriorityBadge({ area }: { area?: string | null }) {
  const tier = priorityTier(area);
  if (!tier) return null;
  return tier === 1 ? (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 text-[11px] font-black text-amber-900">
      <Star className="h-3 w-3 fill-amber-500 text-amber-500" /> Priority
    </span>
  ) : (
    <span className="inline-block rounded-full border border-[#E6DCCD] bg-[#F9F6F0] px-2 py-0.5 text-[11px] font-bold text-[#7A4B1A]">Premium</span>
  );
}

export function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${size} ${n <= rating ? "fill-amber-400 text-amber-400" : "text-[#D9CFC2]"}`} />
      ))}
    </span>
  );
}

const ico = "inline h-3.5 w-3.5 -mt-0.5 mr-1 text-[#C59B63]";
export const iconCls = ico;

export const inputCls =
  "w-full rounded-xl border border-[#E6DCCD] bg-white px-3 py-2.5 text-sm text-[#1F1B18] outline-none focus:border-[#C59B63]";
export const labelCls = "mb-1 block text-xs font-bold uppercase tracking-wide text-[#8A7D71]";
export const btnDark = "rounded-full bg-[#1F1B18] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#2D2621]";
export const btnGold = "rounded-full bg-[#C59B63] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#B58A52]";

export function fmtDate(ymd: string | null): string {
  if (!ymd) return "No date";
  const d = new Date(`${ymd.slice(0, 10)}T00:00:00Z`);
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

export function DbMissing() {
  return (
    <Page>
      <Card>
        <h1 className="text-lg font-black">Database not connected</h1>
        <p className="mt-2 text-sm text-[#5A5046]">
          Set <code>DATABASE_URL</code> in the Vercel environment (Hostinger MySQL), then redeploy.
        </p>
      </Card>
    </Page>
  );
}
