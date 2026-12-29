import { siteConfig } from "@/config/site";

/**
 * Shared shape for options a customer picks in a SKU's "View details" sheet
 * (or on a SKU child page) and carries into the booking form / lead message.
 */
export interface SelectedOption {
  /** SKU id the option belongs to, e.g. "door-locks-latches-repair". */
  skuId: string;
  /** Option id within the SKU, e.g. "tower-bolt-repair". */
  optionId: string;
  /** Option display name, e.g. "Tower bolt repair". */
  name: string;
  /** Unit price in ₹ at the time of selection. */
  price: number;
  /** Quantity (1–10). */
  qty: number;
}

/** Total in ₹ for a list of selected options. */
export function selectedOptionsTotal(options: SelectedOption[]): number {
  return options.reduce((sum, o) => sum + o.price * o.qty, 0);
}

/** One-line human summary, e.g. "Tower bolt repair ×2 (₹178), Handle lock repair (₹179)". */
export function summarizeSelectedOptions(options: SelectedOption[]): string {
  return options
    .map((o) => `${o.name}${o.qty > 1 ? ` ×${o.qty}` : ""} (₹${(o.price * o.qty).toLocaleString("en-IN")})`)
    .join(", ");
}

/* ── Visiting charge (₹149 on jobs under ₹500; adjusted in the bill at ₹500+) ── */

export const VISIT_FEE = siteConfig.inspectionFee;
export const VISIT_FEE_WAIVER_MIN = siteConfig.visitFeeWaiverMin;

const inrPlain = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** The general rule, for places where the job total is not known. */
export const VISIT_FEE_RULE = `${inrPlain(VISIT_FEE)} visiting charge on jobs under ${inrPlain(VISIT_FEE_WAIVER_MIN)}. For jobs of ${inrPlain(VISIT_FEE_WAIVER_MIN)} or more, the ${inrPlain(VISIT_FEE)} is adjusted in the bill. If no work is done after the inspection, the ${inrPlain(VISIT_FEE)} is still payable.`;

/** First ₹ amount in a label such as "Starts at ₹99" or "Est. ₹1,299"; null when there is none. */
export function rupeesIn(label?: string | null): number | null {
  const m = label?.match(/₹\s?([\d,]+)/);
  return m ? Number(m[1].replace(/,/g, "")) : null;
}

/** Estimated job total: the picked options, else the amount in the price label, else null (unknown). */
export function estimatedJobTotal(options: SelectedOption[] | undefined, priceLabel?: string | null): number | null {
  if (options && options.length > 0) return selectedOptionsTotal(options);
  return rupeesIn(priceLabel);
}

/** ₹149 when the estimate is under ₹500, 0 when it is ₹500 or more, null when unknown. */
export function visitFeeFor(total: number | null): number | null {
  if (total === null) return null;
  return total < VISIT_FEE_WAIVER_MIN ? VISIT_FEE : 0;
}

/** One plain line for messages (WhatsApp, Telegram, email). */
export function visitFeeLine(total: number | null): string {
  const fee = visitFeeFor(total);
  if (fee === null) return VISIT_FEE_RULE;
  if (fee > 0)
    return `${inrPlain(VISIT_FEE)} visiting charge applies (job under ${inrPlain(VISIT_FEE_WAIVER_MIN)}). Estimate with visit: ${inrPlain((total ?? 0) + fee)}.`;
  return `${inrPlain(VISIT_FEE)} visiting charge adjusted in the bill (job is ${inrPlain(VISIT_FEE_WAIVER_MIN)} or more). Payable if no work is done after the inspection.`;
}
