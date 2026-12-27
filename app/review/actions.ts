"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { execute } from "@/lib/db";
import { getLeadByToken } from "@/lib/leads";
import { REVIEW_TAGS_BY_ID } from "@/lib/customer-reviews";
import { createRateLimiter, getClientIp } from "@/lib/request-guard";
import { sendTelegramNotification } from "@/lib/telegram";
import { escapeHtml } from "@/lib/escape-html";
import { siteConfig } from "@/config/site";
import { audit } from "@/lib/audit";

const reviewLimiter = createRateLimiter(10, 60 * 60 * 1000);

export async function submitReviewAction(formData: FormData) {
  const token = String(formData.get("token") ?? "");
  const lead = await getLeadByToken(token);
  if (!lead) redirect("/");

  const back = `/review/${token}`;
  if (!reviewLimiter.hit(getClientIp(await headers()))) redirect(`${back}?e=wait`);

  const rating = Number(formData.get("rating"));
  const name = String(formData.get("name") ?? "").trim().slice(0, 60);
  const comment = String(formData.get("comment") ?? "").trim().slice(0, 1000);
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .filter((t) => Object.hasOwn(REVIEW_TAGS_BY_ID, t))
    .slice(0, 10)
    .join(",");

  if (!Number.isInteger(rating) || rating < 1 || rating > 5 || name.length < 2) redirect(`${back}?e=1`);

  // One review per booking (unique lead_id): a second submit is ignored.
  const res = await execute(
    `INSERT IGNORE INTO reviews (lead_id, name, area, service, rating, tags, comment, status)
     VALUES (?,?,?,?,?,?,?, 'pending')`,
    [lead.id, name, lead.area, lead.sub_service || lead.service, rating, tags || null, comment || null]
  );
  if (res.affectedRows > 0) {
    await audit({
      actor: "customer",
      action: "review.submit",
      entity: "review",
      entityId: res.insertId,
      summary: `Customer ${name} left a ${rating}★ review for booking #${lead.id}`,
      details: { rating, tags, comment },
    });
    const site = siteConfig.url.replace(/\/+$/, "");
    await sendTelegramNotification(
      `⭐ <b>New review (${rating}/5)</b> from ${escapeHtml(name)} for booking #${lead.id}\n` +
        (comment ? `"${escapeHtml(comment)}"\n` : "") +
        `<a href="${site}/admin/reviews">Approve in admin panel</a>`
    ).catch(() => false);
  }
  redirect(`${back}?done=1`);
}
