import type { NextConfig } from "next";

/**
 * Frame protection was flagged as missing. The site has no legitimate reason
 * to be embedded anywhere, so framing is denied outright via CSP
 * frame-ancestors (the modern control) with X-Frame-Options alongside it for
 * older clients. Loosen frame-ancestors if an embed is ever needed.
 */
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
