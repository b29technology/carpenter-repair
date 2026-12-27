"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";

const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function istToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function addDays(ymd: string, n: number): string {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function pretty(ymd: string): string {
  return new Date(`${ymd}T00:00:00Z`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Calendar date picker; posts YYYY-MM-DD through a hidden input named `name`. */
export function DatePicker({
  name,
  defaultValue = "",
  placeholder = "Pick a date",
  clearable = true,
  id,
}: {
  name: string;
  defaultValue?: string;
  placeholder?: string;
  clearable?: boolean;
  id?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState((defaultValue || istToday()).slice(0, 7)); // YYYY-MM
  const root = useRef<HTMLDivElement>(null);
  const today = istToday();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const first = new Date(`${month}-01T00:00:00Z`);
  const lead = (first.getUTCDay() + 6) % 7; // Monday first
  const daysInMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const cells: (string | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  ];
  while (cells.length % 7) cells.push(null);

  const shiftMonth = (n: number) => {
    const d = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + n, 1));
    setMonth(d.toISOString().slice(0, 7));
  };
  const pick = (d: string) => {
    setValue(d);
    setMonth(d.slice(0, 7));
    setOpen(false);
  };

  return (
    <div ref={root} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center gap-2 rounded-lg border bg-white px-3 py-2.5 text-left text-sm outline-none transition ${
          open ? "border-[#C59B63] ring-2 ring-[#C59B63]/20" : "border-[#E6DCCD] hover:border-[#D4C3AA]"
        }`}
      >
        <CalendarDays className="h-4 w-4 shrink-0 text-[#9A6B2B]" />
        <span className={`flex-1 truncate ${value ? "text-[#1F1B18]" : "text-[#A39686]"}`}>
          {value ? pretty(value) : placeholder}
          {value === today && <span className="ml-1.5 text-xs font-semibold text-[#9A6B2B]">Today</span>}
        </span>
        {clearable && value && (
          <span
            role="button"
            tabIndex={-1}
            aria-label="Clear date"
            onClick={(e) => {
              e.stopPropagation();
              setValue("");
            }}
            className="rounded p-0.5 text-[#A39686] hover:bg-[#F3ECE1] hover:text-[#1F1B18]"
          >
            <X className="h-3.5 w-3.5" />
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose date"
          className="absolute left-0 z-40 mt-1.5 w-[300px] rounded-xl border border-[#E6DCCD] bg-white p-3 shadow-[0_12px_32px_rgba(31,27,24,0.14)]"
        >
          <div className="mb-2 flex gap-1.5">
            {[
              { label: "Today", d: today },
              { label: "Tomorrow", d: addDays(today, 1) },
              { label: "Day after", d: addDays(today, 2) },
            ].map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => pick(q.d)}
                className={`flex-1 rounded-lg border px-2 py-1.5 text-xs font-bold ${
                  value === q.d ? "border-[#C59B63] bg-[#C59B63] text-white" : "border-[#E6DCCD] text-[#5A5046] hover:bg-[#F6EEE2]"
                }`}
              >
                {q.label}
              </button>
            ))}
          </div>

          <div className="mb-2 flex items-center justify-between">
            <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)} className="rounded-lg p-1.5 hover:bg-[#F6EEE2]">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="text-sm font-black text-[#1F1B18]">
              {first.toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" })}
            </div>
            <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)} className="rounded-lg p-1.5 hover:bg-[#F6EEE2]">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center">
            {WEEK.map((w) => (
              <div key={w} className="py-1 text-[11px] font-bold text-[#A39686]">
                {w}
              </div>
            ))}
            {cells.map((d, i) =>
              d ? (
                <button
                  key={d}
                  type="button"
                  onClick={() => pick(d)}
                  aria-label={pretty(d)}
                  aria-pressed={d === value}
                  className={`h-9 rounded-lg text-sm transition ${
                    d === value
                      ? "bg-[#1F1B18] font-bold text-white"
                      : d === today
                        ? "font-black text-[#9A6B2B] ring-1 ring-inset ring-[#C59B63] hover:bg-[#F6EEE2]"
                        : "text-[#3D352E] hover:bg-[#F6EEE2]"
                  }`}
                >
                  {Number(d.slice(8))}
                </button>
              ) : (
                <div key={`e${i}`} />
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
