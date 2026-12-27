"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";

// GA4 property "carpenterrepair.com" (B29 Technology account). Env var overrides it.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-JFZDXY9SKK";

/**
 * Google Analytics 4 + call/WhatsApp click tracking.
 * Measurement ID can be overridden with NEXT_PUBLIC_GA_ID.
 */
export function Analytics() {
  const isAdmin = usePathname()?.startsWith("/admin") ?? false;
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      // Owner calling customers from the admin panel is not a lead.
      if (!a || window.location.pathname.startsWith("/admin")) return;
      const href = a.getAttribute("href") || "";
      const label = (a.textContent || "").trim().slice(0, 60);
      if (href.startsWith("tel:")) track("call_click", { link_text: label });
      else if (/wa\.me|whatsapp\.com/i.test(href)) track("whatsapp_click", { link_text: label });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!GA_ID || isAdmin) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
