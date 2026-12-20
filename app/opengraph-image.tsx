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
          <svg width="84" height="84" viewBox="0 0 42 42">
            <rect width="42" height="42" rx="11" fill="#1F1B18" />
            <path d="M19 13.5a8 8 0 1 0 0 15" fill="none" stroke="#C59B63" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M22.5 28.5V13.5h5a4.5 4.5 0 0 1 0 9h-5m4.5 0 4 6" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 900, color: "#1F1B18" }}>
            Carpenter<span style={{ color: "#C59B63", marginLeft: 12 }}>Repair</span>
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
