"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ClipboardList,
  ExternalLink,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Search,
  Star,
  Users,
  X,
} from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { logoutAction } from "@/app/admin/actions";

const NAV = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", Icon: ClipboardList },
  { href: "/admin/leads/new", label: "New booking", Icon: Plus },
  { href: "/admin/report", label: "Reports", Icon: BarChart3 },
  { href: "/admin/carpenters", label: "Carpenters", Icon: Users },
  { href: "/admin/reviews", label: "Reviews", Icon: Star },
  { href: "/admin/activity", label: "Activity log", Icon: History },
];

function titleFor(path: string): string {
  if (path === "/admin") return "Dashboard";
  if (path.startsWith("/admin/leads/new")) return "New booking";
  if (path.startsWith("/admin/leads/")) return "Booking details";
  if (path.startsWith("/admin/bookings")) return "Bookings";
  if (path.startsWith("/admin/report")) return "Reports";
  if (path.startsWith("/admin/carpenters")) return "Carpenters";
  if (path.startsWith("/admin/reviews")) return "Reviews";
  if (path.startsWith("/admin/activity")) return "Activity log";
  return "Admin";
}

function isActive(path: string, href: string): boolean {
  if (href === "/admin") return path === "/admin";
  if (href === "/admin/bookings") return path.startsWith("/admin/bookings") || /^\/admin\/leads\/\d+/.test(path);
  return path.startsWith(href);
}

export function AdminShell({
  children,
  pendingReviews,
  newLeads,
  today,
}: {
  children: React.ReactNode;
  pendingReviews: number;
  newLeads: number;
  today: string;
}) {
  const path = usePathname() ?? "/admin";
  const [open, setOpen] = useState(false);


  const badges: Record<string, number> = { "/admin/bookings": newLeads, "/admin/reviews": pendingReviews };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-5">
        <BrandMark className="h-9 w-9" />
        <div className="leading-tight">
          <div className="text-[15px] font-black text-white">Carpenter Repair</div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C59B63]">Admin panel</div>
        </div>
      </div>

      <nav className="mt-2 flex-1 space-y-1 px-3" aria-label="Admin">
        {NAV.map(({ href, label, Icon }) => {
          const active = isActive(path, href);
          const badge = badges[href];
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                active ? "bg-[#C59B63] text-[#1F1B18]" : "text-[#CFC4B6] hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="flex-1">{label}</span>
              {badge ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    active ? "bg-[#1F1B18] text-white" : "bg-[#C59B63]/20 text-[#E3C9A2]"
                  }`}
                >
                  {badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-white/10 px-3 py-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-[#CFC4B6] hover:bg-white/5 hover:text-white"
        >
          <ExternalLink className="h-[18px] w-[18px]" />
          View website
        </a>
        <form action={logoutAction}>
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-[#CFC4B6] hover:bg-white/5 hover:text-white">
            <LogOut className="h-[18px] w-[18px]" />
            Log out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F6F2EB]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-[#1F1B18] lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button aria-label="Close menu" className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-[#1F1B18] shadow-xl">
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-5 rounded-lg p-1.5 text-[#CFC4B6] hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        {/* Top header */}
        <header className="sticky top-0 z-20 border-b border-[#ECE4D8] bg-white/95 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="-ml-1 rounded-lg p-2 text-[#1F1B18] hover:bg-[#F3ECE1] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-black text-[#1F1B18]">{titleFor(path)}</h1>
              <p className="hidden text-xs text-[#8A7D71] sm:block">{today}</p>
            </div>

            <form action="/admin/bookings" className="ml-auto hidden md:block">
              <label className="relative block">
                <span className="sr-only">Search bookings</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7D71]" />
                <input
                  name="q"
                  placeholder="Search name, phone, area…"
                  className="w-72 rounded-lg border border-[#E6DCCD] bg-[#FAF6EF] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#C59B63] focus:bg-white"
                />
              </label>
            </form>
            <Link
              href="/admin/leads/new"
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[#1F1B18] px-3 py-2 text-sm font-bold text-white hover:bg-[#2D2621] md:ml-0"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New booking</span>
            </Link>
          </div>
        </header>

        <main className="px-4 pb-16 pt-5 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
