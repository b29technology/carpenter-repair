import { requireAdmin } from "@/lib/admin-auth";
import { dbConfigured, query } from "@/lib/db";
import { AdminShell } from "@/app/admin/_components/AdminShell";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  let pendingReviews = 0;
  let newLeads = 0;
  if (dbConfigured()) {
    try {
      const [row] = await query<{ reviews: number; leads: number }>(
        `SELECT (SELECT COUNT(*) FROM reviews WHERE status = 'pending') AS reviews,
                (SELECT COUNT(*) FROM leads WHERE status = 'new') AS leads`
      );
      pendingReviews = Number(row?.reviews ?? 0);
      newLeads = Number(row?.leads ?? 0);
    } catch {
      /* badges are optional; pages show their own DB errors */
    }
  }

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  return (
    <AdminShell pendingReviews={pendingReviews} newLeads={newLeads} today={today}>
      {children}
    </AdminShell>
  );
}
