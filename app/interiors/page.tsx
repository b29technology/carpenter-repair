import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Hammer, Ruler, Sparkles, Wrench } from "lucide-react";
import { siteConfig } from "@/config/site";
import { INTERIORS_HUB, INTERIOR_IDEAS, INTERIOR_PROCESS, INTERIOR_SERVICES, interiorPath } from "@/data/interiors";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { FaqSection } from "@/components/FaqSection";
import { PageHeader } from "@/app/_components/PageHeader";
import { ContactButtons } from "@/app/_components/ContactButtons";
import { InteriorQuoteButton, InteriorShell } from "@/components/InteriorShell";
import { pageMetadata } from "@/app/_lib/seo";

export const metadata: Metadata = pageMetadata({
  title: INTERIORS_HUB.metaTitle,
  description: INTERIORS_HUB.metaDescription,
  path: INTERIORS_HUB.path,
  image: { url: INTERIORS_HUB.heroImage, alt: INTERIORS_HUB.heroAlt, width: 1600, height: 900 },
});

const quoteBtnClass =
  "inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#C59B63] hover:bg-[#B58A52] shadow-sm active:scale-95 transition-all cursor-pointer";

const WA_TEXT = "Hello, I'd like a free quote for interior / wooden work in Hyderabad. Please share a free site visit slot.";

/** /interiors — hub for the Interior & Wooden Work section. No prices anywhere. */
export default function InteriorsHubPage() {
  return (
    <>
      <SchemaMarkup
        type="interiorsHub"
        path={INTERIORS_HUB.path}
        pageType="CollectionPage"
        pageName={INTERIORS_HUB.h1}
        pageDescription={INTERIORS_HUB.metaDescription}
        faqs={INTERIORS_HUB.faqs}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Interiors", url: `${siteConfig.url}${INTERIORS_HUB.path}` },
        ]}
        itemList={INTERIOR_SERVICES.map((s) => ({ name: s.title, url: `${siteConfig.url}${interiorPath(s.slug)}` }))}
      />
      <InteriorShell source="Interiors Hub" whatsappText={WA_TEXT}>
        <PageHeader
          image={{ src: INTERIORS_HUB.heroImage, alt: INTERIORS_HUB.heroAlt }}
          crumbs={[
            { name: "Home", href: "/" },
            { name: "Interiors", href: INTERIORS_HUB.path },
          ]}
          eyebrow="Interiors & Wooden Work"
          title={
            <>
              Interior Design &amp; Wooden Work in <span className="text-[#C59B63]">Hyderabad</span>
            </>
          }
          intro={INTERIORS_HUB.intro}
        >
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <InteriorQuoteButton source="Interiors Hub – Hero" className={quoteBtnClass}>
              <span>Get Free Quote</span>
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </InteriorQuoteButton>
          </div>
          <ContactButtons source="Interiors Hub" />
        </PageHeader>

        {/* All interior services */}
        <section className="py-10 sm:py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
                <Hammer className="w-3.5 h-3.5" />
                <span>What we design &amp; build</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">
                Interior services in <span className="text-[#C59B63]">Hyderabad</span>
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#5A5046]">
                Full homes or a single unit — every job is quoted after a free site visit.
              </p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {INTERIOR_SERVICES.map((s) => (
                <li
                  key={s.slug}
                  className="group flex flex-col h-full rounded-2xl overflow-hidden bg-[#F9F6F0] border border-[#EFE8DD] hover:border-[#C59B63] transition-colors"
                >
                  <Link href={interiorPath(s.slug)} className="relative block aspect-[16/10] bg-[#EFE8DD]" tabIndex={-1}>
                    <Image
                      src={s.heroImage}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="text-base sm:text-lg font-black text-[#1F1B18]">
                      <Link href={interiorPath(s.slug)} className="hover:text-[#C59B63] transition-colors">
                        {s.title.replace(/ in Hyderabad$/, "")}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#5A5046] leading-relaxed">{s.cardDescription}</p>
                    <div className="mt-auto pt-4 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#8A7D71]">Free site visit</span>
                      <Link
                        href={interiorPath(s.slug)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#C59B63] hover:underline"
                      >
                        View {s.shortTitle.toLowerCase()} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why carpenter-led */}
        <section className="py-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
              <Wrench className="w-3.5 h-3.5" />
              <span>Why carpenter-led interiors</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight mb-6">
              Built by the people who <span className="text-[#C59B63]">fix interiors</span>
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {INTERIORS_HUB.why.map((w) => (
                <li key={w.title} className="p-5 rounded-2xl bg-white border border-[#EFE8DD] shadow-2xs">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#1F1B18]">
                    <CheckCircle2 className="w-4 h-4 text-[#C59B63] shrink-0" />
                    {w.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5A5046] leading-relaxed">{w.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
              <Ruler className="w-3.5 h-3.5" />
              <span>How it works</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight mb-8">
              From free site visit to handover
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
              {INTERIOR_PROCESS.map((step, idx) => (
                <li key={step.title} className="p-5 rounded-2xl bg-[#FCFBF9] border border-[#EFE8DD] hover:border-[#C59B63] transition-all">
                  <span className="text-2xl font-black text-[#C59B63] font-serif">{idx + 1}</span>
                  <h3 className="mt-2 text-sm font-bold text-[#1F1B18] mb-1.5">{step.title}</h3>
                  <p className="text-xs text-[#5A5046] leading-relaxed">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Design ideas */}
        <section className="py-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Design ideas (illustrative)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1F1B18] tracking-tight">Design ideas for your home</h2>
            <p className="mt-1 mb-6 text-xs sm:text-sm text-[#5A5046]">
              Illustrative images to help you choose a style. Your design is planned around your own space, materials and budget.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {INTERIOR_IDEAS.map((img) => (
                <li key={img.src}>
                  <figure className="relative rounded-2xl overflow-hidden border border-[#EFE8DD] aspect-4/3 bg-white">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    <figcaption className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-[#5A5046] border border-[#EFE8DD]">
                      Design idea (illustrative)
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSection faqs={INTERIORS_HUB.faqs} areaName="Hyderabad" heading="Interior design in Hyderabad – FAQs" subtitle="Straight answers about site visits, materials, timelines and quotes for interior work in Hyderabad." />

        {/* CTA */}
        <section className="py-12 bg-white border-b border-[#EFE8DD]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="p-6 sm:p-10 rounded-3xl bg-[#1F1B18] text-white flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                  Planning your interiors? <span className="text-[#C59B63]">Start with a free site visit.</span>
                </h2>
                <p className="mt-2 text-sm text-[#D8CEBF]">
                  Tell us what you need and your approximate budget. We measure, suggest materials and send an itemised quote — no obligation.
                  Open {siteConfig.workingHours}.
                </p>
              </div>
              <InteriorQuoteButton source="Interiors Hub – Bottom CTA" className={`${quoteBtnClass} shrink-0`}>
                <span>Get Free Quote</span>
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </InteriorQuoteButton>
            </div>
            <p className="mt-6 text-xs sm:text-sm text-[#5A5046]">
              Need a repair rather than new interiors? See our{" "}
              <Link href="/services" className="font-bold text-[#C59B63] hover:underline">doorstep carpenter services</Link>.
            </p>
          </div>
        </section>
      </InteriorShell>
    </>
  );
}
