import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  buildBookingTelegramMessage,
  buildInteriorQuoteTelegramMessage,
  sendTelegramNotification,
} from "@/lib/telegram";
import { buildInteriorQuoteEmail } from "@/lib/interior-quote-email";
import {
  bookingOptionsTotal,
  getLeadType,
  validateBooking,
  validateInteriorQuote,
  type BookingData,
  type InteriorQuoteData,
} from "@/lib/booking-validation";
import { escapeHtml } from "@/lib/escape-html";
import { createRateLimiter, getClientIp, isAllowedOrigin } from "@/lib/request-guard";
import { dbConfigured } from "@/lib/db";
import { saveWebsiteLead } from "@/lib/leads";
import { rupeesIn, visitFeeLine } from "@/lib/booking-options";
import { audit } from "@/lib/audit";
import { siteConfig } from "@/config/site";
import { priorityTier } from "@/data/priorityAreas";

export const runtime = "nodejs";

// Room for up to 20 selected options (validated individually in validateBooking).
const MAX_BODY_BYTES = 16_000;
// 5 bookings per IP per 10 minutes (per server instance — best effort on serverless).
const bookingLimiter = createRateLimiter(5, 10 * 60 * 1000);

function fail(status: number, error: string, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, error, ...extra }, { status });
}

function istTimestamp(): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
  }).format(new Date());
}

function row(label: string, value: string, valueStyle = "color: #1F1B18; font-weight: 700;"): string {
  return `<tr>
                  <td width="35%" style="padding: 8px 0; color: #73675C; font-weight: 600;">${escapeHtml(label)}</td>
                  <td width="65%" style="padding: 8px 0; ${valueStyle}">${value}</td>
                </tr>`;
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** HTML block listing the selected options (all values escaped). */
function optionsHtml(b: BookingData): string {
  if (b.options.length === 0) return "";
  const e = escapeHtml;
  const items = b.options
    .map(
      (o) => `<tr>
                  <td style="padding: 6px 0; color: #1F1B18;">${e(o.name)}${o.qty > 1 ? ` &times; ${o.qty}` : ""}</td>
                  <td align="right" style="padding: 6px 0; color: #1F1B18; font-weight: 700;">${e(inr(o.price * o.qty))}</td>
                </tr>`
    )
    .join("");
  return `<tr>
            <td style="padding: 0 28px 24px 28px;">
              <h2 style="font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #8A7D71; margin: 0 0 12px 0; border-bottom: 1px solid #F0EAE1; padding-bottom: 8px;">
                Selected Options
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size: 14px; line-height: 1.5;">
                ${items}
                <tr>
                  <td style="padding: 10px 0 0 0; border-top: 1px solid #F0EAE1; color: #73675C; font-weight: 700;">Estimated total</td>
                  <td align="right" style="padding: 10px 0 0 0; border-top: 1px solid #F0EAE1; color: #16A34A; font-weight: 800;">${e(inr(bookingOptionsTotal(b.options)))}</td>
                </tr>
              </table>
              <p style="margin: 8px 0 0 0; font-size: 12px; color: #8A7D71;">Final bill after inspection; hardware extra.</p>
            </td>
          </tr>`;
}

function buildEmail(b: BookingData, recipient: string) {
  const e = escapeHtml;
  const timestamp = istTimestamp();
  // Links are built only from the validated 10 digits.
  const callLink = `tel:+91${b.phone}`;
  const waLink = `https://wa.me/91${b.phone}`;

  const subject = `${priorityTier(b.area) === 1 ? "⭐ PRIORITY · " : ""}🔨 New Booking: ${b.name} (${b.area}) - ${b.subService || b.service}`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Carpenter Booking</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4efe6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1F1B18;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f4efe6; padding: 24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #EFE8DD; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
          <tr>
            <td style="background-color: #1F1B18; padding: 24px 28px; text-align: left;">
              <div style="color: #C59B63; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 4px;">
                Verified Hyderabad Carpentry Network
              </div>
              <h1 style="color: #ffffff; font-size: 22px; font-weight: 800; margin: 0; line-height: 1.3;">
                🚨 New Booking Received!
              </h1>
              <p style="color: #c9b9a6; font-size: 13px; margin: 6px 0 0 0;">
                Received on ${e(timestamp)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 28px; background-color: #FAF6EF; border-bottom: 1px solid #EFE8DD;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="padding-right: 8px;">
                    <a href="${e(callLink)}" style="display: inline-block; background-color: #1F1B18; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px;">
                      📞 Call: +91 ${e(b.phone)}
                    </a>
                  </td>
                  <td align="left">
                    <a href="${e(waLink)}" style="display: inline-block; background-color: #25D366; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px;">
                      💬 WhatsApp Customer
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 28px;">
              <h2 style="font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #8A7D71; margin: 0 0 16px 0; border-bottom: 1px solid #F0EAE1; padding-bottom: 8px;">
                Customer &amp; Job Details
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size: 14px; line-height: 1.6;">
                ${row("Customer Name:", e(b.name))}
                ${row("Mobile Number:", `<a href="${e(callLink)}" style="color: #C59B63; text-decoration: none;">+91 ${e(b.phone)}</a>`)}
                ${row("Area / Locality:", `📍 ${e(b.area)} (Hyderabad)`)}
                ${row("Service Category:", e(b.service))}
                ${row("Required Service:", e(b.subService), "color: #1F1B18; font-weight: 700; background-color: #F8F5EE; padding-left: 8px; border-radius: 4px;")}
                ${b.price ? row("Estimated Rate:", e(b.price), "color: #16A34A; font-weight: 700;") : ""}
                ${row("Visiting Charge:", e(visitFeeLine(b.options.length > 0 ? bookingOptionsTotal(b.options) : rupeesIn(b.price))), "color: #9A5B13; font-weight: 700;")}
                ${row("Preferred Date:", `📅 ${e(b.preferredDate)}`, "color: #1F1B18; font-weight: 600;")}
                ${row("Preferred Time Slot:", `⏰ ${e(b.preferredSlot)}`, "color: #1F1B18; font-weight: 600;")}
                ${row("Property Type:", `🏠 ${e(b.propertyType)}`, "color: #1F1B18; font-weight: 600;")}
                ${row("Customer Notes:", `"${e(b.notes || "None").replace(/\n/g, "<br>")}"`, "color: #1F1B18; font-style: italic;")}
                ${row("Source:", e(b.source), "color: #8A7D71; font-size: 12px;")}
                ${b.pageUrl ? row("Page URL:", e(b.pageUrl), "color: #1F1B18; font-size: 12px; word-break: break-all;") : ""}
              </table>
            </td>
          </tr>
          ${optionsHtml(b)}
          <tr>
            <td style="background-color: #FAF6EF; padding: 18px 28px; border-top: 1px solid #EFE8DD; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #8A7D71;">
                Dispatched automatically to <strong>${e(recipient)}</strong> via Hyderabad Carpenter Portal.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "NEW CARPENTER BOOKING RECEIVED (HYDERABAD)",
    "=========================================",
    `Time: ${timestamp}`,
    `Customer: ${b.name}`,
    `Phone: +91 ${b.phone}`,
    `Locality: ${b.area}`,
    `Category: ${b.service}`,
    `Required Service: ${b.subService}`,
    b.price ? `Estimated Rate: ${b.price}` : null,
    ...(b.options.length > 0
      ? [
          "Selected Options:",
          ...b.options.map((o) => `  - ${o.name}${o.qty > 1 ? ` x${o.qty}` : ""}: ${inr(o.price * o.qty)}`),
          `Estimated Total: ${inr(bookingOptionsTotal(b.options))} (final after inspection; hardware extra)`,
        ]
      : []),
    `Visiting Charge: ${visitFeeLine(b.options.length > 0 ? bookingOptionsTotal(b.options) : rupeesIn(b.price))}`,
    `Preferred Date: ${b.preferredDate}`,
    `Time Slot: ${b.preferredSlot}`,
    `Property Type: ${b.propertyType}`,
    `Notes: ${b.notes || "None"}`,
    `Source: ${b.source}`,
    `Page URL: ${b.pageUrl || b.pagePath || "N/A"}`,
    "",
    `Quick WhatsApp: ${waLink}`,
    `Quick Call: ${callLink}`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  return { subject, html, text };
}

type Lead = { kind: "booking"; data: BookingData } | { kind: "interior-quote"; data: InteriorQuoteData };

async function sendEmail(lead: Lead): Promise<boolean> {
  const recipient = (process.env.NOTIFICATION_RECIPIENT_EMAIL || "").trim();
  const smtpUser = (process.env.SMTP_USER || "").trim();
  const smtpPass = (process.env.SMTP_PASS || "").trim().replace(/\s+/g, "");

  if (!recipient || !smtpUser || !smtpPass) {
    console.warn(
      "[send-booking] Email skipped: NOTIFICATION_RECIPIENT_EMAIL, SMTP_USER or SMTP_PASS is not configured."
    );
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE !== "false", // true for port 465
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    const { subject, html, text } =
      lead.kind === "interior-quote" ? buildInteriorQuoteEmail(lead.data, recipient) : buildEmail(lead.data, recipient);
    await transporter.sendMail({
      from: { name: "Carpenter Repair Hyderabad", address: smtpUser },
      to: recipient,
      replyTo: smtpUser,
      subject,
      text,
      html,
    });
    return true;
  } catch (err) {
    console.error("[send-booking] Email delivery failed:", err);
    return false;
  }
}

/** Saves the lead in MySQL for the admin panel. Returns its id, or null when not saved. */
async function saveLead(lead: Lead): Promise<number | null> {
  if (!dbConfigured()) return null;
  try {
    const leadId = await saveWebsiteLead(lead);
    await audit({
      actor: "website",
      action: "lead.website",
      entity: "lead",
      entityId: leadId,
      summary: `Website ${lead.kind === "interior-quote" ? "interior quote" : "booking"} #${leadId}: ${lead.data.name} (${lead.data.phone})`,
    });
    return leadId;
  } catch (err) {
    console.error("[send-booking] Saving lead to database failed:", err);
    return null;
  }
}

async function sendTelegram(lead: Lead, leadId: number | null): Promise<boolean> {
  try {
    const base =
      lead.kind === "interior-quote" ? buildInteriorQuoteTelegramMessage(lead.data) : buildBookingTelegramMessage(lead.data);
    const adminLink = leadId
      ? `\n\n<a href="${siteConfig.url.replace(/\/+$/, "")}/admin/leads/${leadId}">Open in admin panel (#${leadId})</a>`
      : "";
    return await sendTelegramNotification(base + adminLink);
  } catch (err) {
    console.error("[send-booking] Telegram delivery failed:", err);
    return false;
  }
}

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request.headers)) {
      return fail(403, "Request not allowed.");
    }

    const ip = getClientIp(request.headers);
    if (!bookingLimiter.hit(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many booking requests. Please call or WhatsApp us directly." },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }

    if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) {
      return fail(413, "Request too large.");
    }
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return fail(413, "Request too large.");
    }

    let raw: unknown;
    try {
      raw = JSON.parse(rawText);
    } catch {
      return fail(400, "Invalid booking details.");
    }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return fail(400, "Invalid booking details.");
    }

    // Honeypot: real users never see or fill this field. Pretend success, send nothing.
    const honeypot = (raw as Record<string, unknown>).company;
    if (typeof honeypot !== "undefined" && honeypot !== "" && honeypot !== null) {
      console.warn("[send-booking] Honeypot triggered; dropping submission from", ip);
      return NextResponse.json({ ok: true });
    }

    const leadType = getLeadType(raw);
    if (!leadType) {
      return fail(400, "Invalid booking details.", { fields: ["leadType"] });
    }

    let lead: Lead;
    if (leadType === "interior-quote") {
      const quote = validateInteriorQuote(raw);
      if (!quote.ok) {
        return fail(400, "Invalid quote details.", { fields: Object.keys(quote.errors) });
      }
      lead = { kind: "interior-quote", data: quote.data };
    } else {
      const result = validateBooking(raw);
      if (!result.ok) {
        return fail(400, "Invalid booking details.", { fields: Object.keys(result.errors) });
      }
      lead = { kind: "booking", data: result.data };
    }

    const leadId = await saveLead(lead);
    const [emailSent, telegramSent] = await Promise.all([sendEmail(lead), sendTelegram(lead, leadId)]);

    if (!emailSent && !telegramSent && !leadId) {
      console.error("[send-booking] No notification channel succeeded for booking from", ip);
      return fail(502, "We couldn't submit your booking right now. Please call or WhatsApp us directly.");
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[send-booking error]:", error);
    return fail(500, "We couldn't submit your booking right now. Please call or WhatsApp us directly.");
  }
}
