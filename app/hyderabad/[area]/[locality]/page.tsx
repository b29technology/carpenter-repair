import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getAreaBySlug, type AreaData } from "@/data/areas";
import {
  LOCALITIES,
  JOBS_BY_HOME,
  getLocality,
  getLocalitiesByArea,
  homeGroup,
  homesParagraph,
  localityFaqs,
  bookingSteps,
  relatedPlaces,
  isIndexable,
  localityPath,
  type Locality,
} from "@/data/localities";
import { getServiceBySlug } from "@/data/servicesMaster";
import { fillTime } from "@/data/premiumAreas";
import { siteConfig } from "@/config/site";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { LocalityPageClient, type LocalityJob } from "@/components/LocalityPageClient";
import { pageMetadata } from "@/app/_lib/seo";
import { MIN_PRICE } from "@/app/_lib/catalog";

interface Props {
  params: Promise<{ area: string; locality: string }>;
}

export function generateStaticParams() {
  return LOCALITIES.map((l) => ({ area: l.area, locality: l.slug }));
}

function title(l: Locality, a: AreaData) {
  const full = `Carpenter in ${l.name}, ${a.name} | Doorstep Repair`;
  if (full.length <= 60) return full;
  const mid = `Carpenter in ${l.name}, ${a.name}`;
  return mid.length <= 60 ? mid : `Carpenter in ${l.name}`;
}

function description(l: Locality, a: AreaData) {
  const time = a.responseTime.replace(/\s*-\s*/, "–");
  const variants = [
    `Carpenter in ${l.name}, ${a.name}, Hyderabad. Door, wardrobe & kitchen repairs from ₹${MIN_PRICE}, arrives in ${time}, 30-day guarantee. Call ${siteConfig.phone}.`,
    `Carpenter in ${l.name}, ${a.name}. Repairs from ₹${MIN_PRICE}, arrives in ${time}, 30-day guarantee. Call ${siteConfig.phone}.`,
    `Carpenter in ${l.name}, ${a.name}. Repairs from ₹${MIN_PRICE}, 30-day guarantee. Call ${siteConfig.phone}.`,
  ];
  return variants.find((v) => v.length <= 160) ?? variants[variants.length - 1];
}

function load(areaSlug: string, slug: string) {
  const area = getAreaBySlug(areaSlug.toLowerCase());
  const locality = area ? getLocality(area.slug, slug.toLowerCase()) : undefined;
  return area && locality ? { area, locality } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area: a, locality: s } = await params;
  const found = load(a, s);
  if (!found) return { title: { absolute: "Page Not Found | Carpenter Repair" } };
  return pageMetadata({
    title: title(found.locality, found.area),
    description: description(found.locality, found.area),
    path: localityPath(found.locality),
    noindex: !isIndexable(found.locality),
  });
}

export default async function LocalityPage({ params }: Props) {
  const { area: a, locality: s } = await params;
  const found = load(a, s);
  if (!found) {
    // Places we no longer list go to their area page instead of a 404.
    const parent = getAreaBySlug(a.toLowerCase());
    if (parent) permanentRedirect(`/hyderabad/${parent.slug}`);
    notFound();
  }
  const { area, locality } = found;
  if (a !== area.slug || s !== locality.slug) permanentRedirect(localityPath(locality));

  const time = fillTime("{time}", area.responseTime);
  const where = locality.kind === "society" ? `homes in ${locality.name}` : `homes across ${locality.name}`;
  const near = locality.landmarks.length ? ` near ${locality.landmarks.slice(0, 2).join(" and ")}` : "";
  const answer = `Need a carpenter in ${locality.name}, ${area.name}${near}? We send a verified carpenter to ${where} in about ${time}, from 8 AM to 9:30 PM every day. Repairs start at ₹${MIN_PRICE}; the ₹${siteConfig.inspectionFee} visiting charge applies to jobs under ₹${siteConfig.visitFeeWaiverMin} and is adjusted in the bill for bigger jobs. Every repair has a 30-day guarantee.`;

  const jobs: LocalityJob[] = JOBS_BY_HOME[homeGroup(locality.homeType)]
    .map(([cat, id, label]) => {
      const sku = getServiceBySlug(cat)?.skus.find((k) => k.id === id);
      return sku ? { href: `/services/${cat}/${id}`, label, price: sku.numericPrice, img: sku.imageUrl } : null;
    })
    .filter((x): x is LocalityJob => x !== null);

  const siblings = getLocalitiesByArea(area.slug).filter((l) => l.slug !== locality.slug);
  const faqs = localityFaqs(locality, area, time);
  const url = `${siteConfig.url}${localityPath(locality)}`;

  return (
    <>
      <SchemaMarkup
        type="area"
        areaSlug={area.slug}
        path={localityPath(locality)}
        pageName={title(locality, area)}
        pageDescription={description(locality, area)}
        locality={{ name: locality.name, pincode: locality.pincode || area.pincode, description: locality.fact }}
        faqs={faqs}
        breadcrumbs={[
          { name: "Home", url: siteConfig.url },
          { name: "Hyderabad", url: `${siteConfig.url}/hyderabad` },
          { name: area.name, url: `${siteConfig.url}/hyderabad/${area.slug}` },
          { name: locality.name, url },
        ]}
      />
      <LocalityPageClient
        area={area}
        locality={locality}
        answer={answer}
        homes={homesParagraph(locality, area)}
        steps={bookingSteps(locality, time)}
        related={relatedPlaces(locality)}
        jobs={jobs}
        faqs={faqs}
        colonies={siblings.filter((l) => l.kind === "colony")}
        societies={siblings.filter((l) => l.kind === "society")}
      />
    </>
  );
}
