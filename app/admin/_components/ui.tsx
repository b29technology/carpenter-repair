import Link from "next/link";
import { BarChart3, ClipboardList, LogOut, Plus, Star, Users } from "lucide-react";
import { logoutAction } from "../actions";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/leads";

const NAV = [
  { href: "/admin", label: "Bookings", Icon: ClipboardList },
  { href: "/admin/leads/new", label: "Add", Icon: Plus },
  { href: "/admin/report", label: "Report", Icon: BarChart3 },
  { href: "/admin/carpenters", label: "Carpenters", Icon: Users },
  { href: "/admin/reviews", label: "Reviews", Icon: Star },
];

export function AdminNav({ active }: { active: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#EFE8DD] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-3 py-2">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold ${
              active === n.href ? "bg-[#1F1B18] text-white" : "text-[#5A5046] hover:bg-[#F3ECE1]"
            }`}
          >
            <n.Icon className="h-4 w-4" />
            {n.label}
          </Link>
        ))}
        <form action={logoutAction} className="ml-auto">
          <button className="inline-flex items-center gap-1 whitespace-nowrap px-2 py-2 text-xs font-semibold text-[#8A7D71]">
            <LogOut className="h-3.5 w-3.5" />
            Log out
          </button>
        </form>
      </div>
    </header>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-5xl px-3 pb-16 pt-4 sm:px-4">{children}</main>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-[#EFE8DD] bg-white p-4 shadow-xs ${className}`}>{children}</section>;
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
