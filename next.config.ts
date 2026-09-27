import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    // Keep the legacy local variable working while exposing the Agora app ID
    // to the browser, where the RTC SDK needs it.
    NEXT_PUBLIC_AGORA_APP_ID:
      process.env.NEXT_PUBLIC_AGORA_APP_ID || process.env.AGORA_APPID,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(self), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
