import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Fewer widths + long cache = far fewer Vercel image transformations.
  // Source images in /public are static WebP, so a 31-day cache is safe.
  images: {
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [48, 96, 256],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    const door = "/services/door-repair-and-installation";
    return [
      { source: `${door}/door-lock-repair`, destination: `${door}/door-locks-latches-repair`, permanent: true },
      { source: `${door}/door-lock-replacement`, destination: `${door}/door-lock-replace-install`, permanent: true },
      { source: `${door}/door-hinge-repair`, destination: `${door}/door-hinges-repair-replacement`, permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  // Mixed-case service/area URLs are 308-redirected to the lowercase canonical URL
  // inside app/services/[service]/page.tsx and app/hyderabad/[area]/page.tsx.
};

export default nextConfig;
