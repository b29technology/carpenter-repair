import React from "react";
import Link from "next/link";
import { ChevronRight, Hammer } from "lucide-react";

interface Crumb {
  name: string;
  href: string;
}

/** Visible breadcrumb trail + H1 + intro used by the hub / about / contact pages. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  intro,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="pt-8 pb-10 sm:pt-10 sm:pb-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-[#8A7D71]">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="w-3 h-3" aria-hidden="true" />}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="font-bold text-[#1F1B18]">{c.name}</span>
                ) : (
                  <Link href={c.href} className="hover:text-[#C59B63] transition-colors">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-2">
          <Hammer className="w-3.5 h-3.5" />
          <span>{eyebrow}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1F1B18] tracking-tight max-w-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5A5046] max-w-3xl leading-relaxed">{intro}</p>
        {children}
      </div>
    </section>
  );
}
