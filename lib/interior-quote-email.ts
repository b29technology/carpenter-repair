/**
 * Email (subject / HTML / text) for an interior quote request (leadType "interior-quote").
 * Every interpolated value is HTML-escaped. No prices: "budget" is the customer's own range.
 */
import { escapeHtml } from "./escape-html";
import { INTERIOR_SCOPE_LABELS, type InteriorQuoteData } from "./booking-validation";

function istTimestamp(): string {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "medium" }).format(new Date());
}

/** Label is escaped here; value must already be escaped HTML. */
function row(label: string, value: string, valueStyle = "color: #1F1B18; font-weight: 700;"): string {
  return `<tr>
                  <td width="35%" style="padding: 8px 0; color: #73675C; font-weight: 600;">${escapeHtml(label)}</td>
                  <td width="65%" style="padding: 8px 0; ${valueStyle}">${value}</td>
                </tr>`;
}

export function buildInteriorQuoteEmail(q: InteriorQuoteData, recipient: string) {
  const e = escapeHtml;
  const timestamp = istTimestamp();
  const callLink = `tel:+91${q.phone}`;
  const waLink = `https://wa.me/91${q.phone}`;
  const scope = q.scope.map((s) => INTERIOR_SCOPE_LABELS[s] ?? s).join(", ");

  const subject = `New Interior Quote Request – ${q.propertyType} – ${q.area}`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Interior Quote Request</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4efe6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1F1B18;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f4efe6; padding: 24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #EFE8DD;">
          <tr>
            <td style="background-color: #1F1B18; padding: 24px 28px; text-align: left;">
              <div style="color: #C59B63; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 4px;">
                Interiors &amp; Wooden Work
              </div>
              <h1 style="color: #ffffff; font-size: 22px; font-weight: 800; margin: 0; line-height: 1.3;">
                New Interior Quote Request
              </h1>
              <p style="color: #c9b9a6; font-size: 13px; margin: 6px 0 0 0;">Received on ${e(timestamp)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 28px; background-color: #FAF6EF; border-bottom: 1px solid #EFE8DD;">
              <a href="${e(callLink)}" style="display: inline-block; background-color: #1F1B18; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; margin-right: 8px;">📞 Call: +91 ${e(q.phone)}</a>
              <a href="${e(waLink)}" style="display: inline-block; background-color: #25D366; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px;">💬 WhatsApp Customer</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size: 14px; line-height: 1.6;">
                ${row("Customer Name:", e(q.name))}
                ${row("Mobile Number:", `<a href="${e(callLink)}" style="color: #C59B63; text-decoration: none;">+91 ${e(q.phone)}</a>`)}
                ${row("Area / Locality:", `📍 ${e(q.area)}`)}
                ${row("Property Type:", e(q.propertyType))}
                ${row("Scope:", e(scope))}
                ${row("Possession:", e(q.possession))}
                ${row("Timeline:", e(q.timeline))}
                ${row("Customer's Budget:", e(q.budget || "Not specified"))}
                ${row("Message:", `"${e(q.message || "None").replace(/\n/g, "<br>")}"`, "color: #1F1B18; font-style: italic;")}
                ${row("Source:", e(q.source), "color: #8A7D71; font-size: 12px;")}
                ${q.pageUrl ? row("Page URL:", e(q.pageUrl), "color: #1F1B18; font-size: 12px; word-break: break-all;") : ""}
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color: #FAF6EF; padding: 18px 28px; border-top: 1px solid #EFE8DD; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #8A7D71;">Dispatched automatically to <strong>${e(recipient)}</strong>.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "NEW INTERIOR QUOTE REQUEST (HYDERABAD)",
    "=====================================",
    `Time: ${timestamp}`,
    `Customer: ${q.name}`,
    `Phone: +91 ${q.phone}`,
    `Area: ${q.area}`,
    `Property Type: ${q.propertyType}`,
    `Scope: ${scope}`,
    `Possession: ${q.possession}`,
    `Timeline: ${q.timeline}`,
    `Customer's Budget: ${q.budget || "Not specified"}`,
    `Message: ${q.message || "None"}`,
    `Source: ${q.source}`,
    `Page URL: ${q.pageUrl || q.pagePath || "N/A"}`,
    "",
    `Quick WhatsApp: ${waLink}`,
    `Quick Call: ${callLink}`,
  ].join("\n");

  return { subject, html, text };
}

