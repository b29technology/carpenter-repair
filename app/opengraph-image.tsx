import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Carpenter Repair Hyderabad – Doorstep Carpenter Service";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F9F6F0",
          padding: "64px 72px",
          borderBottom: "18px solid #C59B63",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              backgroundColor: "#C59B63",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9" />
              <path d="M17.64 15 22 10.64" />
              <path d="m20.91 3.26-6.36 6.36" />
              <path d="m16.14 8 2.5-2.5a2 2 0 0 0 0-2.83l-.7-.7a2 2 0 0 0-2.83 0l-2.5 2.5" />
              <path d="m19 12-2.5-2.5" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: 4, color: "#1F1B18" }}>
            CARPENTER<span style={{ color: "#C59B63", marginLeft: 12 }}>REPAIR</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 900, color: "#1F1B18", lineHeight: 1.08 }}>
            Carpenter Repair Hyderabad
          </div>
          <div style={{ display: "flex", fontSize: 46, fontWeight: 700, color: "#C59B63", marginTop: 12 }}>
            Doorstep Carpenter Service
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#5A5046", marginTop: 24 }}>
            Doors · Wardrobes · Kitchens · Furniture · Polishing
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#5A5046", marginTop: 8 }}>
            {`${siteConfig.experienceYears} years · ${siteConfig.customersServed} customers · 30-day guarantee`}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 800,
              color: "#FFFFFF",
              backgroundColor: "#1F1B18",
              padding: "14px 32px",
              borderRadius: 999,
            }}
          >
            {`Call ${siteConfig.phone}`}
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#8A7D71" }}>carpenterrepair.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
