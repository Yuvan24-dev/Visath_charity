import type { NextConfig } from "next";

const BACKEND = process.env.BACKEND_URL || "http://localhost:4000";

const config: NextConfig = {
  // The browser only ever talks to this app. /api/* is forwarded to the NestJS API,
  // so the whole thing behaves as ONE application on ONE domain (cookies stay same-origin).
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND}/api/:path*` }];
  },
};
export default config;
