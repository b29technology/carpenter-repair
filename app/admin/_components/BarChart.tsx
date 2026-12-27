/**
 * Small single-series column chart (server-rendered, no JS).
 * One hue (#B07A2A, validated: chroma + 3:1 contrast on white), thin bars,
 * 4px rounded tops on the baseline, a recessive grid, a per-bar hover tooltip
 * and a screen-reader table. One series → no legend.
 */

const BAR = "#B07A2A";

export interface BarPoint {
  key: string;
  label: string; // x tick, e.g. "27"
  full: string; // tooltip date, e.g. "Sun, 27 Dec"
  value: number;
  display: string; // formatted value, e.g. "₹1,850" or "3"
}

function niceMax(v: number): number {
  if (v <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(v));
  const n = v / pow;
  // Even steps so the half-way grid line is a whole number.
  const step = [1, 2, 4, 6, 8, 10].find((s) => n <= s) ?? 10;
  return Math.max(2, step * pow);
}

export function BarChart({
  title,
  total,
  points,
  unit,
  format,
}: {
  title: string;
  total: string;
  points: BarPoint[];
  unit: string;
  format: (n: number) => string;
}) {
  const max = niceMax(Math.max(...points.map((p) => p.value)));
  const H = 140;

  return (
    <figure className="rounded-xl border border-[#ECE4D8] bg-white p-4 shadow-[0_1px_2px_rgba(31,27,24,0.04)]">
      <figcaption className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-bold text-[#5A5046]">{title}</span>
        <span className="text-lg font-black text-[#1F1B18]">{total}</span>
      </figcaption>
      <p className="text-xs text-[#8A7D71]">Last 14 days</p>

      <div className="relative mt-4" style={{ height: H }}>
        {/* grid: top and middle lines, recessive */}
        {[1, 0.5].map((f) => (
          <div key={f} className="absolute inset-x-0 border-t border-dashed border-[#EFE8DD]" style={{ top: H * (1 - f) }}>
            <span className="absolute -top-2.5 left-0 bg-white pr-1 text-[10px] text-[#A39686]">{format(max * f)}</span>
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 border-t border-[#D9CFC2]" />

        <div className="absolute inset-0 flex items-end gap-[3px] pl-10" aria-hidden="true">
          {points.map((p) => {
            const h = p.value > 0 ? Math.max(3, (p.value / max) * H) : 0;
            return (
              <div key={p.key} className="group relative flex h-full flex-1 items-end justify-center">
                {/* hit target is the whole column, bigger than the bar */}
                <div className="w-full max-w-[18px] rounded-t-[4px]" style={{ height: h, background: BAR }} />
                <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1F1B18] px-2 py-1 text-[11px] text-white shadow group-hover:block">
                  {p.full}: <b>{p.display}</b> {unit}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-1 flex gap-[3px] pl-10 text-[10px] text-[#8A7D71]" aria-hidden="true">
        {points.map((p, i) => (
          <div key={p.key} className="flex-1 text-center">
            {i % 2 === 0 || i === points.length - 1 ? p.label : ""}
          </div>
        ))}
      </div>

      <table className="sr-only">
        <caption>{title}, last 14 days</caption>
        <thead>
          <tr>
            <th>Date</th>
            <th>{unit}</th>
          </tr>
        </thead>
        <tbody>
          {points.map((p) => (
            <tr key={p.key}>
              <td>{p.full}</td>
              <td>{p.display}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
