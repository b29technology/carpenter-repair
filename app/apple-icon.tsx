import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Full-bleed square: iOS applies its own rounded mask. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#1F1B18" }}>
        <svg width="132" height="132" viewBox="4 4 34 34">
          <path d="M19 13.5a8 8 0 1 0 0 15" fill="none" stroke="#C59B63" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M22.5 28.5V13.5h5a4.5 4.5 0 0 1 0 9h-5m4.5 0 4 6" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
