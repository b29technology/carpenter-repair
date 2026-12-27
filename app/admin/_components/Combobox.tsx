"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Plus, Search, X } from "lucide-react";

export interface Option {
  value: string;
  label: string;
  hint?: string;
}

/**
 * Custom dropdown with a search bar. Works inside plain server-action forms:
 * the chosen value is posted through a hidden input named `name`.
 * - searchable: show the search bar (default true when there are more than 6 options)
 * - allowCustom: typing something not in the list offers "Use …" (free text)
 */
export function Combobox({
  name,
  options,
  defaultValue = "",
  placeholder = "Select…",
  searchable,
  allowCustom = false,
  clearable = false,
  id,
  ariaLabel,
}: {
  name: string;
  options: Option[];
  defaultValue?: string;
  placeholder?: string;
  searchable?: boolean;
  allowCustom?: boolean;
  clearable?: boolean;
  id?: string;
  ariaLabel?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const showSearch = searchable ?? (options.length > 6 || allowCustom);

  const selected = options.find((o) => o.value === value);
  const shown = selected?.label ?? value;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q) || o.hint?.toLowerCase().includes(q));
  }, [options, query]);

  const custom = allowCustom && query.trim() && !options.some((o) => o.label.toLowerCase() === query.trim().toLowerCase());
  const total = filtered.length + (custom ? 1 : 0);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open && showSearch) search.current?.focus();
  }, [open, showSearch]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function openList() {
    setQuery("");
    const idx = options.findIndex((o) => o.value === value);
    setActive(idx >= 0 ? idx : 0);
    setOpen(true);
  }

  function choose(v: string) {
    setValue(v);
    setOpen(false);
  }

  function onKey(e: React.KeyboardEvent) {
    if (!open) {
      if (["ArrowDown", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(total - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active < filtered.length) choose(filtered[active].value);
      else if (custom) choose(query.trim());
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKey}>
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? setOpen(false) : openList())}
        className={`flex w-full items-center gap-2 rounded-lg border bg-white px-3 py-2.5 text-left text-sm outline-none transition ${
          open ? "border-[#C59B63] ring-2 ring-[#C59B63]/20" : "border-[#E6DCCD] hover:border-[#D4C3AA]"
        }`}
      >
        <span className={`flex-1 truncate ${shown ? "text-[#1F1B18]" : "text-[#A39686]"}`}>{shown || placeholder}</span>
        {clearable && value && (
          <span
            role="button"
            tabIndex={-1}
            aria-label="Clear"
            onClick={(e) => {
              e.stopPropagation();
              setValue("");
            }}
            className="rounded p-0.5 text-[#A39686] hover:bg-[#F3ECE1] hover:text-[#1F1B18]"
          >
            <X className="h-3.5 w-3.5" />
          </span>
        )}
        <ChevronDown className={`h-4 w-4 shrink-0 text-[#8A7D71] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-40 mt-1.5 overflow-hidden rounded-xl border border-[#E6DCCD] bg-white shadow-[0_12px_32px_rgba(31,27,24,0.14)]">
          {showSearch && (
            <div className="border-b border-[#F0EAE1] p-2">
              <label className="relative block">
                <span className="sr-only">Search</span>
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A39686]" />
                <input
                  ref={search}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder={allowCustom ? "Search or type new…" : "Search…"}
                  className="w-full rounded-lg bg-[#FAF6EF] py-2 pl-8 pr-2 text-sm text-[#1F1B18] outline-none placeholder:text-[#A39686] focus:bg-[#F6EEE2]"
                />
              </label>
            </div>
          )}
          <ul ref={listRef} id={listId} role="listbox" className="max-h-64 overflow-y-auto p-1">
            {filtered.map((o, i) => {
              const isSel = o.value === value;
              return (
                <li
                  key={o.value || `__empty-${i}`}
                  role="option"
                  aria-selected={isSel}
                  data-index={i}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(o.value)}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm ${
                    i === active ? "bg-[#F6EEE2]" : ""
                  }`}
                >
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate ${isSel ? "font-bold text-[#1F1B18]" : "text-[#3D352E]"}`}>{o.label}</span>
                    {o.hint && <span className="block truncate text-xs text-[#8A7D71]">{o.hint}</span>}
                  </span>
                  {isSel && <Check className="h-4 w-4 shrink-0 text-[#9A6B2B]" />}
                </li>
              );
            })}
            {custom && (
              <li
                role="option"
                aria-selected={false}
                data-index={filtered.length}
                onMouseEnter={() => setActive(filtered.length)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(query.trim())}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-[#9A6B2B] ${
                  active === filtered.length ? "bg-[#F6EEE2]" : ""
                }`}
              >
                <Plus className="h-4 w-4" />
                Use &ldquo;{query.trim()}&rdquo;
              </li>
            )}
            {total === 0 && <li className="px-2.5 py-3 text-center text-sm text-[#8A7D71]">No match</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
