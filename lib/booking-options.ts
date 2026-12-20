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
