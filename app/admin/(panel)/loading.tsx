/** Shown instantly on every admin click while the page loads. */
export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-[92px] rounded-xl border border-[#ECE4D8] bg-white" />
        ))}
      </div>
      <div className="mt-4 h-56 rounded-xl border border-[#ECE4D8] bg-white" />
      <div className="mt-4 space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-16 rounded-xl border border-[#ECE4D8] bg-white" />
        ))}
      </div>
    </div>
  );
}
