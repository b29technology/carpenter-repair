/** "CR" monogram brand mark (gold C + white R on dark rounded square). */
export const BRAND_MARK_PATHS = {
  c: "M19 13.5a8 8 0 1 0 0 15",
  r: "M22.5 28.5V13.5h5a4.5 4.5 0 0 1 0 9h-5m4.5 0 4 6",
};

export default function BrandMark({ className = "w-10 h-10", ring = false }: { className?: string; ring?: boolean }) {
  return (
    <svg viewBox="0 0 42 42" className={className} aria-hidden="true" focusable="false">
      <rect width="42" height="42" rx="11" fill="#1F1B18" stroke={ring ? "#C59B63" : "none"} strokeOpacity={ring ? 0.55 : 0} strokeWidth={ring ? 1.5 : 0} />
      <path d={BRAND_MARK_PATHS.c} fill="none" stroke="#C59B63" strokeWidth="3.6" strokeLinecap="round" />
      <path d={BRAND_MARK_PATHS.r} fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
