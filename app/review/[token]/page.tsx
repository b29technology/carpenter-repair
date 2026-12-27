import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeartHandshake } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { dbConfigured, query } from "@/lib/db";
import { getLeadByToken } from "@/lib/leads";
import { REVIEW_TAGS } from "@/lib/customer-reviews";
import { siteConfig } from "@/config/site";
import { ReviewForm } from "./ReviewForm";

export const metadata: Metadata = {
  title: "Rate your carpenter visit",
  robots: { index: false, follow: false },
};

export default async function ReviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ done?: string; e?: string }>;
}) {
  const { token } = await params;
  const sp = await searchParams;
  if (!dbConfigured()) notFound();
  const lead = await getLeadByToken(token);
  if (!lead) notFound();

  const [existing] = await query<{ id: number }>("SELECT id FROM reviews WHERE lead_id = ?", [lead.id]);
  const done = Boolean(existing) || sp.done === "1";
  const what = lead.sub_service || lead.service || "Carpenter visit";
  const firstName = lead.name.split(/\s+/)[0] ?? "";

  return (
    <main className="min-h-screen bg-[#FAF6EF] px-4 py-8">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center gap-3">
          <BrandMark className="h-10 w-10" />
          <div>
            <div className="text-base font-black text-[#1F1B18]">Carpenter Repair</div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8A7D71]">Hyderabad</div>
          </div>
        </div>

        {done ? (
          <div className="rounded-2xl border border-[#EFE8DD] bg-white p-6 text-center shadow-sm">
            <HeartHandshake className="mx-auto h-12 w-12 text-[#C59B63]" />
            <h1 className="mt-3 text-xl font-black text-[#1F1B18]">Thank you for your review!</h1>
            <p className="mt-2 text-sm text-[#5A5046]">
              It helps other families in Hyderabad find a carpenter they can trust.
            </p>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="mt-5 inline-flex rounded-full bg-[#1F1B18] px-5 py-3 text-sm font-bold text-white"
            >
              Need us again? Call {siteConfig.phone}
            </a>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#EFE8DD] bg-white p-5 shadow-sm">
            <h1 className="text-xl font-black text-[#1F1B18]">How was our carpenter&apos;s work?</h1>
            <div className="mt-3 rounded-xl bg-[#FAF6EF] p-3 text-sm text-[#5A5046]">
              <div className="font-bold text-[#1F1B18]">{what}</div>
              {lead.area && <div>{lead.area}, Hyderabad</div>}
              <div className="text-xs text-[#8A7D71]">Booking #{lead.id}</div>
            </div>
            {sp.e === "1" && (
              <p className="mt-3 rounded-lg bg-red-50 p-2 text-sm text-red-700">Please pick the stars and write your name.</p>
            )}
            {sp.e === "wait" && (
              <p className="mt-3 rounded-lg bg-red-50 p-2 text-sm text-red-700">Too many tries. Please try again in a while.</p>
            )}
            <ReviewForm
              token={token}
              defaultName={firstName}
              tags={REVIEW_TAGS.map((t) => ({ id: t.id, label: t.label, sentence: t.sentence }))}
            />
          </div>
        )}
      </div>
    </main>
  );
}
