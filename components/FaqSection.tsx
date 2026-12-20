import React from "react";
import { ChevronDown, Hammer } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  faqs: FaqItem[];
  areaName?: string;
  /** Optional H2 text, e.g. "Door repair FAQs – Hyderabad". Defaults to "Frequently Asked Questions". */
  heading?: string;
  /** Optional line under the heading (defaults to the repair-service subtitle). */
  subtitle?: string;
}

/**
 * FAQ accordion built on native <details>/<summary>.
 * Every answer is present in the server-rendered HTML (crawlable for SEO/AEO);
 * the shared `name` attribute gives single-open (exclusive) behaviour in modern browsers.
 */
export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs,
  areaName = "Hyderabad",
  heading,
  subtitle
}) => {
  return (
    <section id="faqs" className="py-10 sm:py-12 bg-[#F9F6F0] border-b border-[#EFE8DD]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C59B63] tracking-widest uppercase mb-1">
            <Hammer className="w-3.5 h-3.5" />
            <span>FAQs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1F1B18] tracking-tight">
            {heading ? (
              heading
            ) : (
              <>
                Frequently Asked <span className="text-[#C59B63]">Questions</span>
              </>
            )}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#5A5046]">
            {subtitle ?? `Clear answers about doorstep visits, genuine hardware replacement, warranty, and rates across ${areaName}.`}
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              name="faq-accordion"
              open={idx === 0}
              className="group border border-[#EFE8DD] rounded-2xl overflow-hidden transition-all bg-white shadow-xs"
            >
              <summary className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-sm sm:text-base font-bold text-[#1F1B18]">
                  {faq.question}
                </h3>
                <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors bg-[#F9F6F0] text-[#8A7D71] group-open:bg-[#C59B63] group-open:text-white">
                  <ChevronDown className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" />
                </span>
              </summary>

              <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#5A5046] leading-relaxed border-t border-[#EFE8DD]">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
};
