import { siteConfig } from "@/config/site";
import { CARPENTER_SERVICES_MASTER } from "@/data/servicesMaster";
import { HYDERABAD_AREAS } from "@/data/areas";
import { HOME_FAQS, PRICING_FAQS } from "@/data/faqs";
import { INTERIORS_HUB, INTERIOR_PROCESS, INTERIOR_SERVICES, interiorPath } from "@/data/interiors";
import {
  LOCALITIES_COUNT,
  MIN_PRICE,
  formatINR,
  formatSkuPriceRange,
  getAreasByZone,
  getServicePriceRange,
  getSkuFaqs,
  getSkuPriceRange,
  groupSkusBySection,
  skuPath,
} from "@/app/_lib/catalog";

const U = siteConfig.url;

const SUMMARY = `${siteConfig.name} is a doorstep carpenter service in Hyderabad and Secunderabad, India (${siteConfig.experienceYears} years in business, ${siteConfig.customersServed} customers served). Door, wardrobe, modular kitchen, shelf, furniture, drilling/mounting and wood polishing work at published prices from ${formatINR(MIN_PRICE)}, prices matching the Urban Company Hyderabad rate card, a ₹${siteConfig.inspectionFee} visiting charge on jobs under ₹${siteConfig.visitFeeWaiverMin} (adjusted in the bill for ₹${siteConfig.visitFeeWaiverMin}+) and a 30-day service guarantee.`;

const FACTS = [
  `- Phone / WhatsApp: ${siteConfig.phone} (https://wa.me/${siteConfig.whatsappNumber})`,
  `- Email: ${siteConfig.email}`,
  `- Hours: ${siteConfig.workingHours} (all days, including Sundays and public holidays)`,
  `- Address: ${siteConfig.address.streetAddress}, ${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} ${siteConfig.address.postalCode}`,
  `- Service area: Hyderabad & Secunderabad (${LOCALITIES_COUNT} localities with dedicated pages)`,
  `- Typical arrival: 25–35 minutes after booking`,
  `- Visiting charge: ₹${siteConfig.inspectionFee} on jobs under ₹${siteConfig.visitFeeWaiverMin}; adjusted in the final bill for jobs of ₹${siteConfig.visitFeeWaiverMin} or more`,
  `- Guarantee: ${siteConfig.warranty}`,
  `- Payment: UPI, cards, net banking or cash after the job is done`,
];

const INTERIORS_NOTE =
  "Interior design and custom woodwork (modular kitchens, wardrobes, TV units, full 1–3BHK and villa interiors). Prices on quote only — no published rates or packages; every job starts with a free site visit and an itemised written quote.";

const firstSentence = (text: string) => {
  const m = text.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : text).trim();
};

export function buildLlmsTxt() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${SUMMARY}`,
    "",
    ...FACTS,
    "",
    "## Services",
    "",
    ...CARPENTER_SERVICES_MASTER.flatMap((s) => {
      const { low } = getServicePriceRange(s);
      return [
        `### [${s.title}](${U}/services/${s.slug})`,
        "",
        `From ${formatINR(low)}. ${firstSentence(s.description)}`,
        "",
        ...s.skus.map((sku) => `- [${sku.name}](${U}${skuPath(s.slug, sku.id)}): ${formatSkuPriceRange(sku)}, ${sku.timeEstimate}`),
        "",
      ];
    }),
    "## Interiors & Wooden Work (prices on quote)",
    "",
    `[Interiors hub](${U}${INTERIORS_HUB.path}): ${INTERIORS_NOTE}`,
    "",
    ...INTERIOR_SERVICES.map((s) => `- [${s.title}](${U}${interiorPath(s.slug)}): ${s.cardDescription} Prices on quote.`),
    "",
    "## Key pages",
    "",
    `- [Home](${U}): overview, services, reviews and FAQs`,
    `- [All services](${U}/services): every service category with starting prices`,
    `- [Interiors](${U}${INTERIORS_HUB.path}): interior design & wooden work, free site visit, prices on quote`,
    `- [Rate card / pricing](${U}/pricing): full carpenter price list for Hyderabad`,
    `- [Service areas](${U}/hyderabad): all Hyderabad localities we serve`,
    `- [About](${U}/about): ${siteConfig.experienceYears} years in Hyderabad, how a job works`,
    `- [Contact](${U}/contact): phone, WhatsApp, email and hours`,
    "",
    "## Areas",
    "",
    ...HYDERABAD_AREAS.map((a) => `- [Carpenter in ${a.name}](${U}/hyderabad/${a.slug}): PIN ${a.pincode}, ${a.zone}`),
    "",
    "## Optional",
    "",
    `- [Full rate card and details](${U}/llms-full.txt): every service item with price, time and warranty, policies and FAQs`,
    "",
  ];
  return lines.join("\n");
}

export function buildLlmsFullTxt() {
  const lines: string[] = [
    `# ${siteConfig.name} — full reference`,
    "",
    `> ${SUMMARY}`,
    "",
    "## Business facts",
    "",
    ...FACTS,
    `- Website: ${U}`,
    "",
    "## How a job works",
    "",
    "1. Book by phone, WhatsApp or the website booking form.",
    "2. A carpenter from the nearest hub visits, usually within 25–35 minutes.",
    `3. Inspection at home — ₹${siteConfig.inspectionFee} visiting charge on jobs under ₹${siteConfig.visitFeeWaiverMin}; adjusted in the final bill for jobs of ₹${siteConfig.visitFeeWaiverMin} or more.`,
    "4. You get a fixed-price quote based on the published rate card before work starts.",
    "5. The work is done with proper tools; replacement hardware, if needed, is charged at actual MRP (or you can supply your own).",
    "6. 30-day service guarantee: if the same issue recurs within 30 days, the carpenter revisits and fixes it at no extra labour cost.",
    "",
    "## Policies",
    "",
    "- Prices below are labour charges in Indian Rupees (INR); hardware/materials are extra at actual MRP.",
    "- No travel surcharge within the service area; same prices on Sundays and public holidays.",
    "- Payment after job completion via UPI, cards, net banking or cash.",
    "",
    "## Rate card",
    "",
  ];

  for (const s of CARPENTER_SERVICES_MASTER) {
    const { low, high } = getServicePriceRange(s);
    lines.push(`### ${s.title}`, "", `Page: ${U}/services/${s.slug}`, `Price range: ${formatINR(low)} – ${formatINR(high)}`, "", s.description, "");
    for (const group of groupSkusBySection(s)) {
      if (group.section) lines.push(`#### ${group.section}`, "");
      for (const sku of group.skus) {
        const { low, high } = getSkuPriceRange(sku);
        const price = high > low ? `${formatINR(low)} – ${formatINR(high)}` : `starts at ${formatINR(low)}`;
        lines.push(`- **[${sku.name}](${U}${skuPath(s.slug, sku.id)})** — ${price} · time: ${sku.timeEstimate} · warranty: ${sku.warranty}`);
        lines.push(`  ${sku.description}`);
        for (const b of sku.bullets ?? []) lines.push(`  - ${b}`);
        for (const g of sku.optionGroups ?? []) {
          lines.push(`  - ${g.name}${g.isAddOn ? " (add-ons)" : ""}:`);
          for (const o of g.options) {
            lines.push(`    - ${o.name}: ${formatINR(o.price)}${o.unit ? ` ${o.unit}` : ""} · ${o.duration}${o.note ? ` — ${o.note}` : ""}`);
          }
        }
        for (const f of sku.seo?.faqs?.length ? getSkuFaqs(sku) : []) lines.push(`  - Q: ${f.question}`, `    A: ${f.answer}`);
      }
      lines.push("");
    }
    if (s.faqs.length) {
      lines.push("", `FAQs — ${s.shortTitle}:`, "");
      for (const f of s.faqs) lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
    }
    lines.push("");
  }

  lines.push(
    "## Interiors & Wooden Work (prices on quote)",
    "",
    `Page: ${U}${INTERIORS_HUB.path}`,
    "",
    INTERIORS_NOTE,
    "",
    INTERIORS_HUB.intro,
    "",
    "How an interior job works:",
    "",
    ...INTERIOR_PROCESS.map((st, i) => `${i + 1}. ${st.title}: ${st.desc}`),
    ""
  );
  for (const s of INTERIOR_SERVICES) {
    lines.push(`### ${s.title}`, "", `Page: ${U}${interiorPath(s.slug)}`, "Pricing: on quote after a free site visit (no published rates).", "", s.intro.replace(/\n\s*\n/g, " "), "");
    lines.push(`Typical timeline: ${s.timeline}`, "", "What we build:", ...s.whatWeBuild.map((w) => `- ${w}`), "");
    lines.push("Materials:", ...s.materials.map((m) => `- ${m.name}: ${m.use}`), "");
    for (const f of s.faqs) lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
    lines.push("");
  }
  lines.push("FAQs — Interiors:", "");
  for (const f of INTERIORS_HUB.faqs) lines.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
  lines.push("");

  lines.push("## Areas served", "");
  for (const { zone, areas } of getAreasByZone()) {
    lines.push(`### ${zone}`, "");
    for (const a of areas) {
      lines.push(`- [${a.name}](${U}/hyderabad/${a.slug}) — PIN ${a.pincode}; typical arrival ${a.responseTime}; landmarks: ${a.landmarks.join(", ")}`);
    }
    lines.push("");
  }

  lines.push("## General FAQs", "");
  const seen = new Set<string>();
  for (const f of [...HOME_FAQS, ...PRICING_FAQS]) {
    if (seen.has(f.question)) continue;
    seen.add(f.question);
    lines.push(`### ${f.question}`, "", f.answer, "");
  }

  return lines.join("\n");
}
