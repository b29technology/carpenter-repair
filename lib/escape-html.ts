/**
 * Escapes the five HTML-significant characters (& < > " ').
 * Safe for text nodes and quoted attribute values in email HTML and
 * Telegram's HTML parse mode (which accepts numeric entities).
 */
export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
