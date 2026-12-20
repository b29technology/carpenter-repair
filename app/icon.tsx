import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <svg width="32" height="32" viewBox="0 0 42 42">
        <rect width="42" height="42" rx="10" fill="#1F1B18" />
        <path d="M19 13.5a8 8 0 1 0 0 15" fill="none" stroke="#C59B63" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M22.5 28.5V13.5h5a4.5 4.5 0 0 1 0 9h-5m4.5 0 4 6" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    { ...size }
  );
}
