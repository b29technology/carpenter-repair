/**
 * Shared booking-form validation (used by the booking forms on the client and
 * re-applied on the server in /api/send-booking — never trust the client copy).
 * Keep this file free of imports so it runs anywhere.
 */

export const NAME_MIN = 2;
export const NAME_MAX = 60;
export const NOTES_MAX = 500;
export const FIELD_MAX = 100;

/** Every arrival-slot label the booking forms can send. */
export const BOOKING_TIME_SLOTS = [
  // BookingModal
  "Immediate (Within 30-45 Mins)",
  "09:00 AM - 12:00 PM",
  "12:00 PM - 03:00 PM",
  "03:00 PM - 06:00 PM",
  "06:00 PM - 09:00 PM",
  // HeroSection
  "Express Doorstep (Within 30 Mins)",
  "Morning Slot (9:00 AM - 12:00 PM)",
  "Afternoon Slot (12:00 PM - 4:00 PM)",
  "Evening Slot (4:00 PM - 8:30 PM)",
] as const;

/** Every property-type label the booking forms can send. */
export const BOOKING_PROPERTY_TYPES = [
  "Gated Apartment / Flat",
  "Independent Villa / House",
  "Commercial Office / Workspace",
] as const;

/** Preset visit-date labels; a custom date must be YYYY-MM-DD. */
export const BOOKING_DATE_PRESETS = ["Today", "Tomorrow", "Day After Tomorrow", "Today (Express)"] as const;

const ALLOWED_PAGE_HOSTS = new Set(["carpenterrepair.com", "www.carpenterrepair.com"]);
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

export interface BookingData {
  name: string;
  phone: string; // 10 digits, starts 6-9
  area: string;
  service: string;
  subService: string;
  price: string;
  preferredDate: string;
  preferredSlot: string;
  propertyType: string;
  notes: string;
  source: string;
  pageUrl: string;
  pagePath: string;
  referrer: string;
  device: string;
}

export type BookingField = "name" | "phone" | "preferredDate" | "preferredSlot" | "propertyType" | "notes";

export type BookingValidationResult =
  | { ok: true; data: BookingData }
  | { ok: false; errors: Partial<Record<BookingField, string>> };

/** Coerce unknown input to a trimmed single-line string (non-strings → ""). */
function toText(value: unknown, max: number, multiline = false): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  let s = String(value);
  // Strip control characters (keep newlines only for multi-line fields).
  s = multiline
    ? s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    : s.replace(/[\u0000-\u001F\u007F]/g, " ");
  s = s.trim();
  if (!multiline) s = s.replace(/\s{2,}/g, " ");
  return s.length > max ? s.slice(0, max) : s;
}

/**
 * Normalises an Indian mobile number: strips spaces/dashes/brackets and a
 * leading +91, 91 or 0. Returns the 10 digits, or null if not a valid mobile.
 */
export function normalizeIndianMobile(value: unknown): string | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  let s = String(value).replace(/[\s\-().]/g, "");
  if (s.startsWith("+91")) s = s.slice(3);
  else if (s.length === 12 && s.startsWith("91")) s = s.slice(2);
  else if (s.length === 11 && s.startsWith("0")) s = s.slice(1);
  return /^[6-9]\d{9}$/.test(s) ? s : null;
}

/** Input helper: keeps only the 10 local digits of an Indian mobile as the user types/pastes. */
export function toPhoneDigits(value: string): string {
  let d = value.replace(/\D/g, "");
  if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
  else if (d.length > 10 && d.startsWith("0")) d = d.slice(1);
  return d.slice(0, 10);
}

/** Keeps only absolute URLs on our own site (or localhost in dev). */
export function sanitizePageUrl(value: unknown): string {
  const raw = toText(value, 500);
  if (!raw) return "";
  try {
    const u = new URL(raw);
    if (u.protocol === "https:" && ALLOWED_PAGE_HOSTS.has(u.hostname)) return u.href.slice(0, 300);
    if (u.protocol === "http:" && LOCAL_HOSTS.has(u.hostname)) return u.href.slice(0, 300);
  } catch {
    // fall through
  }
  return "";
}

export function validateName(value: unknown): string | null {
  const name = toText(value, 1000);
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    return `Please enter your name (${NAME_MIN}–${NAME_MAX} characters).`;
  }
  return null;
}

export function validatePhone(value: unknown): string | null {
  return normalizeIndianMobile(value) ? null : "Please enter a valid 10-digit Indian mobile number.";
}

export function validateNotes(value: unknown): string | null {
  return toText(value, 10_000, true).length > NOTES_MAX ? `Please keep notes under ${NOTES_MAX} characters.` : null;
}

function isValidDate(value: string): boolean {
  if ((BOOKING_DATE_PRESETS as readonly string[]).includes(value)) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(value);
}

/** Full validation of a booking payload. Unknown/missing optional fields get safe defaults. */
export function validateBooking(raw: unknown): BookingValidationResult {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: Partial<Record<BookingField, string>> = {};

  const nameErr = validateName(input.name);
  if (nameErr) errors.name = nameErr;

  const phone = normalizeIndianMobile(input.phone);
  if (!phone) errors.phone = "Please enter a valid 10-digit Indian mobile number.";

  const notesErr = validateNotes(input.notes);
  if (notesErr) errors.notes = notesErr;

  const preferredDate = toText(input.preferredDate, FIELD_MAX) || "Today";
  if (!isValidDate(preferredDate)) errors.preferredDate = "Please choose a valid visit date.";

  const preferredSlot = toText(input.preferredSlot, FIELD_MAX);
  if (preferredSlot && !(BOOKING_TIME_SLOTS as readonly string[]).includes(preferredSlot)) {
    errors.preferredSlot = "Please choose a valid time slot.";
  }

  const propertyType = toText(input.propertyType, FIELD_MAX);
  if (propertyType && !(BOOKING_PROPERTY_TYPES as readonly string[]).includes(propertyType)) {
    errors.propertyType = "Please choose a valid property type.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name: toText(input.name, NAME_MAX),
      phone: phone as string,
      area: toText(input.area, FIELD_MAX) || "Hyderabad",
      service: toText(input.service, FIELD_MAX) || "General Carpentry",
      subService: toText(input.subService, FIELD_MAX) || "Doorstep Inspection",
      price: toText(input.price, 40),
      preferredDate,
      preferredSlot: preferredSlot || "Flexible",
      propertyType: propertyType || "Not specified",
      notes: toText(input.notes, NOTES_MAX, true),
      source: toText(input.source, FIELD_MAX) || "Website Form",
      pageUrl: sanitizePageUrl(input.pageUrl),
      pagePath: toText(input.pagePath, 200),
      referrer: toText(input.referrer, 300),
      device: toText(input.device, 60),
    },
  };
}
