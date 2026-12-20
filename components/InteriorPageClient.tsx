import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Hammer,
  Layers,
  MapPin,
  Phone,
  Ruler,
  Sparkles,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import type { InteriorService } from "@/data/interiors";
import { FaqSection } from "@/components/FaqSection";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { TrackedAnchor } from "@/app/_components/TrackedAnchor";
import { InteriorQuoteButton, InteriorShell } from "@/components/InteriorShell";

export interface InteriorCard {
  slug: string;
  shortTitle: string;
  cardDescription: string;
  heroImage: string;
}

interface InteriorPageClientProps {
  service: InteriorService;
  related: InteriorCard[];
  areas: { slug: string; name: string }[];
}

const quoteBtnClass =
  "inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#C59B63] hover:bg-[#B58A52] shadow-sm active:scale-95 transition-all cursor-pointer";

function Eyebrow({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
      <Icon className="w-3.5 h-3.5" />
      <span>{children}</span>
    </div>
  );
}

/**
 * Interior child page (/interiors/<slug>). Rendered on the server; only the shell
 * (navbar, sticky bar, quote modal) and the quote buttons are client components.
 * NO prices anywhere — every CTA is "Get Free Quote" / "Book free site visit".
 */
export function InteriorPageClient({ service, related, areas }: InteriorPageClientProps) {
  const scope = [service.slug];
  const source = `Interior: ${service.shortTitle}`;
  const waText = `Hello, I'd like a free quote for ${service.shortTitle.toLowerCase()} in Hyderabad. Please share a free site visit slot.`;
  const introParas = service.intro.split(/\n\s*\n/).filter(Boolean);
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(waText)}`;
  const name = service.shortTitle.toLowerCase();

  return (
    <InteriorShell defaultScope={scope} source={source} whatsappText={waText}>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#EFE8DD] py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#8A7D71]">
              <li>
                <Link href="/" className="hover:text-[#C59B63] transition-colors">Home</Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3 text-[#C59B63]" aria-hidden="true" />
                <Link href="/interiors" className="hover:text-[#C59B63] transition-colors">Interiors</Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3 text-[#C59B63]" aria-hidden="true" />
                <span aria-current="page" className="font-bold text-[#1F1B18]">{service.shortTitle}</span>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="py-6 sm:py-12 lg:py-16 border-b border-[#EFE8DD] bg-[#F9F6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-3">
                <Hammer className="w-3.5 h-3.5" />
                <span>Interiors • Free site visit</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-[#1F1B18] tracking-tight leading-tight">
                {service.h1.replace(/ in Hyderabad$/, "")} in <span className="text-[#C59B63]">Hyderabad</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#5A5046] leading-relaxed">{introParas[0]}</p>

              <div className="flex flex-wrap items-center gap-3 pt-6">
                <InteriorQuoteButton scope={scope} source={`${source} – Hero`} className={quoteBtnClass}>
                  <span>Get Free Quote</span>
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </InteriorQuoteButton>
                <TrackedAnchor
                  href={`tel:${siteConfig.phoneRaw}`}
                  eventType="CALL_CLICK"
                  label={`Interior ${service.slug} Call Button`}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#1F1B18] hover:bg-[#F3ECE1] border border-[#EFE8DD] text-xs sm:text-sm font-bold transition-all shadow-xs"
                >
                  <Phone className="w-4 h-4 text-[#C59B63]" />
                  <span>Call {siteConfig.phone}</span>
                </TrackedAnchor>
                <TrackedAnchor
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventType="WHATSAPP_CLICK"
                  label={`Interior ${service.slug} WhatsApp Button`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#1EBE5D] transition-all shadow-xs"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>WhatsApp</span>
                </TrackedAnchor>
              </div>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[#5A5046]">
                {["Free site visit & measurement", "Itemised written quote", `${siteConfig.experienceYears} years of carpentry`].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C59B63]" /> {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 order-first lg:order-none">
              <figure className="relative rounded-3xl overflow-hidden shadow-lg border border-[#EFE8DD] aspect-16/10 lg:aspect-4/3 bg-white">
                <Image
                  src={service.heroImage}
                  alt={service.imageAlt}
                  fill
                  preload
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                <figcaption className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-[#5A5046] border border-[#EFE8DD]">
                  Design idea (illustrative)
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {introParas.length > 1 && (
        <section className="py-10 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">About {service.shortTitle.toLowerCase()} in Hyderabad</h2>
            <div className="mt-3 space-y-3 text-sm sm:text-base text-[#5A5046] leading-relaxed">
              {introParas.slice(1).map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What we build */}
      <section className="py-12 bg-white border-b border-[#EFE8DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow icon={Hammer}>What we build</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight mb-6">
            What&apos;s included in <span className="text-[#C59B63]">{name}</span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {service.whatWeBuild.map((item) => (
              <li key={item} className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#F9F6F0] border border-[#EFE8DD] text-sm text-[#1F1B18] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#C59B63] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs sm:text-sm text-[#5A5046]">
            Pick only the units you need — every unit is listed separately in your quote.
          </p>
        </div>
      </section>

      {/* Materials */}
      <section className="py-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow icon={Layers}>Materials &amp; finishes</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight mb-6">
            Materials we use for <span className="text-[#C59B63]">{name}</span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.materials.map((m) => (
              <li key={m.name} className="p-5 rounded-2xl bg-white border border-[#EFE8DD] shadow-2xs">
                <h3 className="text-sm font-bold text-[#1F1B18]">{m.name}</h3>
                <p className="mt-1 text-xs sm:text-sm text-[#5A5046] leading-relaxed">{m.use}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="py-12 bg-white border-b border-[#EFE8DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow icon={Ruler}>How it works</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight mb-8">
            From free site visit to handover
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
            {service.process.map((step, idx) => (
              <li key={step.title} className="p-5 rounded-2xl bg-[#FCFBF9] border border-[#EFE8DD] hover:border-[#C59B63] transition-all">
                <span className="text-2xl font-black text-[#C59B63] font-serif">{idx + 1}</span>
                <h3 className="mt-2 text-sm font-bold text-[#1F1B18] mb-1.5">{step.title}</h3>
                <p className="text-xs text-[#5A5046] leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-10 bg-[#F9F6F0] border-b border-[#EFE8DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#EFE8DD] shadow-2xs flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <Eyebrow icon={CalendarClock}>Timeline</Eyebrow>
              <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight">
                How long does {name} take?
              </h2>
              <p className="mt-2 text-sm text-[#5A5046] leading-relaxed">{service.timeline}</p>
            </div>
            <InteriorQuoteButton scope={scope} source={`${source} – Timeline`} className={`${quoteBtnClass} shrink-0`}>
              <span>Book free site visit</span>
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </InteriorQuoteButton>
          </div>
        </div>
      </section>

      {/* Design ideas */}
      <section className="py-12 bg-white border-b border-[#EFE8DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow icon={Sparkles}>Design ideas (illustrative)</Eyebrow>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">
            {service.shortTitle} design ideas
          </h2>
          <p className="mt-1 mb-6 text-xs sm:text-sm text-[#5A5046]">
            Illustrative images to help you picture the style — your design is planned around your own space and choices.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { src: service.heroImage, alt: service.imageAlt },
              { src: service.ideaImage, alt: `${service.shortTitle} style inspiration – illustrative design idea` },
            ].map((img) => (
              <figure key={img.src} className="relative rounded-3xl overflow-hidden border border-[#EFE8DD] aspect-4/3 bg-[#F9F6F0]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 50vw" />
                <figcaption className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-[#5A5046] border border-[#EFE8DD]">
                  Design idea (illustrative)
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FaqSection faqs={service.faqs} areaName="Hyderabad" heading={`${service.shortTitle} FAQs – Hyderabad`} subtitle="Straight answers about site visits, materials, timelines and quotes for interior work in Hyderabad." />

      {/* Related interiors */}
      {related.length > 0 && (
        <section className="py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <Eyebrow icon={Hammer}>Related interiors</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">You may also need</h2>
              </div>
              <Link href="/interiors" className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C59B63] hover:underline">
                All interior services <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/interiors/${r.slug}`}
                    className="group flex flex-col h-full rounded-2xl overflow-hidden bg-[#F9F6F0] border border-[#EFE8DD] hover:border-[#C59B63] transition-colors"
                  >
                    <div className="relative aspect-4/3 bg-[#EFE8DD]">
                      <Image src={r.heroImage} alt={`${r.shortTitle} – design idea`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="text-sm font-bold text-[#1F1B18] group-hover:text-[#C59B63] transition-colors">{r.shortTitle}</h3>
                      <p className="mt-1 text-xs text-[#5A5046] leading-relaxed line-clamp-2">{r.cardDescription}</p>
                      <span className="mt-auto pt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#C59B63]">
                        View details <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Need a repair instead? */}
      <section className="py-10 bg-[#F9F6F0] border-b border-[#EFE8DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow icon={Wrench}>Need a repair instead?</Eyebrow>
          <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight mb-2">
            Fix what you already have
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5046] mb-4">
            Our doorstep carpenters also repair existing woodwork across Hyderabad, often in a single visit.
          </p>
          <ul className="flex flex-wrap gap-2">
            {service.relatedRepairLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EFE8DD] text-xs font-semibold text-[#5A5046] hover:border-[#C59B63] hover:text-[#C59B63] transition-colors"
                >
                  <Wrench className="w-3 h-3 text-[#C59B63]" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Areas */}
      <section className="py-10 bg-white border-b border-[#EFE8DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow icon={MapPin}>Areas</Eyebrow>
          <h2 className="text-xl sm:text-2xl font-black text-[#1F1B18] tracking-tight mb-4">
            Site visits across <span className="text-[#C59B63]">Hyderabad</span>
          </h2>
          <ul className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/hyderabad/${a.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F9F6F0] border border-[#EFE8DD] text-xs font-semibold text-[#5A5046] hover:border-[#C59B63] hover:text-[#C59B63] transition-colors"
                >
                  <MapPin className="w-3 h-3 text-[#C59B63]" />
                  Carpenter in {a.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs sm:text-sm text-[#5A5046]">
            Open {siteConfig.workingHours}.{" "}
            <Link href="/hyderabad" className="font-bold text-[#C59B63] hover:underline">
              See all Hyderabad areas we serve
            </Link>
            .
          </p>
        </div>
      </section>
    </InteriorShell>
  );
}
