import Link from "next/link";
import { FIELD_LABELS } from "@/lib/audit-labels";
import { LEAD_STATUSES, PAYMENT_MODES } from "@/lib/leads";
import {
  Globe,
  KeyRound,
  LogIn,
  LogOut,
  MessageSquareText,
  Pencil,
  Plus,
  ShieldAlert,
  Trash2,
  UserCog,
  Database,
  Copy,
} from "lucide-react";

export interface AuditRow {
  id: number;
  created_at: string;
  actor: "admin" | "website" | "customer" | "system";
  action: string;
  entity: string | null;
  entity_id: number | null;
  summary: string;
  details: string | null;
  session_id: string | null;
  ip: string | null;
  location: string | null;
  device: string | null;
}


function iconFor(action: string) {
  if (action === "login") return { Icon: LogIn, cls: "bg-blue-50 text-blue-700" };
  if (action === "logout") return { Icon: LogOut, cls: "bg-gray-100 text-gray-600" };
  if (action.startsWith("login.")) return { Icon: ShieldAlert, cls: "bg-red-50 text-red-600" };
  if (action.endsWith(".delete")) return { Icon: Trash2, cls: "bg-red-50 text-red-600" };
  if (action === "lead.website") return { Icon: Globe, cls: "bg-emerald-50 text-emerald-700" };
  if (action === "lead.duplicate_blocked") return { Icon: Copy, cls: "bg-amber-50 text-amber-700" };
  if (action.endsWith(".create") || action.endsWith(".add")) return { Icon: Plus, cls: "bg-emerald-50 text-emerald-700" };
  if (action.startsWith("review")) return { Icon: MessageSquareText, cls: "bg-amber-50 text-amber-700" };
  if (action.startsWith("carpenter")) return { Icon: UserCog, cls: "bg-violet-50 text-violet-700" };
  if (action.startsWith("demo")) return { Icon: Database, cls: "bg-gray-100 text-gray-600" };
  if (action.startsWith("session")) return { Icon: KeyRound, cls: "bg-blue-50 text-blue-700" };
  return { Icon: Pencil, cls: "bg-[#F6EEE2] text-[#9A6B2B]" };
}

const ACTOR: Record<AuditRow["actor"], string> = {
  admin: "Admin",
  website: "Website",
  customer: "Customer",
  system: "System",
};

function showField(k: string, v: unknown): string {
  const map: Record<string, string> | undefined =
    k === "status" ? LEAD_STATUSES : k === "payment_mode" ? PAYMENT_MODES : undefined;
  if (map && typeof v === "string" && v in map) return map[v];
  return show(v);
}

function show(v: unknown): string {
  if (v === null || v === undefined || v === "") return "—";
  return String(v);
}

function Details({ row }: { row: AuditRow }) {
  if (!row.details) return null;
  let data: unknown;
  try {
    data = JSON.parse(row.details);
  } catch {
    return null;
  }
  const changes = (data as { changes?: Record<string, [unknown, unknown]> })?.changes;
  return (
    <details className="mt-2 rounded-lg border border-[#F0EAE1] bg-[#FCFAF6]">
      <summary className="cursor-pointer px-3 py-1.5 text-xs font-bold text-[#9A6B2B]">
        {changes ? "What changed" : row.action.endsWith(".delete") ? "Deleted data (full copy)" : "Details"}
      </summary>
      {changes ? (
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-[#8A7D71]">
              <th className="px-3 py-1 font-semibold">Field</th>
              <th className="px-3 py-1 font-semibold">Before</th>
              <th className="px-3 py-1 font-semibold">After</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(changes).map(([k, [a, b]]) => (
              <tr key={k} className="border-t border-[#F0EAE1] align-top">
                <td className="px-3 py-1.5 font-semibold text-[#5A5046]">{FIELD_LABELS[k] ?? k}</td>
                <td className="px-3 py-1.5 text-red-700 line-through decoration-red-300">{showField(k, a)}</td>
                <td className="px-3 py-1.5 font-semibold text-green-800">{showField(k, b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-all px-3 py-2 text-[11px] text-[#3D352E]">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </details>
  );
}

export function AuditList({ rows, showLinks = true }: { rows: AuditRow[]; showLinks?: boolean }) {
  if (rows.length === 0) return <p className="py-6 text-center text-sm text-[#8A7D71]">No activity yet.</p>;
  return (
    <ol className="divide-y divide-[#F0EAE1]">
      {rows.map((r) => {
        const { Icon, cls } = iconFor(r.action);
        const leadLink = showLinks && r.entity === "lead" && r.entity_id && r.action !== "lead.delete";
        return (
          <li key={r.id} className="flex gap-3 py-3">
            <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${cls}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm text-[#1F1B18]">
                {leadLink ? (
                  <Link href={`/admin/leads/${r.entity_id}`} className="hover:underline">
                    {r.summary}
                  </Link>
                ) : (
                  r.summary
                )}
              </div>
              <div className="mt-0.5 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-[#8A7D71]">
                <span className="font-semibold text-[#5A5046]">{r.created_at.slice(0, 16).replace(" ", ", ")}</span>
                <span className="rounded bg-[#F3ECE1] px-1.5 font-semibold text-[#5A5046]">{ACTOR[r.actor] ?? r.actor}</span>
                {r.device && <span>{r.device}</span>}
                {r.location && <span>· {r.location}</span>}
                {r.ip && <span>· IP {r.ip}</span>}
                {r.session_id && <span>· Session {r.session_id.slice(0, 6)}</span>}
              </div>
              <Details row={r} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}
